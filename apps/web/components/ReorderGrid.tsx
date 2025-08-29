'use client';
import { useEffect, useMemo, useState } from 'react';
import {
  DndContext,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Link from 'next/link';
import { useRxDb } from '@/lib/db/init';

type GridItem = {
  id: string;
  title: string;
  thumbnail?: string;
};

function SortableCard({ id, title, thumbnail }: GridItem) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  } as React.CSSProperties;
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="bg-neutral-800 rounded-md p-4 select-none active:scale-[0.98]">
      <div className="aspect-square bg-neutral-700 rounded mb-2 overflow-hidden">
        {thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={thumbnail} alt="thumb" className="w-full h-full object-cover" />
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="font-medium truncate">{title}</div>
        <Link href={`/catalog/${id}`} className="text-sm underline">View</Link>
      </div>
    </div>
  );
}

export default function ReorderGrid({ layoutId }: { layoutId: string }) {
  const db = useRxDb();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 100, tolerance: 8 } })
  );
  const [items, setItems] = useState<GridItem[]>([]);
  const ids = useMemo(() => items.map((i) => i.id), [items]);

  // Seed demo item and load order
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const demoId = 'demo';
        const doc = await db?.items.findOne(demoId).exec();
        if (!doc) {
          await db?.items.insert({
            id: demoId,
            title: 'Demo Model',
            series: 'Samples',
            number: '001',
            images: [],
            glbUrl: '/models/demo.glb',
            tags: ['demo'],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          } as any);
        }
        const orderDoc = await db?.layouts.findOne(layoutId).exec();
        const order = (orderDoc?.get('order') as string[] | undefined) ?? ['demo'];
        const loaded: GridItem[] = [];
        for (const id of order) {
          const d = await db?.items.findOne(id).exec();
          if (d) loaded.push({ id, title: (d.get('title') as string) || id });
        }
        if (active) setItems(loaded);
      } catch {
        if (active) setItems([{ id: 'demo', title: 'Demo Model' }]);
      }
    })();
    return () => { active = false; };
  }, [db, layoutId]);

  const onDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = ids.indexOf(String(active.id));
    const newIndex = ids.indexOf(String(over.id));
    const newItems = arrayMove(items, oldIndex, newIndex);
    setItems(newItems);
    // persist order
    try {
      const order = newItems.map((i) => i.id);
      const doc = await db?.layouts.findOne(layoutId).exec();
      if (doc) await doc.patch({ order, updatedAt: new Date().toISOString() } as any);
      else await db?.layouts.insert({ id: layoutId, gridId: layoutId, order, updatedAt: new Date().toISOString() } as any);
    } catch {
      // ignore offline errors; will persist later
    }
  };

  return (
    <DndContext sensors={sensors} onDragEnd={onDragEnd}>
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((it) => (
            <SortableCard key={it.id} {...it} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}

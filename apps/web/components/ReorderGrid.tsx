'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable'
import {
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getAllItems, getLayout, updateLayout } from '@/lib/db/init'
import type { Item } from '@/lib/db/schemas'

interface SortableItemProps {
  item: Item
}

function SortableItem({ item }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} data-testid="grid-item">
      <Link href={`/catalog/${item.id}`}>
        <Card className="cursor-pointer transition-all hover:shadow-lg hover:scale-105 touch-manipulation">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">{item.title}</CardTitle>
            {item.series && (
              <p className="text-sm text-muted-foreground">{item.series}</p>
            )}
            {item.number && (
              <p className="text-xs text-muted-foreground">#{item.number}</p>
            )}
          </CardHeader>
          <CardContent className="pt-0">
            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
              <div className="text-4xl">📦</div>
            </div>
            {item.tags && item.tags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {item.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="inline-block rounded-full bg-primary/10 px-2 py-1 text-xs text-primary"
                  >
                    {tag}
                  </span>
                ))}
                {item.tags.length > 3 && (
                  <span className="text-xs text-muted-foreground">
                    +{item.tags.length - 3}
                  </span>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </Link>
    </div>
  )
}

export function ReorderGrid() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  useEffect(() => {
    const loadData = async () => {
      try {
        const [allItems, layout] = await Promise.all([
          getAllItems(),
          getLayout('main'),
        ])

        if (layout && layout.order.length > 0) {
          // Sort items according to saved order
          const orderedItems = layout.order
            .map(id => allItems.find(item => item.id === id))
            .filter(Boolean) as Item[]
          
          // Add any new items that aren't in the order
          const newItems = allItems.filter(item => !layout.order.includes(item.id))
          setItems([...orderedItems, ...newItems])
        } else {
          setItems(allItems)
        }
      } catch (error) {
        console.error('Failed to load items:', error)
        setItems([])
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event

    if (active.id !== over?.id) {
      setItems((items) => {
        const oldIndex = items.findIndex(item => item.id === active.id)
        const newIndex = items.findIndex(item => item.id === over?.id)
        
        const newItems = arrayMove(items, oldIndex, newIndex)
        
        // Save the new order
        updateLayout('main', newItems.map(item => item.id))
        
        return newItems
      })
    }
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader className="pb-2">
              <div className="h-6 bg-muted rounded"></div>
              <div className="h-4 bg-muted rounded w-2/3"></div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="aspect-square bg-muted rounded-lg"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-semibold">No items found</h3>
        <p className="text-muted-foreground">Add some 3D models to get started</p>
      </div>
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={items.map(item => item.id)} strategy={rectSortingStrategy}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <SortableItem key={item.id} item={item} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
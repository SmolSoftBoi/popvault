'use client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import Model from '@/lib/3d/Model';
import { useRxDb } from '@/lib/db/init';

export default function CatalogItemPage() {
  const params = useParams<{ id: string }>();
  const itemId = params?.id || 'demo';
  const db = useRxDb();
  const [url, setUrl] = useState<string | null>(null);
  const [usdz, setUsdz] = useState<string | null>(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const doc = await db?.items.findOne(itemId).exec();
        const glbUrl = doc?.get('glbUrl') as string | undefined;
        const usdzUrl = doc?.get('usdzUrl') as string | undefined;
        const fallback = '/models/demo.glb';
        if (active) {
          setUrl(glbUrl || fallback);
          setUsdz(usdzUrl || null);
        }
      } catch {
        if (active) {
          setUrl('/models/demo.glb');
          setUsdz(null);
        }
      }
    })();
    return () => { active = false; };
  }, [db, itemId]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!url) return;
      if (url.endsWith('/models/demo.glb')) {
        try {
          const res = await fetch(url, { method: 'HEAD' });
          const len = res.headers.get('content-length');
          if (!res.ok || !len || Number(len) === 0) {
            if (!cancelled) setUseFallback(true);
          }
        } catch {
          if (!cancelled) setUseFallback(true);
        }
      }
    })();
    return () => { cancelled = true; };
  }, [url]);

  return (
    <main className="w-full h-[70vh]">
      <Canvas camera={{ position: [2.5, 2.5, 2.5], fov: 60 }}>
        <color attach="background" args={[0x0a0a0a]} />
        <Stage>
          {!useFallback && url && <Model url={url} />}
          {useFallback && (
            <mesh>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="#888" />
            </mesh>
          )}
        </Stage>
        <OrbitControls enablePan enableZoom enableRotate />
      </Canvas>
      <div className="mt-4 flex gap-3">
        {usdz && (
          <a href={usdz} rel="ar" className="underline">View in AR</a>
        )}
      </div>
    </main>
  );
}

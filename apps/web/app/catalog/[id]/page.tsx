'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stage } from '@react-three/drei'
import { Model } from '@/lib/3d/Model'
import { getItemById } from '@/lib/db/init'
import { isKiosk } from '@/lib/kiosk'

interface PageProps {
  params: { id: string }
}

export default function CatalogPage({ params }: PageProps) {
  const [item, setItem] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const kioskMode = isKiosk()

  useEffect(() => {
    const loadItem = async () => {
      try {
        const db = await getItemById(params.id)
        setItem(db)
      } catch (error) {
        console.error('Failed to load item:', error)
      } finally {
        setLoading(false)
      }
    }
    
    loadItem()
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading 3D model...</p>
        </div>
      </div>
    )
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Item not found</h1>
          <Link href="/" className="text-primary hover:underline">
            Return to catalog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen bg-background ${kioskMode ? 'kiosk-mode' : ''}`}>
      {!kioskMode && (
        <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-16 items-center justify-between">
            <Link href="/" className="text-primary hover:underline">
              ← Back to catalog
            </Link>
            <h1 className="text-xl font-semibold">{item.title}</h1>
            <div className="w-20"></div>
          </div>
        </header>
      )}
      
      <div className="h-screen">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 50 }}
          style={{ background: 'linear-gradient(to bottom, #1a1a1a, #2a2a2a)' }}
        >
          <Stage environment="city" intensity={0.6}>
            <Model url={item.glbUrl} />
          </Stage>
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            autoRotate={kioskMode}
            autoRotateSpeed={0.5}
          />
        </Canvas>
      </div>
      
      {item.usdzUrl && (
        <div className="fixed bottom-4 right-4">
          <a
            href={item.usdzUrl}
            rel="ar"
            className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-primary-foreground shadow-lg hover:bg-primary/90"
          >
            <span className="mr-2">👁️</span>
            View in AR
          </a>
        </div>
      )}
      
      {!kioskMode && (
        <div className="fixed bottom-4 left-4 bg-background/80 backdrop-blur rounded-lg p-4 max-w-sm">
          <h3 className="font-semibold">{item.title}</h3>
          {item.series && (
            <p className="text-sm text-muted-foreground">Series: {item.series}</p>
          )}
          {item.number && (
            <p className="text-sm text-muted-foreground">#{item.number}</p>
          )}
          {item.tags && item.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {item.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="inline-block rounded-full bg-primary/10 px-2 py-1 text-xs text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
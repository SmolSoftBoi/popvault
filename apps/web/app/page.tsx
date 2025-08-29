'use client'

import Link from 'next/link'
import { ReorderGrid } from '@/components/ReorderGrid'
import { KioskToggle } from '@/components/KioskToggle'
import { isKiosk } from '@/lib/kiosk'

export default function HomePage() {
  const kioskMode = isKiosk()

  return (
    <div className={`min-h-screen bg-background ${kioskMode ? 'kiosk-mode' : ''}`}>
      {!kioskMode && (
        <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold">PopVault</h1>
              <p className="text-sm text-muted-foreground">3D Catalogue</p>
            </div>
            <KioskToggle />
          </div>
        </header>
      )}
      
      <main className="container py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight">
            {kioskMode ? 'Catalogue' : '3D Collection'}
          </h2>
          <p className="text-muted-foreground">
            {kioskMode 
              ? 'Touch to view items in 3D' 
              : 'Drag to reorder • Tap to view in 3D'
            }
          </p>
        </div>
        
        <ReorderGrid />
      </main>
    </div>
  )
}
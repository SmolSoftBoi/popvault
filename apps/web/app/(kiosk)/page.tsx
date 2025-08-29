'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ReorderGrid } from '@/components/ReorderGrid'
import { isKiosk } from '@/lib/kiosk'

export default function KioskPage() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="kiosk-mode min-h-screen bg-background">
      <div className="fixed top-4 right-4 z-50 flex items-center space-x-4 text-white">
        <div className="text-2xl font-mono">
          {time.toLocaleTimeString()}
        </div>
        <Link 
          href="/"
          className="rounded-lg bg-black/20 px-4 py-2 text-sm backdrop-blur"
        >
          Exit
        </Link>
      </div>
      
      <main className="container py-8">
        <div className="mb-12 text-center">
          <h1 className="text-6xl font-bold tracking-tight text-white drop-shadow-lg">
            PopVault
          </h1>
          <p className="mt-4 text-xl text-white/80">
            Touch to explore 3D models
          </p>
        </div>
        
        <ReorderGrid />
      </main>
    </div>
  )
}
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { SWClient } from './sw-client'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PopVault - 3D Catalogue PWA',
  description: 'iPad-first 3D catalogue with kiosk mode',
  manifest: '/manifest.webmanifest',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'PopVault',
  },
  icons: {
    icon: [
      { url: '/icons/app-icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/app-icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/app-icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="PopVault" />
        <link rel="apple-touch-icon" href="/icons/app-icon-192.png" />
      </head>
      <body className={inter.className}>
        <SWClient />
        {children}
      </body>
    </html>
  )
}
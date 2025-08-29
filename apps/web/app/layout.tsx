import './globals.css';
import type { ReactNode } from 'react';
import { RxDbProvider } from '@/lib/db/init';
import ClientInit from '@/components/ClientInit';

export const metadata = {
  title: process.env.NEXT_PUBLIC_APP_NAME || 'PopVault',
  description: 'iPad-first 3D catalogue + kiosk'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full touch-pan-y">
      <head>
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body className="min-h-screen bg-neutral-950 text-neutral-100 antialiased selection:bg-neutral-700 selection:text-white">
        <RxDbProvider>
          <ClientInit />
          <div className="max-w-6xl mx-auto px-4 py-4">
            {children}
          </div>
        </RxDbProvider>
      </body>
    </html>
  );
}

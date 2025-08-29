import Link from 'next/link';
import { Suspense } from 'react';
import GridPage from './grid/page';

export default function HomePage() {
  return (
    <main className="space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{process.env.NEXT_PUBLIC_APP_NAME || 'PopVault'}</h1>
        <nav className="flex gap-4 text-sm">
          <Link href="/grid" className="underline">Grid</Link>
          <Link href="/catalog/demo">Demo 3D</Link>
          <Link href="/kiosk" className="underline">Kiosk</Link>
        </nav>
      </header>
      <Suspense>
        <GridPage />
      </Suspense>
    </main>
  );
}

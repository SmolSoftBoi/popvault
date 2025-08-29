'use client';
import { useEffect, useState } from 'react';
import { isKiosk, enableWakeLock } from '@/lib/kiosk';
import { KioskToggle } from '@/components/KioskToggle';
import ReorderGrid from '@/components/ReorderGrid';

export default function KioskRoute() {
  const [kiosk, setKiosk] = useState<boolean>(false);
  useEffect(() => {
    const enabled = isKiosk();
    setKiosk(enabled);
    if (enabled) enableWakeLock().catch(() => void 0);
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (kiosk) {
        root.classList.add('kiosk');
        enableWakeLock().catch(() => void 0);
      } else {
        root.classList.remove('kiosk');
      }
    }
  }, [kiosk]);
  return (
    <main className={kiosk ? 'kiosk' : ''}>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Kiosk</h1>
        <KioskToggle onToggle={setKiosk} kioskEnabled={kiosk} />
      </div>
      <ReorderGrid layoutId="kiosk" />
    </main>
  );
}

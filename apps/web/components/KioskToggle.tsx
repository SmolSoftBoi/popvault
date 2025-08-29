'use client';
import { useEffect, useState } from 'react';

export function KioskToggle({ kioskEnabled, onToggle }: { kioskEnabled: boolean; onToggle: (k: boolean) => void }) {
  const [showPin, setShowPin] = useState(false);
  const [pin, setPin] = useState('');
  const expected = process.env.NEXT_PUBLIC_KIOSK_PIN || '1234';

  const enterKiosk = () => {
    localStorage.setItem('kiosk', '1');
    onToggle(true);
  };

  const exitKiosk = () => {
    setShowPin(true);
  };

  const checkPin = () => {
    if (pin === expected) {
      localStorage.removeItem('kiosk');
      onToggle(false);
      setShowPin(false);
      setPin('');
    }
  };

  return (
    <div className="flex items-center gap-2">
      {!kioskEnabled ? (
        <button onClick={enterKiosk} className="px-3 py-1.5 rounded bg-neutral-200 text-neutral-900">Enter Kiosk</button>
      ) : (
        <button onClick={exitKiosk} className="px-3 py-1.5 rounded bg-red-500 text-white">Exit Kiosk</button>
      )}
      {showPin && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-neutral-900 border border-neutral-700 rounded-lg p-4 w-72">
            <div className="text-lg mb-2">Enter PIN</div>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full bg-neutral-800 px-3 py-2 rounded mb-3"
              placeholder="1234"
              inputMode="numeric"
            />
            <div className="flex justify-end gap-2">
              <button className="px-3 py-1.5 rounded bg-neutral-700" onClick={() => setShowPin(false)}>Cancel</button>
              <button className="px-3 py-1.5 rounded bg-green-500" onClick={checkPin}>Unlock</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

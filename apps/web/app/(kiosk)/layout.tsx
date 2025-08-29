import '../globals.css';
import type { ReactNode } from 'react';
import { RxDbProvider } from '@/lib/db/init';
import ClientInit from '@/components/ClientInit';

export const metadata = {
  title: 'Kiosk - PopVault'
};

export default function KioskLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white">
        <RxDbProvider>
          <ClientInit />
          <div className="p-2">{children}</div>
        </RxDbProvider>
      </body>
    </html>
  );
}

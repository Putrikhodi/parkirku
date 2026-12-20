// src/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import { MobileShell } from '@/components/layout/MobileShell';

export const metadata: Metadata = {
  title: 'ParkirKu — E-Ticketing & Payment Parkir Digital',
  description: 'Check-in parkir, hitung tarif real-time, cashless exit QR.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <MobileShell>{children}</MobileShell>
      </body>
    </html>
  );
}
// src/components/parking/ExitPassClient.tsx
'use client';

import { useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, LogOut } from 'lucide-react';
import { useParkingStore } from '@/store/useParkingStore';
import { ExitQRCode } from '@/components/parking/ExitQRCode';
import { StatusBadge } from '@/components/payment/StatusBadge';
import { useHydrated } from '@/hooks/useHydrated';

export function ExitPassClient({ ticketId }: { ticketId: string }) {
  const router = useRouter();
  const activeTicket = useParkingStore((s) => s.activeTicket);
  const expireTicket = useParkingStore((s) => s.expireTicket);
  const completeExit = useParkingStore((s) => s.completeExit);

  const hydrated = useHydrated();

  const handleExpired = useCallback(() => {
    expireTicket();
    router.replace('/history');
  }, [expireTicket, router]);

  if (!hydrated) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center text-sm text-slate-500">
        Menyiapkan QR keluar gerbang...
      </div>
    );
  }

  if (!activeTicket || activeTicket.id !== ticketId || !activeTicket.exitDeadline) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-3">
        <p className="text-sm font-medium text-slate-900">Exit pass tidak aktif.</p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Home
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            aria-label="Kembali ke Home"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-slate-900">Exit Pass</h1>
            <p className="text-xs text-slate-500">{activeTicket.location.name}</p>
          </div>
        </div>
        <StatusBadge status={activeTicket.status} />
      </div>

      <ExitQRCode
        exitCode={activeTicket.exitCode ?? activeTicket.id}
        plateNumber={activeTicket.vehicle.plateNumber}
        exitDeadline={activeTicket.exitDeadline}
        onExpired={handleExpired}
      />

      <button
        type="button"
        onClick={() => {
          completeExit();
          router.push('/history');
        }}
        className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
      >
        <LogOut className="w-4 h-4" />
        Simulasi Keluar Gerbang (Selesai)
      </button>
      <button
  type="button"
  onClick={handleExpired}
  className="w-full py-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 font-medium text-xs transition-colors"
>
  Simulasi Waktu Habis (Mode Demo: Paid → Expired)
</button>
    </div>
  );
}
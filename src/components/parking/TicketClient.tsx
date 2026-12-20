// src/components/parking/TicketClient.tsx
'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CreditCard, MapPin } from 'lucide-react';
import { useParkingStore } from '@/store/useParkingStore';
import { LiveTimer } from '@/components/parking/LiveTimer';
import { StatusBadge } from '@/components/payment/StatusBadge';
import { formatRupiah } from '@/lib/formatters';
import { useHydrated } from '@/hooks/useHydrated';

export function TicketClient({ ticketId }: { ticketId: string }) {
  const activeTicket = useParkingStore((s) => s.activeTicket);
  const hydrated = useHydrated();
  const [fee, setFee] = useState<{ hours: number; amount: number }>({
    hours: 1,
    amount: 0,
  });

  const handleFeeChange = useCallback(
    (nextFee: { hours: number; amount: number }) => {
      setFee(nextFee);
    },
    []
  );

  if (!hydrated) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center text-sm text-slate-500">
        Menyiapkan timer tiket...
      </div>
    );
  }

  if (!activeTicket || activeTicket.id !== ticketId) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-3">
        <p className="text-sm font-medium text-slate-900">
          Tiket tidak ditemukan atau sudah selesai.
        </p>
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
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-semibold text-slate-500">
            {activeTicket.id}
          </span>
          <StatusBadge status={activeTicket.status} />
        </div>

        <div className="space-y-1">
          <h1 className="text-xl font-bold text-slate-900">
            {activeTicket.vehicle.plateNumber}
          </h1>
          <p className="text-xs text-slate-500 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            {activeTicket.location.name} • {activeTicket.vehicle.type.toUpperCase()}
          </p>
        </div>

        <LiveTimer
          checkInTime={activeTicket.checkInTime}
          location={activeTicket.location}
          vehicleType={activeTicket.vehicle.type}
          onFeeChange={handleFeeChange}
        />

        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <span>Waktu masuk</span>
          <span className="font-mono">
            {new Date(activeTicket.checkInTime).toLocaleTimeString('id-ID', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </div>
      </div>

      {activeTicket.status === 'paid' ? (
        <Link
          href={`/exit-pass/${activeTicket.id}`}
          className="block w-full text-center py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors"
        >
          Buka QR Exit Pass
        </Link>
      ) : (
        <Link
          href={`/payment/${activeTicket.id}`}
          className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <CreditCard className="w-4 h-4" />
          Lanjut ke Pembayaran ({formatRupiah(fee.amount || activeTicket.amount)})
        </Link>
      )}
    </div>
  );
}
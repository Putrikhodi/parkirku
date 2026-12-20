// src/components/payment/PaymentClient.tsx
'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useParkingStore } from '@/store/useParkingStore';
import { calculateParkingFee } from '@/lib/pricing';
import { formatRupiah } from '@/lib/formatters';
import { PaymentMethod } from '@/types/parking';
import { PaymentMethodList } from '@/components/payment/PaymentMethodList';
import { StatusBadge } from '@/components/payment/StatusBadge';
import { useHydrated } from '@/hooks/useHydrated';

export function PaymentClient({ ticketId }: { ticketId: string }) {
  const router = useRouter();
  const activeTicket = useParkingStore((s) => s.activeTicket);
  const walletBalance = useParkingStore((s) => s.walletBalance);
  const payTicket = useParkingStore((s) => s.payTicket);

  const hydrated = useHydrated();
  const [method, setMethod] = useState<PaymentMethod>('qris');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (!hydrated) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center text-sm text-slate-500">
        Menyiapkan ringkasan pembayaran...
      </div>
    );
  }

  if (!activeTicket || activeTicket.id !== ticketId) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-3">
        <p className="text-sm font-medium text-slate-900">
          Tiket tidak tersedia atau sudah selesai.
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

  const { hours, amount } = calculateParkingFee(
    activeTicket.checkInTime,
    activeTicket.location,
    activeTicket.vehicle.type
  );

  const displayStatus = processing ? 'pending' : activeTicket.status;

  const handlePay = () => {
    if (processing) return;
    setError(null);
    setProcessing(true);

    timeoutRef.current = setTimeout(() => {
      const res = payTicket(method, amount);
      setProcessing(false);
      if (!res.ok) {
        setError(res.message ?? 'Pembayaran gagal.');
        return;
      }
      router.push(`/exit-pass/${activeTicket.id}`);
    }, 1000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Link
            href={`/ticket/${activeTicket.id}`}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            aria-label="Kembali ke detail tiket"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h1 className="text-lg font-bold text-slate-900">Pembayaran Parkir</h1>
        </div>
        <StatusBadge status={displayStatus} />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-mono text-slate-500">{activeTicket.id}</p>
            <p className="font-bold text-base text-slate-900">
              {activeTicket.vehicle.plateNumber}
            </p>
            <p className="text-xs text-slate-500">
              {activeTicket.location.name} • {hours} jam (
              {activeTicket.vehicle.type.toUpperCase()})
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-slate-500">Total Tagihan</p>
            <p className="text-lg font-bold text-blue-700">{formatRupiah(amount)}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-slate-600">Pilih Metode Pembayaran</p>
        <PaymentMethodList
          selected={method}
          walletBalance={walletBalance}
          amountDue={amount}
          onSelect={(nextMethod) => {
            setError(null);
            setMethod(nextMethod);
          }}
        />
      </div>

      {error && (
        <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 p-3 rounded-xl">
          {error}
        </div>
      )}

      <button
        type="button"
        disabled={processing}
        onClick={handlePay}
        className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
      >
        {processing ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Memproses Transaksi (Pending)...
          </>
        ) : (
          `Bayar ${formatRupiah(amount)}`
        )}
      </button>
    </div>
  );
}
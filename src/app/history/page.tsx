// src/app/history/page.tsx
'use client';

import { useState } from 'react';
import { Trash2, CreditCard, MapPin, RotateCcw } from 'lucide-react';
import { useParkingStore } from '@/store/useParkingStore';
import { formatRupiah } from '@/lib/formatters';
import { PaymentMethod, PaymentStatus } from '@/types/parking';
import { StatusBadge } from '@/components/payment/StatusBadge';
import { useHydrated } from '@/hooks/useHydrated';

const METHOD_LABELS: Record<PaymentMethod, string> = {
  qris: 'QRIS',
  ewallet: 'e-Wallet',
  saldo: 'Saldo Parkir',
};

export default function HistoryPage() {
  const history = useParkingStore((s) => s.history);
  const clearHistory = useParkingStore((s) => s.clearHistory);
  const restoreInitialHistory = useParkingStore((s) => s.restoreInitialHistory);

  const hydrated = useHydrated();
  const [filter, setFilter] = useState<'all' | PaymentStatus>('all');

  const items =
    filter === 'all' ? history : history.filter((item) => item.status === filter);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-bold text-slate-900">Riwayat Parkir</h1>
          <p className="text-xs text-slate-500">
            Catatan sesi selesai, metode bayar, dan tiket kedaluwarsa
          </p>
        </div>

        {hydrated && history.length > 0 && (
          <button
            type="button"
            onClick={clearHistory}
            className="inline-flex items-center gap-1 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 px-2.5 py-1.5 rounded-xl transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear History
          </button>
        )}
      </div>

      <div className="flex gap-2">
        {(
          [
            { key: 'all', label: 'Semua' },
            { key: 'paid', label: 'Paid' },
            { key: 'expired', label: 'Expired' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              filter === tab.key
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {!hydrated ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center text-sm text-slate-500">
          Memuat riwayat parkir...
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-6 text-center space-y-3">
          <p className="text-sm font-medium text-slate-700">
            Belum ada riwayat pada filter ini.
          </p>
          {history.length === 0 && (
            <button
              type="button"
              onClick={restoreInitialHistory}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Pulihkan Data Dummy Awal
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-900">
                    {item.vehicle.plateNumber}
                  </span>
                  <span className="text-[11px] uppercase font-medium text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                    {item.vehicle.type}
                  </span>
                </div>
                <StatusBadge status={item.status} />
              </div>

              <p className="text-xs text-slate-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {item.location.name} • <span className="font-mono">{item.id}</span>
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
                  <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                  {item.paymentMethod
                    ? METHOD_LABELS[item.paymentMethod]
                    : 'Belum dibayar'}
                </span>
                <span className="text-sm font-bold text-slate-900">
                  {formatRupiah(item.amount)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
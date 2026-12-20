// src/app/page.tsx
'use client';

import Link from 'next/link';
import { Wallet, QrCode, Plus } from 'lucide-react';
import { useParkingStore } from '@/store/useParkingStore';
import { formatRupiah } from '@/lib/formatters';
import { ActiveTicketCard } from '@/components/parking/ActiveTicketCard';
import { useHydrated } from '@/hooks/useHydrated';

export default function HomePage() {
  const walletBalance = useParkingStore((s) => s.walletBalance);
  const activeTicket = useParkingStore((s) => s.activeTicket);
  const topUpWallet = useParkingStore((s) => s.topUpWallet);

  const hydrated = useHydrated();

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">ParkirKu</h1>
          <p className="text-xs text-slate-500">Cashless parking & exit pass</p>
        </div>
        <button
          type="button"
          onClick={() => topUpWallet(25000)}
          className="inline-flex items-center gap-1 text-xs font-medium bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full transition-colors"
        >
          <Plus className="w-3.5 h-3.5" /> Top-up 25rb
        </button>
      </header>

      <section className="rounded-2xl bg-slate-900 text-white p-5 space-y-2">
        <div className="flex items-center gap-2 text-slate-300 text-xs">
          <Wallet className="w-4 h-4" /> Saldo Parkir
        </div>
        <div className="text-2xl font-bold">
          {hydrated ? formatRupiah(walletBalance) : formatRupiah(100000)}
        </div>
      </section>

      {!hydrated ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
          Memuat status parkir...
        </section>
      ) : activeTicket ? (
        <ActiveTicketCard ticket={activeTicket} />
      ) : (
        <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center space-y-3">
          <p className="text-sm font-medium text-slate-800">
            Belum ada sesi parkir aktif
          </p>
          <Link
            href="/checkin"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
          >
            <QrCode className="w-4 h-4" /> Mulai Check-in Parkir
          </Link>
        </section>
      )}
    </div>
  );
}
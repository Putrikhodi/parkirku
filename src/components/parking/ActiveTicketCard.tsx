'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Car, Bike, MapPin, Clock, QrCode, ArrowRight } from 'lucide-react';
import { ParkingTicket } from '@/types/parking';
import { calculateParkingFee } from '@/lib/pricing';
import { formatDuration, formatRupiah } from '@/lib/formatters';
import { StatusBadge } from '@/components/payment/StatusBadge';
import { useHydrated } from '@/hooks/useHydrated';
interface ActiveTicketCardProps {
  ticket: ParkingTicket;
}

export function ActiveTicketCard({ ticket }: ActiveTicketCardProps) {
  const hydrated = useHydrated();
  const [now] = useState(() => Date.now());

  const isPaid = ticket.status === 'paid' && Boolean(ticket.exitDeadline);

  const elapsedMs = hydrated
    ? Math.max(0, now - new Date(ticket.checkInTime).getTime())
    : 0;

  const remainingExitMs =
    hydrated && ticket.exitDeadline
      ? Math.max(0, new Date(ticket.exitDeadline).getTime() - now)
      : 0;

  const liveFee = calculateParkingFee(
    ticket.checkInTime,
    ticket.location,
    ticket.vehicle.type,
    hydrated ? now : new Date(ticket.checkInTime).getTime() + 1000
  );

  const VehicleIcon = ticket.vehicle.type === 'mobil' ? Car : Bike;
  const href = isPaid ? `/exit-pass/${ticket.id}` : `/ticket/${ticket.id}`;

  return (
    <section className="rounded-2xl border border-blue-200 bg-white p-4 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-mono font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">
          {ticket.id}
        </span>
        <StatusBadge status={ticket.status} />
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <VehicleIcon className="w-4 h-4 text-slate-700" />
            <h2 className="text-base font-bold text-slate-900">
              {ticket.vehicle.plateNumber}
            </h2>
            <span className="text-[11px] uppercase font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
              {ticket.vehicle.type}
            </span>
          </div>
          <p className="text-xs text-slate-500 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            {ticket.location.name}
          </p>
        </div>

        <div className="text-right">
          <p className="text-[11px] text-slate-500">
            {isPaid ? 'Dibayar' : 'Estimasi Tarif'}
          </p>
          <p className="text-sm font-bold text-slate-900">
            {formatRupiah(isPaid ? ticket.amount : liveFee.amount)}
          </p>
        </div>
      </div>

      <div
        className={`rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs ${
          isPaid
            ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
            : 'bg-slate-900 text-white'
        }`}
      >
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Clock className="w-3.5 h-3.5" />
          {isPaid ? 'Sisa Waktu Keluar' : 'Durasi Parkir'}
        </span>
        <span className="font-mono font-bold text-sm">
          {hydrated
            ? formatDuration(isPaid ? remainingExitMs : elapsedMs)
            : isPaid
              ? '15:00'
              : '00:00:00'}
        </span>
      </div>

      <Link
        href={href}
        className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
          isPaid
            ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
            : 'bg-blue-600 hover:bg-blue-700 text-white'
        }`}
      >
        {isPaid ? (
          <>
            <QrCode className="w-4 h-4" /> Buka QR Keluar Gerbang
          </>
        ) : (
          <>
            Lihat Timer & Bayar <ArrowRight className="w-4 h-4" />
          </>
        )}
      </Link>
    </section>
  );
}
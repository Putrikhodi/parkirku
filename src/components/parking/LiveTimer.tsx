'use client';

import { useEffect, useState } from 'react';
import { calculateParkingFee } from '@/lib/pricing';
import { formatDuration, formatRupiah } from '@/lib/formatters';
import { ParkingLocation, VehicleType } from '@/types/parking';
import { useHydrated } from '@/hooks/useHydrated';

interface LiveTimerProps {
  checkInTime: string;
  location: ParkingLocation;
  vehicleType: VehicleType;
  onFeeChange?: (fee: { hours: number; amount: number }) => void;
}

export function LiveTimer({
  checkInTime,
  location,
  vehicleType,
  onFeeChange,
}: LiveTimerProps) {
  const hydrated = useHydrated();
  const [now] = useState(() => Date.now());

  const elapsedMs = hydrated
    ? Math.max(0, now - new Date(checkInTime).getTime())
    : 0;

  const { hours, amount } = calculateParkingFee(
    checkInTime,
    location,
    vehicleType,
    hydrated ? now : new Date(checkInTime).getTime() + 1000
  );

  useEffect(() => {
    if (hydrated) {
      onFeeChange?.({ hours, amount });
    }
  }, [hydrated, hours, amount, onFeeChange]);

  return (
    <div className="rounded-2xl bg-slate-900 text-white p-4 space-y-3">
      <div className="text-center">
        <p className="text-xs text-slate-400">Durasi Parkir Real-Time</p>
        <p className="text-3xl font-mono font-bold mt-1 tracking-wider">
          {hydrated ? formatDuration(elapsedMs) : '00:00:00'}
        </p>
        <p className="text-xs text-emerald-400 mt-1">
          Ditagih {hours} jam • Maks {formatRupiah(location.rates[vehicleType].max)}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-slate-800 pt-3 text-sm">
        <span className="text-slate-300">Estimasi Tarif</span>
        <span className="text-lg font-bold text-white">{formatRupiah(amount)}</span>
      </div>
    </div>
  );
}
'use client';

import { useEffect, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { ShieldCheck, Clock } from 'lucide-react';
import { formatDuration } from '@/lib/formatters';
import { useHydrated } from '@/hooks/useHydrated';
interface ExitQRCodeProps {
  exitCode: string;
  plateNumber: string;
  exitDeadline: string;
  onExpired?: () => void;
  size?: number;
}

export function ExitQRCode({
  exitCode,
  plateNumber,
  exitDeadline,
  onExpired,
  size = 200,
}: ExitQRCodeProps) {
  const hydrated = useHydrated();
  const [now] = useState(() => Date.now());


  const remainingMs = new Date(exitDeadline).getTime() - now;
  const isExpired = hydrated && remainingMs <= 0;

  useEffect(() => {
    if (isExpired) {
      onExpired?.();
    }
  }, [isExpired, onExpired]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-4">
      <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
        <ShieldCheck className="w-3.5 h-3.5" />
        EXIT PASS AKTIF
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900">{plateNumber}</h2>
        <p className="text-xs text-slate-500">
          Scan QR ini di gate keluar sebelum batas waktu habis
        </p>
      </div>

      <div className="flex justify-center py-2">
        <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
          {hydrated ? (
            <QRCodeCanvas value={exitCode} size={size} level="M" />
          ) : (
            <div
              style={{ width: size, height: size }}
              className="bg-slate-100 rounded-xl animate-pulse"
            />
          )}
        </div>
      </div>

      <p className="text-[11px] font-mono text-slate-500 tracking-wide">
        {exitCode}
      </p>

      <div
        className={`rounded-xl p-3 border flex items-center justify-center gap-2 ${
          isExpired
            ? 'bg-rose-50 border-rose-200 text-rose-800'
            : 'bg-amber-50 border-amber-200 text-amber-900'
        }`}
      >
        <Clock className="w-4 h-4 shrink-0" />
        <div className="text-left">
          <p className="text-[11px] font-medium">Batas Waktu Keluar (15 Menit)</p>
          <p className="text-xl font-mono font-bold leading-tight">
            {hydrated ? formatDuration(Math.max(0, remainingMs)) : '15:00'}
          </p>
        </div>
      </div>
    </div>
  );
}
'use client';

import { QrCode, Smartphone, Wallet, Check } from 'lucide-react';
import { PaymentMethod } from '@/types/parking';
import { formatRupiah } from '@/lib/formatters';

interface PaymentMethodListProps {
  selected: PaymentMethod;
  walletBalance: number;
  amountDue: number;
  onSelect: (method: PaymentMethod) => void;
}

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  title: string;
  subtitle: string;
  icon: typeof QrCode;
}[] = [
  {
    id: 'qris',
    title: 'QRIS',
    subtitle: 'Scan instan semua bank & aplikasi pembayaran',
    icon: QrCode,
  },
  {
    id: 'ewallet',
    title: 'e-Wallet',
    subtitle: 'GoPay, OVO, DANA, ShopeePay (simulasi)',
    icon: Smartphone,
  },
  {
    id: 'saldo',
    title: 'Saldo Parkir',
    subtitle: 'Potong langsung dari saldo akun ParkirKu',
    icon: Wallet,
  },
];

export function PaymentMethodList({
  selected,
  walletBalance,
  amountDue,
  onSelect,
}: PaymentMethodListProps) {
  const insufficientSaldo = walletBalance < amountDue;

  return (
    <div className="space-y-2.5">
      {PAYMENT_OPTIONS.map(({ id, title, subtitle, icon: Icon }) => {
        const isSelected = selected === id;
        const isSaldo = id === 'saldo';

        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(id)}
            className={`w-full text-left p-4 rounded-2xl border bg-white transition-all flex items-center justify-between gap-3 ${
              isSelected
                ? 'border-blue-600 ring-2 ring-blue-100'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`p-2.5 rounded-xl ${
                  isSelected
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-slate-900">
                    {title}
                  </span>
                  {isSaldo && (
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        insufficientSaldo
                          ? 'bg-rose-50 text-rose-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {formatRupiah(walletBalance)}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
                {isSaldo && insufficientSaldo && (
                  <p className="text-[11px] text-rose-600 mt-1">
                    Saldo kurang untuk transaksi ini
                  </p>
                )}
              </div>
            </div>

            {isSelected && (
              <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
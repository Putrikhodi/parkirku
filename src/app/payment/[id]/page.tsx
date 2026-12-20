import { Suspense } from 'react';
import { PaymentClient } from '@/components/payment/PaymentClient';

interface PaymentPageProps {
  params: Promise<{ id: string }>;
}

async function PaymentLoader({ params }: PaymentPageProps) {
  const { id } = await params;
  return <PaymentClient ticketId={id} />;
}

export default function PaymentPage({ params }: PaymentPageProps) {
  return (
    <Suspense
      fallback={
        <div className="bg-white rounded-2xl border p-6 text-center text-sm text-slate-500">
          Memuat halaman pembayaran...
        </div>
      }
    >
      <PaymentLoader params={params} />
    </Suspense>
  );
}
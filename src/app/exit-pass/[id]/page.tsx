import { Suspense } from 'react';
import { ExitPassClient } from '@/components/parking/ExitPassClient';

interface ExitPassPageProps {
  params: Promise<{ id: string }>;
}

async function ExitPassLoader({ params }: ExitPassPageProps) {
  const { id } = await params;
  return <ExitPassClient ticketId={id} />;
}

export default function ExitPassPage({ params }: ExitPassPageProps) {
  return (
    <Suspense
      fallback={
        <div className="bg-white rounded-2xl border p-6 text-center text-sm text-slate-500">
          Memuat QR exit pass...
        </div>
      }
    >
      <ExitPassLoader params={params} />
    </Suspense>
  );
}
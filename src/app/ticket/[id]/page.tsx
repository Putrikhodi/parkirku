import { Suspense } from 'react';
import { TicketClient } from '@/components/parking/TicketClient';

interface TicketPageProps {
  params: Promise<{ id: string }>;
}

async function TicketLoader({ params }: TicketPageProps) {
  const { id } = await params;
  return <TicketClient ticketId={id} />;
}

export default function TicketPage({ params }: TicketPageProps) {
  return (
    <Suspense
      fallback={
        <div className="bg-white rounded-2xl border p-6 text-center text-sm text-slate-500">
          Memuat detail tiket parkir...
        </div>
      }
    >
      <TicketLoader params={params} />
    </Suspense>
  );
}
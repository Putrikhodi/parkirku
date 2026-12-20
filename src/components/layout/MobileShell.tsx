// src/components/layout/MobileShell.tsx
'use client';

import { Suspense } from 'react';
import { BottomNav } from './BottomNav';
function BottomNavFallback() {
  return (
    <nav
      aria-hidden="true"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 border-t border-slate-200 px-6 py-3 flex justify-around z-30 h-[68px]"
    />
  );
}
export function MobileShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-200 flex justify-center">
      <div className="w-full max-w-md min-h-screen bg-slate-50 text-slate-900 shadow-2xl flex flex-col relative">
        <main className="flex-1 p-4 pb-24">{children}</main>
        <Suspense fallback={<BottomNavFallback />}>
          <BottomNav />
        </Suspense>
      </div>
    </div>
  );
}
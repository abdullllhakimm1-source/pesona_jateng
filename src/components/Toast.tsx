import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Toast({ toastMsg }: { toastMsg: string }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 bg-[color:var(--warna-24160e)] text-[color:var(--warna-fcf8f2)] border border-[color:var(--warna-dfb47b)] px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm font-semibold animate-bounce">
      <Sparkles className="w-4 h-4 text-[color:var(--warna-dfb47b)] shrink-0" />
      <span>{toastMsg}</span>
    </div>
  );
}
import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Toast({ toastMsg }: { toastMsg: string }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 bg-[#24160E] text-[#FCF8F2] border border-[#DFB47B] px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm font-semibold animate-bounce">
      <Sparkles className="w-4 h-4 text-[#DFB47B] shrink-0" />
      <span>{toastMsg}</span>
    </div>
  );
}
import React from 'react';
import { Play, Pause } from 'lucide-react';

export default function VinylWidget({ isBgMusicPlaying, toggleBgMusic }: { isBgMusicPlaying: boolean, toggleBgMusic: () => void }) {
  return (
    <div className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-50">
      <button onClick={toggleBgMusic} className="group relative flex items-center justify-center p-0.5 sm:p-1 rounded-full bg-[color:var(--warna-170e09)] border-2 sm:border-4 border-[color:var(--warna-3b2314)] shadow-[0_10px_30px_rgba(var(--warna-rgb-000000),0.8)] transition-all duration-300 hover:scale-105 active:scale-95" title={isBgMusicPlaying ? 'Matikan Musik' : 'Putar Musik'}>
        <div className={`relative w-10 h-10 sm:w-24 sm:h-24 rounded-full bg-[conic-gradient(from_0deg,var(--warna-111111)_0deg,var(--warna-111111)_10deg,var(--warna-222222)_20deg,var(--warna-111111)_30deg)] shadow-[inset_0_0_10px_rgba(var(--warna-rgb-ffffff),0.1)] flex items-center justify-center ${isBgMusicPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
          <div className="absolute inset-1 rounded-full border border-[color:rgba(var(--warna-rgb-ffffff),0.05)]" />
          <div className="absolute inset-2 rounded-full border border-[color:rgba(var(--warna-rgb-ffffff),0.05)]" />
          <div className="absolute inset-3 rounded-full border border-[color:rgba(var(--warna-rgb-ffffff),0.05)]" />
          <div className="absolute inset-4 rounded-full border border-[color:rgba(var(--warna-rgb-ffffff),0.05)]" />
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[color:var(--warna-c98e4b)] to-[color:var(--warna-7a2021)] border-2 border-[color:var(--warna-170e09)] flex flex-col items-center justify-center shadow-inner overflow-hidden">
            <span className="text-[6px] sm:text-[7px] font-black text-[color:var(--warna-170e09)] tracking-widest leading-none">JAWA</span>
            <div className="w-1.5 h-1.5 rounded-full bg-[color:var(--warna-170e09)] mt-0.5" />
          </div>
        </div>
        <div className={`absolute -bottom-2 -right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-2 border-[color:var(--warna-170e09)] shadow-lg transition-all duration-300 ${isBgMusicPlaying ? 'bg-[color:var(--warna-dfb47b)] text-[color:var(--warna-170e09)]' : 'bg-[color:var(--warna-5c371e)] text-[color:var(--warna-eed6b3)] group-hover:bg-[color:var(--warna-dfb47b)] group-hover:text-[color:var(--warna-170e09)]'}`}>
          {isBgMusicPlaying ? <Pause className="w-3 h-3 sm:w-4 sm:h-4 fill-current" /> : <Play className="w-3 h-3 sm:w-4 sm:h-4 fill-current ml-0.5" />}
        </div>
      </button>
    </div>
  );
}
import React from 'react';
import { Play, Pause } from 'lucide-react';

export default function VinylWidget({ isBgMusicPlaying, toggleBgMusic }: { isBgMusicPlaying: boolean, toggleBgMusic: () => void }) {
  return (
    <div className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-50">
      <button onClick={toggleBgMusic} className="group relative flex items-center justify-center p-0.5 sm:p-1 rounded-full bg-[#170E09] border-2 sm:border-4 border-[#3B2314] shadow-[0_10px_30px_rgba(0,0,0,0.8)] transition-all duration-300 hover:scale-105 active:scale-95" title={isBgMusicPlaying ? 'Matikan Musik' : 'Putar Musik'}>
        <div className={`relative w-10 h-10 sm:w-24 sm:h-24 rounded-full bg-[conic-gradient(from_0deg,#111_0deg,#111_10deg,#222_20deg,#111_30deg)] shadow-[inset_0_0_10px_rgba(255,255,255,0.1)] flex items-center justify-center ${isBgMusicPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
          <div className="absolute inset-1 rounded-full border border-white/5" />
          <div className="absolute inset-2 rounded-full border border-white/5" />
          <div className="absolute inset-3 rounded-full border border-white/5" />
          <div className="absolute inset-4 rounded-full border border-white/5" />
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#C98E4B] to-[#7A2021] border-2 border-[#170E09] flex flex-col items-center justify-center shadow-inner overflow-hidden">
            <span className="text-[6px] sm:text-[7px] font-black text-[#170E09] tracking-widest leading-none">JAWA</span>
            <div className="w-1.5 h-1.5 rounded-full bg-[#170E09] mt-0.5" />
          </div>
        </div>
        <div className={`absolute -bottom-2 -right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-2 border-[#170E09] shadow-lg transition-all duration-300 ${isBgMusicPlaying ? 'bg-[#DFB47B] text-[#170E09]' : 'bg-[#5C371E] text-[#EED6B3] group-hover:bg-[#DFB47B] group-hover:text-[#170E09]'}`}>
          {isBgMusicPlaying ? <Pause className="w-3 h-3 sm:w-4 sm:h-4 fill-current" /> : <Play className="w-3 h-3 sm:w-4 sm:h-4 fill-current ml-0.5" />}
        </div>
      </button>
    </div>
  );
}
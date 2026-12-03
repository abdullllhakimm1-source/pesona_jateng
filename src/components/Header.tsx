import React from 'react';
import { Volume2, VolumeX, Compass } from 'lucide-react';
import { BatikPatternBackground } from '../ornaments';

export default function Header({ activeNav, setActiveNav, isMuted, setIsMuted, setIsItineraryOpen, itineraryLength, isPlaying }: any) {
  return (
    <header className="relative sticky top-0 z-40 overflow-hidden border-b border-[#C98E4B]/30 bg-[#24160E]/90 text-[#F7ECDA] shadow-[0_12px_36px_rgba(0,0,0,0.3)] backdrop-blur-xl">
      <BatikPatternBackground variant="truntum" className="absolute inset-0 z-0 opacity-[0.18]" />
      <div className="mobile-tight-header relative z-10 max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-14 sm:h-20 flex items-center justify-between gap-1.5 sm:gap-4">
        <a href="#beranda" onClick={() => setActiveNav('beranda')} className="flex items-center gap-2 sm:gap-3 group min-w-0">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#F2D49C] via-[#A86D38] to-[#5C371E] p-0.5 shadow-[0_0_18px_rgba(201,142,75,0.2)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 shrink-0">
            <img src="/javanese-heritage-temple-emblem.png" alt="" aria-hidden="true" className="w-full h-full object-contain rounded-[10px]" />
          </div>
          <div className="min-w-0 hidden min-[430px]:block">
            <span className="font-serif text-sm sm:text-xl font-bold tracking-wide text-[#EED6B3] block leading-tight max-w-[112px] truncate sm:max-w-none">Pesona Jawa Tengah</span>
            <span className="mobile-hide-brand-subtitle text-[11px] text-[#C98E4B] font-medium mt-1 block">ꦥꦼꦱꦺꦴꦤꦗꦮꦠꦼꦔꦃ</span>
          </div>
        </a>

        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1 rounded-full border border-[#C98E4B]/25 bg-[#170E09]/45 p-1.5 text-sm font-medium shadow-inner">
          {[
            { id: 'beranda', label: 'Beranda' },
            { id: 'batik', label: 'Batik' },
            { id: 'gamelan', label: 'Gamelan', live: isPlaying },
            { id: 'kuliner', label: 'Kuliner' },
            { id: 'wisata', label: 'Wisata' },
          ].map((item: any) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setActiveNav(item.id)} aria-current={activeNav === item.id ? 'page' : undefined} className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 transition-all ${activeNav === item.id ? 'bg-[#C98E4B]/20 font-bold text-[#F2D49C] shadow-[inset_0_0_0_1px_rgba(223,180,123,0.18)]' : 'text-[#EED6B3]/85 hover:bg-white/5 hover:text-[#F2D49C]'}`}>
              <span>{item.label}</span>
              {item.live && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 ring-2 ring-emerald-400/20" />}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <button onClick={() => setIsMuted(!isMuted)} aria-label={isMuted ? 'Nyalakan Audio Gamelan' : 'Bisukan Audio Gamelan'} className="grid h-10 w-10 place-items-center rounded-full border border-[#C98E4B]/35 bg-[#3B2314]/80 text-[#EED6B3] transition-all hover:border-[#DFB47B]/70 hover:bg-[#5C371E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFB47B] cursor-pointer" title={isMuted ? 'Nyalakan Audio Gamelan' : 'Bisukan Audio Gamelan'}>
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-[#DFB47B]" />}
          </button>

          <button onClick={() => setIsItineraryOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-[#EED6B3]/25 bg-gradient-to-r from-[#DFB47B] to-[#A86D38] px-3.5 py-2.5 text-xs font-bold text-[#170E09] shadow-[0_5px_18px_rgba(0,0,0,0.22)] transition-all hover:from-[#F2D49C] hover:to-[#C98E4B] hover:shadow-[0_7px_22px_rgba(0,0,0,0.3)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFB47B] sm:px-4 sm:text-sm cursor-pointer">
            <Compass className="w-4 h-4" />
            <span className="hidden sm:inline">Rencana Wisata</span>
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[#24160E] px-1.5 text-xs font-extrabold text-[#F2D49C]">{itineraryLength}</span>
          </button>
        </div>
      </div>

      <nav aria-label="Navigasi mobile" className="relative z-10 lg:hidden grid grid-cols-5 gap-1 border-t border-[#C98E4B]/20 bg-[#170E09]/55 px-2 py-2 text-[11px]">
        {[
          { id: 'beranda', label: 'Beranda' },
          { id: 'batik', label: 'Batik' },
          { id: 'gamelan', label: 'Gamelan' },
          { id: 'kuliner', label: 'Kuliner' },
          { id: 'wisata', label: 'Wisata' },
        ].map((nav: any) => (
          <a key={nav.id} href={`#${nav.id}`} onClick={() => setActiveNav(nav.id)} aria-current={activeNav === nav.id ? 'page' : undefined} className={`min-w-0 text-center rounded-full border px-1 py-2 font-semibold transition-colors ${activeNav === nav.id ? 'border-[#DFB47B]/50 bg-[#C98E4B] text-[#170E09] shadow-sm' : 'border-[#C98E4B]/20 bg-[#3B2314]/65 text-[#EED6B3] hover:border-[#DFB47B]/50 hover:text-[#F2D49C]'}`}>
            {nav.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
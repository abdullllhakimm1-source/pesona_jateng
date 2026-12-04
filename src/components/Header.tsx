import React from 'react';
import { Volume2, VolumeX, Compass } from 'lucide-react';
import { BatikPatternBackground } from '../ornaments';

export default function Header({ activeNav, setActiveNav, isMuted, setIsMuted, setIsItineraryOpen, itineraryLength, isPlaying }: any) {
  return (
    <header className="relative sticky top-0 z-40 overflow-hidden border-b border-[color:rgba(var(--warna-rgb-c98e4b),0.3)] bg-[color:rgba(var(--warna-rgb-24160e),0.9)] text-[color:var(--warna-f7ecda)] shadow-[0_12px_36px_rgba(var(--warna-rgb-000000),0.3)] backdrop-blur-xl">
      <BatikPatternBackground variant="truntum" className="absolute inset-0 z-0 opacity-[0.18]" />
      <div className="mobile-tight-header relative z-10 max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-14 sm:h-20 flex items-center justify-between gap-1.5 sm:gap-4">
        <a href="#beranda" onClick={() => setActiveNav('beranda')} className="flex items-center gap-2 sm:gap-3 group min-w-0">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[color:var(--warna-f2d49c)] via-[color:var(--warna-a86d38)] to-[color:var(--warna-5c371e)] p-0.5 shadow-[0_0_18px_rgba(var(--warna-rgb-c98e4b),0.2)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 shrink-0">
            <img src="/javanese-heritage-temple-emblem.png" alt="" aria-hidden="true" className="w-full h-full object-contain rounded-[10px]" />
          </div>
          <div className="min-w-0 hidden min-[430px]:block">
            <span className="font-serif text-sm sm:text-xl font-bold tracking-wide text-[color:var(--warna-eed6b3)] block leading-tight max-w-[112px] truncate sm:max-w-none">Pesona Jawa Tengah</span>
            <span className="mobile-hide-brand-subtitle text-[11px] text-[color:var(--warna-c98e4b)] font-medium mt-1 block">ꦥꦼꦱꦺꦴꦤꦗꦮꦠꦼꦔꦃ</span>
          </div>
        </a>

        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1 rounded-full border border-[color:rgba(var(--warna-rgb-c98e4b),0.25)] bg-[color:rgba(var(--warna-rgb-170e09),0.45)] p-1.5 text-sm font-medium shadow-inner">
          {[
            { id: 'beranda', label: 'Beranda' },
            { id: 'batik', label: 'Batik' },
            { id: 'gamelan', label: 'Gamelan', live: isPlaying },
            { id: 'kuliner', label: 'Kuliner' },
            { id: 'wisata', label: 'Wisata' },
          ].map((item: any) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setActiveNav(item.id)} aria-current={activeNav === item.id ? 'page' : undefined} className={`relative flex items-center gap-2 rounded-full px-4 py-2.5 transition-all ${activeNav === item.id ? 'bg-[color:rgba(var(--warna-rgb-c98e4b),0.2)] font-bold text-[color:var(--warna-f2d49c)] shadow-[inset_0_0_0_1px_rgba(var(--warna-rgb-dfb47b),0.18)]' : 'text-[color:rgba(var(--warna-rgb-eed6b3),0.85)] hover:bg-[color:rgba(var(--warna-rgb-ffffff),0.05)] hover:text-[color:var(--warna-f2d49c)]'}`}>
              <span>{item.label}</span>
              {item.live && <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--warna-34d399)] ring-2 ring-[color:rgba(var(--warna-rgb-34d399),0.2)]" />}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <button onClick={() => setIsMuted(!isMuted)} aria-label={isMuted ? 'Nyalakan Audio Gamelan' : 'Bisukan Audio Gamelan'} className="grid h-10 w-10 place-items-center rounded-full border border-[color:rgba(var(--warna-rgb-c98e4b),0.35)] bg-[color:rgba(var(--warna-rgb-3b2314),0.8)] text-[color:var(--warna-eed6b3)] transition-all hover:border-[color:rgba(var(--warna-rgb-dfb47b),0.7)] hover:bg-[color:var(--warna-5c371e)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--warna-dfb47b)] cursor-pointer" title={isMuted ? 'Nyalakan Audio Gamelan' : 'Bisukan Audio Gamelan'}>
            {isMuted ? <VolumeX className="w-4 h-4 text-[color:var(--warna-fb7185)]" /> : <Volume2 className="w-4 h-4 text-[color:var(--warna-dfb47b)]" />}
          </button>

          <button onClick={() => setIsItineraryOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-[color:rgba(var(--warna-rgb-eed6b3),0.25)] bg-gradient-to-r from-[color:var(--warna-dfb47b)] to-[color:var(--warna-a86d38)] px-3.5 py-2.5 text-xs font-bold text-[color:var(--warna-170e09)] shadow-[0_5px_18px_rgba(var(--warna-rgb-000000),0.22)] transition-all hover:from-[color:var(--warna-f2d49c)] hover:to-[color:var(--warna-c98e4b)] hover:shadow-[0_7px_22px_rgba(var(--warna-rgb-000000),0.3)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--warna-dfb47b)] sm:px-4 sm:text-sm cursor-pointer">
            <Compass className="w-4 h-4" />
            <span className="hidden sm:inline">Rencana Wisata</span>
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[color:var(--warna-24160e)] px-1.5 text-xs font-extrabold text-[color:var(--warna-f2d49c)]">{itineraryLength}</span>
          </button>
        </div>
      </div>

      <nav aria-label="Navigasi mobile" className="relative z-10 lg:hidden grid grid-cols-5 gap-1 border-t border-[color:rgba(var(--warna-rgb-c98e4b),0.2)] bg-[color:rgba(var(--warna-rgb-170e09),0.55)] px-2 py-2 text-[11px]">
        {[
          { id: 'beranda', label: 'Beranda' },
          { id: 'batik', label: 'Batik' },
          { id: 'gamelan', label: 'Gamelan' },
          { id: 'kuliner', label: 'Kuliner' },
          { id: 'wisata', label: 'Wisata' },
        ].map((nav: any) => (
          <a key={nav.id} href={`#${nav.id}`} onClick={() => setActiveNav(nav.id)} aria-current={activeNav === nav.id ? 'page' : undefined} className={`min-w-0 text-center rounded-full border px-1 py-2 font-semibold transition-colors ${activeNav === nav.id ? 'border-[color:rgba(var(--warna-rgb-dfb47b),0.5)] bg-[color:var(--warna-c98e4b)] text-[color:var(--warna-170e09)] shadow-sm' : 'border-[color:rgba(var(--warna-rgb-c98e4b),0.2)] bg-[color:rgba(var(--warna-rgb-3b2314),0.65)] text-[color:var(--warna-eed6b3)] hover:border-[color:rgba(var(--warna-rgb-dfb47b),0.5)] hover:text-[color:var(--warna-f2d49c)]'}`}>
            {nav.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
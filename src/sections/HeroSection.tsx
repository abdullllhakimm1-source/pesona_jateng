import React from 'react';
import { Music, Award, Sparkles } from 'lucide-react';
import { BatikPatternBackground } from '../ornaments';

export default function HeroSection() {
  return (
    <section id="beranda" className="relative z-10 bg-[#1A0E08] text-[#FCF8F2] overflow-hidden pt-10 pb-14 sm:pt-20 sm:pb-28 border-b-4 border-[#C98E4B]">
      <img src="/beranda-background.jpg" alt="" aria-hidden="true" draggable={false} className="hero-backdrop absolute inset-0 z-0 h-full w-full object-cover object-[center_45%] pointer-events-none select-none" />
      <div className="absolute inset-0 z-[1] pointer-events-none" style={{ backgroundImage: 'linear-gradient(90deg, rgba(20,10,6,0.72) 0%, rgba(32,16,10,0.48) 48%, rgba(24,12,8,0.12) 100%), linear-gradient(0deg, rgba(20,10,6,0.5) 0%, transparent 62%)' }} />
      <BatikPatternBackground variant="kawung" className="absolute inset-0 z-[2] opacity-25 [mask-image:radial-gradient(ellipse_at_70%_30%,black_0%,transparent_70%)]" />
      <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_80%_45%,rgba(201,142,75,0.20),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(122,32,33,0.28),transparent_55%)] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 z-[4] h-28 bg-gradient-to-t from-[#1A0E08]/90 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#3B2314]/90 border border-[#C98E4B]/50 text-[#DFB47B] text-xs sm:text-sm font-semibold mb-6 shadow-md">
            <Sparkles className="w-4 h-4 text-[#DFB47B]" />
            <span>Jantung Budaya Nusantara</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15] mb-5">
            Pesona Budaya
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#EED6B3] via-[#DFB47B] to-[#C98E4B]">Jawa Tengah</span>
          </h1>
          <p className="text-base sm:text-lg text-[#EED6B3]/90 leading-relaxed mb-8 max-w-xl">Mainkan gamelan, pelajari makna batik, cicipi kuliner legendaris, dan rencanakan perjalanan wisata Anda.</p>
          <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a href="#gamelan" className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#DFB47B] to-[#C98E4B] hover:from-[#EED6B3] hover:to-[#DFB47B] text-[#170E09] font-bold text-sm sm:text-base shadow-xl transition-all transform hover:-translate-y-0.5">
              <Music className="w-5 h-5" /><span>Mainkan Studio Gamelan</span>
            </a>
            <a href="#batik" className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#3B2314]/90 hover:bg-[#5C371E] text-[#F7ECDA] border border-[#C98E4B]/45 font-semibold text-sm sm:text-base transition-all">
              <Award className="w-4 h-4 text-[#DFB47B]" /><span>Eksplorasi Batik</span>
            </a>
          </div>
          <div className="mt-12 pt-8 border-t border-[#C98E4B]/25 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { val: '35', label: 'Kabupaten & kota' },
              { val: '2 Laras', label: 'Pelog & Slendro' },
              { val: '9 Sajian', label: 'Kuliner khas' },
              { val: '8 Ikon', label: 'Destinasi wisata' },
            ].map((stat: any, idx: number) => (
              <div key={idx} className="border-l-2 border-[#C98E4B]/40 pl-4">
                <div className="font-serif text-2xl font-bold text-[#DFB47B]">{stat.val}</div>
                <div className="text-xs text-[#EED6B3]/80 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
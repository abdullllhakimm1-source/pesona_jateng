import React from 'react';
import { Sparkles } from 'lucide-react';
import { BatikPatternBackground } from '../ornaments';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#24160E] text-[#EED6B3] pt-14 pb-10 border-t-4 border-[#C98E4B] overflow-hidden">
      <BatikPatternBackground variant="kawung" className="absolute inset-0 opacity-60" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-[#5C371E]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#C98E4B]/20 border border-[#DFB47B]/50 flex items-center justify-center text-[#DFB47B]"><Sparkles className="w-5 h-5" /></div>
              <span className="font-serif text-xl font-bold text-[#FCF8F2]">Pesona Jawa Tengah</span>
            </div>
            <p className="text-sm text-[#EED6B3]/80 leading-relaxed">Portal interaktif budaya dan wisata Jawa Tengah.</p>
          </div>
          <div>
            <h4 className="font-serif font-bold text-[#FCF8F2] mb-4">Jelajah Budaya</h4>
            <ul className="space-y-2.5 text-sm text-[#EED6B3]/85">
              <li><a href="#batik" className="hover:text-[#DFB47B] transition-colors">Filosofi Batik</a></li>
              <li><a href="#gamelan" className="hover:text-[#DFB47B] transition-colors">Studio Gamelan</a></li>
              <li><a href="#kuliner" className="hover:text-[#DFB47B] transition-colors">Kuliner Khas</a></li>
              <li><a href="#wisata" className="hover:text-[#DFB47B] transition-colors">Destinasi Wisata</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif font-bold text-[#FCF8F2] mb-4">Falsafah Jawa</h4>
            <blockquote className="p-4 rounded-2xl bg-[#170E09]/85 border border-[#C98E4B]/40 italic font-serif text-[#F7ECDA] text-sm">
              &ldquo;Memayu Hayuning Bawana, Ambrasta dur Hangkara&rdquo;
              <span className="block not-italic font-sans text-xs text-[#DFB47B] mt-1.5">— Memperindah keindahan dunia dan menjaga keselarasan kehidupan.</span>
            </blockquote>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#C98E4B] gap-3">
          <p>© 2026 Pesona Jawa Tengah</p>
        </div>
      </div>
    </footer>
  );
}
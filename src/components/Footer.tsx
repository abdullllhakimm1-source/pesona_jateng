import React from 'react';
import { Sparkles } from 'lucide-react';
import { BatikPatternBackground } from '../ornaments';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[color:var(--warna-24160e)] text-[color:var(--warna-eed6b3)] pt-14 pb-10 border-t-4 border-[color:var(--warna-c98e4b)] overflow-hidden">
      <BatikPatternBackground variant="kawung" className="absolute inset-0 opacity-60" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-[color:var(--warna-5c371e)]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[color:rgba(var(--warna-rgb-c98e4b),0.2)] border border-[color:rgba(var(--warna-rgb-dfb47b),0.5)] flex items-center justify-center text-[color:var(--warna-dfb47b)]"><Sparkles className="w-5 h-5" /></div>
              <span className="font-serif text-xl font-bold text-[color:var(--warna-fcf8f2)]">Pesona Jawa Tengah</span>
            </div>
            <p className="text-sm text-[color:rgba(var(--warna-rgb-eed6b3),0.8)] leading-relaxed">Portal interaktif budaya dan wisata Jawa Tengah.</p>
          </div>
          <div>
            <h4 className="font-serif font-bold text-[color:var(--warna-fcf8f2)] mb-4">Jelajah Budaya</h4>
            <ul className="space-y-2.5 text-sm text-[color:rgba(var(--warna-rgb-eed6b3),0.85)]">
              <li><a href="#batik" className="hover:text-[color:var(--warna-dfb47b)] transition-colors">Filosofi Batik</a></li>
              <li><a href="#gamelan" className="hover:text-[color:var(--warna-dfb47b)] transition-colors">Studio Gamelan</a></li>
              <li><a href="#kuliner" className="hover:text-[color:var(--warna-dfb47b)] transition-colors">Kuliner Khas</a></li>
              <li><a href="#wisata" className="hover:text-[color:var(--warna-dfb47b)] transition-colors">Destinasi Wisata</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif font-bold text-[color:var(--warna-fcf8f2)] mb-4">Falsafah Jawa</h4>
            <blockquote className="p-4 rounded-2xl bg-[color:rgba(var(--warna-rgb-170e09),0.85)] border border-[color:rgba(var(--warna-rgb-c98e4b),0.4)] italic font-serif text-[color:var(--warna-f7ecda)] text-sm">
              &ldquo;Memayu Hayuning Bawana, Ambrasta dur Hangkara&rdquo;
              <span className="block not-italic font-sans text-xs text-[color:var(--warna-dfb47b)] mt-1.5">— Memperindah keindahan dunia dan menjaga keselarasan kehidupan.</span>
            </blockquote>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[color:var(--warna-c98e4b)] gap-3">
          <p>© 2026 Pesona Jawa Tengah</p>
        </div>
      </div>
    </footer>
  );
}
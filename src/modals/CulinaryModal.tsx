import React from 'react';
import { X, Sparkles, Flame, MapPin } from 'lucide-react';
import { BatikBorderStrip } from '../ornaments';

export default function CulinaryModal({ selectedCulinary, setSelectedCulinary }: any) {
  return (
    <div onClick={() => setSelectedCulinary(null)} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[color:rgba(var(--warna-rgb-170e09),0.8)] backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="bg-[color:var(--warna-f6ecda)] border border-[color:var(--warna-c98e4b)] rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[90dvh] overflow-y-auto shadow-2xl">
        <BatikBorderStrip />
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[color:var(--warna-24160e)] text-[color:var(--warna-dfb47b)] text-xs font-bold mb-2">{selectedCulinary.city} • {selectedCulinary.category}</span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[color:var(--warna-24160e)]">{selectedCulinary.name}</h3>
              <span className="text-xs text-[color:var(--warna-82502b)] font-semibold">{selectedCulinary.javanese}</span>
            </div>
            <button onClick={() => setSelectedCulinary(null)} className="p-2 rounded-xl bg-[color:var(--warna-eed6b3)] hover:bg-[color:var(--warna-c98e4b)] text-[color:var(--warna-24160e)] transition-colors cursor-pointer"><X className="w-5 h-5" /></button>
          </div>
          <p className="text-sm text-[color:var(--warna-3b2314)] leading-relaxed mb-5 pb-5 border-b border-[color:var(--warna-eed6b3)]">{selectedCulinary.history}</p>
          <div className="space-y-5">
            <div>
              <h4 className="font-serif font-bold text-[color:var(--warna-24160e)] text-base mb-2.5 flex items-center gap-2"><Sparkles className="w-4 h-4 text-[color:var(--warna-82502b)]" /><span>Bahan &amp; Rempah Utama</span></h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[color:var(--warna-24160e)]">
                {selectedCulinary.ingredients.map((ing: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-2 bg-[color:var(--warna-fbf4e6)] px-3.5 py-2.5 rounded-xl border border-[color:rgba(var(--warna-rgb-c98e4b),0.4)]"><span className="w-2 h-2 rounded-full bg-[color:var(--warna-82502b)] shrink-0" /><span>{ing}</span></li>
                ))}
              </ul>
            </div>
            <div className="bg-[color:var(--warna-f7ecda)] p-4 rounded-2xl border border-[color:rgba(var(--warna-rgb-c98e4b),0.5)]">
              <h4 className="font-serif font-bold text-[color:var(--warna-24160e)] text-sm mb-1.5 flex items-center gap-2"><Flame className="w-4 h-4 text-[color:var(--warna-7a2021)]" /><span>Ringkasan Cara Penyajian</span></h4>
              <p className="text-xs sm:text-sm text-[color:var(--warna-3b2314)] leading-relaxed">{selectedCulinary.steps}</p>
            </div>
            <div className="bg-[color:var(--warna-24160e)] text-[color:var(--warna-fcf8f2)] p-4 rounded-2xl border border-[color:var(--warna-c98e4b)] flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[color:var(--warna-dfb47b)] shrink-0" />
              <div className="text-xs sm:text-sm"><span className="text-[color:var(--warna-dfb47b)] font-bold block">Rekomendasi Tempat Legendaris:</span><span>{selectedCulinary.legendarySpot}</span></div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button onClick={() => setSelectedCulinary(null)} className="px-6 py-2.5 rounded-xl bg-[color:var(--warna-24160e)] hover:bg-[color:var(--warna-3b2314)] text-[color:var(--warna-dfb47b)] text-sm font-bold cursor-pointer">Tutup Detail</button>
          </div>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { X, Sparkles, Flame, MapPin } from 'lucide-react';
import { BatikBorderStrip } from '../ornaments';

export default function CulinaryModal({ selectedCulinary, setSelectedCulinary }: any) {
  return (
    <div onClick={() => setSelectedCulinary(null)} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#170E09]/80 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="bg-[#F6ECDA] border border-[#C98E4B] rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[90dvh] overflow-y-auto shadow-2xl">
        <BatikBorderStrip />
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#24160E] text-[#DFB47B] text-xs font-bold mb-2">{selectedCulinary.city} • {selectedCulinary.category}</span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#24160E]">{selectedCulinary.name}</h3>
              <span className="text-xs text-[#82502B] font-semibold">{selectedCulinary.javanese}</span>
            </div>
            <button onClick={() => setSelectedCulinary(null)} className="p-2 rounded-xl bg-[#EED6B3] hover:bg-[#C98E4B] text-[#24160E] transition-colors cursor-pointer"><X className="w-5 h-5" /></button>
          </div>
          <p className="text-sm text-[#3B2314] leading-relaxed mb-5 pb-5 border-b border-[#EED6B3]">{selectedCulinary.history}</p>
          <div className="space-y-5">
            <div>
              <h4 className="font-serif font-bold text-[#24160E] text-base mb-2.5 flex items-center gap-2"><Sparkles className="w-4 h-4 text-[#82502B]" /><span>Bahan &amp; Rempah Utama</span></h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#24160E]">
                {selectedCulinary.ingredients.map((ing: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-2 bg-[#FBF4E6] px-3.5 py-2.5 rounded-xl border border-[#C98E4B]/40"><span className="w-2 h-2 rounded-full bg-[#82502B] shrink-0" /><span>{ing}</span></li>
                ))}
              </ul>
            </div>
            <div className="bg-[#F7ECDA] p-4 rounded-2xl border border-[#C98E4B]/50">
              <h4 className="font-serif font-bold text-[#24160E] text-sm mb-1.5 flex items-center gap-2"><Flame className="w-4 h-4 text-[#7A2021]" /><span>Ringkasan Cara Penyajian</span></h4>
              <p className="text-xs sm:text-sm text-[#3B2314] leading-relaxed">{selectedCulinary.steps}</p>
            </div>
            <div className="bg-[#24160E] text-[#FCF8F2] p-4 rounded-2xl border border-[#C98E4B] flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#DFB47B] shrink-0" />
              <div className="text-xs sm:text-sm"><span className="text-[#DFB47B] font-bold block">Rekomendasi Tempat Legendaris:</span><span>{selectedCulinary.legendarySpot}</span></div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button onClick={() => setSelectedCulinary(null)} className="px-6 py-2.5 rounded-xl bg-[#24160E] hover:bg-[#3B2314] text-[#DFB47B] text-sm font-bold cursor-pointer">Tutup Detail</button>
          </div>
        </div>
      </div>
    </div>
  );
}
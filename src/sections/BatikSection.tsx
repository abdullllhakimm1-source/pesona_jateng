import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BATIK_MOTIFS } from '../data';
import { BatikPatternBackground } from '../ornaments';

export default function BatikSection({ selectedBatikId, setSelectedBatikId, quizAnswer, setQuizAnswer, showToast }: any) {
  const selectedBatik = BATIK_MOTIFS.find((b: any) => b.id === selectedBatikId) || BATIK_MOTIFS[0];

  return (
    <section id="batik" className="reveal-on-scroll relative z-10 py-12 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* HEADER SECTION */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C98E4B]/10 border border-[#C98E4B]/30 text-[#82502B] text-xs font-bold mb-4">
          <Sparkles className="w-4 h-4" />
          <span>Warisan Adiluhung</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#24160E] mb-4">
          Filosofi Motif Batik
        </h2>
        <p className="text-[#5C371E] text-sm sm:text-base leading-relaxed">
          Setiap goresan lilin dan motif bukan sekadar hiasan, melainkan doa dan cerminan jiwa masyarakat Jawa.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* KIRI: DAFTAR MOTIF (MENU) */}
        <div className="lg:col-span-4 grid grid-cols-1 gap-3 lg:flex lg:flex-col">
          {BATIK_MOTIFS.map((motif: any) => {
            const isSelected = motif.id === selectedBatikId;
            return (
              <button
                key={motif.id}
                onClick={() => setSelectedBatikId(motif.id)}
                className={`group relative overflow-hidden p-1 rounded-2xl border transition-all duration-500 text-left flex items-center gap-3 w-full ${
                  isSelected 
                    ? 'bg-gradient-to-r from-[#24160E] to-[#3B2314] border-[#DFB47B] shadow-[0_10px_30px_rgba(201,142,75,0.3)] scale-[1.02]' 
                    : 'bg-[#FBF4E6] hover:bg-[#F7ECDA] border-[#C98E4B]/40 hover:border-[#C98E4B]'
                }`}
              >
                {/* Gambar Kecil (Thumbnail) */}
                <div className="relative w-16 h-20 sm:w-28 sm:h-28 shrink-0 overflow-hidden rounded-xl">
                  <img 
                    src={motif.image} 
                    alt={motif.name} 
                    className={`w-full h-full object-cover transition-transform duration-700 ${isSelected ? 'scale-110' : 'group-hover:scale-110 grayscale-[0.3]'}`}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${isSelected ? 'from-[#170E09]/80' : 'from-[#170E09]/40'} to-transparent`} />
                </div>

                {/* Teks */}
                <div className="flex-1 min-w-0 py-2 pr-2 sm:pr-4">
                  <span className={`text-[10px] sm:text-[11px] font-semibold block mb-1 tracking-wider ${isSelected ? 'text-[#DFB47B]' : 'text-[#82502B]'}`}>
                    {motif.javanese}
                  </span>
                  <h3 className={`font-serif text-lg sm:text-xl font-bold leading-tight mb-1 ${isSelected ? 'text-[#FCF8F2]' : 'text-[#24160E]'}`}>
                    {motif.name}
                  </h3>
                  <p className={`text-[11px] sm:text-xs line-clamp-2 ${isSelected ? 'text-[#EED6B3]/80' : 'text-[#5C371E]'}`}>
                    {motif.meaning}
                  </p>
                </div>

                {/* Icon Panah */}
                <div className={`mr-4 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                  isSelected 
                    ? 'bg-[#DFB47B] text-[#170E09] border-[#DFB47B] rotate-0' 
                    : 'bg-transparent text-[#82502B] border-[#C98E4B]/40 -rotate-45 group-hover:rotate-0 group-hover:bg-[#C98E4B]/10'
                }`}>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>

        {/* KANAN: DETAIL MOTIF (HERO IMAGE) */}
        <div className="lg:col-span-8">
          <div className="relative bg-[#24160E] rounded-[2rem] border border-[#C98E4B]/60 shadow-2xl overflow-hidden group">
            
            {/* Background Pattern Halus */}
            <BatikPatternBackground variant={selectedBatik.patternType} className="absolute inset-0 opacity-20 mix-blend-overlay" />

            {/* Gambar Utama (Hero Image) */}
            <div className="relative h-64 sm:h-80 lg:h-[400px] w-full overflow-hidden">
              <img 
                key={selectedBatik.id} // Memaksa React me-render ulang gambar saat ganti motif
                src={selectedBatik.image} 
                alt={selectedBatik.name} 
                className="w-full h-full object-cover animate-[fadeIn_0.5s_ease-out] group-hover:scale-105 transition-transform duration-1000"
              />
              {/* Overlay Gradient agar Teks Terbaca */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#170E09] via-[#170E09]/60 to-transparent" />
              
              {/* Badge di Atas Gambar */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-4 py-1.5 rounded-full bg-[#7A2021]/90 backdrop-blur-md border border-white/20 text-white text-xs font-bold shadow-lg">
                  {selectedBatik.origin}
                </span>
                <span className="px-4 py-1.5 rounded-full bg-[#C98E4B]/90 backdrop-blur-md border border-white/20 text-[#170E09] text-xs font-bold shadow-lg">
                  {selectedBatik.meaning}
                </span>
              </div>
            </div>

            {/* Konten Detail */}
            <div className="relative p-6 sm:p-8 lg:p-10 -mt-20 z-10">
              <div className="flex items-end justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#FCF8F2] drop-shadow-md">
                    {selectedBatik.name}
                  </h3>
                  <span className="text-sm text-[#DFB47B] font-medium tracking-widest block mt-1">
                    {selectedBatik.javanese}
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#EED6B3]/95 leading-relaxed mb-6 drop-shadow">
                {selectedBatik.philosophy}
              </p>

              <div className="p-5 rounded-2xl bg-[#170E09]/90 backdrop-blur-md border border-[#C98E4B]/40 text-xs sm:text-sm text-[#EED6B3]/90 mb-8 shadow-inner">
                <strong className="text-[#DFB47B] block mb-1 uppercase tracking-wider text-[10px]">Filosofi Penggunaan:</strong>
                {selectedBatik.occasion}
              </div>

              {/* KUIS SECTION */}
              <div className="pt-6 border-t border-[#C98E4B]/30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-[#C98E4B]/20 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-[#DFB47B]" />
                  </div>
                  <p className="text-sm sm:text-base font-medium text-[#F7ECDA] leading-snug">
                    Kuis: Motif mana yang dipakai orang tua pengantin sebagai doa agar pasangan selalu dituntun?
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[{ id: 'parang', label: 'Parang Rusak' }, { id: 'truntum', label: 'Batik Truntum' }, { id: 'kawung', label: 'Batik Kawung' }].map((opt: any) => {
                    const isPicked = quizAnswer === opt.id;
                    const isRight = opt.id === 'truntum';
                    let btnStyle = 'bg-[#3B2314] hover:bg-[#5C371E] border-[#C98E4B]/40 text-[#F7ECDA]';
                    
                    if (isPicked) {
                      btnStyle = isRight 
                        ? 'bg-emerald-600 hover:bg-emerald-700 border-emerald-400 text-white font-bold ring-2 ring-emerald-400/50 shadow-[0_0_20px_rgba(52,211,153,0.4)]' 
                        : 'bg-rose-700 hover:bg-rose-800 border-rose-500 text-white ring-2 ring-rose-500/50';
                    }
                    
                    return (
                      <button 
                        key={opt.id} 
                        onClick={() => {
                          setQuizAnswer(opt.id);
                          if (opt.id === 'truntum') { 
                            setSelectedBatikId('truntum'); 
                            showToast('Tepat sekali! Batik Truntum melambangkan cinta kasih yang menuntun.'); 
                          } else { 
                            showToast('Belum tepat, coba perhatikan filosofi motif yang bermakna "menuntun"!'); 
                          }
                        }} 
                        className={`py-3 px-4 rounded-xl border text-sm transition-all duration-300 cursor-pointer ${btnStyle}`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
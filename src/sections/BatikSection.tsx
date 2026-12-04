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
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[color:rgba(var(--warna-rgb-c98e4b),0.1)] border border-[color:rgba(var(--warna-rgb-c98e4b),0.3)] text-[color:var(--warna-82502b)] text-xs font-bold mb-4">
          <Sparkles className="w-4 h-4" />
          <span>Warisan Adiluhung</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[color:var(--warna-24160e)] mb-4">
          Filosofi Motif Batik
        </h2>
        <p className="text-[color:var(--warna-5c371e)] text-sm sm:text-base leading-relaxed">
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
                    ? 'bg-gradient-to-r from-[color:var(--warna-24160e)] to-[color:var(--warna-3b2314)] border-[color:var(--warna-dfb47b)] shadow-[0_10px_30px_rgba(var(--warna-rgb-c98e4b),0.3)] scale-[1.02]' 
                    : 'bg-[color:var(--warna-fbf4e6)] hover:bg-[color:var(--warna-f7ecda)] border-[color:rgba(var(--warna-rgb-c98e4b),0.4)] hover:border-[color:var(--warna-c98e4b)]'
                }`}
              >
                {/* Gambar Kecil (Thumbnail) */}
                <div className="relative w-16 h-20 sm:w-28 sm:h-28 shrink-0 overflow-hidden rounded-xl">
                  <img 
                    src={motif.image} 
                    alt={motif.name} 
                    className={`w-full h-full object-cover transition-transform duration-700 ${isSelected ? 'scale-110' : 'group-hover:scale-110 grayscale-[0.3]'}`}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${isSelected ? 'from-[color:rgba(var(--warna-rgb-170e09),0.8)]' : 'from-[color:rgba(var(--warna-rgb-170e09),0.4)]'} to-transparent`} />
                </div>

                {/* Teks */}
                <div className="flex-1 min-w-0 py-2 pr-2 sm:pr-4">
                  <span className={`text-[10px] sm:text-[11px] font-semibold block mb-1 tracking-wider ${isSelected ? 'text-[color:var(--warna-dfb47b)]' : 'text-[color:var(--warna-82502b)]'}`}>
                    {motif.javanese}
                  </span>
                  <h3 className={`font-serif text-lg sm:text-xl font-bold leading-tight mb-1 ${isSelected ? 'text-[color:var(--warna-fcf8f2)]' : 'text-[color:var(--warna-24160e)]'}`}>
                    {motif.name}
                  </h3>
                  <p className={`text-[11px] sm:text-xs line-clamp-2 ${isSelected ? 'text-[color:rgba(var(--warna-rgb-eed6b3),0.8)]' : 'text-[color:var(--warna-5c371e)]'}`}>
                    {motif.meaning}
                  </p>
                </div>

                {/* Icon Panah */}
                <div className={`mr-4 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                  isSelected 
                    ? 'bg-[color:var(--warna-dfb47b)] text-[color:var(--warna-170e09)] border-[color:var(--warna-dfb47b)] rotate-0' 
                    : 'bg-transparent text-[color:var(--warna-82502b)] border-[color:rgba(var(--warna-rgb-c98e4b),0.4)] -rotate-45 group-hover:rotate-0 group-hover:bg-[color:rgba(var(--warna-rgb-c98e4b),0.1)]'
                }`}>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>

        {/* KANAN: DETAIL MOTIF (HERO IMAGE) */}
        <div className="lg:col-span-8">
          <div className="relative bg-[color:var(--warna-24160e)] rounded-[2rem] border border-[color:rgba(var(--warna-rgb-c98e4b),0.6)] shadow-2xl overflow-hidden group">
            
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
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--warna-170e09)] via-[color:rgba(var(--warna-rgb-170e09),0.6)] to-transparent" />
              
              {/* Badge di Atas Gambar */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-4 py-1.5 rounded-full bg-[color:rgba(var(--warna-rgb-7a2021),0.9)] backdrop-blur-md border border-[color:rgba(var(--warna-rgb-ffffff),0.2)] text-[color:var(--warna-ffffff)] text-xs font-bold shadow-lg">
                  {selectedBatik.origin}
                </span>
                <span className="px-4 py-1.5 rounded-full bg-[color:rgba(var(--warna-rgb-c98e4b),0.9)] backdrop-blur-md border border-[color:rgba(var(--warna-rgb-ffffff),0.2)] text-[color:var(--warna-170e09)] text-xs font-bold shadow-lg">
                  {selectedBatik.meaning}
                </span>
              </div>
            </div>

            {/* Konten Detail */}
            <div className="relative p-6 sm:p-8 lg:p-10 -mt-20 z-10">
              <div className="flex items-end justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[color:var(--warna-fcf8f2)] drop-shadow-md">
                    {selectedBatik.name}
                  </h3>
                  <span className="text-sm text-[color:var(--warna-dfb47b)] font-medium tracking-widest block mt-1">
                    {selectedBatik.javanese}
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[color:rgba(var(--warna-rgb-eed6b3),0.95)] leading-relaxed mb-6 drop-shadow">
                {selectedBatik.philosophy}
              </p>

              <div className="p-5 rounded-2xl bg-[color:rgba(var(--warna-rgb-170e09),0.9)] backdrop-blur-md border border-[color:rgba(var(--warna-rgb-c98e4b),0.4)] text-xs sm:text-sm text-[color:rgba(var(--warna-rgb-eed6b3),0.9)] mb-8 shadow-inner">
                <strong className="text-[color:var(--warna-dfb47b)] block mb-1 uppercase tracking-wider text-[10px]">Filosofi Penggunaan:</strong>
                {selectedBatik.occasion}
              </div>

              {/* KUIS SECTION */}
              <div className="pt-6 border-t border-[color:rgba(var(--warna-rgb-c98e4b),0.3)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-[color:rgba(var(--warna-rgb-c98e4b),0.2)] flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-[color:var(--warna-dfb47b)]" />
                  </div>
                  <p className="text-sm sm:text-base font-medium text-[color:var(--warna-f7ecda)] leading-snug">
                    Kuis: Motif mana yang dipakai orang tua pengantin sebagai doa agar pasangan selalu dituntun?
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[{ id: 'parang', label: 'Parang Rusak' }, { id: 'truntum', label: 'Batik Truntum' }, { id: 'kawung', label: 'Batik Kawung' }].map((opt: any) => {
                    const isPicked = quizAnswer === opt.id;
                    const isRight = opt.id === 'truntum';
                    let btnStyle = 'bg-[color:var(--warna-3b2314)] hover:bg-[color:var(--warna-5c371e)] border-[color:rgba(var(--warna-rgb-c98e4b),0.4)] text-[color:var(--warna-f7ecda)]';
                    
                    if (isPicked) {
                      btnStyle = isRight 
                        ? 'bg-[color:var(--warna-059669)] hover:bg-[color:var(--warna-047857)] border-[color:var(--warna-34d399)] text-[color:var(--warna-ffffff)] font-bold ring-2 ring-[color:rgba(var(--warna-rgb-34d399),0.5)] shadow-[0_0_20px_rgba(var(--warna-rgb-34d399),0.4)]' 
                        : 'bg-[color:var(--warna-be123c)] hover:bg-[color:var(--warna-9f1239)] border-[color:var(--warna-f43f5e)] text-[color:var(--warna-ffffff)] ring-2 ring-[color:rgba(var(--warna-rgb-f43f5e),0.5)]';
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
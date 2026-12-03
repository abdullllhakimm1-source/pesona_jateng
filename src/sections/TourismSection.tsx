import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Clock, Ticket, Info, BookmarkPlus, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { TOURISM_DESTINATIONS } from '../data';

export default function TourismSection({ tourismCategory, setTourismCategory, itinerary, toggleItinerary, setSelectedTourismDetail }: any) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const filteredTourism = TOURISM_DESTINATIONS.filter((place: any) => tourismCategory === 'Semua' || place.category === tourismCategory);

  const updateCarouselButtons = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    setCanScrollLeft(carousel.scrollLeft > 8);
    setCanScrollRight(carousel.scrollLeft + carousel.clientWidth < carousel.scrollWidth - 8);
  };

  const scrollCarousel = (direction: number) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const card = carousel.querySelector<HTMLElement>('article');
    carousel.scrollBy({ left: (card ? card.offsetWidth + 16 : 280) * direction, behavior: 'smooth' });
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    carousel.scrollTo({ left: 0 });
    updateCarouselButtons();
  }, [tourismCategory]);

  return (
    <section id="wisata" className="reveal-on-scroll relative z-10 py-12 sm:py-28 bg-[#E8D6B8]/60 border-y border-[#C98E4B]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#24160E]">Destinasi Wisata Unggulan</h2>
            <p className="text-[#5C371E] text-sm sm:text-base mt-2 max-w-2xl">Pilih destinasi dan tambahkan ke <strong>Rencana Wisata</strong> untuk menghitung estimasi biaya tiket.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-wrap">
            {['Semua', 'Candi & Sejarah', 'Alam & Pegunungan', 'Budaya & Keraton', 'Pesisir & Bahari'].map((cat: string) => (
              <button key={cat} onClick={() => setTourismCategory(cat)} className={`px-2.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${tourismCategory === cat ? 'bg-[#24160E] text-[#DFB47B] border border-[#C98E4B] shadow-md' : 'bg-[#FBF4E6] hover:bg-[#EED6B3] text-[#3B2314] border border-[#C98E4B]/40'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="Wisata sebelumnya"
            onClick={() => scrollCarousel(-1)}
            disabled={!canScrollLeft}
            className="absolute left-2 top-24 z-20 grid h-10 w-10 place-items-center rounded-full border border-[#C98E4B]/70 bg-[#24160E]/95 text-[#F2D49C] shadow-lg transition-all md:hidden disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Wisata berikutnya"
            onClick={() => scrollCarousel(1)}
            disabled={!canScrollRight}
            className="absolute right-2 top-24 z-20 grid h-10 w-10 place-items-center rounded-full border border-[#C98E4B]/70 bg-[#24160E]/95 text-[#F2D49C] shadow-lg transition-all md:hidden disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div
            ref={carouselRef}
            onScroll={updateCarouselButtons}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-4 md:gap-6"
          >
          {filteredTourism.map((place: any) => {
            const isInItinerary = itinerary.some((i: any) => i.id === place.id);
            return (
              <article key={place.id} className="life-card min-w-[calc(100%-18px)] snap-center bg-[#FBF4E6] rounded-3xl border border-[#C98E4B]/50 overflow-hidden shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col justify-between md:min-w-0">
                <div>
                  <div className="relative h-48 overflow-hidden bg-[#24160E]">
                    <img src={place.image} alt={place.name} loading="lazy" onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://placehold.co/800x500/24160E/DFB47B?text=${encodeURIComponent(place.name)}`; }} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#170E09]/90 via-[#170E09]/25 to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#24160E]/90 text-[#DFB47B] border border-[#C98E4B]/40 text-[11px] font-bold">{place.category}</span>
                    {place.id === 'lawang-sewu' && (
                      <a
                        href="https://commons.wikimedia.org/wiki/File:Lawang_sewu_semarang.jpg"
                        target="_blank"
                        rel="noreferrer"
                        className="absolute top-3 right-3 rounded-full bg-[#170E09]/80 px-2 py-1 text-[9px] text-[#F7ECDA] backdrop-blur-sm"
                      >
                        Foto: Galuhranitiara · CC BY-SA 4.0
                      </a>
                    )}
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                      <div className="flex items-center gap-1 text-[11px] text-[#DFB47B] font-medium"><MapPin className="w-3 h-3 shrink-0" /><span className="truncate">{place.location}</span></div>
                      <h3 className="font-serif text-lg font-bold leading-snug mt-0.5">{place.name}</h3>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#5C371E] leading-relaxed line-clamp-3 mb-4">{place.description}</p>
                    <div className="space-y-1.5 pt-3 border-t border-[#EED6B3] text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#82502B] flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Buka:</span>
                        <span className="font-semibold text-[#24160E] text-right">{place.hours}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#82502B] flex items-center gap-1"><Ticket className="w-3.5 h-3.5" /> Tiket:</span>
                        <span className="font-bold text-[#7A2021] text-right">{place.ticketLabel}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-5 pb-5 space-y-2">
                  <button onClick={() => setSelectedTourismDetail(place)} className="w-full py-2 px-3 rounded-xl bg-[#F7ECDA] hover:bg-[#EED6B3] text-[#3B2314] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
                    <Info className="w-3.5 h-3.5" /><span>Lihat Detail</span>
                  </button>
                  <button onClick={() => toggleItinerary(place.id)} className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${isInItinerary ? 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm' : 'bg-[#24160E] hover:bg-[#3B2314] text-[#DFB47B]'}`}>
                    {isInItinerary ? <Check className="w-4 h-4" /> : <BookmarkPlus className="w-4 h-4" />}
                    <span>{isInItinerary ? 'Masuk Rencana' : '+ Rencana Wisata'}</span>
                  </button>
                </div>
              </article>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
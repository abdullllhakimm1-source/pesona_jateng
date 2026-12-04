import React, { useRef, useState } from 'react';
import { Utensils, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { CULINARY_ITEMS } from '../data';

export default function CulinarySection({ culinaryCategory, setCulinaryCategory, culinaryCity, setCulinaryCity, setSelectedCulinary }: any) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const filteredCulinary = CULINARY_ITEMS.filter((item: any) => {
    const matchCat = culinaryCategory === 'Semua' || item.category === culinaryCategory;
    const matchCity = culinaryCity === 'Semua' || item.city === culinaryCity;
    return matchCat && matchCity;
  });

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
    const distance = card ? card.offsetWidth + 16 : 280;
    carousel.scrollBy({ left: distance * direction, behavior: 'smooth' });
  };

  return (
    <section id="kuliner" className="reveal-on-scroll relative z-10 py-12 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[color:var(--warna-24160e)]">Kuliner Khas Jawa Tengah</h2>
          <p className="text-[color:var(--warna-5c371e)] text-sm sm:text-base mt-2 max-w-2xl">Pilih kategori atau kota untuk menemukan kuliner favorit Anda.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[color:var(--warna-5c371e)] mr-1">Kota Asal:</span>
          {['Semua', 'Semarang', 'Solo', 'Kudus', 'Banyumas', 'Magelang', 'Pekalongan'].map((city: string) => (
            <button key={city} onClick={() => setCulinaryCity(city)} className={`px-2.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${culinaryCity === city ? 'bg-[color:var(--warna-7a2021)] text-[color:var(--warna-fcf8f2)] shadow-sm' : 'bg-[color:var(--warna-fbf4e6)] hover:bg-[color:var(--warna-f7ecda)] text-[color:var(--warna-3b2314)] border border-[color:rgba(var(--warna-rgb-c98e4b),0.4)]'}`}>
              {city}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-8 sm:flex sm:flex-wrap">
        {['Semua', 'Makanan Berat', 'Jajanan & Manis', 'Minuman Hangat'].map((cat: string) => (
          <button key={cat} onClick={() => setCulinaryCategory(cat)} className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${culinaryCategory === cat ? 'bg-[color:var(--warna-24160e)] text-[color:var(--warna-dfb47b)] border border-[color:var(--warna-c98e4b)] shadow-md' : 'bg-[color:var(--warna-f7ecda)] hover:bg-[color:var(--warna-eed6b3)] text-[color:var(--warna-3b2314)] border border-[color:rgba(var(--warna-rgb-c98e4b),0.4)]'}`}>
            {cat}
          </button>
        ))}
      </div>

      {filteredCulinary.length === 0 ? (
        <div className="bg-[color:var(--warna-fbf4e6)] rounded-3xl border border-[color:rgba(var(--warna-rgb-c98e4b),0.5)] p-12 text-center">
          <Utensils className="w-10 h-10 text-[color:var(--warna-82502b)] mx-auto mb-3" />
          <h3 className="font-serif text-xl font-bold text-[color:var(--warna-24160e)]">Kombinasi Filter Belum Tersedia</h3>
          <p className="text-sm text-[color:var(--warna-5c371e)] mt-1 mb-4">Coba pilih "Semua" pada filter kategori atau kota untuk melihat seluruh daftar kuliner.</p>
          <button onClick={() => { setCulinaryCategory('Semua'); setCulinaryCity('Semua'); }} className="px-5 py-2.5 rounded-xl bg-[color:var(--warna-24160e)] text-[color:var(--warna-dfb47b)] text-xs font-bold cursor-pointer">Reset Filter Kuliner</button>
        </div>
      ) : (
        <div className="relative">
          <button
            type="button"
            aria-label="Kuliner sebelumnya"
            onClick={() => scrollCarousel(-1)}
            disabled={!canScrollLeft}
            className="absolute left-2 top-[260px] z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[color:rgba(var(--warna-rgb-c98e4b),0.7)] bg-[color:rgba(var(--warna-rgb-24160e),0.95)] text-[color:var(--warna-f2d49c)] shadow-lg transition-all sm:hidden disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Kuliner berikutnya"
            onClick={() => scrollCarousel(1)}
            disabled={!canScrollRight}
            className="absolute right-2 top-[260px] z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[color:rgba(var(--warna-rgb-c98e4b),0.7)] bg-[color:rgba(var(--warna-rgb-24160e),0.95)] text-[color:var(--warna-f2d49c)] shadow-lg transition-all sm:hidden disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div
            ref={carouselRef}
            onScroll={updateCarouselButtons}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3 sm:gap-6 lg:gap-8"
          >
          {filteredCulinary.map((item: any) => (
            <article key={item.id} className="life-card group min-w-[calc(100%-18px)] snap-center bg-[color:var(--warna-fbf4e6)] rounded-3xl border border-[color:rgba(var(--warna-rgb-c98e4b),0.5)] overflow-hidden shadow-md hover:-translate-y-1 hover:shadow-2xl hover:border-[color:var(--warna-82502b)] transition-all duration-300 flex flex-col justify-between sm:min-w-0">
              <div>
                <div className="relative h-52 overflow-hidden bg-[color:var(--warna-24160e)]">
                  <img src={item.image} alt={item.name} loading="lazy" onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://placehold.co/800x500/24160E/EED6B3?text=${encodeURIComponent(item.name)}`; }} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[color:rgba(var(--warna-rgb-170e09),0.85)] via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[color:rgba(var(--warna-rgb-24160e),0.9)] backdrop-blur-sm border border-[color:rgba(var(--warna-rgb-dfb47b),0.4)] text-[color:var(--warna-dfb47b)] text-xs font-bold">{item.city}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-[color:var(--warna-24160e)] group-hover:text-[color:var(--warna-82502b)] transition-colors mb-0.5">{item.name}</h3>
                  <span className="block text-xs text-[color:var(--warna-82502b)] mb-3">{item.javanese} · {item.category}</span>
                  <p className="text-xs sm:text-sm text-[color:var(--warna-5c371e)] leading-relaxed line-clamp-3 mb-4">{item.history}</p>
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[color:var(--warna-eed6b3)] text-[11px]">
                    <div><span className="text-[color:var(--warna-82502b)] block">Manis</span><div className="h-1.5 bg-[color:var(--warna-f7ecda)] rounded-full mt-1 overflow-hidden"><div className="h-full bg-[color:var(--warna-c98e4b)] rounded-full" style={{ width: `${(item.tasteProfile.manis / 5) * 100}%` }} /></div></div>
                    <div><span className="text-[color:var(--warna-82502b)] block">Gurih</span><div className="h-1.5 bg-[color:var(--warna-f7ecda)] rounded-full mt-1 overflow-hidden"><div className="h-full bg-[color:var(--warna-5c371e)] rounded-full" style={{ width: `${(item.tasteProfile.gurih / 5) * 100}%` }} /></div></div>
                    <div><span className="text-[color:var(--warna-82502b)] block">Pedas</span><div className="h-1.5 bg-[color:var(--warna-f7ecda)] rounded-full mt-1 overflow-hidden"><div className="h-full bg-[color:var(--warna-7a2021)] rounded-full" style={{ width: `${(item.tasteProfile.pedas / 5) * 100}%` }} /></div></div>
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6">
                <button onClick={() => setSelectedCulinary(item)} className="w-full py-3 px-4 rounded-xl bg-[color:var(--warna-f7ecda)] hover:bg-[color:var(--warna-24160e)] text-[color:var(--warna-24160e)] hover:text-[color:var(--warna-dfb47b)] border border-[color:rgba(var(--warna-rgb-c98e4b),0.5)] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer">
                  <BookOpen className="w-4 h-4" /><span>Lihat Detail</span>
                </button>
              </div>
            </article>
          ))}
        </div>
        </div>
      )}
    </section>
  );
}
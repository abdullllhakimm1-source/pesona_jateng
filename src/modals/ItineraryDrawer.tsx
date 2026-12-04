import React from 'react';
import { X, Compass, ChevronUp, ChevronDown, Trash2, Copy } from 'lucide-react';
import { BatikBorderStrip } from '../ornaments';
import { TOURISM_DESTINATIONS } from '../data';

export default function ItineraryDrawer({ isItineraryOpen, setIsItineraryOpen, itinerary, updateItineraryDay, moveItineraryItem, toggleItinerary, copyItineraryText, totalEstimatedTicket, setItinerary, showToast }: any) {
  if (!isItineraryOpen) return null;

  return (
    <div onClick={() => setIsItineraryOpen(false)} className="fixed inset-0 z-50 flex justify-end bg-[color:rgba(var(--warna-rgb-170e09),0.75)] backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="bg-[color:var(--warna-f6ecda)] w-full max-w-md h-full max-h-[100dvh] shadow-2xl border-l-2 border-[color:var(--warna-c98e4b)] flex flex-col justify-between">
        <div>
          <BatikBorderStrip />
          <div className="p-6 bg-[color:var(--warna-24160e)] text-[color:var(--warna-fcf8f2)] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div>
                <h3 className="font-serif text-xl font-bold">Rencana Wisata Saya</h3>
                <span className="text-xs text-[color:rgba(var(--warna-rgb-eed6b3),0.8)]">Atur urutan kunjungan &amp; hari perjalanan</span>
              </div>
            </div>
            <button onClick={() => setIsItineraryOpen(false)} className="p-2 rounded-xl bg-[color:var(--warna-3b2314)] hover:bg-[color:var(--warna-5c371e)] text-[color:var(--warna-eed6b3)] cursor-pointer"><X className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {itinerary.length === 0 ? (
            <div className="text-center py-14 px-4">
              <div className="w-14 h-14 rounded-2xl bg-[color:var(--warna-eed6b3)] text-[color:var(--warna-82502b)] flex items-center justify-center mx-auto mb-3"><Compass className="w-7 h-7" /></div>
              <h4 className="font-serif font-bold text-[color:var(--warna-24160e)] text-lg mb-1">Belum Ada Destinasi Terjadwal</h4>
              <p className="text-xs text-[color:var(--warna-5c371e)] leading-relaxed">Klik tombol &ldquo;+ Rencana Wisata&rdquo; pada destinasi yang ingin Anda kunjungi di Jawa Tengah.</p>
            </div>
          ) : (
            itinerary.map((entry: any, idx: number) => {
              const place = TOURISM_DESTINATIONS.find((p: any) => p.id === entry.id);
              if (!place) return null;
              return (
                <div key={entry.id} className="bg-[color:var(--warna-fbf4e6)] p-4 rounded-2xl border border-[color:rgba(var(--warna-rgb-c98e4b),0.5)] shadow-sm flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[color:var(--warna-24160e)] text-[color:var(--warna-dfb47b)]">#{idx + 1}</span>
                      <select value={entry.day} onChange={(e) => updateItineraryDay(entry.id, e.target.value)} className="text-xs font-bold bg-[color:var(--warna-f7ecda)] border border-[color:rgba(var(--warna-rgb-c98e4b),0.5)] rounded-lg px-2 py-0.5 text-[color:var(--warna-24160e)] cursor-pointer">
                        {[1, 2, 3, 4, 5].map((d: number) => (<option key={d} value={d}>Hari ke-{d}</option>))}
                      </select>
                    </div>
                    <h4 className="font-serif font-bold text-[color:var(--warna-24160e)] text-base">{place.name}</h4>
                    <p className="text-xs text-[color:var(--warna-5c371e)] mt-0.5">{place.location} • <strong className="text-[color:var(--warna-7a2021)]">{place.ticketLabel}</strong></p>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <button onClick={() => moveItineraryItem(idx, -1)} disabled={idx === 0} className="p-1 rounded bg-[color:var(--warna-f7ecda)] hover:bg-[color:var(--warna-eed6b3)] disabled:opacity-30 text-[color:var(--warna-24160e)] cursor-pointer" title="Geser Naik"><ChevronUp className="w-3.5 h-3.5" /></button>
                    <button onClick={() => moveItineraryItem(idx, 1)} disabled={idx === itinerary.length - 1} className="p-1 rounded bg-[color:var(--warna-f7ecda)] hover:bg-[color:var(--warna-eed6b3)] disabled:opacity-30 text-[color:var(--warna-24160e)] cursor-pointer" title="Geser Turun"><ChevronDown className="w-3.5 h-3.5" /></button>
                    <button onClick={() => toggleItinerary(entry.id)} className="p-1 rounded text-[color:var(--warna-be123c)] hover:bg-[color:var(--warna-fff1f2)] cursor-pointer" title="Hapus"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="p-5 bg-[color:var(--warna-f7ecda)] border-t border-[color:rgba(var(--warna-rgb-c98e4b),0.6)] space-y-3">
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex justify-between text-[color:var(--warna-5c371e)]"><span>Jumlah Destinasi:</span><span className="font-bold text-[color:var(--warna-24160e)]">{itinerary.length} Lokasi</span></div>
            <div className="flex justify-between text-[color:var(--warna-5c371e)]"><span>Estimasi Total Tiket Masuk:</span><span className="font-extrabold text-[color:var(--warna-7a2021)]">Rp {totalEstimatedTicket.toLocaleString('id-ID')}</span></div>
          </div>
          <div className="flex gap-2">
            <button onClick={copyItineraryText} className="flex-1 py-3 px-4 rounded-xl bg-[color:var(--warna-24160e)] hover:bg-[color:var(--warna-3b2314)] text-[color:var(--warna-dfb47b)] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer">
              <Copy className="w-4 h-4" /><span>Salin Jadwal Perjalanan</span>
            </button>
            <button onClick={() => { setItinerary([]); showToast('Rencana wisata telah dikosongkan.'); }} className="py-3 px-3.5 rounded-xl bg-[color:var(--warna-eed6b3)] hover:bg-[color:var(--warna-c98e4b)] text-[color:var(--warna-24160e)] transition-colors cursor-pointer" title="Kosongkan Semua"><Trash2 className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
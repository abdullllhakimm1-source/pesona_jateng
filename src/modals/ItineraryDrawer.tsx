import React from 'react';
import { X, Compass, ChevronUp, ChevronDown, Trash2, Copy } from 'lucide-react';
import { BatikBorderStrip } from '../ornaments';
import { TOURISM_DESTINATIONS } from '../data';

export default function ItineraryDrawer({ isItineraryOpen, setIsItineraryOpen, itinerary, updateItineraryDay, moveItineraryItem, toggleItinerary, copyItineraryText, totalEstimatedTicket, setItinerary, showToast }: any) {
  if (!isItineraryOpen) return null;

  return (
    <div onClick={() => setIsItineraryOpen(false)} className="fixed inset-0 z-50 flex justify-end bg-[#170E09]/75 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="bg-[#F6ECDA] w-full max-w-md h-full max-h-[100dvh] shadow-2xl border-l-2 border-[#C98E4B] flex flex-col justify-between">
        <div>
          <BatikBorderStrip />
          <div className="p-6 bg-[#24160E] text-[#FCF8F2] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div>
                <h3 className="font-serif text-xl font-bold">Rencana Wisata Saya</h3>
                <span className="text-xs text-[#EED6B3]/80">Atur urutan kunjungan &amp; hari perjalanan</span>
              </div>
            </div>
            <button onClick={() => setIsItineraryOpen(false)} className="p-2 rounded-xl bg-[#3B2314] hover:bg-[#5C371E] text-[#EED6B3] cursor-pointer"><X className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {itinerary.length === 0 ? (
            <div className="text-center py-14 px-4">
              <div className="w-14 h-14 rounded-2xl bg-[#EED6B3] text-[#82502B] flex items-center justify-center mx-auto mb-3"><Compass className="w-7 h-7" /></div>
              <h4 className="font-serif font-bold text-[#24160E] text-lg mb-1">Belum Ada Destinasi Terjadwal</h4>
              <p className="text-xs text-[#5C371E] leading-relaxed">Klik tombol &ldquo;+ Rencana Wisata&rdquo; pada destinasi yang ingin Anda kunjungi di Jawa Tengah.</p>
            </div>
          ) : (
            itinerary.map((entry: any, idx: number) => {
              const place = TOURISM_DESTINATIONS.find((p: any) => p.id === entry.id);
              if (!place) return null;
              return (
                <div key={entry.id} className="bg-[#FBF4E6] p-4 rounded-2xl border border-[#C98E4B]/50 shadow-sm flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#24160E] text-[#DFB47B]">#{idx + 1}</span>
                      <select value={entry.day} onChange={(e) => updateItineraryDay(entry.id, e.target.value)} className="text-xs font-bold bg-[#F7ECDA] border border-[#C98E4B]/50 rounded-lg px-2 py-0.5 text-[#24160E] cursor-pointer">
                        {[1, 2, 3, 4, 5].map((d: number) => (<option key={d} value={d}>Hari ke-{d}</option>))}
                      </select>
                    </div>
                    <h4 className="font-serif font-bold text-[#24160E] text-base">{place.name}</h4>
                    <p className="text-xs text-[#5C371E] mt-0.5">{place.location} • <strong className="text-[#7A2021]">{place.ticketLabel}</strong></p>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <button onClick={() => moveItineraryItem(idx, -1)} disabled={idx === 0} className="p-1 rounded bg-[#F7ECDA] hover:bg-[#EED6B3] disabled:opacity-30 text-[#24160E] cursor-pointer" title="Geser Naik"><ChevronUp className="w-3.5 h-3.5" /></button>
                    <button onClick={() => moveItineraryItem(idx, 1)} disabled={idx === itinerary.length - 1} className="p-1 rounded bg-[#F7ECDA] hover:bg-[#EED6B3] disabled:opacity-30 text-[#24160E] cursor-pointer" title="Geser Turun"><ChevronDown className="w-3.5 h-3.5" /></button>
                    <button onClick={() => toggleItinerary(entry.id)} className="p-1 rounded text-rose-700 hover:bg-rose-50 cursor-pointer" title="Hapus"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="p-5 bg-[#F7ECDA] border-t border-[#C98E4B]/60 space-y-3">
          <div className="space-y-1 text-xs sm:text-sm">
            <div className="flex justify-between text-[#5C371E]"><span>Jumlah Destinasi:</span><span className="font-bold text-[#24160E]">{itinerary.length} Lokasi</span></div>
            <div className="flex justify-between text-[#5C371E]"><span>Estimasi Total Tiket Masuk:</span><span className="font-extrabold text-[#7A2021]">Rp {totalEstimatedTicket.toLocaleString('id-ID')}</span></div>
          </div>
          <div className="flex gap-2">
            <button onClick={copyItineraryText} className="flex-1 py-3 px-4 rounded-xl bg-[#24160E] hover:bg-[#3B2314] text-[#DFB47B] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer">
              <Copy className="w-4 h-4" /><span>Salin Jadwal Perjalanan</span>
            </button>
            <button onClick={() => { setItinerary([]); showToast('Rencana wisata telah dikosongkan.'); }} className="py-3 px-3.5 rounded-xl bg-[#EED6B3] hover:bg-[#C98E4B] text-[#24160E] transition-colors cursor-pointer" title="Kosongkan Semua"><Trash2 className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
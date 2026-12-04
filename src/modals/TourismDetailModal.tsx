import React from 'react';
import { X, Clock, Ticket, Sun, BookmarkPlus } from 'lucide-react';
import { BatikBorderStrip } from '../ornaments';

export default function TourismDetailModal({ selectedTourismDetail, setSelectedTourismDetail, itinerary, toggleItinerary }: any) {
  const isInItinerary = itinerary.some((i: any) => i.id === selectedTourismDetail.id);
  return (
    <div onClick={() => setSelectedTourismDetail(null)} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[color:rgba(var(--warna-rgb-170e09),0.8)] backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="bg-[color:var(--warna-f6ecda)] border border-[color:var(--warna-c98e4b)] rounded-2xl sm:rounded-3xl max-w-xl w-full max-h-[90dvh] overflow-y-auto shadow-2xl">
        <BatikBorderStrip />
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[color:var(--warna-7a2021)] text-[color:var(--warna-fcf8f2)] text-xs font-bold mb-2">{selectedTourismDetail.category} • {selectedTourismDetail.location}</span>
              <h3 className="font-serif text-2xl font-bold text-[color:var(--warna-24160e)]">{selectedTourismDetail.name}</h3>
              <span className="text-xs text-[color:var(--warna-82502b)] font-semibold">{selectedTourismDetail.javanese}</span>
            </div>
            <button onClick={() => setSelectedTourismDetail(null)} className="p-2 rounded-xl bg-[color:var(--warna-eed6b3)] hover:bg-[color:var(--warna-c98e4b)] text-[color:var(--warna-24160e)] cursor-pointer"><X className="w-5 h-5" /></button>
          </div>
          <p className="text-sm text-[color:var(--warna-3b2314)] leading-relaxed mb-5">{selectedTourismDetail.description}</p>
          <div className="space-y-3 bg-[color:var(--warna-fbf4e6)] p-4 rounded-2xl border border-[color:rgba(var(--warna-rgb-c98e4b),0.5)] text-xs sm:text-sm mb-5">
            <div className="flex items-center justify-between">
              <span className="text-[color:var(--warna-82502b)] flex items-center gap-1.5"><Clock className="w-4 h-4" /> Jam Operasional:</span>
              <span className="font-bold text-[color:var(--warna-24160e)]">{selectedTourismDetail.hours}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[color:var(--warna-82502b)] flex items-center gap-1.5"><Ticket className="w-4 h-4" /> Estimasi Tiket:</span>
              <span className="font-bold text-[color:var(--warna-7a2021)]">{selectedTourismDetail.ticketLabel}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[color:var(--warna-82502b)] flex items-center gap-1.5"><Sun className="w-4 h-4" /> Waktu Terbaik:</span>
              <span className="font-bold text-[color:var(--warna-24160e)]">{selectedTourismDetail.bestTime}</span>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[color:var(--warna-f7ecda)] border border-[color:rgba(var(--warna-rgb-c98e4b),0.6)] text-xs sm:text-sm text-[color:var(--warna-3b2314)] mb-6">
            <strong className="text-[color:var(--warna-24160e)] block mb-1">Tips Wisatawan Lokal:</strong>
            {selectedTourismDetail.tips}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => { toggleItinerary(selectedTourismDetail.id); setSelectedTourismDetail(null); }} className="flex-1 py-3 px-4 rounded-xl bg-[color:var(--warna-24160e)] hover:bg-[color:var(--warna-3b2314)] text-[color:var(--warna-dfb47b)] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer">
              <BookmarkPlus className="w-4 h-4" />
              <span>{isInItinerary ? 'Hapus dari Rencana' : 'Tambahkan ke Rencana Wisata'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
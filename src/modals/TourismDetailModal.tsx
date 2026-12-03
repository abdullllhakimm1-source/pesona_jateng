import React from 'react';
import { X, Clock, Ticket, Sun, BookmarkPlus } from 'lucide-react';
import { BatikBorderStrip } from '../ornaments';

export default function TourismDetailModal({ selectedTourismDetail, setSelectedTourismDetail, itinerary, toggleItinerary }: any) {
  const isInItinerary = itinerary.some((i: any) => i.id === selectedTourismDetail.id);
  return (
    <div onClick={() => setSelectedTourismDetail(null)} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#170E09]/80 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="bg-[#F6ECDA] border border-[#C98E4B] rounded-2xl sm:rounded-3xl max-w-xl w-full max-h-[90dvh] overflow-y-auto shadow-2xl">
        <BatikBorderStrip />
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#7A2021] text-[#FCF8F2] text-xs font-bold mb-2">{selectedTourismDetail.category} • {selectedTourismDetail.location}</span>
              <h3 className="font-serif text-2xl font-bold text-[#24160E]">{selectedTourismDetail.name}</h3>
              <span className="text-xs text-[#82502B] font-semibold">{selectedTourismDetail.javanese}</span>
            </div>
            <button onClick={() => setSelectedTourismDetail(null)} className="p-2 rounded-xl bg-[#EED6B3] hover:bg-[#C98E4B] text-[#24160E] cursor-pointer"><X className="w-5 h-5" /></button>
          </div>
          <p className="text-sm text-[#3B2314] leading-relaxed mb-5">{selectedTourismDetail.description}</p>
          <div className="space-y-3 bg-[#FBF4E6] p-4 rounded-2xl border border-[#C98E4B]/50 text-xs sm:text-sm mb-5">
            <div className="flex items-center justify-between">
              <span className="text-[#82502B] flex items-center gap-1.5"><Clock className="w-4 h-4" /> Jam Operasional:</span>
              <span className="font-bold text-[#24160E]">{selectedTourismDetail.hours}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#82502B] flex items-center gap-1.5"><Ticket className="w-4 h-4" /> Estimasi Tiket:</span>
              <span className="font-bold text-[#7A2021]">{selectedTourismDetail.ticketLabel}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#82502B] flex items-center gap-1.5"><Sun className="w-4 h-4" /> Waktu Terbaik:</span>
              <span className="font-bold text-[#24160E]">{selectedTourismDetail.bestTime}</span>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#F7ECDA] border border-[#C98E4B]/60 text-xs sm:text-sm text-[#3B2314] mb-6">
            <strong className="text-[#24160E] block mb-1">Tips Wisatawan Lokal:</strong>
            {selectedTourismDetail.tips}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => { toggleItinerary(selectedTourismDetail.id); setSelectedTourismDetail(null); }} className="flex-1 py-3 px-4 rounded-xl bg-[#24160E] hover:bg-[#3B2314] text-[#DFB47B] text-sm font-bold flex items-center justify-center gap-2 cursor-pointer">
              <BookmarkPlus className="w-4 h-4" />
              <span>{isInItinerary ? 'Hapus dari Rencana' : 'Tambahkan ke Rencana Wisata'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
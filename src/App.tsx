import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PELOG_SCALE, SLENDRO_SCALE, GENDING_LIST, TRADITIONAL_INSTRUMENTS, TOURISM_DESTINATIONS } from './data';
import { BatikPatternBackground, BatikBorderStrip } from './ornaments';
import { useGamelanAudio } from './useGamelanAudio';
import { LandingScreen } from './LandingScreen';

import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import VinylWidget from './components/VinylWidget';

import HeroSection from './sections/HeroSection';
import BatikSection from './sections/BatikSection';
import GamelanSection from './sections/GamelanSection';
import CulinarySection from './sections/CulinarySection';
import TourismSection from './sections/TourismSection';

import CulinaryModal from './modals/CulinaryModal';
import TourismDetailModal from './modals/TourismDetailModal';
import ItineraryDrawer from './modals/ItineraryDrawer';

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [activeNav, setActiveNav] = useState('beranda');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [selectedBatikId, setSelectedBatikId] = useState('parang');
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);

  const { isMuted, setIsMuted, groupVolumes, setGroupVolumes, playBronzeNote, playKenongOrKempul, playGongAgeng, playGenderTone, playGambangTone, playKendhangStroke, playSitiranTone, playSulingTone, playRebabTone } = useGamelanAudio();

  const [selectedGendingIdx, setSelectedGendingIdx] = useState(0);
  const [manualLaras, setManualLaras] = useState<'pelog' | 'slendro'>('pelog');
  const [isPlaying, setIsPlaying] = useState(false);
  const [ensembleAccompaniment, setEnsembleAccompaniment] = useState(true);
  const [bpm, setBpm] = useState(96);
  const [currentStepIdx, setCurrentStepIdx] = useState(-1);
  const [activePercussion, setActivePercussion] = useState<string | null>(null);
  const [activeKendhangStroke, setActiveKendhangStroke] = useState<string | null>(null);
  const [instrumentFilter, setInstrumentFilter] = useState('Semua');
  const [selectedInstrumentId, setSelectedInstrumentId] = useState('saron');
  const [activePadKey, setActivePadKey] = useState<string | null>(null);

  const [culinaryCategory, setCulinaryCategory] = useState('Semua');
  const [culinaryCity, setCulinaryCity] = useState('Semua');
  const [selectedCulinary, setSelectedCulinary] = useState<any>(null);

  const [tourismCategory, setTourismCategory] = useState('Semua');
  const [selectedTourismDetail, setSelectedTourismDetail] = useState<any>(null);
  const [itinerary, setItinerary] = useState<any[]>([{ id: 'borobudur', day: 1 }, { id: 'keraton-surakarta', day: 2 }]);
  const [isItineraryOpen, setIsItineraryOpen] = useState(false);

  const [isBgMusicPlaying, setIsBgMusicPlaying] = useState(false);
  const bgMusicRef = useRef<HTMLAudioElement | null>(null);
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    bgMusicRef.current = new Audio('/lagu-gamelan.mp3');
    bgMusicRef.current.loop = true;
    bgMusicRef.current.volume = 0.3;
    const startMusicOnFirstInteraction = () => {
      if (hasInteractedRef.current) return;
      hasInteractedRef.current = true;
      if (bgMusicRef.current) bgMusicRef.current.play().then(() => setIsBgMusicPlaying(true)).catch((err) => console.warn("Autoplay dicegah.", err));
      window.removeEventListener('click', startMusicOnFirstInteraction);
      window.removeEventListener('keydown', startMusicOnFirstInteraction);
      window.removeEventListener('touchstart', startMusicOnFirstInteraction);
    };
    window.addEventListener('click', startMusicOnFirstInteraction);
    window.addEventListener('keydown', startMusicOnFirstInteraction);
    window.addEventListener('touchstart', startMusicOnFirstInteraction);
    return () => {
      window.removeEventListener('click', startMusicOnFirstInteraction);
      window.removeEventListener('keydown', startMusicOnFirstInteraction);
      window.removeEventListener('touchstart', startMusicOnFirstInteraction);
    };
  }, []);

  const toggleBgMusic = () => {
    if (!bgMusicRef.current) return;
    hasInteractedRef.current = true;
    if (isBgMusicPlaying) bgMusicRef.current.pause();
    else bgMusicRef.current.play().catch((err) => console.warn("Gagal memutar musik latar.", err));
    setIsBgMusicPlaying(!isBgMusicPlaying);
  };

  const showToast = useCallback((text: string) => setToastMsg(text), []);
  useEffect(() => { if (!toastMsg) return; const timer = setTimeout(() => setToastMsg(null), 3200); return () => clearTimeout(timer); }, [toastMsg]);

  const activeGending = GENDING_LIST[selectedGendingIdx];
  const currentScale = (isPlaying ? activeGending.laras : manualLaras) === 'pelog' ? PELOG_SCALE : SLENDRO_SCALE;
  const selectedInstrument = TRADITIONAL_INSTRUMENTS.find((inst: any) => inst.id === selectedInstrumentId) || TRADITIONAL_INSTRUMENTS[0];

  const getInstrumentPads = (inst: any) => {
    const melodicIds = ['saron', 'bonang', 'gender', 'gambang', 'sitiran', 'suling', 'rebab'];
    if (!melodicIds.includes(inst.id)) return inst.pads;
    const prefixMap: Record<string, string> = { saron: '', bonang: 'Tinggi ', gender: 'Lembut ', gambang: 'Kayu ', sitiran: 'Petik ', suling: 'Tiup ', rebab: 'Gesek ' };
    const prefix = prefixMap[inst.id] ?? '';
    const scalePads = currentScale.map((scaleItem: any, idx: number) => ({ label: `${prefix}${scaleItem.num} (${scaleItem.name})`, noteIdx: idx, arpeggio: false }));
    if (inst.id === 'sitiran') return [...scalePads, { label: 'Cengkok Arpeggio', noteIdx: 0, arpeggio: true }];
    return scalePads;
  };

  const activeInstrumentPads = getInstrumentPads(selectedInstrument);

  useEffect(() => {
    if (!isPlaying) { setCurrentStepIdx(-1); return; }
    const scale = activeGending.laras === 'pelog' ? PELOG_SCALE : SLENDRO_SCALE;
    const intervalMs = (60 / bpm) * 1000;
    let step = 0;
    const executeStep = () => {
      const event = activeGending.sequence[step];
      setCurrentStepIdx(step);
      if (event.noteIdx !== null && scale[event.noteIdx]) {
        const noteObj = scale[event.noteIdx];
        playBronzeNote(noteObj.freq, 'saron');
        if (step % 2 === 1) setTimeout(() => playBronzeNote(noteObj.freq, 'bonang'), intervalMs * 0.45);
        if (ensembleAccompaniment) {
          const nextNote = scale[(event.noteIdx + 1) % scale.length];
          setTimeout(() => playGambangTone(noteObj.freq), intervalMs * 0.25);
          setTimeout(() => playGambangTone(nextNote.freq), intervalMs * 0.75);
          if (step % 4 === 0) playGenderTone(noteObj.freq);
          if (step % 8 === 2) playSulingTone(noteObj.freq);
          if (step % 8 === 6) playSitiranTone(noteObj.freq, true, scale.map((s: any) => s.freq));
          if (step % 16 === 12) playRebabTone(noteObj.freq);
        }
      }
      if (ensembleAccompaniment && event.kendhang) {
        playKendhangStroke(event.kendhang);
        setActiveKendhangStroke(event.kendhang);
        setTimeout(() => setActiveKendhangStroke(null), Math.min(320, intervalMs * 0.65));
      }
      if (event.perc) {
        if (event.perc === 'gong') playGongAgeng(); else playKenongOrKempul(event.perc);
        setActivePercussion(event.perc);
        setTimeout(() => setActivePercussion(null), 450);
      }
      step = (step + 1) % activeGending.sequence.length;
    };
    executeStep();
    const timer = setInterval(executeStep, intervalMs);
    return () => clearInterval(timer);
  }, [isPlaying, selectedGendingIdx, bpm, activeGending, ensembleAccompaniment, playBronzeNote, playKenongOrKempul, playGongAgeng, playGenderTone, playGambangTone, playKendhangStroke, playSitiranTone, playSulingTone, playRebabTone]);

  const triggerManualPercussion = useCallback((type: string) => {
    if (type === 'gong') playGongAgeng(); else playKenongOrKempul(type);
    setActivePercussion(type);
    setTimeout(() => setActivePercussion((prev) => (prev === type ? null : prev)), 480);
  }, [playGongAgeng, playKenongOrKempul]);

  const triggerInstrumentPad = useCallback((instrumentId: string, pad: any, padIndex: number) => {
    const scaleArr = currentScale;
    const targetScaleItem = typeof pad.noteIdx === 'number' ? scaleArr[pad.noteIdx % scaleArr.length] : scaleArr[0];
    const freq = targetScaleItem ? targetScaleItem.freq : 293.66;
    switch (instrumentId) {
      case 'saron': playBronzeNote(freq, 'saron'); break;
      case 'bonang': playBronzeNote(freq, 'bonang'); break;
      case 'kenong-kempul': playKenongOrKempul(pad.perc || 'kenong'); break;
      case 'gong-ageng': playGongAgeng(); break;
      case 'gender': playGenderTone(freq); break;
      case 'gambang': playGambangTone(freq); break;
      case 'kendhang': playKendhangStroke(pad.stroke || 'ndang'); setActiveKendhangStroke(pad.stroke || 'ndang'); setTimeout(() => setActiveKendhangStroke(null), 350); break;
      case 'sitiran': playSitiranTone(freq, Boolean(pad.arpeggio), scaleArr.map((s: any) => s.freq)); break;
      case 'suling': playSulingTone(freq); break;
      case 'rebab': playRebabTone(freq); break;
      default: playBronzeNote(freq, 'saron');
    }
    const keyId = `${instrumentId}-${padIndex}`;
    setActivePadKey(keyId);
    setTimeout(() => setActivePadKey((prev) => (prev === keyId ? null : prev)), 400);
  }, [currentScale, playBronzeNote, playKenongOrKempul, playGongAgeng, playGenderTone, playGambangTone, playKendhangStroke, playSitiranTone, playSulingTone, playRebabTone]);

  const handleSelectGending = (idx: number) => { setSelectedGendingIdx(idx); setManualLaras(GENDING_LIST[idx].laras); };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((document.activeElement as HTMLElement)?.tagName)) return;
      const num = parseInt(e.key, 10);
      if (!isNaN(num)) {
        const padIndex = activeInstrumentPads.findIndex((pad: any) => {
          const match = pad.label.match(/\d+/);
          return match && parseInt(match[0], 10) === num;
        });
        if (padIndex !== -1) triggerInstrumentPad(selectedInstrument.id, activeInstrumentPads[padIndex], padIndex);
      } else if (e.key === 'g' || e.key === 'G') triggerManualPercussion('gong');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeInstrumentPads, selectedInstrument.id, triggerInstrumentPad, triggerManualPercussion]);

  const toggleItinerary = (placeId: string) => {
    const place = TOURISM_DESTINATIONS.find((p: any) => p.id === placeId);
    if (!place) return;
    const exists = itinerary.some((item: any) => item.id === placeId);
    if (exists) {
      setItinerary((prev) => prev.filter((item: any) => item.id !== placeId));
      showToast(`"${place.name}" dihapus dari rencana wisata.`);
    } else {
      const maxDay = itinerary.length > 0 ? Math.max(...itinerary.map((i: any) => i.day)) : 1;
      setItinerary((prev) => [...prev, { id: placeId, day: maxDay }]);
      showToast(`"${place.name}" ditambahkan ke Rencana Wisata!`);
    }
  };

  const moveItineraryItem = (index: number, direction: number) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= itinerary.length) return;
    const updated = [...itinerary];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIdx, 0, moved);
    setItinerary(updated);
  };

  const updateItineraryDay = (id: string, day: string) => setItinerary((prev) => prev.map((item: any) => (item.id === id ? { ...item, day: Number(day) } : item)));

  const totalEstimatedTicket = itinerary.reduce((sum, entry: any) => {
    const place = TOURISM_DESTINATIONS.find((p: any) => p.id === entry.id);
    return sum + (place ? place.ticketPrice : 0);
  }, 0);

  const copyItineraryText = () => {
    if (itinerary.length === 0) { showToast('Pilih destinasi wisata terlebih dahulu.'); return; }
    const sorted = [...itinerary].sort((a, b) => a.day - b.day);
    const lines = sorted.map((entry: any, idx: number) => {
      const p = TOURISM_DESTINATIONS.find((d: any) => d.id === entry.id)!;
      return `${idx + 1}. [Hari ke-${entry.day}] ${p.name} (${p.location}) — ${p.ticketLabel}`;
    });
    const text = `Rencana Wisata Pesona Jawa Tengah:\n${lines.join('\n')}\nEstimasi Total Tiket: Rp ${totalEstimatedTicket.toLocaleString('id-ID')}`;
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast('Jadwal perjalanan berhasil disalin!');
  };

  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>('.reveal-on-scroll');
    if (!('IntersectionObserver' in window)) { revealElements.forEach((el) => el.classList.add('is-visible')); return; }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        html { scroll-behavior: smooth; }
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; overflow-x: hidden; }
        img { max-width: 100%; }
        button, a, input, select { -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-thumb { background: rgba(130,80,43,.45); border-radius: 999px; }
        @keyframes heroBreath { from { transform: scale(1); } to { transform: scale(1.045); } }
        .hero-backdrop { transform-origin: center; animation: heroBreath 28s ease-in-out infinite alternate; will-change: transform; }
        .reveal-on-scroll { opacity: 0; transform: translateY(24px); transition: opacity 650ms ease, transform 650ms cubic-bezier(0.22, 1, 0.36, 1); }
        .reveal-on-scroll.is-visible { opacity: 1; transform: translateY(0); }
        @media (max-width: 639px) {
          section[id] { scroll-margin-top: 112px; }
          .life-card { border-radius: 1.25rem; }
          [class*="rounded-[2rem]"] { border-radius: 1.25rem; }
          .reveal-on-scroll { transform: translateY(12px); }
          button, a { touch-action: manipulation; }
          #batik [aria-hidden="true"] { scroll-snap-align: start; }
          #batik > div > div:last-child { min-width: 0; }
        }
        @media (max-width: 639px) {
          [id="batik"], [id="gamelan"], [id="kuliner"], [id="wisata"] {
            padding-top: 3.25rem;
            padding-bottom: 3.25rem;
          }
          [id="batik"] > div:first-child, [id="gamelan"] > div:first-child {
            margin-bottom: 2.25rem;
          }
          [id="kuliner"] article, [id="wisata"] article {
            max-width: 28rem;
            width: 100%;
            margin-inline: auto;
          }
          [id="gamelan"] [class*="rounded-3xl"] {
            border-radius: 1.25rem;
          }
        }
        @media (max-width: 420px) {
          .mobile-hide-brand-subtitle { display: none; }
          .mobile-tight-header { padding-left: .75rem; padding-right: .75rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .hero-backdrop { animation: none; }
          .reveal-on-scroll, .reveal-on-scroll.is-visible { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      {showLanding && <LandingScreen onStart={() => setShowLanding(false)} />}

      <div className="min-h-screen bg-gradient-to-b from-[#F6ECDC] via-[#F1E3CD] to-[#EBDABF] text-[#24160E] font-sans relative isolate selection:bg-[#82502B] selection:text-white">
        <BatikPatternBackground variant="kawung" className="absolute inset-0 z-0 opacity-35 [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]" />
        <div className="relative z-10">
          <div className="relative z-40"><BatikBorderStrip /></div>

          <Header activeNav={activeNav} setActiveNav={setActiveNav} isMuted={isMuted} setIsMuted={setIsMuted} setIsItineraryOpen={setIsItineraryOpen} itineraryLength={itinerary.length} isPlaying={isPlaying} />

          <HeroSection />
          <BatikBorderStrip />

          <BatikSection selectedBatikId={selectedBatikId} setSelectedBatikId={setSelectedBatikId} quizAnswer={quizAnswer} setQuizAnswer={setQuizAnswer} showToast={showToast} />
          <BatikBorderStrip />

          <GamelanSection 
            selectedGendingIdx={selectedGendingIdx} handleSelectGending={handleSelectGending} activeGending={activeGending} isPlaying={isPlaying} setIsPlaying={setIsPlaying} currentStepIdx={currentStepIdx} bpm={bpm} setBpm={setBpm} ensembleAccompaniment={ensembleAccompaniment} setEnsembleAccompaniment={setEnsembleAccompaniment} manualLaras={manualLaras} setManualLaras={setManualLaras} groupVolumes={groupVolumes} setGroupVolumes={setGroupVolumes} instrumentFilter={instrumentFilter} setInstrumentFilter={setInstrumentFilter} selectedInstrument={selectedInstrument} setSelectedInstrumentId={setSelectedInstrumentId} activeInstrumentPads={activeInstrumentPads} activePadKey={activePadKey} triggerInstrumentPad={triggerInstrumentPad} triggerManualPercussion={triggerManualPercussion} activePercussion={activePercussion} activeKendhangStroke={activeKendhangStroke}
          />
          <BatikBorderStrip />

          <CulinarySection culinaryCategory={culinaryCategory} setCulinaryCategory={setCulinaryCategory} culinaryCity={culinaryCity} setCulinaryCity={setCulinaryCity} setSelectedCulinary={setSelectedCulinary} />
          <BatikBorderStrip />

          <TourismSection tourismCategory={tourismCategory} setTourismCategory={setTourismCategory} itinerary={itinerary} toggleItinerary={toggleItinerary} setSelectedTourismDetail={setSelectedTourismDetail} />

          <Footer />

          {selectedCulinary && <CulinaryModal selectedCulinary={selectedCulinary} setSelectedCulinary={setSelectedCulinary} />}
          
          {selectedTourismDetail && <TourismDetailModal selectedTourismDetail={selectedTourismDetail} setSelectedTourismDetail={setSelectedTourismDetail} itinerary={itinerary} toggleItinerary={toggleItinerary} />}

          <ItineraryDrawer isItineraryOpen={isItineraryOpen} setIsItineraryOpen={setIsItineraryOpen} itinerary={itinerary} updateItineraryDay={updateItineraryDay} moveItineraryItem={moveItineraryItem} toggleItinerary={toggleItinerary} copyItineraryText={copyItineraryText} totalEstimatedTicket={totalEstimatedTicket} setItinerary={setItinerary} showToast={showToast} />

          {toastMsg && <Toast toastMsg={toastMsg} />}

          <VinylWidget isBgMusicPlaying={isBgMusicPlaying} toggleBgMusic={toggleBgMusic} />
        </div>
      </div>
    </>
  );
}
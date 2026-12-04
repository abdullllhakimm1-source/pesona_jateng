import React from 'react';
import { Play, Pause, Sliders } from 'lucide-react';
import { GENDING_LIST, PELOG_SCALE, SLENDRO_SCALE, TRADITIONAL_INSTRUMENTS } from '../data';
import { SaronVisual, BonangVisual, KenongKempulVisual, GongAgengVisual, GenderVisual, GambangVisual, KendhangVisual, SitiranVisual, SulingVisual, RebabVisual } from '../components/InstrumentVisuals';

export default function GamelanSection(props: any) {
  const { selectedGendingIdx, handleSelectGending, activeGending, isPlaying, setIsPlaying, currentStepIdx, bpm, setBpm, ensembleAccompaniment, setEnsembleAccompaniment, manualLaras, setManualLaras, groupVolumes, setGroupVolumes, masterVolume, setMasterVolume, instrumentFilter, setInstrumentFilter, selectedInstrument, setSelectedInstrumentId, activeInstrumentPads, activePadKey, triggerInstrumentPad, triggerManualPercussion, activePercussion, activeKendhangStroke } = props;

  const filteredInstruments = TRADITIONAL_INSTRUMENTS.filter((inst: any) => instrumentFilter === 'Semua' || inst.group === instrumentFilter);

  const renderInstrumentVisual = () => {
    const visualProps = { pads: activeInstrumentPads, onPlay: (pad: any, idx: number) => triggerInstrumentPad(selectedInstrument.id, pad, idx), activeKey: activePadKey };
    switch (selectedInstrument.id) {
      case 'saron': return <SaronVisual {...visualProps} />;
      case 'bonang': return <BonangVisual {...visualProps} />;
      case 'kenong-kempul': return <KenongKempulVisual {...visualProps} />;
      case 'gong-ageng': return <GongAgengVisual {...visualProps} />;
      case 'gender': return <GenderVisual {...visualProps} />;
      case 'gambang': return <GambangVisual {...visualProps} />;
      case 'kendhang': return <KendhangVisual {...visualProps} />;
      case 'sitiran': return <SitiranVisual {...visualProps} />;
      case 'suling': return <SulingVisual {...visualProps} />;
      case 'rebab': return <RebabVisual {...visualProps} />;
      default: return <SaronVisual {...visualProps} />;
    }
  };

  return (
    <section id="gamelan" className="reveal-on-scroll relative z-10 py-12 sm:py-28 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 px-1">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[color:var(--warna-24160e)] mb-3">Studio Gamelan</h2>
        <p className="text-[color:var(--warna-5c371e)] text-sm sm:text-base leading-relaxed">Dengarkan gending klasik, atau mainkan sendiri dengan klik atau tombol <kbd className="px-1.5 py-0.5 bg-[color:var(--warna-eed6b3)] rounded border border-[color:var(--warna-a86d38)] text-xs font-mono">1</kbd>–<kbd className="px-1.5 py-0.5 bg-[color:var(--warna-eed6b3)] rounded border border-[color:var(--warna-a86d38)] text-xs font-mono">7</kbd> dan <kbd className="px-1.5 py-0.5 bg-[color:var(--warna-eed6b3)] rounded border border-[color:var(--warna-a86d38)] text-xs font-mono">G</kbd>.</p>
      </div>

      <div className="bg-[color:var(--warna-1e110a)] rounded-3xl border border-[color:rgba(var(--warna-rgb-c98e4b),0.6)] shadow-2xl overflow-hidden text-[color:var(--warna-fcf8f2)] relative">
        <div className="relative p-4 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          <div className="lg:col-span-5 bg-[color:rgba(var(--warna-rgb-170e09),0.9)] backdrop-blur-md rounded-2xl p-3.5 sm:p-6 border border-[color:rgba(var(--warna-rgb-c98e4b),0.4)] shadow-inner">
            <div className="flex flex-col items-start gap-2.5 mb-4 sm:flex-row sm:justify-between sm:gap-3">
              <div className="min-w-0">
                <span className="text-[11px] text-[color:var(--warna-dfb47b)] font-bold block">{activeGending.javanese}</span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[color:var(--warna-fcf8f2)] mt-0.5 break-words">{activeGending.title}</h3>
              </div>
              <span className="shrink-0 px-3 py-1 rounded-full bg-[color:var(--warna-7a2021)] border border-[color:rgba(var(--warna-rgb-c98e4b),0.5)] text-[color:var(--warna-f7ecda)] text-xs font-bold capitalize">Laras {activeGending.laras}</span>
            </div>
            <p className="text-xs sm:text-sm text-[color:rgba(var(--warna-rgb-eed6b3),0.85)] leading-relaxed mb-5">{activeGending.desc}</p>

            <div className="space-y-2.5 mb-6">
              <label className="text-sm font-medium text-[color:var(--warna-c98e4b)] block">Pilih gending</label>
              {GENDING_LIST.map((g: any, idx: number) => {
                const active = idx === selectedGendingIdx;
                return (
                  <button key={g.id} onClick={() => handleSelectGending(idx)} className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${active ? 'bg-[color:var(--warna-3b2314)] border-[color:var(--warna-dfb47b)] shadow-md' : 'bg-[color:rgba(var(--warna-rgb-24160e),0.7)] hover:bg-[color:rgba(var(--warna-rgb-3b2314),0.6)] border-[color:rgba(var(--warna-rgb-5c371e),0.6)]'}`}>
                    <div>
                      <div className="font-bold text-sm text-[color:var(--warna-fcf8f2)]">{g.title}</div>
                      <div className="text-xs text-[color:rgba(var(--warna-rgb-dfb47b),0.85)] mt-0.5">{g.mood}</div>
                    </div>
                    <span className="text-[11px] px-2.5 py-1 rounded-lg bg-[color:var(--warna-170e09)] text-[color:var(--warna-eed6b3)] font-mono capitalize">{g.laras}</span>
                  </button>
                );
              })}
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between text-xs text-[color:var(--warna-c98e4b)] mb-2">
                <span className="font-semibold">Notasi balungan</span>
                <span className="font-mono">{isPlaying ? `Ketukan #${currentStepIdx + 1}` : 'Siap'}</span>
              </div>
              <div className="grid grid-cols-8 gap-1.5 bg-[color:var(--warna-24160e)] p-2.5 rounded-xl border border-[color:var(--warna-5c371e)]">
                {activeGending.sequence.map((step: any, sIdx: number) => {
                  const scaleArr = activeGending.laras === 'pelog' ? PELOG_SCALE : SLENDRO_SCALE;
                  const noteNum = step.noteIdx !== null && scaleArr[step.noteIdx] ? scaleArr[step.noteIdx].num : '•';
                  const isCurrent = isPlaying && currentStepIdx === sIdx;
                  return (
                    <div key={sIdx} className={`h-8 rounded-lg flex flex-col items-center justify-center text-xs font-mono font-bold transition-all ${isCurrent ? 'bg-[color:var(--warna-dfb47b)] text-[color:var(--warna-170e09)] scale-110 shadow-md' : 'bg-[color:var(--warna-170e09)] text-[color:rgba(var(--warna-rgb-eed6b3),0.8)] border border-[color:var(--warna-3b2314)]'}`}>
                      <span>{noteNum}</span>
                      {step.perc === 'gong' && <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--warna-f43f5e)] -mt-0.5" />}
                      {step.perc === 'kenong' && <span className="w-1 h-1 rounded-full bg-[color:var(--warna-fcd34d)] -mt-0.5" />}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[color:var(--warna-3b2314)]">
              <button onClick={() => setIsPlaying(!isPlaying)} className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[color:var(--warna-dfb47b)] to-[color:var(--warna-c98e4b)] hover:from-[color:var(--warna-eed6b3)] hover:to-[color:var(--warna-dfb47b)] text-[color:var(--warna-170e09)] font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer">
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                <span>{isPlaying ? 'Hentikan Gending' : 'Putar Gending'}</span>
              </button>
              <div className="flex items-center gap-2 bg-[color:var(--warna-24160e)] px-3.5 py-2.5 rounded-xl border border-[color:var(--warna-5c371e)]">
                <Sliders className="w-4 h-4 text-[color:var(--warna-dfb47b)]" />
                <input type="range" min="60" max="145" value={bpm} onChange={(e) => setBpm(Number(e.target.value))} className="w-20 accent-[color:var(--warna-dfb47b)] cursor-pointer" />
                <span className="text-xs font-mono text-[color:var(--warna-eed6b3)] w-12">{bpm} BPM</span>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[color:var(--warna-3b2314)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[color:var(--warna-dfb47b)]">Pengaturan Suara</span>
                <button onClick={() => setEnsembleAccompaniment(!ensembleAccompaniment)} className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${ensembleAccompaniment ? 'bg-[color:rgba(var(--warna-rgb-064e3b),0.7)] border-[color:rgba(var(--warna-rgb-34d399),0.6)] text-[color:var(--warna-a7f3d0)]' : 'bg-[color:var(--warna-24160e)] border-[color:var(--warna-5c371e)] text-[color:rgba(var(--warna-rgb-eed6b3),0.7)]'}`}>
                  {ensembleAccompaniment ? 'Ansambel lengkap' : 'Balungan saja'}
                </button>
              </div>
              <div className="bg-[color:rgba(var(--warna-rgb-24160e),0.8)] p-3 rounded-xl border border-[color:var(--warna-3b2314)]">
                <div className="flex items-center justify-between gap-3 mb-1">
                  <label htmlFor="gamelan-master-volume" className="text-xs font-semibold text-[color:var(--warna-eed6b3)]">Volume utama alat musik</label>
                  <span className="text-xs font-mono text-[color:var(--warna-dfb47b)]">{Math.round(masterVolume * 100)}%</span>
                </div>
                {/* Ubah min/max/step untuk mengatur rentang slider volume utama. */}
                <input id="gamelan-master-volume" type="range" min="0" max="1.5" step="0.05" value={masterVolume} onChange={(e) => setMasterVolume(Number(e.target.value))} aria-label="Volume utama alat musik" className="w-full accent-[color:var(--warna-dfb47b)] cursor-pointer" />
                <p className="text-[10px] text-[color:rgba(var(--warna-rgb-eed6b3),0.65)] mt-1">Mengatur keras-lembut semua alat musik.</p>
              </div>
              {/* Slider berikut mengatur volume kelompok perunggu, kendhang/dawai, dan suling/rebab. */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px] bg-[color:rgba(var(--warna-rgb-24160e),0.8)] p-3 rounded-xl border border-[color:var(--warna-3b2314)]">
                <div>
                  <div className="flex justify-between text-[color:var(--warna-eed6b3)] mb-1"><span>Perunggu &amp; Gong</span><span className="font-mono">{Math.round(groupVolumes.bronze * 100)}%</span></div>
                  <input type="range" min="0" max="1" step="0.05" value={groupVolumes.bronze} onChange={(e) => setGroupVolumes((prev: any) => ({ ...prev, bronze: Number(e.target.value) }))} className="w-full accent-[color:var(--warna-dfb47b)] cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between text-[color:var(--warna-eed6b3)] mb-1"><span>Kendhang &amp; Dawai</span><span className="font-mono">{Math.round(groupVolumes.percussionStrings * 100)}%</span></div>
                  <input type="range" min="0" max="1" step="0.05" value={groupVolumes.percussionStrings} onChange={(e) => setGroupVolumes((prev: any) => ({ ...prev, percussionStrings: Number(e.target.value) }))} className="w-full accent-[color:var(--warna-dfb47b)] cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between text-[color:var(--warna-eed6b3)] mb-1"><span>Suling &amp; Rebab</span><span className="font-mono">{Math.round(groupVolumes.windMelodic * 100)}%</span></div>
                  <input type="range" min="0" max="1" step="0.05" value={groupVolumes.windMelodic} onChange={(e) => setGroupVolumes((prev: any) => ({ ...prev, windMelodic: Number(e.target.value) }))} className="w-full accent-[color:var(--warna-dfb47b)] cursor-pointer" />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[color:rgba(var(--warna-rgb-170e09),0.9)] p-4 rounded-2xl border border-[color:rgba(var(--warna-rgb-c98e4b),0.4)]">
              <div><h4 className="font-serif text-lg sm:text-xl font-bold text-[color:var(--warna-f7ecda)]">Mainkan Ansambel</h4></div>
              <div className="inline-flex rounded-xl bg-[color:var(--warna-24160e)] p-1 border border-[color:rgba(var(--warna-rgb-c98e4b),0.4)]">
                {(['pelog', 'slendro'] as const).map((laras: any) => {
                  const active = (isPlaying ? activeGending.laras : manualLaras) === laras;
                  return (
                    <button key={laras} disabled={isPlaying} onClick={() => setManualLaras(laras)} className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${active ? 'bg-[color:var(--warna-c98e4b)] text-[color:var(--warna-170e09)]' : 'text-[color:rgba(var(--warna-rgb-eed6b3),0.7)] hover:text-[color:var(--warna-fcf8f2)] disabled:opacity-40'} capitalize`}>
                      Laras {laras}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[color:rgba(var(--warna-rgb-170e09),0.9)] p-3 sm:p-6 rounded-2xl sm:rounded-3xl border border-[color:rgba(var(--warna-rgb-c98e4b),0.5)] space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[color:var(--warna-3b2314)] pb-4">
                <div><h4 className="font-serif text-lg sm:text-xl font-bold text-[color:var(--warna-fcf8f2)]">Alat Musik</h4></div>
                <div className="flex flex-wrap gap-1.5">
                  {['Semua', 'Perunggu & Gong', 'Perkusi & Dawai', 'Tiup & Melodi'].map((grp: string) => (
                    <button key={grp} onClick={() => setInstrumentFilter(grp)} className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${instrumentFilter === grp ? 'bg-[color:var(--warna-dfb47b)] text-[color:var(--warna-170e09)]' : 'bg-[color:var(--warna-24160e)] hover:bg-[color:var(--warna-3b2314)] text-[color:var(--warna-eed6b3)] border border-[color:var(--warna-5c371e)]'}`}>
                      {grp}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {filteredInstruments.map((inst: any) => {
                  const isSel = inst.id === selectedInstrument.id;
                  return (
                    <button key={inst.id} onClick={() => setSelectedInstrumentId(inst.id)} className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${isSel ? 'bg-[color:var(--warna-3b2314)] border-[color:var(--warna-dfb47b)] text-[color:var(--warna-fcf8f2)] shadow-md ring-1 ring-[color:var(--warna-dfb47b)]' : 'bg-[color:rgba(var(--warna-rgb-24160e),0.7)] hover:bg-[color:rgba(var(--warna-rgb-3b2314),0.6)] border-[color:rgba(var(--warna-rgb-5c371e),0.6)] text-[color:rgba(var(--warna-rgb-eed6b3),0.85)]'}`}>
                      <div className="font-bold text-xs leading-tight">{inst.name}</div>
                    </button>
                  );
                })}
              </div>

              <div className="bg-gradient-to-b from-[color:var(--warna-24160e)] to-[color:var(--warna-170e09)] rounded-2xl p-3.5 sm:p-6 border border-[color:rgba(var(--warna-rgb-c98e4b),0.4)] space-y-5 mt-4">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[color:var(--warna-3b2314)] pb-3">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <h5 className="font-serif text-xl font-bold text-[color:var(--warna-dfb47b)]">{selectedInstrument.name}</h5>
                      <span className="text-xs text-[color:rgba(var(--warna-rgb-eed6b3),0.8)]">{selectedInstrument.javanese}</span>
                    </div>
                    <p className="text-[11px] font-semibold text-[color:var(--warna-c98e4b)] mt-0.5">{selectedInstrument.origin}</p>
                  </div>
                  {activeKendhangStroke && <span className="px-2.5 py-1 rounded-full bg-[color:var(--warna-7a2021)] text-[color:var(--warna-fcf8f2)] text-xs font-mono font-bold animate-pulse">Kendhang: {activeKendhangStroke}</span>}
                </div>
                <p className="text-xs sm:text-sm text-[color:rgba(var(--warna-rgb-eed6b3),0.9)] leading-relaxed">{selectedInstrument.role}</p>
                
                <div className="pt-2 min-w-0">
                  <span className="text-xs text-[color:var(--warna-c98e4b)] block mb-3">Klik atau tekan tombol angka 1–7</span>
                  <div className="w-full max-w-full overflow-x-auto overscroll-contain px-1 pb-2">
                    {renderInstrumentVisual()}
                  </div>
                  <div className="mt-6 pt-5 border-t border-[color:var(--warna-5c371e)] grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button onClick={() => triggerManualPercussion('kenong')} className={`py-3.5 px-4 rounded-2xl border font-serif font-bold text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer ${activePercussion === 'kenong' ? 'bg-[color:var(--warna-dfb47b)] text-[color:var(--warna-170e09)] border-[color:var(--warna-ffffff)] scale-105 shadow-[0_0_20px_rgba(var(--warna-rgb-dfb47b),0.8)]' : 'bg-[color:var(--warna-24160e)] hover:bg-[color:var(--warna-3b2314)] text-[color:var(--warna-eed6b3)] border-[color:rgba(var(--warna-rgb-c98e4b),0.5)]'}`}>
                      <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-[color:var(--warna-a86d38)] to-[color:var(--warna-f7ecda)] border border-[color:var(--warna-170e09)]" /><span>Kenong</span>
                    </button>
                    <button onClick={() => triggerManualPercussion('kempul')} className={`py-3.5 px-4 rounded-2xl border font-serif font-bold text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer ${activePercussion === 'kempul' ? 'bg-[color:var(--warna-dfb47b)] text-[color:var(--warna-170e09)] border-[color:var(--warna-ffffff)] scale-105 shadow-[0_0_20px_rgba(var(--warna-rgb-dfb47b),0.8)]' : 'bg-[color:var(--warna-24160e)] hover:bg-[color:var(--warna-3b2314)] text-[color:var(--warna-eed6b3)] border-[color:rgba(var(--warna-rgb-c98e4b),0.5)]'}`}>
                      <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-[color:var(--warna-82502b)] to-[color:var(--warna-dfb47b)] border border-[color:var(--warna-170e09)]" /><span>Kempul</span>
                    </button>
                    <button onClick={() => triggerManualPercussion('gong')} className={`py-3.5 px-4 rounded-2xl border font-serif font-bold text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer ${activePercussion === 'gong' ? 'bg-gradient-to-r from-[color:var(--warna-dfb47b)] via-[color:var(--warna-fff3d6)] to-[color:var(--warna-dfb47b)] text-[color:var(--warna-170e09)] border-[color:var(--warna-ffffff)] scale-105 shadow-[0_0_28px_rgba(var(--warna-rgb-dfb47b),0.95)]' : 'bg-gradient-to-r from-[color:var(--warna-7a2021)] to-[color:var(--warna-5c371e)] hover:brightness-110 text-[color:var(--warna-fcf8f2)] border-[color:rgba(var(--warna-rgb-dfb47b),0.6)]'}`}>
                      <span className="w-5 h-5 rounded-full bg-gradient-to-tr from-[color:var(--warna-c98e4b)] to-[color:var(--warna-fff3d6)] border border-[color:var(--warna-170e09)] shadow" /><span>Gong Ageng (G)</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
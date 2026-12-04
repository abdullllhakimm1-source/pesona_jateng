import React from 'react';

export const SaronVisual = ({ pads, onPlay, activeKey }: { pads: any[], onPlay: (pad: any, idx: number) => void, activeKey: string | null }) => (
  <div className="w-full flex flex-col items-center justify-end pt-4 sm:pt-8 pb-4">
    <div className="relative flex items-end justify-center gap-0.5 min-[400px]:gap-1 sm:gap-3 p-2 sm:p-6 bg-gradient-to-t from-[color:var(--warna-2a1810)] to-[color:var(--warna-1a0d06)] rounded-2xl sm:rounded-3xl border-2 sm:border-4 border-[color:var(--warna-5c371e)] shadow-[inset_0_4px_20px_rgba(var(--warna-rgb-000000),0.8),0_10px_30px_rgba(var(--warna-rgb-000000),0.5)]">
      {pads.map((pad: any, idx: number) => {
        const isActive = activeKey === `saron-${idx}`;
        const heights = ['h-40 sm:h-56', 'h-36 sm:h-52', 'h-32 sm:h-48', 'h-28 sm:h-44', 'h-24 sm:h-40', 'h-20 sm:h-36', 'h-16 sm:h-32'];
        return (
          <button key={idx} onClick={() => onPlay(pad, idx)} className={`group relative w-7 min-[400px]:w-8 sm:w-16 ${heights[idx % heights.length]} rounded-t-lg rounded-b-xl transition-all duration-100 flex flex-col items-center justify-between py-2 sm:py-3 border-2 ${isActive ? 'bg-gradient-to-b from-[color:var(--warna-fff3d6)] via-[color:var(--warna-dfb47b)] to-[color:var(--warna-a86d38)] border-[color:var(--warna-ffffff)] shadow-[0_0_20px_rgba(var(--warna-rgb-dfb47b),0.8)] scale-105 translate-y-1' : 'bg-gradient-to-b from-[color:var(--warna-dfb47b)] via-[color:var(--warna-c98e4b)] to-[color:var(--warna-82502b)] border-[color:rgba(var(--warna-rgb-eed6b3),0.8)] shadow-xl hover:brightness-110 active:scale-95 cursor-pointer'}`}>
            <div className="w-2 h-2 rounded-full bg-[color:rgba(var(--warna-rgb-170e09),0.6)] shadow-inner" />
            <span className="text-[color:var(--warna-170e09)] font-black text-lg sm:text-2xl font-serif">{pad.label.split(' ')[0]}</span>
            <div className="w-2 h-2 rounded-full bg-[color:rgba(var(--warna-rgb-170e09),0.6)] shadow-inner" />
          </button>
        );
      })}
    </div>
    <div className="w-3/4 h-4 bg-gradient-to-b from-[color:var(--warna-5c371e)] to-[color:var(--warna-2a1810)] rounded-b-xl border-x-4 border-b-4 border-[color:var(--warna-3b2314)]" />
  </div>
);

export const BonangVisual = ({ pads, onPlay, activeKey }: { pads: any[], onPlay: (pad: any, idx: number) => void, activeKey: string | null }) => (
  <div className="w-full flex flex-col items-center justify-end pt-8 pb-4">
    <div className="relative grid grid-cols-3 gap-3 sm:gap-4 p-6 sm:p-8 bg-gradient-to-t from-[color:var(--warna-2a1810)] to-[color:var(--warna-1a0d06)] rounded-3xl border-4 border-[color:var(--warna-5c371e)] shadow-[inset_0_4px_20px_rgba(var(--warna-rgb-000000),0.8),0_10px_30px_rgba(var(--warna-rgb-000000),0.5)]">
      {pads.map((pad: any, idx: number) => {
        const isActive = activeKey === `bonang-${idx}`;
        return (
          <button key={idx} onClick={() => onPlay(pad, idx)} className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-col items-center justify-center border-4 transition-all duration-100 relative ${isActive ? 'bg-gradient-to-tr from-[color:var(--warna-fff3d6)] to-[color:var(--warna-dfb47b)] border-[color:var(--warna-ffffff)] shadow-[0_0_20px_rgba(var(--warna-rgb-dfb47b),1)] scale-110' : 'bg-gradient-to-tr from-[color:var(--warna-c98e4b)] via-[color:var(--warna-dfb47b)] to-[color:var(--warna-fff3d6)] border-[color:var(--warna-5c371e)] shadow-lg hover:brightness-110 active:scale-95 cursor-pointer'}`}>
            <div className="absolute top-1.5 w-3 h-3 rounded-full bg-[color:var(--warna-82502b)] shadow-inner" />
            <span className="text-[color:var(--warna-170e09)] font-black text-sm sm:text-base font-serif mt-2">{pad.label.split(' ')[0]}</span>
          </button>
        );
      })}
    </div>
  </div>
);

export const KenongKempulVisual = ({ pads, onPlay, activeKey }: { pads: any[], onPlay: (pad: any, idx: number) => void, activeKey: string | null }) => (
  <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-6 pt-8 pb-4">
    {pads.map((pad: any, idx: number) => {
      const isActive = activeKey === `kenong-kempul-${idx}`;
      return (
        <button key={idx} onClick={() => onPlay(pad, idx)} className={`group relative flex flex-col items-center transition-all duration-100 ${isActive ? 'scale-110' : 'hover:scale-105 active:scale-95 cursor-pointer'}`}>
          <div className={`w-32 h-32 sm:w-40 sm:h-40 rounded-full flex items-center justify-center border-8 ${isActive ? 'bg-gradient-to-tr from-[color:var(--warna-fff3d6)] to-[color:var(--warna-dfb47b)] border-[color:var(--warna-ffffff)] shadow-[0_0_30px_rgba(var(--warna-rgb-dfb47b),1)]' : 'bg-gradient-to-tr from-[color:var(--warna-82502b)] to-[color:var(--warna-c98e4b)] border-[color:var(--warna-3b2314)] shadow-[0_10px_20px_rgba(var(--warna-rgb-000000),0.6)]'}`}>
            <div className="w-16 h-16 rounded-full bg-[color:rgba(var(--warna-rgb-170e09),0.4)] shadow-inner flex items-center justify-center">
              <span className="text-[color:var(--warna-eed6b3)] font-serif font-bold text-sm">{pad.label}</span>
            </div>
          </div>
          <div className="w-24 h-8 bg-gradient-to-b from-[color:var(--warna-5c371e)] to-[color:var(--warna-2a1810)] mt-2 rounded-b-xl border-x-4 border-b-4 border-[color:var(--warna-3b2314)]" />
        </button>
      );
    })}
  </div>
);

export const GongAgengVisual = ({ pads, onPlay, activeKey }: { pads: any[], onPlay: (pad: any, idx: number) => void, activeKey: string | null }) => (
  <div className="w-full flex flex-col items-center justify-end pt-8 pb-4">
    {pads.map((pad: any, idx: number) => {
      const isActive = activeKey === `gong-ageng-${idx}`;
      return (
        <button key={idx} onClick={() => onPlay(pad, idx)} className={`group relative flex flex-col items-center transition-all duration-100 ${isActive ? 'scale-105' : 'hover:scale-102 active:scale-98 cursor-pointer'}`}>
          <div className={`w-48 h-48 sm:w-64 sm:h-64 rounded-full flex items-center justify-center border-[12px] ${isActive ? 'bg-gradient-to-tr from-[color:var(--warna-fff3d6)] via-[color:var(--warna-dfb47b)] to-[color:var(--warna-fff3d6)] border-[color:var(--warna-ffffff)] shadow-[0_0_40px_rgba(var(--warna-rgb-dfb47b),1)]' : 'bg-gradient-to-tr from-[color:var(--warna-7a2021)] via-[color:var(--warna-c98e4b)] to-[color:var(--warna-7a2021)] border-[color:var(--warna-3b2314)] shadow-[0_15px_30px_rgba(var(--warna-rgb-000000),0.8)]'}`}>
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[color:rgba(var(--warna-rgb-170e09),0.5)] shadow-inner flex items-center justify-center">
              <span className="text-[color:var(--warna-dfb47b)] font-serif font-bold text-lg">{pad.label}</span>
            </div>
          </div>
        </button>
      );
    })}
  </div>
);

export const GenderVisual = ({ pads, onPlay, activeKey }: { pads: any[], onPlay: (pad: any, idx: number) => void, activeKey: string | null }) => (
  <div className="w-full flex flex-col items-center justify-end pt-8 pb-4">
    <div className="relative flex items-end justify-center gap-1 sm:gap-3 p-2 sm:p-6 bg-gradient-to-t from-[color:var(--warna-2a1810)] to-[color:var(--warna-1a0d06)] rounded-3xl border-4 border-[color:var(--warna-5c371e)] shadow-[inset_0_4px_20px_rgba(var(--warna-rgb-000000),0.8)]">
      {pads.map((pad: any, idx: number) => {
        const isActive = activeKey === `gender-${idx}`;
        return (
          <button key={idx} onClick={() => onPlay(pad, idx)} className={`group relative w-7 min-[400px]:w-8 sm:w-14 h-32 sm:h-40 rounded-xl flex flex-col items-center justify-between py-2 border-2 transition-all duration-100 ${isActive ? 'bg-gradient-to-b from-[color:var(--warna-fff3d6)] via-[color:var(--warna-dfb47b)] to-[color:var(--warna-a86d38)] border-[color:var(--warna-ffffff)] shadow-[0_0_20px_rgba(var(--warna-rgb-dfb47b),0.8)] translate-y-1' : 'bg-gradient-to-b from-[color:var(--warna-dfb47b)] to-[color:var(--warna-82502b)] border-[color:rgba(var(--warna-rgb-eed6b3),0.6)] shadow-lg hover:brightness-110 active:scale-95 cursor-pointer'}`}>
            <div className="w-1.5 h-1.5 rounded-full bg-[color:rgba(var(--warna-rgb-170e09),0.6)]" />
            <span className="text-[color:var(--warna-170e09)] font-black text-sm sm:text-lg font-serif">{pad.label.split(' ')[0]}</span>
            <div className="w-1.5 h-1.5 rounded-full bg-[color:rgba(var(--warna-rgb-170e09),0.6)]" />
            <div className={`absolute -bottom-10 w-full h-10 rounded-b-full border-2 border-[color:var(--warna-5c371e)] ${isActive ? 'bg-[color:var(--warna-a86d38)]' : 'bg-[color:var(--warna-3b2314)]'} -z-10`} />
          </button>
        );
      })}
    </div>
  </div>
);

export const GambangVisual = ({ pads, onPlay, activeKey }: { pads: any[], onPlay: (pad: any, idx: number) => void, activeKey: string | null }) => (
  <div className="w-full flex flex-col items-center justify-end pt-8 pb-4">
    <div className="relative flex items-end justify-center gap-1.5 sm:gap-2 p-4 sm:p-6 bg-gradient-to-t from-[color:var(--warna-2a1810)] to-[color:var(--warna-1a0d06)] rounded-3xl border-4 border-[color:var(--warna-5c371e)] shadow-[inset_0_4px_20px_rgba(var(--warna-rgb-000000),0.8)]">
      {pads.map((pad: any, idx: number) => {
        const isActive = activeKey === `gambang-${idx}`;
        const heights = ['h-36 sm:h-48', 'h-32 sm:h-44', 'h-28 sm:h-40', 'h-24 sm:h-36', 'h-20 sm:h-32'];
        return (
          <button key={idx} onClick={() => onPlay(pad, idx)} className={`group relative w-8 sm:w-10 ${heights[idx % heights.length]} rounded-md flex flex-col items-center justify-center border-2 transition-all duration-100 ${isActive ? 'bg-gradient-to-b from-[color:var(--warna-fff3d6)] to-[color:var(--warna-dfb47b)] border-[color:var(--warna-ffffff)] shadow-[0_0_15px_rgba(var(--warna-rgb-dfb47b),0.8)] translate-y-1' : 'bg-gradient-to-b from-[color:var(--warna-eed6b3)] to-[color:var(--warna-a86d38)] border-[color:var(--warna-82502b)] shadow-md hover:brightness-110 active:scale-95 cursor-pointer'}`}>
            <span className="text-[color:var(--warna-170e09)] font-black text-xs sm:text-sm font-serif writing-vertical-rl">{pad.label.split(' ')[1]}</span>
          </button>
        );
      })}
    </div>
    <div className="w-[80%] h-6 mt-2 bg-gradient-to-b from-[color:var(--warna-82502b)] to-[color:var(--warna-3b2314)] rounded-full border-2 border-[color:var(--warna-24160e)]" />
  </div>
);

export const KendhangVisual = ({ pads, onPlay, activeKey }: { pads: any[], onPlay: (pad: any, idx: number) => void, activeKey: string | null }) => (
  <div className="w-full flex flex-col items-center justify-end pt-8 pb-4">
    <div className="flex flex-wrap items-center justify-center gap-4">
      {pads.map((pad: any, idx: number) => {
        const isActive = activeKey === `kendhang-${idx}`;
        return (
          <button key={idx} onClick={() => onPlay(pad, idx)} className={`group flex flex-col items-center gap-2 transition-all duration-100 ${isActive ? 'scale-110' : 'hover:scale-105 active:scale-95 cursor-pointer'}`}>
            <div className={`w-24 h-32 rounded-full flex flex-col items-center justify-center border-4 shadow-xl transition-colors ${isActive ? 'bg-[color:var(--warna-fff3d6)] border-[color:var(--warna-ffffff)] shadow-[0_0_20px_rgba(var(--warna-rgb-dfb47b),1)]' : 'bg-gradient-to-b from-[color:var(--warna-dfb47b)] to-[color:var(--warna-82502b)] border-[color:var(--warna-3b2314)]'}`}>
              <div className="w-16 h-16 rounded-full bg-[color:rgba(var(--warna-rgb-170e09),0.2)] flex items-center justify-center mb-2">
                <span className="text-[color:var(--warna-170e09)] font-bold text-sm font-serif">{pad.label.split(' ')[0]}</span>
              </div>
              <div className="w-20 h-4 bg-[color:rgba(var(--warna-rgb-170e09),0.3)] rounded-full" />
            </div>
            <span className="text-xs text-[color:var(--warna-eed6b3)] font-bold">{pad.label}</span>
          </button>
        );
      })}
    </div>
  </div>
);

export const SitiranVisual = ({ pads, onPlay, activeKey }: { pads: any[], onPlay: (pad: any, idx: number) => void, activeKey: string | null }) => (
  <div className="w-full flex flex-col items-center justify-end pt-8 pb-4">
    <div className="relative p-6 bg-gradient-to-t from-[color:var(--warna-2a1810)] to-[color:var(--warna-1a0d06)] rounded-3xl border-4 border-[color:var(--warna-5c371e)] shadow-[inset_0_4px_20px_rgba(var(--warna-rgb-000000),0.8)]">
      <div className="grid grid-cols-2 gap-3">
        {pads.map((pad: any, idx: number) => {
          const isActive = activeKey === `sitiran-${idx}`;
          return (
            <button key={idx} onClick={() => onPlay(pad, idx)} className={`px-4 py-3 rounded-xl border-2 font-bold text-xs transition-all duration-100 ${isActive ? 'bg-[color:var(--warna-dfb47b)] text-[color:var(--warna-170e09)] border-[color:var(--warna-ffffff)] shadow-[0_0_15px_rgba(var(--warna-rgb-dfb47b),0.8)] scale-105' : 'bg-[color:var(--warna-3b2314)] text-[color:var(--warna-eed6b3)] border-[color:var(--warna-82502b)] hover:bg-[color:var(--warna-5c371e)] active:scale-95 cursor-pointer'}`}>
              {pad.label}
            </button>
          );
        })}
      </div>
    </div>
  </div>
);

export const SulingVisual = ({ pads, onPlay, activeKey }: { pads: any[], onPlay: (pad: any, idx: number) => void, activeKey: string | null }) => (
  <div className="w-full flex flex-col items-center justify-end pt-8 pb-4">
    <div className="flex flex-col sm:flex-row items-center gap-4">
      <div className="w-8 h-48 sm:h-64 bg-gradient-to-b from-[color:var(--warna-eed6b3)] via-[color:var(--warna-c98e4b)] to-[color:var(--warna-82502b)] rounded-full border-2 border-[color:var(--warna-5c371e)] shadow-lg relative flex flex-col justify-center items-center">
        {pads.map((_: any, i: number) => (
          <div key={i} className="w-4 h-4 bg-[color:var(--warna-170e09)] rounded-full my-2 shadow-inner" />
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {pads.map((pad: any, idx: number) => {
          const isActive = activeKey === `suling-${idx}`;
          return (
            <button key={idx} onClick={() => onPlay(pad, idx)} className={`px-3 py-2 rounded-lg border-2 text-xs font-bold transition-all duration-100 ${isActive ? 'bg-[color:var(--warna-dfb47b)] text-[color:var(--warna-170e09)] border-[color:var(--warna-ffffff)] shadow-[0_0_15px_rgba(var(--warna-rgb-dfb47b),0.8)] scale-105' : 'bg-[color:var(--warna-3b2314)] text-[color:var(--warna-eed6b3)] border-[color:var(--warna-82502b)] hover:bg-[color:var(--warna-5c371e)] active:scale-95 cursor-pointer'}`}>
              {pad.label}
            </button>
          );
        })}
      </div>
    </div>
  </div>
);

export const RebabVisual = ({ pads, onPlay, activeKey }: { pads: any[], onPlay: (pad: any, idx: number) => void, activeKey: string | null }) => (
  <div className="w-full flex flex-col items-center justify-end pt-8 pb-4">
    <div className="flex flex-col items-center gap-4">
      <div className="w-32 h-40 bg-gradient-to-b from-[color:var(--warna-82502b)] to-[color:var(--warna-3b2314)] rounded-t-full border-4 border-[color:var(--warna-24160e)] shadow-xl relative flex flex-col items-center pt-6">
        <div className="w-24 h-24 rounded-full bg-[color:var(--warna-eed6b3)] border-2 border-[color:var(--warna-5c371e)] flex items-center justify-center">
          <div className="w-2 h-20 bg-[color:var(--warna-170e09)] rounded-full rotate-12" />
        </div>
        <div className="w-4 h-24 bg-[color:var(--warna-24160e)] mt-4 rounded-b-lg" />
      </div>
      <div className="flex flex-wrap justify-center gap-2 mt-4">
        {pads.map((pad: any, idx: number) => {
          const isActive = activeKey === `rebab-${idx}`;
          return (
            <button key={idx} onClick={() => onPlay(pad, idx)} className={`px-3 py-2 rounded-lg border-2 text-xs font-bold transition-all duration-100 ${isActive ? 'bg-[color:var(--warna-dfb47b)] text-[color:var(--warna-170e09)] border-[color:var(--warna-ffffff)] shadow-[0_0_15px_rgba(var(--warna-rgb-dfb47b),0.8)] scale-105' : 'bg-[color:var(--warna-3b2314)] text-[color:var(--warna-eed6b3)] border-[color:var(--warna-82502b)] hover:bg-[color:var(--warna-5c371e)] active:scale-95 cursor-pointer'}`}>
              {pad.label}
            </button>
          );
        })}
      </div>
    </div>
  </div>
);
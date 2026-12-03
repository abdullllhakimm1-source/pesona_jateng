import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface LandingScreenProps {
  onStart: () => void;
}

// Lama transisi dari menu pembuka ke situs utama (ms).
const OPEN_DURATION = 1900;

export const LandingScreen: React.FC<LandingScreenProps> = ({ onStart }) => {
  const [ready, setReady] = useState(false);
  const [opening, setOpening] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Tunggu gambar selesai dimuat supaya animasi masuk mulus
  useEffect(() => {
    let done = false;
    const go = () => {
      if (!done) {
        done = true;
        setReady(true);
      }
    };
    const img = new Image();
    img.onload = go;
    img.onerror = go;
    img.src = '/javanese-golden-cloud-menu-background.png';
    const fallback = setTimeout(go, 2500);
    return () => clearTimeout(fallback);
  }, []);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const handleStart = () => {
    if (opening) return;
    setOpening(true);
    timerRef.current = setTimeout(onStart, OPEN_DURATION);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden font-sans ${opening ? 'pointer-events-none' : ''}`}
    >
      <style>{`
        @media (max-width: 639px) {
          .landing-title { font-size: clamp(2.6rem, 13vw, 4rem) !important; }
          .landing-content { padding-left: 1.25rem; padding-right: 1.25rem; }
        }
        @keyframes cahayaLedak {
          0%   { opacity: 0; transform: translate(-50%, -50%) scale(0.4); }
          35%  { opacity: 1; }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(2.6); }
        }
        @keyframes awanMengambang {
          0%, 100% { transform: perspective(900px) translate3d(0, 0, 0) rotateX(0deg) rotateY(-6deg); }
          50% { transform: perspective(900px) translate3d(0, -6px, 16px) rotateX(3deg) rotateY(4deg); }
        }
        @keyframes awanGeserKiri {
          0% { transform: perspective(900px) translate3d(0, -3px, 10px) rotateX(2deg) rotateY(-5deg); opacity: 0.78; }
          100% { transform: perspective(900px) translate3d(-120vw, -12px, 80px) rotateX(8deg) rotateY(-28deg) rotateZ(-10deg); opacity: 0; }
        }
        @keyframes awanGeserKanan {
          0% { transform: perspective(900px) translate3d(0, -3px, 10px) rotateX(2deg) rotateY(5deg); opacity: 0.78; }
          100% { transform: perspective(900px) translate3d(120vw, -12px, 80px) rotateX(8deg) rotateY(28deg) rotateZ(10deg); opacity: 0; }
        }
        .cahaya-ledak { animation: cahayaLedak ${OPEN_DURATION}ms ease-out 200ms both; }
        .awan-3d {
          transform-box: fill-box;
          transform-origin: center;
          transform-style: preserve-3d;
          animation: awanMengambang 8s ease-in-out infinite;
          filter: drop-shadow(0 10px 12px rgba(0,0,0,0.55));
        }
        .awan-3d-kanan { animation-delay: -4s; animation-direction: alternate-reverse; }
        .awan-3d-kecil { animation-duration: 10s; }
        .awan-3d.awan-membuka.awan-3d-kiri { animation: awanGeserKiri ${OPEN_DURATION - 300}ms cubic-bezier(0.65, 0, 0.35, 1) both; }
        .awan-3d.awan-membuka.awan-3d-kanan { animation: awanGeserKanan ${OPEN_DURATION - 300}ms cubic-bezier(0.65, 0, 0.35, 1) both; }
        @media (prefers-reduced-motion: reduce) {
          .cahaya-ledak {
            animation-duration: 1ms; animation-delay: 0ms;
          }
          .awan-3d { animation: none; }
          .awan-3d.awan-membuka.awan-3d-kiri, .awan-3d.awan-membuka.awan-3d-kanan {
            animation-duration: 1ms; animation-delay: 0ms;
          }
        }
      `}</style>

      {/* Latar menu memudar saat situs utama muncul. */}
      <div
        className="absolute inset-0 bg-[#050201] bg-cover bg-center transition-opacity ease-in"
        style={{
          opacity: opening ? 0 : 1,
          transitionDuration: `${OPEN_DURATION - 700}ms`,
          transitionDelay: opening ? '600ms' : '0ms',
          backgroundImage:
            'linear-gradient(rgba(8,4,2,0.12), rgba(8,4,2,0.12)), url("/javanese-golden-cloud-menu-background.png")',
        }}
      />

      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full pointer-events-none"
        viewBox="0 0 1360 768"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="awanEmas" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#C98E4B" />
            <stop offset="0.5" stopColor="#75401F" />
            <stop offset="1" stopColor="#32190E" />
          </linearGradient>
          <linearGradient id="awanKilau" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#F4CC83" stopOpacity="0.82" />
            <stop offset="1" stopColor="#C98E4B" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[
          { x: -18, y: 8, scale: 1.12, side: 'awan-3d-kiri' },
          { x: 1090, y: 12, scale: 1.05, side: 'awan-3d-kanan' },
          { x: 188, y: 142, scale: 0.72, side: 'awan-3d-kiri awan-3d-kecil' },
          { x: 890, y: 144, scale: 0.75, side: 'awan-3d-kanan awan-3d-kecil' },
        ].map((cloud, index) => (
          <g key={index} transform={`translate(${cloud.x} ${cloud.y}) scale(${cloud.scale})`}>
            <g className={`awan-3d ${cloud.side} ${opening ? 'awan-membuka' : ''}`} opacity="0.78">
              <path
                d="M18 87 C5 81 8 64 22 60 C10 48 18 34 33 35 C27 20 43 12 57 20 C62 5 80 5 89 17 C101 3 121 6 127 22 C144 11 162 18 162 35 C181 28 195 43 189 57 C207 58 214 75 202 86 C191 97 174 93 162 96 H36 C27 96 20 93 18 87 Z"
                transform="translate(0 8)"
                fill="#170B06"
                stroke="#281209"
                strokeWidth="3"
              />
              <path
                d="M18 87 C5 81 8 64 22 60 C10 48 18 34 33 35 C27 20 43 12 57 20 C62 5 80 5 89 17 C101 3 121 6 127 22 C144 11 162 18 162 35 C181 28 195 43 189 57 C207 58 214 75 202 86 C191 97 174 93 162 96 H36 C27 96 20 93 18 87 Z"
                fill="url(#awanEmas)"
                stroke="#D39A55"
                strokeWidth="3"
              />
              <path
                d="M25 57 C20 47 28 39 38 41 C34 30 47 24 57 31 C63 18 78 18 87 29 C97 17 113 20 119 32 C131 25 145 32 145 44 C158 40 169 49 165 59"
                fill="none"
                stroke="url(#awanKilau)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M37 73 C49 57 66 64 61 74 C57 82 47 78 51 70 M83 80 C67 69 75 48 90 53 C102 57 97 71 87 67 M132 75 C121 65 126 51 138 51 C149 52 151 64 143 68"
                fill="none"
                stroke="#F1C982"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.68"
              />
            </g>
          </g>
        ))}
      </svg>

      {/* Cahaya emas di tengah */}
      <div
        className={`${opening ? 'cahaya-ledak' : ''} absolute left-1/2 top-1/2 h-[70vh] w-[70vh] rounded-full pointer-events-none transition-opacity duration-[1800ms]`}
        style={{
          transform: 'translate(-50%, -50%)',
          opacity: ready ? 1 : 0,
          background:
            'radial-gradient(circle, rgba(223,180,123,0.22) 0%, rgba(223,180,123,0) 65%)',
        }}
      />

      <div
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050201]/40 to-transparent pointer-events-none transition-opacity duration-700"
        style={{ opacity: opening ? 0 : 1 }}
      />

      {/* Konten tengah */}
      <div
        className="landing-content relative z-20 h-full flex items-center justify-center px-6 transition-all duration-[1200ms] ease-out"
        style={{
          opacity: ready && !opening ? 1 : 0,
          transform: opening ? 'scale(0.96)' : ready ? 'translateY(0)' : 'translateY(16px)',
          transitionDuration: opening ? '600ms' : '1200ms',
          transitionDelay: ready && !opening ? '700ms' : '0ms',
        }}
      >
        <div className="flex flex-col items-center text-center max-w-xl -mt-6 md:-mt-10">
          <div className="mb-5 flex items-center gap-4">
            <div className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#C98E4B]/70" />
            <span className="text-[#DFB47B] text-base sm:text-lg font-semibold drop-shadow-md">
              ꦥꦼꦱꦺꦴꦤꦗꦮꦠꦼꦔꦃ
            </span>
            <div className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#C98E4B]/70" />
          </div>

          <h1 className="landing-title font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-[#FCF8F2] leading-[1.05] tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,1)]">
            Pesona
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#F7ECDA] via-[#DFB47B] to-[#C98E4B] pb-2">
              Jawa Tengah
            </span>
          </h1>

          <div className="flex items-center justify-center gap-3 my-5 opacity-90">
            <div className="w-14 h-px bg-gradient-to-r from-transparent to-[#C98E4B]" />
            <div className="w-2 h-2 rotate-45 border border-[#DFB47B] bg-[#DFB47B]/30" />
            <div className="w-14 h-px bg-gradient-to-l from-transparent to-[#C98E4B]" />
          </div>

          <p className="text-[#EED6B3] text-sm sm:text-base leading-relaxed max-w-md mb-8 drop-shadow-[0_2px_12px_rgba(0,0,0,1)]">
            Jelajahi batik, gamelan, kuliner, dan wisata Jawa Tengah dalam satu tempat.
          </p>

          <button
            onClick={handleStart}
            className="group inline-flex items-center justify-center gap-3 px-9 py-3.5 rounded-xl bg-gradient-to-b from-[#F7ECDA] to-[#C98E4B] hover:from-white hover:to-[#DFB47B] text-[#120A06] font-bold text-base shadow-[0_0_30px_rgba(223,180,123,0.35)] hover:shadow-[0_0_50px_rgba(223,180,123,0.7)] border border-[#EED6B3]/50 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DFB47B] cursor-pointer"
          >
            <Sparkles className="w-5 h-5" />
            <span>Mulai Jelajah</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
import React, { useId } from 'react';

type Variant = 'kawung' | 'parang' | 'truntum' | string;

/**
 * Pola batik yang BERULANG (tile), bukan gambar tunggal yang di-stretch.
 * Warna emas tipis, cocok di latar gelap maupun krem.
 */
export function BatikPatternBackground({
  variant = 'kawung',
  className = '',
}: {
  variant?: Variant;
  className?: string;
}) {
  const rawId = useId();
  const id = `batik-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`;

  let size = 64;
  let tile: React.ReactNode;
  let transform: string | undefined;

  if (variant === 'parang') {
    // Parang: gelombang diagonal berlapis
    size = 56;
    transform = 'rotate(-45)';
    tile = (
      <g fill="none" stroke="var(--warna-c98e4b)" strokeWidth="1.4" strokeLinecap="round" opacity="0.9">
        <path d="M0 14 Q14 0 28 14 T56 14" />
        <path d="M0 28 Q14 14 28 28 T56 28" opacity="0.7" />
        <path d="M0 42 Q14 28 28 42 T56 42" />
        <path d="M0 56 Q14 42 28 56 T56 56" opacity="0.7" />
        <circle cx="14" cy="21" r="1.6" fill="var(--warna-dfb47b)" stroke="none" />
        <circle cx="42" cy="49" r="1.6" fill="var(--warna-dfb47b)" stroke="none" />
      </g>
    );
  } else if (variant === 'truntum') {
    // Truntum: bunga bintang kecil bertabur
    size = 48;
    tile = (
      <g fill="none" stroke="var(--warna-c98e4b)" strokeWidth="1.2" strokeLinecap="round">
        <path d="M24 16 V32 M16 24 H32 M18.3 18.3 L29.7 29.7 M29.7 18.3 L18.3 29.7" />
        <circle cx="24" cy="24" r="2.4" fill="var(--warna-dfb47b)" stroke="none" />
        <circle cx="0" cy="0" r="1.6" fill="var(--warna-c98e4b)" stroke="none" />
        <circle cx="48" cy="0" r="1.6" fill="var(--warna-c98e4b)" stroke="none" />
        <circle cx="0" cy="48" r="1.6" fill="var(--warna-c98e4b)" stroke="none" />
        <circle cx="48" cy="48" r="1.6" fill="var(--warna-c98e4b)" stroke="none" />
      </g>
    );
  } else {
    // Kawung: empat elips membentuk bunga
    size = 64;
    tile = (
      <g fill="none" stroke="var(--warna-c98e4b)" strokeWidth="1.3">
        <ellipse cx="32" cy="16" rx="10" ry="16" />
        <ellipse cx="32" cy="48" rx="10" ry="16" />
        <ellipse cx="16" cy="32" rx="16" ry="10" />
        <ellipse cx="48" cy="32" rx="16" ry="10" />
        <circle cx="32" cy="32" r="3" fill="var(--warna-dfb47b)" stroke="none" />
      </g>
    );
  }

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      <svg className="w-full h-full opacity-[0.22]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={id}
            width={size}
            height={size}
            patternUnits="userSpaceOnUse"
            patternTransform={transform}
          >
            {tile}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}

export function BatikBorderStrip() {
  return (
    <div className="w-full h-1.5 bg-gradient-to-r from-[color:var(--warna-24160e)] via-[color:var(--warna-c98e4b)] to-[color:var(--warna-24160e)]" />
  );
}

export function GununganOrnament({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 300" fill="currentColor">
      <path d="M100 10 Q180 120, 150 250 Q130 290, 100 295 Q70 290, 50 250 Q20 120, 100 10 Z" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M100 40 Q140 130, 120 230 Q110 270, 100 280 Q90 270, 80 230 Q60 130, 100 40 Z" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
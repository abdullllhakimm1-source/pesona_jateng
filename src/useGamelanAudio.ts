import { useState, useRef, useEffect, useCallback } from 'react';

export function useGamelanAudio() {
  const [isMuted, setIsMuted] = useState(false);
  // Default volume tiap kelompok alat (0.8 = 80%); ubah angka ini untuk nilai awal baru.
  const [groupVolumes, setGroupVolumes] = useState({
    bronze: 0.8,
    percussionStrings: 0.8,
    windMelodic: 0.8,
  });
  // Volume utama semua alat; 1 = 100%. Batas slider ada di GamelanSection.tsx.
  const [masterVolume, setMasterVolume] = useState(1);

  const ctxRef = useRef<AudioContext | null>(null);
  const outputGain = useRef<GainNode | null>(null);
  // Menyimpan referensi gain node untuk masing-masing grup volume
  const masterGains = useRef<Record<string, GainNode | null>>({
    bronze: null,
    percussionStrings: null,
    windMelodic: null,
  });

  // Inisialisasi Audio Context (harus dilakukan setelah user berinteraksi)
  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      ctxRef.current = new AudioContext();
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  useEffect(() => {
    const ctx = getCtx();
    
    if (!outputGain.current) {
      outputGain.current = ctx.createGain();
      outputGain.current.connect(ctx.destination);
    }

    // Setup gain per grup agar volume bisa diatur terpisah
    if (!masterGains.current.bronze) {
      masterGains.current.bronze = ctx.createGain();
      masterGains.current.bronze.connect(outputGain.current);
    }
    if (!masterGains.current.percussionStrings) {
      masterGains.current.percussionStrings = ctx.createGain();
      masterGains.current.percussionStrings.connect(outputGain.current);
    }
    if (!masterGains.current.windMelodic) {
      masterGains.current.windMelodic = ctx.createGain();
      masterGains.current.windMelodic.connect(outputGain.current);
    }
  }, [getCtx]);

  // Update volume utama dan tiap grup saat pengaturan berubah
  useEffect(() => {
    const now = ctxRef.current?.currentTime || 0;
    outputGain.current?.gain.setTargetAtTime(isMuted ? 0 : masterVolume, now, 0.05);
    if (masterGains.current.bronze) masterGains.current.bronze.gain.setTargetAtTime(groupVolumes.bronze, now, 0.05);
    if (masterGains.current.percussionStrings) masterGains.current.percussionStrings.gain.setTargetAtTime(groupVolumes.percussionStrings, now, 0.05);
    if (masterGains.current.windMelodic) masterGains.current.windMelodic.gain.setTargetAtTime(groupVolumes.windMelodic, now, 0.05);
  }, [groupVolumes, isMuted, masterVolume]);

  // Helper untuk memutar nada Perunggu (Saron, Bonang, dll)
  const playBronzeNote = useCallback((freq: number, type: 'saron' | 'bonang' = 'saron') => {
    const ctx = getCtx();
    if (!masterGains.current.bronze || isMuted) return;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = type === 'bonang' ? 'sine' : 'triangle';
    osc.frequency.value = freq;

    filter.type = 'lowpass';
    filter.frequency.value = type === 'bonang' ? 3000 : 2000;

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.6, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGains.current.bronze);

    osc.start(now);
    osc.stop(now + 1.6);
  }, [getCtx, isMuted]);

  // Helper untuk Kempul & Kenong
  const playKenongOrKempul = useCallback((type: string) => {
    const ctx = getCtx();
    if (!masterGains.current.bronze || isMuted) return;

    const freq = type === 'kenong' ? 440 : 220; // Kenong lebih tinggi
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.value = freq;

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.8, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.5); // Decay lebih panjang

    osc.connect(gain);
    gain.connect(masterGains.current.bronze);

    osc.start(now);
    osc.stop(now + 2.6);
  }, [getCtx, isMuted]);

  // 🔥 SULAPAN SUARA GONG AGENG AGAR JAUH LEBIH MEGAH 🔥
  const playGongAgeng = useCallback(() => {
    const ctx = getCtx();
    if (!masterGains.current.bronze || isMuted) return;

    const now = ctx.currentTime;
    
    // 1. Buat Filter Lowpass agar suara tidak "pecah" (Buzzer)
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, now);
    filter.frequency.exponentialRampToValueAtTime(150, now + 4); // Frekuensi makin lama makin gelap

    // 2. Buat Gain Envelope (Gema yang sangat panjang)
    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(1, now + 0.1); // Serangan awal (pukulan)
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 8); // Gema 8 detik

    // 3. Gabungkan 3 Osilator untuk Harmoni Gong yang Tebal
    // Osilator 1: Fundamental (Nada Dasar)
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(65.41, now); // Nada C2 (sangat rendah)

    // Osilator 2: Harmonik 1 (Sedikit lebih tinggi)
    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(98.00, now); // Nada G2

    // Osilator 3: "Rasa Metal" Gong
    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(130.81, now); // Nada C3
    osc3.detune.setValueAtTime(15, now); // Sedikit sumbang agar terdengar seperti metal asli

    // Routing: Osilator -> Filter -> Gain -> Speaker
    osc1.connect(filter);
    osc2.connect(filter);
    osc3.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(masterGains.current.bronze);

    // Mainkan!
    osc1.start(now);
    osc2.start(now);
    osc3.start(now);

    // Hentikan setelah 9 detik
    osc1.stop(now + 9);
    osc2.stop(now + 9);
    osc3.stop(now + 9);
  }, [getCtx, isMuted]);

  // Gender
  const playGenderTone = useCallback((freq: number) => {
    const ctx = getCtx();
    if (!masterGains.current.bronze || isMuted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.5, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    osc.connect(gain);
    gain.connect(masterGains.current.bronze);
    osc.start(now);
    osc.stop(now + 1.3);
  }, [getCtx, isMuted]);

  // Gambang (Kayu)
  const playGambangTone = useCallback((freq: number) => {
    const ctx = getCtx();
    if (!masterGains.current.bronze || isMuted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.6, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4); // Kayu lebih pendek
    osc.connect(gain);
    gain.connect(masterGains.current.bronze);
    osc.start(now);
    osc.stop(now + 0.5);
  }, [getCtx, isMuted]);

  // Kendhang (Kulit)
  const playKendhangStroke = useCallback((stroke: string) => {
    const ctx = getCtx();
    if (!masterGains.current.percussionStrings || isMuted) return;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const isNdang = stroke === 'ndang';
    osc.frequency.setValueAtTime(isNdang ? 200 : 100, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.2);

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.8, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    osc.connect(gain);
    gain.connect(masterGains.current.percussionStrings);
    osc.start(now);
    osc.stop(now + 0.5);
  }, [getCtx, isMuted]);

  // Sitiran
  const playSitiranTone = useCallback((freq: number, isArpeggio: boolean, scaleFreqs: number[]) => {
    const ctx = getCtx();
    if (!masterGains.current.percussionStrings || isMuted) return;
    const now = ctx.currentTime;
    
    const playSingle = (f: number, delay: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0, now + delay);
      gain.gain.linearRampToValueAtTime(0.3, now + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.8);
      osc.connect(gain);
      gain.connect(masterGains.current!.percussionStrings!);
      osc.start(now + delay);
      osc.stop(now + delay + 0.9);
    };

    if (isArpeggio) {
      scaleFreqs.forEach((f, i) => playSingle(f, i * 0.1));
    } else {
      playSingle(freq, 0);
    }
  }, [getCtx, isMuted]);

  // Suling (Flute)
  const playSulingTone = useCallback((freq: number) => {
    const ctx = getCtx();
    if (!masterGains.current.windMelodic || isMuted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    
    // Sedikit vibrato (goyang khas suling)
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 5;
    lfoGain.gain.value = 3;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.4, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2);

    osc.connect(gain);
    gain.connect(masterGains.current.windMelodic);
    
    lfo.start(now);
    osc.start(now);
    lfo.stop(now + 2.1);
    osc.stop(now + 2.1);
  }, [getCtx, isMuted]);

  // Rebab (Gesek)
  const playRebabTone = useCallback((freq: number) => {
    const ctx = getCtx();
    if (!masterGains.current.windMelodic || isMuted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.value = freq;

    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.15);
    gain.gain.setValueAtTime(0.3, now + 0.8); // Tahan suara gesekan
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

    osc.connect(gain);
    gain.connect(masterGains.current.windMelodic);
    osc.start(now);
    osc.stop(now + 1.6);
  }, [getCtx, isMuted]);

  return {
    isMuted, setIsMuted,
    groupVolumes, setGroupVolumes, masterVolume, setMasterVolume,
    playBronzeNote, playKenongOrKempul, playGongAgeng,
    playGenderTone, playGambangTone, playKendhangStroke,
    playSitiranTone, playSulingTone, playRebabTone,
  };
}
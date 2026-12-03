export type LarasType = 'pelog' | 'slendro';

export interface BatikMotif {
  id: string;
  name: string;
  javanese: string;
  origin: string;
  meaning: string;
  philosophy: string;
  occasion: string;
  patternType: string;
  image: string; 
}

export interface ScaleItem {
  num: number;
  name: string;
  freq: number;
}

export interface GendingSequenceItem {
  noteIdx: number | null;
  perc?: 'kenong' | 'kempul' | 'gong' | null;
  kendhang?: 'tak' | 'tong' | 'ndang' | 'dhung' | null;
}

export interface Gending {
  id: string;
  title: string;
  javanese: string;
  laras: LarasType;
  mood: string;
  desc: string;
  sequence: GendingSequenceItem[];
}

export interface InstrumentPad {
  label: string;
  noteIdx?: number;
  perc?: 'kenong' | 'kempul' | 'gong';
  stroke?: 'tak' | 'tong' | 'ndang' | 'dhung';
  arpeggio?: boolean;
}

export interface TraditionalInstrument {
  id: string;
  name: string;
  javanese: string;
  group: 'Perunggu & Gong' | 'Perkusi & Dawai' | 'Tiup & Melodi';
  origin: string;
  role: string;
  pads: InstrumentPad[];
}

export interface CulinaryItem {
  id: string;
  name: string;
  javanese: string;
  city: string;
  category: 'Makanan Berat' | 'Jajanan & Manis' | 'Minuman Hangat';
  tasteProfile: {
    manis: number;
    gurih: number;
    pedas: number;
  };
  legendarySpot: string;
  history: string;
  ingredients: string[];
  steps: string;
  image: string;
}

export interface TourismDestination {
  id: string;
  name: string;
  javanese: string;
  location: string;
  category: 'Candi & Sejarah' | 'Alam & Pegunungan' | 'Budaya & Keraton' | 'Pesisir & Bahari';
  hours: string;
  ticketPrice: number;
  ticketLabel: string;
  bestTime: string;
  tips: string;
  description: string;
  image: string;
}

export interface ItineraryItem {
  id: string;
  day: number;
}
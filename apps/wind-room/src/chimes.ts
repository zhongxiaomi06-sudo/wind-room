export type ChimeId =
  | 'bamboo'
  | 'aged-brass'
  | 'aqua-glass'
  | 'wood-cubes'
  | 'cast-iron'
  | 'smoke-glass'
  | 'blue-ceramic'
  | 'shell'
  | 'silver-tube'
  | 'jade-tablets'
  | 'stoneware-double';

export type Voice = 'breath' | 'bell' | 'glass' | 'knock' | 'gong' | 'ceramic' | 'shell' | 'tube' | 'stone';

export interface ChimeMaterial {
  id: ChimeId;
  label: string;
  shortLabel: string;
  family: string;
  voice: Voice;
  degrees: readonly number[];
  register: number;
  decay: number;
  color: string;
  free: true;
}

export const CHIMES: Record<ChimeId, ChimeMaterial> = {
  bamboo: { id: 'bamboo', label: 'Bamboo breath', shortLabel: 'Bamboo', family: 'bamboo', voice: 'breath', degrees: [0, 2, 7], register: 4, decay: 1.25, color: '#c79854', free: true },
  'aged-brass': { id: 'aged-brass', label: 'Aged brass bell', shortLabel: 'Brass', family: 'brass', voice: 'bell', degrees: [0, 5, 9], register: 4, decay: 2.4, color: '#986b3d', free: true },
  'aqua-glass': { id: 'aqua-glass', label: 'Aqua glass furin', shortLabel: 'Furin', family: 'glass', voice: 'glass', degrees: [2, 7, 9], register: 5, decay: 2.8, color: '#8bc8ce', free: true },
  'wood-cubes': { id: 'wood-cubes', label: 'Geometric wood', shortLabel: 'Wood', family: 'wood', voice: 'knock', degrees: [0, 5, 7], register: 4, decay: 0.9, color: '#b47d4c', free: true },
  'cast-iron': { id: 'cast-iron', label: 'Matte cast iron', shortLabel: 'Iron', family: 'iron', voice: 'gong', degrees: [0, 5], register: 3, decay: 3.2, color: '#41484b', free: true },
  'smoke-glass': { id: 'smoke-glass', label: 'Smoke glass', shortLabel: 'Smoke', family: 'glass', voice: 'glass', degrees: [2, 7, 9], register: 5, decay: 2.2, color: '#718184', free: true },
  'blue-ceramic': { id: 'blue-ceramic', label: 'Blue white ceramic', shortLabel: 'Ceramic', family: 'ceramic', voice: 'ceramic', degrees: [0, 5, 9], register: 5, decay: 1.8, color: '#d8e3df', free: true },
  shell: { id: 'shell', label: 'Shell cluster', shortLabel: 'Shell', family: 'shell', voice: 'shell', degrees: [2, 5, 9], register: 5, decay: 1.35, color: '#ead8c5', free: true },
  'silver-tube': { id: 'silver-tube', label: 'Silver tube', shortLabel: 'Silver', family: 'silver', voice: 'tube', degrees: [0, 7, 9], register: 5, decay: 2.6, color: '#bac8ca', free: true },
  'jade-tablets': { id: 'jade-tablets', label: 'Blue gray jade', shortLabel: 'Jade', family: 'jade', voice: 'stone', degrees: [2, 5, 7], register: 4, decay: 1.7, color: '#9eb9b4', free: true },
  'stoneware-double': { id: 'stoneware-double', label: 'Speckled stoneware', shortLabel: 'Stone', family: 'stoneware', voice: 'ceramic', degrees: [0, 7], register: 4, decay: 1.55, color: '#d6c9af', free: true },
};

export const DEFAULT_ACTIVE: ChimeId[] = ['bamboo', 'aged-brass', 'aqua-glass', 'wood-cubes'];
export const SPARE_CHIMES: ChimeId[] = ['cast-iron', 'smoke-glass', 'blue-ceramic', 'shell', 'silver-tube', 'jade-tablets', 'stoneware-double'];

export function chime(id: ChimeId): ChimeMaterial {
  return CHIMES[id];
}


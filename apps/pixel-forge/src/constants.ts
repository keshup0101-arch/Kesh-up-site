export type StageId = 'concept' | 'model' | 'anim' | 'code' | 'sound' | 'closing';

export interface StageMeta {
  id: StageId;
  index: number;
  label: string;
  subtitle: string;
  bgClass: string;
  surfaceClass: string;
  accentClass: string;
  particleStyle: 'pencil' | 'wire' | 'spark' | 'binary' | 'wave';
  particleColors: string[];
}

export const STUDIO = {
  name: 'PIXEL FORGE',
  gameName: 'AETHERBOUND',
  characterName: 'NOVA',
  tagline: 'We build games in the open.',
  description:
    'An independent game studio that believes the process is the product. Every pixel, polygon, and waveform you see here is being forged in real time.',
  email: 'hello@pixelforge.studio',
  socials: [
    { label: 'Twitter', handle: '@pixelforge' },
    { label: 'GitHub', handle: 'pixelforge-studio' },
    { label: 'itch.io', handle: 'pixelforge' },
  ],
};

export const STAGES: StageMeta[] = [
  {
    id: 'concept',
    index: 0,
    label: 'Concept Art',
    subtitle: 'From blank page to first vision',
    bgClass: 'bg-concept-bg',
    surfaceClass: 'bg-concept-surface',
    accentClass: 'text-brand-300',
    particleStyle: 'pencil',
    particleColors: ['#d4b896', '#c49a6a', '#e8dcc8', '#a08060'],
  },
  {
    id: 'model',
    index: 1,
    label: 'Modelado',
    subtitle: 'Wireframe to textured form',
    bgClass: 'bg-model-bg',
    surfaceClass: 'bg-model-surface',
    accentClass: 'text-brand-300',
    particleStyle: 'wire',
    particleColors: ['#5a9abf', '#6aa0c4', '#4a7a9a', '#7ab8d4'],
  },
  {
    id: 'anim',
    index: 2,
    label: 'Animación',
    subtitle: 'Rigging, timing, and life',
    bgClass: 'bg-anim-bg',
    surfaceClass: 'bg-anim-surface',
    accentClass: 'text-brand-300',
    particleStyle: 'spark',
    particleColors: ['#ff7a3d', '#ffb84d', '#ff4d8d', '#5eff8b'],
  },
  {
    id: 'code',
    index: 3,
    label: 'Programación',
    subtitle: 'Logic that makes it move',
    bgClass: 'bg-code-bg',
    surfaceClass: 'bg-code-surface',
    accentClass: 'text-brand-300',
    particleStyle: 'binary',
    particleColors: ['#82b1ff', '#5eff8b', '#a5d6a7', '#ffcc66'],
  },
  {
    id: 'sound',
    index: 4,
    label: 'Sonido',
    subtitle: 'The breath of the world',
    bgClass: 'bg-sound-bg',
    surfaceClass: 'bg-sound-surface',
    accentClass: 'text-brand-300',
    particleStyle: 'wave',
    particleColors: ['#c47a4a', '#a05a3a', '#d49a6a', '#5eff8b'],
  },
];

export const BRAND_ACCENT = '#5eff8b';

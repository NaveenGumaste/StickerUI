export type StickerCategory =
  | 'Dashboard & Status'
  | 'Celebration & Feedback'
  | 'Developer & Code'
  | 'UI & Navigation'
  | 'Editorial & Objects'
  | 'Characters & Mascots'
  | 'Food & Lifestyle';

export type StickerFinish = 'flat' | 'glossy' | 'foil';

export type KeyframeName =
  | 'dc-float'
  | 'dc-stamp'
  | 'dc-spin-slow'
  | 'dc-tilt'
  | 'dc-ring-pulse'
  | 'dc-draw-check'
  | 'dc-bounce-climb'
  | 'dc-blink'
  | 'dc-swing'
  | 'dc-heartbeat'
  | 'dc-flicker'
  | 'dc-bell'
  | 'dc-twinkle'
  | 'dc-steam'
  | 'dc-peel'
  | 'dc-confetti'
  | 'dc-compass'
  | 'dc-plane'
  | 'dc-hourglass'
  | 'dc-gleam'
  | 'dc-click-ripple'
  | 'dc-tuck'
  | 'dc-sheen-sweep'
  | 'dc-foil-sweep';

export type ShadowStyle = 'subtle' | 'crisp' | 'flat';
export type PreviewSurface =
  | 'white'
  | 'dark'
  | 'yellow'
  | 'sky'
  | 'grid'
  | 'context';
export type AnimationTrigger = 'loop' | 'hover' | 'paused';
export type ExportFormat = 'react' | 'svg' | 'html-css';

export interface StickerAnimationSpec {
  name: KeyframeName;
  duration: number; // base seconds at 1x speed
  delay?: number;
  origin?: string; // e.g. '60px 60px'
  easing?: string;
}

export interface SvgNode {
  tag:
    | 'path'
    | 'circle'
    | 'rect'
    | 'line'
    | 'polyline'
    | 'polygon'
    | 'ellipse'
    | 'text'
    | 'g';
  attrs?: Record<string, string | number>;
  text?: string;
  anim?: StickerAnimationSpec;
  children?: SvgNode[];
}

export interface StickerDefinition {
  id: string;
  name: string;
  componentName: string;
  category: StickerCategory;
  motionLabel: string;
  description: string;
  useCase: string;
  tags: string[];
  defaultAccent: string;
  defaultFinish: StickerFinish;
  viewBox: string;
  isStatic?: boolean;
  featuredInHero?: boolean;
  dieCutShapes: SvgNode[];
  layers: SvgNode[];
}

export interface StickerConfig {
  size: number;
  accentColor: string;
  finish: StickerFinish;
  showDieCut: boolean;
  shadowStyle: ShadowStyle;
  speed: 0.5 | 1 | 1.6;
  trigger: AnimationTrigger;
  peel: boolean;
}

export interface StudioPalette {
  accent: string;
  accentLight: string;
  accentMid: string;
  accentSoft: string;
  accentDark: string;
  accentDeep: string;
  ink: string;
  inkMuted: string;
  paper: string;
}

export const CURATED_SWATCHES = [
  { name: 'Royal Cobalt', hex: '#3B55E6' },
  { name: 'Coral Red', hex: '#FF5A52' },
  { name: 'Sunny Marigold', hex: '#F7C631' },
  { name: 'Vivid Emerald', hex: '#22C55E' },
  { name: 'Periwinkle Pop', hex: '#6579F5' },
  { name: 'Rose Berry', hex: '#FF6B8A' },
  { name: 'Jet Ink', hex: '#141414' },
] as const;

export const STICKER_CATEGORIES: readonly StickerCategory[] = [
  'Dashboard & Status',
  'Celebration & Feedback',
  'Developer & Code',
  'UI & Navigation',
  'Editorial & Objects',
  'Characters & Mascots',
  'Food & Lifestyle',
] as const;

export const FINISH_LABELS: Record<StickerFinish, string> = {
  flat: 'Flat Vinyl',
  glossy: 'Glossy',
  foil: 'Prism Foil',
};

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return [59, 85, 230];
  }
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function mixHex(
  hex: string,
  target: [number, number, number],
  ratio: number
): string {
  const [r, g, b] = parseHexRgb(hex);
  const mr = Math.round(r + (target[0] - r) * ratio);
  const mg = Math.round(g + (target[1] - g) * ratio);
  const mb = Math.round(b + (target[2] - b) * ratio);
  return `#${mr.toString(16).padStart(2, '0')}${mg
    .toString(16)
    .padStart(2, '0')}${mb.toString(16).padStart(2, '0')}`;
}

export function hexToSoftTint(hex: string, mixRatio = 0.86): string {
  return mixHex(hex, [255, 255, 255], mixRatio);
}

/**
 * Computes a clean, unmuddied 6-stop flat graphic palette from a single accent hex.
 */
export function deriveStudioPalette(hex: string): StudioPalette {
  const safeHex = isValidHex(hex) ? hex.toUpperCase() : '#3B55E6';
  return {
    accent: safeHex,
    accentLight: mixHex(safeHex, [255, 255, 255], 0.34),
    accentMid: mixHex(safeHex, [255, 255, 255], 0.62),
    accentSoft: mixHex(safeHex, [255, 255, 255], 0.88),
    accentDark: mixHex(safeHex, [15, 23, 42], 0.16),
    accentDeep: mixHex(safeHex, [15, 23, 42], 0.32),
    ink: '#141414',
    inkMuted: '#3F3F46',
    paper: '#FFFFFF',
  };
}

export function isValidHex(value: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(value.trim());
}

export function normalizeFinish(
  value: unknown,
  fallback: StickerFinish = 'flat'
): StickerFinish {
  if (value === 'flat' || value === 'glossy' || value === 'foil') {
    return value;
  }
  if (value === 'matte') {
    return 'flat';
  }
  return fallback;
}

export function getDefaultConfig(sticker: StickerDefinition): StickerConfig {
  return {
    size: 96,
    accentColor: sticker.defaultAccent,
    finish: sticker.defaultFinish,
    showDieCut: true,
    shadowStyle: 'crisp',
    speed: 1,
    trigger: 'hover',
    peel: true,
  };
}

export function mergeWithDefaults(
  sticker: StickerDefinition,
  partial?: Partial<StickerConfig>
): StickerConfig {
  const defaults = getDefaultConfig(sticker);
  if (!partial) return defaults;
  return {
    ...defaults,
    ...partial,
    finish: normalizeFinish(partial.finish, defaults.finish),
    peel: typeof partial.peel === 'boolean' ? partial.peel : defaults.peel,
  };
}

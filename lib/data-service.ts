import { getBackendClient, isAmplifyConfigured } from './backend';
import {
  AUTH_CACHE_TTL_MS,
  PUBLIC_DATA_CACHE_TTL_MS,
  USER_DATA_CACHE_TTL_MS,
  clearAllUserCaches,
  dedupeInFlight,
  getCacheGeneration,
  invalidatePublicKitsCache,
  isCacheFresh,
  readCachedAuth,
  readCachedMyCanvases,
  readCachedMyKits,
  readCachedPublicKits,
  readCachedStickerStats,
  writeCachedAuth,
  writeCachedMyCanvases,
  writeCachedMyKits,
  writeCachedPublicKits,
  writeCachedStickerStats,
  type AuthCacheMode,
} from './client-cache';
import { VALID_STICKER_ID_SET } from '@/lib/stickers/valid-ids';
import {
  isValidHex,
  type AnimationTrigger,
  type StickerFinish,
} from '@/lib/stickers/types';
import type {
  CanvasStickerPlacement,
  CanvasTemplateId,
} from './canvas-export';

export type CopyFormat = 'tsx' | 'svg' | 'html';

export const KIT_VIBE_TAGS = [
  'SaaS',
  'Portfolio',
  'Playful',
  'Editorial',
  'Minimal',
  'Developer',
  'Bold',
  'Retro',
  'Luxury',
  'Startup',
] as const;

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

export interface KitStickerItem {
  stickerId: string;
  color: string;
  finish: StickerFinish;
  peel: boolean;
  motion: AnimationTrigger;
  size: number;
}

export interface StickerKit {
  id: string;
  ownerId: string;
  creatorName: string;
  slug: string;
  title: string;
  description: string;
  tags: string[];
  palette: string[];
  items: KitStickerItem[];
  remixCount: number;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StickerCanvas {
  id: string;
  ownerId: string;
  creatorName: string;
  slug: string;
  title: string;
  template: CanvasTemplateId;
  background: string;
  items: CanvasStickerPlacement[];
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StickerStat {
  stickerId: string;
  totalCopies: number;
  tsxCopies: number;
  svgCopies: number;
  htmlCopies: number;
  updatedAt: string;
}

export type KitSortMode = 'trending' | 'most-remixed' | 'newest';

export interface RequestOptions {
  onWaking?: () => void;
  forceRefresh?: boolean;
}

const VALID_STICKER_IDS = VALID_STICKER_ID_SET;
const VALID_FINISHES = new Set<StickerFinish>(['flat', 'glossy', 'foil']);
const VALID_MOTIONS = new Set<AnimationTrigger>(['hover', 'loop', 'paused']);
const VALID_TEMPLATES = new Set<CanvasTemplateId>([
  'portfolio',
  'changelog',
  'readme',
  'blank',
]);

// Local preview fallback storage keys (used only when AWS Amplify env vars are unset)
const LOCAL_USERS_KEY = 'stickerui:preview:users:v1';
const LOCAL_SESSION_KEY = 'stickerui:preview:session:v1';
const LOCAL_KITS_KEY = 'stickerui:preview:kits:v1';
const LOCAL_CANVASES_KEY = 'stickerui:preview:canvases:v1';
const LOCAL_STATS_KEY = 'stickerui:preview:stats:v1';

// Industry-standard 30-day persistent session with 24-hour sliding activity refresh
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const SESSION_SLIDING_REFRESH_MS = 24 * 60 * 60 * 1000;

interface LocalSessionRecord {
  user: AuthUser;
  issuedAt: number;
  lastRefreshedAt: number;
  expiresAt: number;
}

interface LocalUserRecord {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
}

// Curated seed kits for local preview mode so /community and /kit/[slug] work immediately
const SEED_COMMUNITY_KITS: StickerKit[] = [
  {
    id: 'seed-kit-v16-drop',
    ownerId: 'seed-maya',
    creatorName: 'Maya Lin',
    slug: 'studio-makers-v16-drop-x9k4',
    title: 'Studio Makers Drop (v1.6)',
    description:
      'Fresh prism-foil AI chips, sweeping radar telemetry, magic wands, and tactile switches from the 25-sticker drop.',
    tags: ['SaaS', 'Developer', 'Editorial'],
    palette: ['#3B55E6', '#22C55E', '#6579F5'],
    items: [
      {
        stickerId: 'ai-chip-core',
        color: '#3B55E6',
        finish: 'foil',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'radar-ping',
        color: '#22C55E',
        finish: 'glossy',
        peel: true,
        motion: 'loop',
        size: 96,
      },
      {
        stickerId: 'magic-wand',
        color: '#6579F5',
        finish: 'foil',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'toggle-switch',
        color: '#22C55E',
        finish: 'flat',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'mech-keycap',
        color: '#6579F5',
        finish: 'glossy',
        peel: true,
        motion: 'paused',
        size: 96,
      },
      {
        stickerId: 'fountain-nib',
        color: '#141414',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
    ],
    remixCount: 54,
    isPublic: true,
    createdAt: '2026-12-10T09:00:00.000Z',
    updatedAt: '2026-12-10T09:00:00.000Z',
  },
  {
    id: 'seed-kit-cozy-v16',
    ownerId: 'seed-kenji',
    creatorName: 'Kenji Sato',
    slug: 'cozy-mascots-and-moka-c6w2',
    title: 'Cozy Mascots & Moka',
    description:
      'Playful octopus pals, zen capybaras, red pandas, steaming moka pots, and retro lava lamps for maker portfolios.',
    tags: ['Playful', 'Portfolio', 'Editorial'],
    palette: ['#FF6B8A', '#F7C631', '#FF5A52'],
    items: [
      {
        stickerId: 'octo-buddy',
        color: '#FF6B8A',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'chill-capybara',
        color: '#F7C631',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
      {
        stickerId: 'red-panda',
        color: '#FF5A52',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
      {
        stickerId: 'moka-pot',
        color: '#FF5A52',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'pancake-stack',
        color: '#F7C631',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
      {
        stickerId: 'lava-lamp',
        color: '#FF6B8A',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        size: 96,
      },
    ],
    remixCount: 41,
    isPublic: true,
    createdAt: '2026-12-10T08:30:00.000Z',
    updatedAt: '2026-12-10T08:30:00.000Z',
  },
  {
    id: 'seed-kit-saas',
    ownerId: 'seed-maya',
    creatorName: 'Maya Lin',
    slug: 'saas-launch-essentials-k8q2',
    title: 'SaaS Launch Essentials',
    description:
      'High-trust status seals, live indicators, and release stamps tuned for modern B2B dashboards.',
    tags: ['SaaS', 'Developer', 'Minimal'],
    palette: ['#2563EB', '#059669', '#111111'],
    items: [
      {
        stickerId: 'verified-seal',
        color: '#2563EB',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'live-signal',
        color: '#059669',
        finish: 'glossy',
        peel: true,
        motion: 'loop',
        size: 96,
      },
      {
        stickerId: 'trending-climb',
        color: '#059669',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'shipped-stamp',
        color: '#2563EB',
        finish: 'flat',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'shield-guard',
        color: '#111111',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'uptime-ribbon',
        color: '#2563EB',
        finish: 'flat',
        peel: true,
        motion: 'hover',
        size: 96,
      },
    ],
    remixCount: 48,
    isPublic: true,
    createdAt: '2026-11-28T10:15:00.000Z',
    updatedAt: '2026-11-28T10:15:00.000Z',
  },
  {
    id: 'seed-kit-matcha',
    ownerId: 'seed-kenji',
    creatorName: 'Kenji Sato',
    slug: 'matcha-cafe-menu-m4r9',
    title: 'Matcha Cafe & Bakery',
    description:
      'Warm matte vinyl decals for cozy cafe landing pages, digital menus, and artisan bakery storefronts.',
    tags: ['Playful', 'Editorial'],
    palette: ['#15803D', '#D97706', '#E11D48'],
    items: [
      {
        stickerId: 'matcha-cup',
        color: '#15803D',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
      {
        stickerId: 'butter-croissant',
        color: '#D97706',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
      {
        stickerId: 'coffee-cup',
        color: '#D97706',
        finish: 'flat',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'fresh-strawberry',
        color: '#E11D48',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
      {
        stickerId: 'bonsai-pot',
        color: '#15803D',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
      {
        stickerId: 'handcrafted-badge',
        color: '#15803D',
        finish: 'flat',
        peel: true,
        motion: 'hover',
        size: 96,
      },
    ],
    remixCount: 34,
    isPublic: true,
    createdAt: '2026-12-01T14:40:00.000Z',
    updatedAt: '2026-12-01T14:40:00.000Z',
  },
  {
    id: 'seed-kit-dev',
    ownerId: 'seed-alex',
    creatorName: 'Alex Rivera',
    slug: 'indie-dev-changelog-d7v3',
    title: 'Indie Dev Changelog',
    description:
      'Crisp CLI prompts, merged-PR tags, and zero-dependency seals built for READMEs and release notes.',
    tags: ['Developer', 'Minimal'],
    palette: ['#111111', '#2563EB', '#059669'],
    items: [
      {
        stickerId: 'terminal-prompt',
        color: '#111111',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'git-merge-ticket',
        color: '#2563EB',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'zero-deps-seal',
        color: '#059669',
        finish: 'foil',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'code-brackets',
        color: '#2563EB',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
      {
        stickerId: 'fast-build-bolt',
        color: '#D97706',
        finish: 'foil',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'open-source-heart',
        color: '#E11D48',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        size: 96,
      },
    ],
    remixCount: 62,
    isPublic: true,
    createdAt: '2026-12-03T09:10:00.000Z',
    updatedAt: '2026-12-03T09:10:00.000Z',
  },
  {
    id: 'seed-kit-portfolio',
    ownerId: 'seed-clara',
    creatorName: 'Clara Novak',
    slug: 'retro-studio-desk-r2p6',
    title: 'Retro Studio Desk',
    description:
      'Analog film frames, vinyl records, and mascot pals for personal portfolios and creative case studies.',
    tags: ['Portfolio', 'Editorial', 'Playful'],
    palette: ['#2563EB', '#E11D48', '#D97706'],
    items: [
      {
        stickerId: 'polaroid-frame',
        color: '#2563EB',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
      {
        stickerId: 'vinyl-record',
        color: '#111111',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'tokyo-stamp',
        color: '#E11D48',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
      {
        stickerId: 'cassette-mix',
        color: '#D97706',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
      {
        stickerId: 'night-mode-moon',
        color: '#2563EB',
        finish: 'foil',
        peel: true,
        motion: 'hover',
        size: 96,
      },
      {
        stickerId: 'cobalt-pup',
        color: '#2563EB',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        size: 96,
      },
    ],
    remixCount: 29,
    isPublic: true,
    createdAt: '2026-12-04T18:22:00.000Z',
    updatedAt: '2026-12-04T18:22:00.000Z',
  },
];

const SEED_CANVASES: StickerCanvas[] = [
  {
    id: 'seed-canvas-release',
    ownerId: 'seed-alex',
    creatorName: 'Alex Rivera',
    slug: 'saas-release-hero-c1m8',
    title: 'v2.4 Changelog Launch Card',
    template: 'changelog',
    background: '#111111',
    items: [
      {
        id: 'st-1',
        stickerId: 'shipped-stamp',
        x: 82,
        y: 26,
        scale: 1.05,
        rotation: 8,
        color: '#2563EB',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        zIndex: 1,
      },
      {
        id: 'st-2',
        stickerId: 'rocket-launch',
        x: 78,
        y: 68,
        scale: 1.15,
        rotation: -10,
        color: '#E11D48',
        finish: 'foil',
        peel: true,
        motion: 'hover',
        zIndex: 2,
      },
      {
        id: 'st-3',
        stickerId: 'zero-deps-seal',
        x: 61,
        y: 78,
        scale: 0.9,
        rotation: -4,
        color: '#059669',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        zIndex: 3,
      },
    ],
    isPublic: true,
    createdAt: '2026-12-03T12:00:00.000Z',
    updatedAt: '2026-12-03T12:00:00.000Z',
  },
  {
    id: 'seed-canvas-portfolio',
    ownerId: 'seed-clara',
    creatorName: 'Clara Novak',
    slug: 'maker-portfolio-card-p5x4',
    title: 'Design Engineer Portfolio Card',
    template: 'portfolio',
    background: '#FFFFFF',
    items: [
      {
        id: 'st-p1',
        stickerId: 'coffee-cup',
        x: 80,
        y: 30,
        scale: 1.05,
        rotation: 7,
        color: '#D97706',
        finish: 'flat',
        peel: true,
        motion: 'hover',
        zIndex: 1,
      },
      {
        id: 'st-p2',
        stickerId: 'handcrafted-badge',
        x: 84,
        y: 72,
        scale: 1.0,
        rotation: -8,
        color: '#2563EB',
        finish: 'glossy',
        peel: true,
        motion: 'hover',
        zIndex: 2,
      },
      {
        id: 'st-p3',
        stickerId: 'cobalt-pup',
        x: 64,
        y: 76,
        scale: 0.95,
        rotation: 5,
        color: '#2563EB',
        finish: 'flat',
        peel: true,
        motion: 'paused',
        zIndex: 3,
      },
    ],
    isPublic: true,
    createdAt: '2026-12-04T15:30:00.000Z',
    updatedAt: '2026-12-04T15:30:00.000Z',
  },
];

const SEED_STATS: Record<string, StickerStat> = {
  'verified-seal': {
    stickerId: 'verified-seal',
    totalCopies: 318,
    tsxCopies: 204,
    svgCopies: 82,
    htmlCopies: 32,
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
  'rocket-launch': {
    stickerId: 'rocket-launch',
    totalCopies: 284,
    tsxCopies: 162,
    svgCopies: 88,
    htmlCopies: 34,
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
  'shipped-stamp': {
    stickerId: 'shipped-stamp',
    totalCopies: 249,
    tsxCopies: 158,
    svgCopies: 61,
    htmlCopies: 30,
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
  'live-signal': {
    stickerId: 'live-signal',
    totalCopies: 231,
    tsxCopies: 154,
    svgCopies: 48,
    htmlCopies: 29,
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
  'coffee-cup': {
    stickerId: 'coffee-cup',
    totalCopies: 215,
    tsxCopies: 109,
    svgCopies: 79,
    htmlCopies: 27,
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
  'terminal-prompt': {
    stickerId: 'terminal-prompt',
    totalCopies: 196,
    tsxCopies: 132,
    svgCopies: 42,
    htmlCopies: 22,
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
  'matcha-cup': {
    stickerId: 'matcha-cup',
    totalCopies: 182,
    tsxCopies: 74,
    svgCopies: 86,
    htmlCopies: 22,
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
  'zero-deps-seal': {
    stickerId: 'zero-deps-seal',
    totalCopies: 174,
    tsxCopies: 118,
    svgCopies: 39,
    htmlCopies: 17,
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
  'night-mode-moon': {
    stickerId: 'night-mode-moon',
    totalCopies: 168,
    tsxCopies: 111,
    svgCopies: 41,
    htmlCopies: 16,
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
  'cobalt-pup': {
    stickerId: 'cobalt-pup',
    totalCopies: 152,
    tsxCopies: 63,
    svgCopies: 72,
    htmlCopies: 17,
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
  'sparkle-cluster': {
    stickerId: 'sparkle-cluster',
    totalCopies: 147,
    tsxCopies: 91,
    svgCopies: 40,
    htmlCopies: 16,
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
  'handcrafted-badge': {
    stickerId: 'handcrafted-badge',
    totalCopies: 139,
    tsxCopies: 78,
    svgCopies: 44,
    htmlCopies: 17,
    updatedAt: '2026-12-05T08:00:00.000Z',
  },
};

// ---------------- Utility Helpers ----------------

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

function readLocalJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocalJson<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in sandboxed iframes
  }
}

async function hashLocalPassword(email: string, password: string): Promise<string> {
  const payload = `stickerui-local:${email.toLowerCase()}:${password}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(payload);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic digest when subtle crypto is unavailable
  let h = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    h ^= payload.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv-${(h >>> 0).toString(16)}`;
}

function randomSuffix(length = 4): string {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let out = '';
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < length; i++) {
      out += alphabet[bytes[i] % alphabet.length];
    }
    return out;
  }
  for (let i = 0; i < length; i++) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return out;
}

export function createSlug(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 56);
  const safeBase = base.length >= 2 ? base : 'sticker-kit';
  return `${safeBase}-${randomSuffix(4)}`;
}

function isColdStartError(err: unknown): boolean {
  if (!err) return false;
  const msg =
    typeof err === 'string'
      ? err.toLowerCase()
      : err instanceof Error
        ? err.message.toLowerCase()
        : typeof err === 'object' && 'message' in err
          ? String((err as { message?: unknown }).message ?? '').toLowerCase()
          : '';

  const status =
    typeof err === 'object' && err !== null && 'status' in err
      ? Number((err as { status?: unknown }).status)
      : 0;

  return (
    status === 502 ||
    status === 503 ||
    status === 504 ||
    msg.includes('fetch') ||
    msg.includes('timeout') ||
    msg.includes('network') ||
    msg.includes('temporarily unavailable') ||
    msg.includes('starting') ||
    msg.includes('waking')
  );
}

async function withColdStartRetry<T>(
  operation: () => Promise<T>,
  options?: RequestOptions
): Promise<T> {
  try {
    return await operation();
  } catch (err) {
    if (!isColdStartError(err)) throw err;
    options?.onWaking?.();
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return await operation();
  }
}

function sanitizeKitItems(items: KitStickerItem[]): KitStickerItem[] {
  const valid: KitStickerItem[] = [];
  for (const item of items.slice(0, 60)) {
    if (!VALID_STICKER_IDS.has(item.stickerId)) continue;
    valid.push({
      stickerId: item.stickerId,
      color: isValidHex(item.color) ? item.color.toUpperCase() : '#2563EB',
      finish: VALID_FINISHES.has(item.finish) ? item.finish : 'glossy',
      peel: Boolean(item.peel),
      motion: VALID_MOTIONS.has(item.motion) ? item.motion : 'hover',
      size: Math.min(Math.max(Math.round(Number(item.size) || 96), 32), 180),
    });
  }
  return valid;
}

function sanitizeCanvasItems(
  items: CanvasStickerPlacement[]
): CanvasStickerPlacement[] {
  const valid: CanvasStickerPlacement[] = [];
  for (const item of items.slice(0, 40)) {
    if (!VALID_STICKER_IDS.has(item.stickerId)) continue;
    valid.push({
      id: String(item.id || `st-${randomSuffix(6)}`).slice(0, 40),
      stickerId: item.stickerId,
      x: Math.min(Math.max(Number(item.x) || 50, 2), 98),
      y: Math.min(Math.max(Number(item.y) || 50, 2), 98),
      scale: Math.min(Math.max(Number(item.scale) || 1, 0.45), 2.2),
      rotation: Math.min(Math.max(Number(item.rotation) || 0, -45), 45),
      color: isValidHex(item.color) ? item.color.toUpperCase() : '#2563EB',
      finish: VALID_FINISHES.has(item.finish) ? item.finish : 'glossy',
      peel: Boolean(item.peel),
      motion: VALID_MOTIONS.has(item.motion) ? item.motion : 'hover',
      zIndex: Math.max(1, Math.round(Number(item.zIndex) || 1)),
    });
  }
  return valid;
}

function mapKitRow(row: Record<string, unknown>): StickerKit {
  const rawStickers = Array.isArray(row.stickers)
    ? (row.stickers as KitStickerItem[])
    : Array.isArray(row.items)
      ? (row.items as KitStickerItem[])
      : [];
  const rawTags = Array.isArray(row.tags)
    ? row.tags.filter((t): t is string => typeof t === 'string')
    : [];
  const cleanItems = sanitizeKitItems(rawStickers);
  const rawPalette = Array.isArray(row.palette)
    ? row.palette.filter((p): p is string => typeof p === 'string')
    : Array.from(new Set(cleanItems.map((i) => i.color))).slice(0, 4);

  return {
    id: String(row.id ?? ''),
    ownerId: String(row.owner_id ?? ''),
    creatorName: String(row.creator_name || 'Anonymous'),
    slug: String(row.slug ?? ''),
    title: String(row.title ?? 'Untitled Kit'),
    description: String(row.description ?? ''),
    tags: rawTags,
    palette: rawPalette,
    items: cleanItems,
    remixCount: Number(row.remix_count ?? 0),
    isPublic: Boolean(row.is_public ?? true),
    createdAt: String(row.created_at ?? new Date().toISOString()),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

function mapCanvasRow(row: Record<string, unknown>): StickerCanvas {
  const rawItems = Array.isArray(row.items)
    ? (row.items as CanvasStickerPlacement[])
    : [];
  const rawTemplate = String(row.template ?? 'blank');
  const normalizedTemplate: CanvasTemplateId =
    rawTemplate === 'portfolio-hero'
      ? 'portfolio'
      : rawTemplate === 'changelog-card'
        ? 'changelog'
        : rawTemplate === 'readme-header'
          ? 'readme'
          : VALID_TEMPLATES.has(rawTemplate as CanvasTemplateId)
            ? (rawTemplate as CanvasTemplateId)
            : 'blank';
  const rawBg = String(row.background ?? '#FFFFFF');

  return {
    id: String(row.id ?? ''),
    ownerId: String(row.owner_id ?? ''),
    creatorName: String(row.creator_name || 'Anonymous'),
    slug: String(row.slug ?? ''),
    title: String(row.title ?? 'Untitled Canvas'),
    template: normalizedTemplate,
    background: isValidHex(rawBg) ? rawBg : '#FFFFFF',
    items: sanitizeCanvasItems(rawItems),
    isPublic: Boolean(row.is_public ?? true),
    createdAt: String(row.created_at ?? new Date().toISOString()),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

function mapStatRow(row: Record<string, unknown>): StickerStat {
  return {
    stickerId: String(row.sticker_id ?? ''),
    totalCopies: Number(row.copy_count ?? row.total_copies ?? 0),
    tsxCopies: Number(row.tsx_copies ?? 0),
    svgCopies: Number(row.svg_copies ?? 0),
    htmlCopies: Number(row.html_copies ?? 0),
    updatedAt: String(row.updated_at ?? new Date().toISOString()),
  };
}

function getLocalKits(): StickerKit[] {
  const stored = readLocalJson<StickerKit[] | null>(LOCAL_KITS_KEY, null);
  if (stored && Array.isArray(stored)) return stored;
  writeLocalJson(LOCAL_KITS_KEY, SEED_COMMUNITY_KITS);
  return SEED_COMMUNITY_KITS;
}

function getLocalCanvases(): StickerCanvas[] {
  const stored = readLocalJson<StickerCanvas[] | null>(LOCAL_CANVASES_KEY, null);
  if (stored && Array.isArray(stored)) return stored;
  writeLocalJson(LOCAL_CANVASES_KEY, SEED_CANVASES);
  return SEED_CANVASES;
}

function getLocalStatsMap(): Record<string, StickerStat> {
  const stored = readLocalJson<Record<string, StickerStat> | null>(
    LOCAL_STATS_KEY,
    null
  );
  if (stored && typeof stored === 'object') return stored;
  writeLocalJson(LOCAL_STATS_KEY, SEED_STATS);
  return SEED_STATS;
}

// ---------------- Auth Operations ----------------

function writeLocalSession(user: AuthUser, existingIssuedAt?: number): void {
  const now = Date.now();
  const record: LocalSessionRecord = {
    user,
    issuedAt: existingIssuedAt ?? now,
    lastRefreshedAt: now,
    expiresAt: now + SESSION_TTL_MS,
  };
  writeLocalJson(LOCAL_SESSION_KEY, record);
}

function readActiveLocalSession(): AuthUser | null {
  if (!isBrowser()) return null;
  const raw = readLocalJson<LocalSessionRecord | AuthUser | null>(
    LOCAL_SESSION_KEY,
    null
  );
  if (!raw || typeof raw !== 'object') return null;

  // Migrate legacy un-expiring preview sessions cleanly onto the 30-day sliding window
  if ('id' in raw && 'email' in raw && !('user' in raw)) {
    const migratedUser: AuthUser = {
      id: String(raw.id),
      email: String(raw.email),
      name: String(raw.name || 'Creator'),
    };
    writeLocalSession(migratedUser);
    return migratedUser;
  }

  const record = raw as LocalSessionRecord;
  if (!record.user?.id) {
    try {
      window.localStorage.removeItem(LOCAL_SESSION_KEY);
    } catch {
      // Ignore storage cleanup errors
    }
    return null;
  }

  const now = Date.now();
  if (typeof record.expiresAt !== 'number' || now >= record.expiresAt) {
    try {
      window.localStorage.removeItem(LOCAL_SESSION_KEY);
    } catch {
      // Ignore storage cleanup errors
    }
    return null;
  }

  // Sliding refresh once per 24 hours of active use
  if (
    typeof record.lastRefreshedAt !== 'number' ||
    now - record.lastRefreshedAt >= SESSION_SLIDING_REFRESH_MS
  ) {
    writeLocalSession(record.user, record.issuedAt);
  }

  return record.user;
}

function currentAuthMode(): AuthCacheMode {
  return isAmplifyConfigured() ? 'amplify' : 'local';
}

export function getCachedSessionSnapshot(): {
  user: AuthUser | null;
  hasCache: boolean;
  isFresh: boolean;
} {
  const mode = currentAuthMode();
  if (mode === 'local') {
    const active = readActiveLocalSession();
    return { user: active, hasCache: true, isFresh: true };
  }
  const cached = readCachedAuth('amplify');
  if (!cached) {
    return { user: null, hasCache: false, isFresh: false };
  }
  return {
    user: cached.user,
    hasCache: true,
    isFresh: isCacheFresh(cached.verifiedAt, AUTH_CACHE_TTL_MS),
  };
}

export function getCachedMyKitsSnapshot(ownerId: string): {
  kits: StickerKit[];
  hasCache: boolean;
  isFresh: boolean;
} {
  if (!ownerId) return { kits: [], hasCache: false, isFresh: false };
  const cached = readCachedMyKits(ownerId);
  if (!cached) return { kits: [], hasCache: false, isFresh: false };
  return {
    kits: cached.data,
    hasCache: true,
    isFresh: isCacheFresh(cached.cachedAt, USER_DATA_CACHE_TTL_MS),
  };
}

export function getCachedMyCanvasesSnapshot(ownerId: string): {
  canvases: StickerCanvas[];
  hasCache: boolean;
  isFresh: boolean;
} {
  if (!ownerId) return { canvases: [], hasCache: false, isFresh: false };
  const cached = readCachedMyCanvases(ownerId);
  if (!cached) return { canvases: [], hasCache: false, isFresh: false };
  return {
    canvases: cached.data,
    hasCache: true,
    isFresh: isCacheFresh(cached.cachedAt, USER_DATA_CACHE_TTL_MS),
  };
}

export function getCachedPublicKitsSnapshot(params?: {
  sortBy?: KitSortMode;
  tag?: string | null;
}): {
  kits: StickerKit[];
  hasCache: boolean;
  isFresh: boolean;
} {
  const sortBy = params?.sortBy ?? 'trending';
  const tag = params?.tag ?? null;
  const cached = readCachedPublicKits();
  if (!cached) return { kits: [], hasCache: false, isFresh: false };
  return {
    kits: filterAndSortKits(cached.data, sortBy, tag),
    hasCache: true,
    isFresh: isCacheFresh(cached.cachedAt, PUBLIC_DATA_CACHE_TTL_MS),
  };
}

export function getCachedStickerStatsSnapshot(): {
  stats: Record<string, StickerStat>;
  hasCache: boolean;
  isFresh: boolean;
} {
  const cached = readCachedStickerStats();
  if (!cached) return { stats: {}, hasCache: false, isFresh: false };
  return {
    stats: cached.data,
    hasCache: true,
    isFresh: isCacheFresh(cached.cachedAt, PUBLIC_DATA_CACHE_TTL_MS),
  };
}

export async function getSession(options?: {
  forceRefresh?: boolean;
}): Promise<AuthUser | null> {
  const backend = getBackendClient();
  if (backend) {
    const cached = readCachedAuth('amplify');
    if (
      !options?.forceRefresh &&
      cached &&
      isCacheFresh(cached.verifiedAt, AUTH_CACHE_TTL_MS)
    ) {
      return cached.user;
    }

    const gen = getCacheGeneration();
    return dedupeInFlight('auth:getSession', async () => {
      try {
        const { data, error } = await backend.auth.getSession();
        if (error) {
          // On transient errors keep existing cached display user if present
          if (isColdStartError(error) && cached?.user) {
            return cached.user;
          }
          if (gen === getCacheGeneration()) {
            clearAllUserCaches();
            writeCachedAuth(null, 'amplify');
          }
          return null;
        }
        if (!data?.session?.user) {
          if (gen === getCacheGeneration()) {
            clearAllUserCaches();
            writeCachedAuth(null, 'amplify');
          }
          return null;
        }
        const u = data.session.user;
        const nextUser: AuthUser = {
          id: u.id,
          email: u.email ?? '',
          name: u.name || u.email?.split('@')[0] || 'Creator',
        };
        if (cached?.user && cached.user.id !== nextUser.id) {
          clearAllUserCaches();
        }
        writeCachedAuth(nextUser, 'amplify', gen);
        return nextUser;
      } catch {
        // Offline / transient network blip: preserve cached display user instead of forcing logout
        return cached?.user ?? null;
      }
    });
  }

  const localUser = readActiveLocalSession();
  writeCachedAuth(localUser, 'local');
  return localUser;
}

export interface SignUpResult {
  user: AuthUser | null;
  error: string | null;
  requiresEmailVerification?: boolean;
  verificationEmail?: string;
}

export interface SignInResult {
  user: AuthUser | null;
  error: string | null;
  emailNotVerified?: boolean;
}

export interface SendVerificationResult {
  sent: boolean;
  error: string | null;
  retryAfter?: number;
}

function isEmailNotVerifiedError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const record = err as { code?: unknown; message?: unknown; status?: unknown };
  const code = String(record.code ?? '').toUpperCase();
  const message = String(record.message ?? '').toLowerCase();
  if (code === 'EMAIL_NOT_VERIFIED') return true;
  if (
    message.includes('email_not_verified') ||
    message.includes('email not verified') ||
    message.includes('verify your email') ||
    message.includes('verification required')
  ) {
    return true;
  }
  return Number(record.status) === 403 && message.includes('verif');
}

export async function signUpWithEmail(
  params: { name: string; email: string; password: string; callbackURL?: string },
  options?: RequestOptions
): Promise<SignUpResult> {
  const name = params.name.trim();
  const email = params.email.trim().toLowerCase();
  const password = params.password;

  if (name.length < 1 || name.length > 60) {
    return { user: null, error: 'Please enter a display name (1–60 characters).' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { user: null, error: 'Please enter a valid email address.' };
  }
  if (password.length < 8) {
    return { user: null, error: 'Password must be at least 8 characters.' };
  }

  const backend = getBackendClient();
  if (backend) {
    const callbackURL =
      params.callbackURL ?? (isBrowser() ? window.location.origin : undefined);

    try {
      const result = await withColdStartRetry(async () => {
        const res = await backend.auth.signUp.email({
          email,
          password,
          name,
          ...(callbackURL ? { callbackURL } : {}),
        });
        if (res.error && isColdStartError(res.error)) throw res.error;
        return res;
      }, options);

      if (result.error) {
        return {
          user: null,
          error: result.error.message || 'Could not create account.',
        };
      }

      // When requireEmailVerification is enabled, Amplify sends a verification
      // link and returns session: null until the user verifies their inbox.
      const activeSessionUser = result.data?.session?.user ?? null;
      if (!activeSessionUser) {
        return {
          user: null,
          error: null,
          requiresEmailVerification: true,
          verificationEmail: result.data?.user?.email ?? email,
        };
      }

      const authedUser: AuthUser = {
        id: activeSessionUser.id,
        email: activeSessionUser.email ?? email,
        name: activeSessionUser.name || name,
      };
      writeCachedAuth(authedUser, 'amplify');
      return {
        user: authedUser,
        error: null,
        requiresEmailVerification: false,
      };
    } catch (err) {
      return {
        user: null,
        error:
          err instanceof Error
            ? err.message
            : 'Unable to reach backend. Please try again.',
      };
    }
  }

  // Local preview mode fallback (instant sign-in, no email verification required)
  const users = readLocalJson<LocalUserRecord[]>(LOCAL_USERS_KEY, []);
  if (users.some((u) => u.email === email)) {
    return {
      user: null,
      error: 'An account with this email already exists. Try signing in.',
    };
  }

  const passwordHash = await hashLocalPassword(email, password);
  const newUser: LocalUserRecord = {
    id: `local-${randomSuffix(10)}`,
    email,
    name,
    passwordHash,
  };
  writeLocalJson(LOCAL_USERS_KEY, [...users, newUser]);

  const sessionUser: AuthUser = {
    id: newUser.id,
    email: newUser.email,
    name: newUser.name,
  };
  writeLocalSession(sessionUser);
  writeCachedAuth(sessionUser, 'local');
  return { user: sessionUser, error: null, requiresEmailVerification: false };
}

export async function signInWithEmail(
  params: { email: string; password: string },
  options?: RequestOptions
): Promise<SignInResult> {
  const email = params.email.trim().toLowerCase();
  const password = params.password;

  if (!email || !password) {
    return { user: null, error: 'Enter your email and password.' };
  }

  const backend = getBackendClient();
  if (backend) {
    try {
      const result = await withColdStartRetry(async () => {
        const res = await backend.auth.signIn.email({ email, password });
        if (res.error && isColdStartError(res.error)) throw res.error;
        return res;
      }, options);

      if (result.error) {
        if (isEmailNotVerifiedError(result.error)) {
          return {
            user: null,
            emailNotVerified: true,
            error:
              'Your email address is not verified yet. Open the verification link in your inbox before signing in, or resend a fresh link below.',
          };
        }
        return {
          user: null,
          error: result.error.message || 'Invalid email or password.',
        };
      }

      const sessionUser = result.data?.session?.user;
      if (!sessionUser) {
        const fallbackSession = await getSession({ forceRefresh: true });
        if (fallbackSession) return { user: fallbackSession, error: null };
        return { user: null, error: 'Sign in did not return an active session.' };
      }

      const authedUser: AuthUser = {
        id: sessionUser.id,
        email: sessionUser.email ?? email,
        name: sessionUser.name || email.split('@')[0] || 'Creator',
      };
      writeCachedAuth(authedUser, 'amplify');
      return {
        user: authedUser,
        error: null,
      };
    } catch (err) {
      return {
        user: null,
        error:
          err instanceof Error
            ? err.message
            : 'Unable to reach backend. Please try again.',
      };
    }
  }

  // Local preview mode fallback
  const users = readLocalJson<LocalUserRecord[]>(LOCAL_USERS_KEY, []);
  const found = users.find((u) => u.email === email);
  if (!found) {
    return {
      user: null,
      error: 'No account found for that email. Switch to Create Account.',
    };
  }
  const passwordHash = await hashLocalPassword(email, password);
  if (found.passwordHash !== passwordHash) {
    return { user: null, error: 'Incorrect email or password.' };
  }

  const sessionUser: AuthUser = {
    id: found.id,
    email: found.email,
    name: found.name,
  };
  writeLocalSession(sessionUser);
  writeCachedAuth(sessionUser, 'local');
  return { user: sessionUser, error: null };
}

export async function sendVerificationEmail(
  params: { email: string; callbackURL?: string },
  options?: RequestOptions
): Promise<SendVerificationResult> {
  const email = params.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { sent: false, error: 'Please enter a valid email address.' };
  }

  const backend = getBackendClient();
  if (!backend) {
    // Local preview mode does not require email verification
    return { sent: true, error: null };
  }

  const callbackURL =
    params.callbackURL ?? (isBrowser() ? window.location.origin : undefined);

  try {
    const result = await withColdStartRetry(async () => {
      const res = await backend.auth.resendVerificationEmail({
        email,
        ...(callbackURL ? { callbackURL } : {}),
      });
      if (res.error && isColdStartError(res.error)) throw res.error;
      return res;
    }, options);

    if (result.error) {
      const errObj = result.error as {
        code?: string;
        message?: string;
        status?: number;
        retryAfter?: number;
      };
      if (
        errObj.status === 429 ||
        String(errObj.code ?? '').toLowerCase() === 'over_request_rate_limit'
      ) {
        const waitSec =
          typeof errObj.retryAfter === 'number' && errObj.retryAfter > 0
            ? Math.ceil(errObj.retryAfter)
            : 60;
        return {
          sent: false,
          retryAfter: waitSec,
          error: `Too many requests. Please wait about ${waitSec} seconds before requesting another email.`,
        };
      }
      return {
        sent: false,
        error:
          errObj.message ||
          'Could not resend verification email. Please try again.',
      };
    }

    return { sent: true, error: null };
  } catch (err) {
    return {
      sent: false,
      error:
        err instanceof Error
          ? err.message
          : 'Unable to reach backend. Please try again.',
    };
  }
}

export async function signOut(): Promise<void> {
  clearAllUserCaches();
  const backend = getBackendClient();
  if (backend) {
    try {
      await backend.auth.signOut();
    } catch {
      // Clear cleanly regardless of network error
    }
    clearAllUserCaches();
    return;
  }

  if (isBrowser()) {
    try {
      window.localStorage.removeItem(LOCAL_SESSION_KEY);
    } catch {
      // Ignore storage error
    }
  }
}

// ---------------- Sticker Kits Operations ----------------

export async function publishKit(
  input: {
    title: string;
    description?: string;
    tags?: string[];
    items: KitStickerItem[];
    creatorName: string;
  },
  options?: RequestOptions
): Promise<{ kit: StickerKit | null; error: string | null }> {
  const title = input.title.trim().slice(0, 100);
  if (title.length < 2) {
    return { kit: null, error: 'Please enter a kit title (at least 2 characters).' };
  }

  const cleanItems = sanitizeKitItems(input.items);
  if (cleanItems.length === 0) {
    return { kit: null, error: 'Add at least one sticker before publishing.' };
  }

  const description = (input.description ?? '').trim().slice(0, 400);
  const tags = Array.from(
    new Set(
      (input.tags ?? [])
        .map((t) => t.trim())
        .filter((t) => t.length > 0 && t.length <= 24)
    )
  ).slice(0, 5);
  const palette = Array.from(new Set(cleanItems.map((i) => i.color))).slice(0, 4);
  const slug = createSlug(title);
  const creatorName = (input.creatorName || 'Creator').trim().slice(0, 60);

  const backend = getBackendClient();
  if (backend) {
    try {
      const { data, error } = await withColdStartRetry(async () => {
        const res = await backend
          .from('sticker_kits')
          .insert({
            creator_name: creatorName,
            slug,
            title,
            description,
            tags,
            stickers: cleanItems,
            is_public: true,
          })
          .select('*')
          .single();
        if (res.error && isColdStartError(res.error)) throw res.error;
        return res;
      }, options);

      if (error || !data) {
        return {
          kit: null,
          error: error?.message || 'Could not publish sticker kit.',
        };
      }
      const mapped = mapKitRow(data as Record<string, unknown>);
      if (mapped.ownerId) {
        const cachedMine = readCachedMyKits(mapped.ownerId);
        writeCachedMyKits(mapped.ownerId, [
          mapped,
          ...(cachedMine?.data.filter((k) => k.id !== mapped.id) ?? []),
        ]);
      }
      const cachedPub = readCachedPublicKits();
      if (cachedPub) {
        writeCachedPublicKits([
          mapped,
          ...cachedPub.data.filter((k) => k.id !== mapped.id),
        ]);
      } else {
        invalidatePublicKitsCache();
      }
      return { kit: mapped, error: null };
    } catch (err) {
      return {
        kit: null,
        error: err instanceof Error ? err.message : 'Failed to publish kit.',
      };
    }
  }

  // Local preview mode fallback
  const session = await getSession();
  if (!session) {
    return { kit: null, error: 'Please sign in to publish a shareable kit.' };
  }
  const now = new Date().toISOString();
  const newKit: StickerKit = {
    id: `kit-${randomSuffix(10)}`,
    ownerId: session.id,
    creatorName: session.name || creatorName,
    slug,
    title,
    description,
    tags,
    palette,
    items: cleanItems,
    remixCount: 0,
    isPublic: true,
    createdAt: now,
    updatedAt: now,
  };
  const existing = getLocalKits();
  const nextAll = [newKit, ...existing];
  writeLocalJson(LOCAL_KITS_KEY, nextAll);
  writeCachedMyKits(
    session.id,
    nextAll.filter((k) => k.ownerId === session.id)
  );
  writeCachedPublicKits(nextAll.filter((k) => k.isPublic));
  return { kit: newKit, error: null };
}

export async function getKitBySlug(
  slug: string,
  options?: RequestOptions
): Promise<StickerKit | null> {
  const cleanSlug = slug.trim().toLowerCase();
  if (!cleanSlug) return null;

  const backend = getBackendClient();
  if (backend) {
    try {
      const { data, error } = await withColdStartRetry(async () => {
        const res = await backend
          .from('sticker_kits')
          .select('*')
          .eq('slug', cleanSlug)
          .maybeSingle();
        if (res.error && isColdStartError(res.error)) throw res.error;
        return res;
      }, options);

      if (error || !data) return null;
      return mapKitRow(data as Record<string, unknown>);
    } catch {
      return null;
    }
  }

  const kits = getLocalKits();
  return kits.find((k) => k.slug === cleanSlug) ?? null;
}

export async function listPublicKits(
  params?: { sortBy?: KitSortMode; tag?: string | null },
  options?: RequestOptions
): Promise<StickerKit[]> {
  const sortBy = params?.sortBy ?? 'trending';
  const tag = params?.tag ?? null;

  const backend = getBackendClient();
  if (backend) {
    const cached = readCachedPublicKits();
    if (
      !options?.forceRefresh &&
      cached &&
      isCacheFresh(cached.cachedAt, PUBLIC_DATA_CACHE_TTL_MS)
    ) {
      return filterAndSortKits(cached.data, sortBy, tag);
    }

    const kits = await dedupeInFlight('publicKits:all', async () => {
      try {
        const { data, error } = await withColdStartRetry(async () => {
          const res = await backend
            .from('sticker_kits')
            .select('*')
            .eq('is_public', true)
            .order('remix_count', { ascending: false })
            .order('created_at', { ascending: false })
            .limit(60);
          if (res.error && isColdStartError(res.error)) throw res.error;
          return res;
        }, options);

        if (error || !Array.isArray(data)) return cached?.data ?? [];
        const mapped = data.map((row) =>
          mapKitRow(row as Record<string, unknown>)
        );
        writeCachedPublicKits(mapped);
        return mapped;
      } catch {
        return cached?.data ?? [];
      }
    });

    return filterAndSortKits(kits, sortBy, tag);
  }

  const localPublic = getLocalKits().filter((k) => k.isPublic);
  writeCachedPublicKits(localPublic);
  return filterAndSortKits(localPublic, sortBy, tag);
}

function filterAndSortKits(
  kits: StickerKit[],
  sortBy: KitSortMode,
  tag: string | null
): StickerKit[] {
  const filtered = tag
    ? kits.filter((k) =>
        k.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
      )
    : [...kits];

  filtered.sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    if (sortBy === 'most-remixed') {
      if (b.remixCount !== a.remixCount) return b.remixCount - a.remixCount;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    // Trending balances remix velocity and recency
    const ageDaysA = Math.max(
      1,
      (Date.now() - new Date(a.createdAt).getTime()) / 86_400_000
    );
    const ageDaysB = Math.max(
      1,
      (Date.now() - new Date(b.createdAt).getTime()) / 86_400_000
    );
    const scoreA = (a.remixCount + 4) / Math.pow(ageDaysA + 2, 0.55);
    const scoreB = (b.remixCount + 4) / Math.pow(ageDaysB + 2, 0.55);
    return scoreB - scoreA;
  });

  return filtered;
}

export async function listMyKits(
  ownerId: string,
  options?: RequestOptions
): Promise<StickerKit[]> {
  if (!ownerId) return [];
  const backend = getBackendClient();
  if (backend) {
    const cached = readCachedMyKits(ownerId);
    if (
      !options?.forceRefresh &&
      cached &&
      isCacheFresh(cached.cachedAt, USER_DATA_CACHE_TTL_MS)
    ) {
      return cached.data;
    }

    const gen = getCacheGeneration();
    return dedupeInFlight(`myKits:${ownerId}`, async () => {
      try {
        const { data, error } = await withColdStartRetry(async () => {
          const res = await backend
            .from('sticker_kits')
            .select('*')
            .eq('owner_id', ownerId)
            .order('created_at', { ascending: false })
            .limit(50);
          if (res.error && isColdStartError(res.error)) throw res.error;
          return res;
        }, options);

        if (error || !Array.isArray(data)) return cached?.data ?? [];
        const mapped = data.map((row) =>
          mapKitRow(row as Record<string, unknown>)
        );
        writeCachedMyKits(ownerId, mapped, gen);
        return mapped;
      } catch {
        return cached?.data ?? [];
      }
    });
  }

  const localMine = getLocalKits().filter((k) => k.ownerId === ownerId);
  writeCachedMyKits(ownerId, localMine);
  return localMine;
}

export async function deleteKit(
  id: string,
  ownerId: string
): Promise<{ error: string | null }> {
  const backend = getBackendClient();
  if (backend) {
    const { error } = await backend
      .from('sticker_kits')
      .delete()
      .eq('id', id)
      .eq('owner_id', ownerId);
    if (!error) {
      const cachedMine = readCachedMyKits(ownerId);
      if (cachedMine) {
        writeCachedMyKits(
          ownerId,
          cachedMine.data.filter((k) => k.id !== id)
        );
      }
      const cachedPub = readCachedPublicKits();
      if (cachedPub) {
        writeCachedPublicKits(cachedPub.data.filter((k) => k.id !== id));
      }
    }
    return { error: error ? error.message : null };
  }

  const next = getLocalKits().filter(
    (k) => !(k.id === id && k.ownerId === ownerId)
  );
  writeLocalJson(LOCAL_KITS_KEY, next);
  writeCachedMyKits(
    ownerId,
    next.filter((k) => k.ownerId === ownerId)
  );
  writeCachedPublicKits(next.filter((k) => k.isPublic));
  return { error: null };
}

export async function remixKit(slug: string): Promise<number | null> {
  const cleanSlug = slug.trim().toLowerCase();
  if (!cleanSlug) return null;

  const backend = getBackendClient();
  if (backend) {
    try {
      const { data, error } = await backend.rpc('increment_kit_remix', {
        p_slug: cleanSlug,
      });
      if (error) return null;
      const nextCount = typeof data === 'number' ? data : null;
      if (nextCount !== null) {
        const cachedPub = readCachedPublicKits();
        if (cachedPub) {
          writeCachedPublicKits(
            cachedPub.data.map((k) =>
              k.slug === cleanSlug ? { ...k, remixCount: nextCount } : k
            )
          );
        }
      }
      return nextCount;
    } catch {
      return null;
    }
  }

  const kits = getLocalKits();
  let nextCount: number | null = null;
  const updated = kits.map((kit) => {
    if (kit.slug !== cleanSlug) return kit;
    nextCount = kit.remixCount + 1;
    return { ...kit, remixCount: nextCount };
  });
  writeLocalJson(LOCAL_KITS_KEY, updated);
  writeCachedPublicKits(updated.filter((k) => k.isPublic));
  return nextCount;
}

// ---------------- Sticker Canvases Operations ----------------

export async function publishCanvas(
  input: {
    title: string;
    template: CanvasTemplateId;
    background: string;
    items: CanvasStickerPlacement[];
    creatorName: string;
  },
  options?: RequestOptions
): Promise<{ canvas: StickerCanvas | null; error: string | null }> {
  const title = input.title.trim().slice(0, 100) || 'Untitled Sticker Canvas';
  const template: CanvasTemplateId = VALID_TEMPLATES.has(input.template)
    ? input.template
    : 'blank';
  const background = isValidHex(input.background)
    ? input.background.toUpperCase()
    : '#FFFFFF';
  const cleanItems = sanitizeCanvasItems(input.items);
  const slug = createSlug(title);
  const creatorName = (input.creatorName || 'Creator').trim().slice(0, 60);

  const backend = getBackendClient();
  if (backend) {
    try {
      const { data, error } = await withColdStartRetry(async () => {
        const res = await backend
          .from('sticker_canvases')
          .insert({
            creator_name: creatorName,
            slug,
            title,
            template,
            background,
            items: cleanItems,
            is_public: true,
          })
          .select('*')
          .single();
        if (res.error && isColdStartError(res.error)) throw res.error;
        return res;
      }, options);

      if (error || !data) {
        return {
          canvas: null,
          error: error?.message || 'Could not save shared canvas.',
        };
      }
      const mapped = mapCanvasRow(data as Record<string, unknown>);
      if (mapped.ownerId) {
        const cachedMine = readCachedMyCanvases(mapped.ownerId);
        writeCachedMyCanvases(mapped.ownerId, [
          mapped,
          ...(cachedMine?.data.filter((c) => c.id !== mapped.id) ?? []),
        ]);
      }
      return {
        canvas: mapped,
        error: null,
      };
    } catch (err) {
      return {
        canvas: null,
        error: err instanceof Error ? err.message : 'Failed to save canvas.',
      };
    }
  }

  const session = await getSession();
  if (!session) {
    return { canvas: null, error: 'Please sign in to share a canvas.' };
  }
  const now = new Date().toISOString();
  const newCanvas: StickerCanvas = {
    id: `canvas-${randomSuffix(10)}`,
    ownerId: session.id,
    creatorName: session.name || creatorName,
    slug,
    title,
    template,
    background,
    items: cleanItems,
    isPublic: true,
    createdAt: now,
    updatedAt: now,
  };
  const existing = getLocalCanvases();
  const nextAll = [newCanvas, ...existing];
  writeLocalJson(LOCAL_CANVASES_KEY, nextAll);
  writeCachedMyCanvases(
    session.id,
    nextAll.filter((c) => c.ownerId === session.id)
  );
  return { canvas: newCanvas, error: null };
}

export async function getCanvasBySlug(
  slug: string,
  options?: RequestOptions
): Promise<StickerCanvas | null> {
  const cleanSlug = slug.trim().toLowerCase();
  if (!cleanSlug) return null;

  const backend = getBackendClient();
  if (backend) {
    try {
      const { data, error } = await withColdStartRetry(async () => {
        const res = await backend
          .from('sticker_canvases')
          .select('*')
          .eq('slug', cleanSlug)
          .maybeSingle();
        if (res.error && isColdStartError(res.error)) throw res.error;
        return res;
      }, options);

      if (error || !data) return null;
      return mapCanvasRow(data as Record<string, unknown>);
    } catch {
      return null;
    }
  }

  const canvases = getLocalCanvases();
  return canvases.find((c) => c.slug === cleanSlug) ?? null;
}

export async function listMyCanvases(
  ownerId: string,
  options?: RequestOptions
): Promise<StickerCanvas[]> {
  if (!ownerId) return [];

  const backend = getBackendClient();
  if (backend) {
    const cached = readCachedMyCanvases(ownerId);
    if (
      !options?.forceRefresh &&
      cached &&
      isCacheFresh(cached.cachedAt, USER_DATA_CACHE_TTL_MS)
    ) {
      return cached.data;
    }

    const gen = getCacheGeneration();
    return dedupeInFlight(`myCanvases:${ownerId}`, async () => {
      try {
        const { data, error } = await withColdStartRetry(async () => {
          const res = await backend
            .from('sticker_canvases')
            .select('*')
            .eq('owner_id', ownerId)
            .order('created_at', { ascending: false })
            .limit(40);
          if (res.error && isColdStartError(res.error)) throw res.error;
          return res;
        }, options);

        if (error || !Array.isArray(data)) return cached?.data ?? [];
        const mapped = data.map((row) =>
          mapCanvasRow(row as Record<string, unknown>)
        );
        writeCachedMyCanvases(ownerId, mapped, gen);
        return mapped;
      } catch {
        return cached?.data ?? [];
      }
    });
  }

  const localMine = getLocalCanvases().filter((c) => c.ownerId === ownerId);
  writeCachedMyCanvases(ownerId, localMine);
  return localMine;
}

export async function deleteCanvas(
  id: string,
  ownerId: string
): Promise<{ error: string | null }> {
  const backend = getBackendClient();
  if (backend) {
    const { error } = await backend
      .from('sticker_canvases')
      .delete()
      .eq('id', id)
      .eq('owner_id', ownerId);
    if (!error) {
      const cachedMine = readCachedMyCanvases(ownerId);
      if (cachedMine) {
        writeCachedMyCanvases(
          ownerId,
          cachedMine.data.filter((c) => c.id !== id)
        );
      }
    }
    return { error: error ? error.message : null };
  }

  const next = getLocalCanvases().filter(
    (c) => !(c.id === id && c.ownerId === ownerId)
  );
  writeLocalJson(LOCAL_CANVASES_KEY, next);
  writeCachedMyCanvases(
    ownerId,
    next.filter((c) => c.ownerId === ownerId)
  );
  return { error: null };
}

// ---------------- Copy Telemetry Operations ----------------

export async function recordStickerCopy(
  stickerId: string,
  format: CopyFormat
): Promise<void> {
  if (!VALID_STICKER_IDS.has(stickerId)) return;

  const cachedStats = readCachedStickerStats();
  if (cachedStats) {
    const prev = cachedStats.data[stickerId] ?? {
      stickerId,
      totalCopies: 0,
      tsxCopies: 0,
      svgCopies: 0,
      htmlCopies: 0,
      updatedAt: new Date().toISOString(),
    };
    writeCachedStickerStats({
      ...cachedStats.data,
      [stickerId]: {
        ...prev,
        totalCopies: prev.totalCopies + 1,
        tsxCopies: prev.tsxCopies + (format === 'tsx' ? 1 : 0),
        svgCopies: prev.svgCopies + (format === 'svg' ? 1 : 0),
        htmlCopies: prev.htmlCopies + (format === 'html' ? 1 : 0),
        updatedAt: new Date().toISOString(),
      },
    });
  }

  const backend = getBackendClient();
  if (backend) {
    try {
      await backend.rpc('record_sticker_copy', {
        p_sticker_id: stickerId,
        p_format: format,
      });
    } catch {
      // Non-blocking telemetry: never interrupt user copy flow
    }
    return;
  }

  const map = getLocalStatsMap();
  const prev = map[stickerId] ?? {
    stickerId,
    totalCopies: 0,
    tsxCopies: 0,
    svgCopies: 0,
    htmlCopies: 0,
    updatedAt: new Date().toISOString(),
  };

  map[stickerId] = {
    ...prev,
    totalCopies: prev.totalCopies + 1,
    tsxCopies: prev.tsxCopies + (format === 'tsx' ? 1 : 0),
    svgCopies: prev.svgCopies + (format === 'svg' ? 1 : 0),
    htmlCopies: prev.htmlCopies + (format === 'html' ? 1 : 0),
    updatedAt: new Date().toISOString(),
  };
  writeLocalJson(LOCAL_STATS_KEY, map);
}

export async function getStickerStats(
  options?: RequestOptions
): Promise<Record<string, StickerStat>> {
  const backend = getBackendClient();
  if (backend) {
    const cached = readCachedStickerStats();
    if (
      !options?.forceRefresh &&
      cached &&
      isCacheFresh(cached.cachedAt, PUBLIC_DATA_CACHE_TTL_MS)
    ) {
      return cached.data;
    }

    return dedupeInFlight('stickerStats:all', async () => {
      try {
        const { data, error } = await withColdStartRetry(async () => {
          const res = await backend
            .from('sticker_stats')
            .select('*')
            .limit(200);
          if (res.error && isColdStartError(res.error)) throw res.error;
          return res;
        }, options);
        if (error || !Array.isArray(data)) return cached?.data ?? {};
        const out: Record<string, StickerStat> = {};
        for (const row of data) {
          const mapped = mapStatRow(row as Record<string, unknown>);
          if (mapped.stickerId) out[mapped.stickerId] = mapped;
        }
        writeCachedStickerStats(out);
        return out;
      } catch {
        return cached?.data ?? {};
      }
    });
  }

  const localStats = getLocalStatsMap();
  writeCachedStickerStats(localStats);
  return localStats;
}

export function getBackendModeLabel(): 'amplify' | 'local' {
  return isAmplifyConfigured() ? 'amplify' : 'local';
}

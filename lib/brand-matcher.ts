import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import {
  isValidHex,
  type StickerCategory,
  type StickerDefinition,
  type StickerFinish,
} from '@/lib/stickers/types';

export interface BrandMatchInput {
  vibeText: string;
  brandColors: string[];
  count?: number;
}

export interface BrandMatchItem {
  sticker: StickerDefinition;
  accentColor: string;
  finish: StickerFinish;
  peel: boolean;
  motion: 'hover' | 'loop' | 'paused';
  size: number;
  reason: string;
}

export interface BrandMatchResult {
  items: BrandMatchItem[];
  recommendedFinish: StickerFinish;
  palette: string[];
  suggestedTitle: string;
  suggestedDescription: string;
  suggestedTags: string[];
  matchedThemes: string[];
}

interface VibeCluster {
  id: string;
  label: string;
  tag: string;
  keywords: string[];
  preferredCategories: StickerCategory[];
  preferredTags: string[];
  preferredIds: string[];
  finishBias: StickerFinish;
  defaultPalette: string[];
  preferStatic?: boolean;
}

const VIBE_CLUSTERS: VibeCluster[] = [
  {
    id: 'cafe-food',
    label: 'Cafe & Lifestyle',
    tag: 'Playful',
    keywords: [
      'cafe',
      'coffee',
      'matcha',
      'tea',
      'bakery',
      'food',
      'bistro',
      'restaurant',
      'kitchen',
      'drink',
      'ramen',
      'pizza',
      'croissant',
      'boba',
      'menu',
      'shop',
      'organic',
      'artisan',
      'wellness',
      'plant',
    ],
    preferredCategories: ['Food & Lifestyle', 'Characters & Mascots', 'Editorial & Objects'],
    preferredTags: ['coffee', 'tea', 'matcha', 'food', 'bakery', 'drink', 'cozy', 'cute', 'craft'],
    preferredIds: [
      'matcha-cup',
      'coffee-cup',
      'butter-croissant',
      'boba-milk-tea',
      'bonsai-pot',
      'handcrafted-badge',
      'midnight-cat',
      'fresh-strawberry',
    ],
    finishBias: 'flat',
    defaultPalette: ['#15803D', '#D97706', '#111111'],
    preferStatic: true,
  },
  {
    id: 'developer-cli',
    label: 'Developer & CLI',
    tag: 'SaaS',
    keywords: [
      'dev',
      'developer',
      'cli',
      'terminal',
      'code',
      'github',
      'git',
      'open',
      'source',
      'opensource',
      'sdk',
      'api',
      'docs',
      'changelog',
      'release',
      'engineering',
      'infra',
      'cloud',
      'database',
      'rust',
      'typescript',
      'nextjs',
    ],
    preferredCategories: ['Developer & Code', 'Dashboard & Status', 'UI & Navigation'],
    preferredTags: ['code', 'terminal', 'git', 'api', 'dev', 'ship', 'release', 'build', 'cli'],
    preferredIds: [
      'terminal-prompt',
      'git-merge-ticket',
      'shipped-stamp',
      'zero-deps-seal',
      'code-brackets',
      'git-branch-pill',
      'bug-squash',
      'fast-build-bolt',
    ],
    finishBias: 'glossy',
    defaultPalette: ['#2563EB', '#059669', '#111111'],
  },
  {
    id: 'saas-finance',
    label: 'SaaS & Fintech',
    tag: 'SaaS',
    keywords: [
      'saas',
      'finance',
      'fintech',
      'billing',
      'analytics',
      'dashboard',
      'metrics',
      'startup',
      'b2b',
      'product',
      'enterprise',
      'growth',
      'revenue',
      'payments',
      'stripe',
      'security',
      'trust',
      'audit',
      'compliance',
    ],
    preferredCategories: ['Dashboard & Status', 'Celebration & Feedback', 'UI & Navigation'],
    preferredTags: ['live', 'status', 'verified', 'growth', 'chart', 'security', 'trust', 'metric'],
    preferredIds: [
      'verified-seal',
      'live-signal',
      'trending-climb',
      'shield-guard',
      'privacy-lock',
      'uptime-ribbon',
      'status-check-stamp',
      'fresh-release',
    ],
    finishBias: 'glossy',
    defaultPalette: ['#2563EB', '#059669', '#0F172A'],
  },
  {
    id: 'portfolio-editorial',
    label: 'Portfolio & Editorial',
    tag: 'Portfolio',
    keywords: [
      'portfolio',
      'designer',
      'studio',
      'editorial',
      'magazine',
      'blog',
      'notebook',
      'writing',
      'newsletter',
      'personal',
      'creative',
      'minimal',
      'minimalist',
      'clean',
      'type',
      'typography',
      'print',
      'zine',
      'craft',
      'book',
      'camera',
    ],
    preferredCategories: ['Editorial & Objects', 'UI & Navigation', 'Food & Lifestyle'],
    preferredTags: ['editorial', 'design', 'craft', 'minimal', 'paper', 'stamp', 'pen', 'note', 'camera'],
    preferredIds: [
      'handcrafted-badge',
      'polaroid-frame',
      'camera-snap',
      'tokyo-stamp',
      'coffee-cup',
      'night-mode-moon',
      'vinyl-record',
      'compass-dial',
    ],
    finishBias: 'flat',
    defaultPalette: ['#111111', '#2563EB', '#D97706'],
    preferStatic: true,
  },
  {
    id: 'launch-celebration',
    label: 'Launch & Hype',
    tag: 'Playful',
    keywords: [
      'launch',
      'release',
      'event',
      'hackathon',
      'party',
      'award',
      'winner',
      'badge',
      'celebration',
      'confetti',
      'rocket',
      'new',
      'drop',
      'campaign',
      'social',
      'hype',
      'promo',
      'foil',
      'prism',
      'holographic',
      'shiny',
    ],
    preferredCategories: ['Celebration & Feedback', 'Characters & Mascots', 'Dashboard & Status'],
    preferredTags: ['launch', 'celebration', 'sparkle', 'trophy', 'rocket', 'fire', 'star', 'new'],
    preferredIds: [
      'rocket-launch',
      'gold-starburst',
      'sparkle-cluster',
      'hot-flame',
      'fresh-release',
      'party-popper',
      'trophy-cup',
      'pro-crown-badge',
    ],
    finishBias: 'foil',
    defaultPalette: ['#2563EB', '#E11D48', '#D97706'],
  },
  {
    id: 'playful-mascot',
    label: 'Playful & Indie',
    tag: 'Playful',
    keywords: [
      'playful',
      'indie',
      'cute',
      'fun',
      'mascot',
      'character',
      'cat',
      'dog',
      'frog',
      'ghost',
      'robot',
      'game',
      'gaming',
      'community',
      'club',
      'kids',
      'sticker',
      'kawaii',
      'friendly',
    ],
    preferredCategories: ['Characters & Mascots', 'Celebration & Feedback', 'Food & Lifestyle'],
    preferredTags: ['mascot', 'cute', 'character', 'cat', 'robot', 'ghost', 'playful', 'happy', 'smile'],
    preferredIds: [
      'cobalt-pup',
      'pixel-bot',
      'little-ghost',
      'happy-frog',
      'sparkle-cluster',
      'sunny-face',
      'handheld-console',
      'heart-like-pill',
    ],
    finishBias: 'glossy',
    defaultPalette: ['#E11D48', '#2563EB', '#D97706'],
  },
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9#+\s-]/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
}

function normalizePalette(rawColors: string[], fallback: string[]): string[] {
  const valid = rawColors
    .map((c) => (c.startsWith('#') ? c : `#${c}`).toUpperCase())
    .filter((c) => isValidHex(c));

  const deduped = Array.from(new Set(valid));
  if (deduped.length > 0) return deduped.slice(0, 3);
  return fallback;
}

function getColorSaturation(hex: string): number {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max === min) return 0;
  const l = (max + min) / 2;
  return l > 0.5 ? (max - min) / (2 - max - min) : (max - min) / (max + min);
}

function buildTitleFromVibe(vibeText: string, primaryCluster: VibeCluster): string {
  const cleaned = vibeText.trim();
  if (!cleaned) {
    return `${primaryCluster.label} Starter Kit`;
  }
  const words = cleaned
    .replace(/[^a-zA-Z0-9\s&+-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 4)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());

  if (words.length === 0) return `${primaryCluster.label} Kit`;
  const joined = words.join(' ');
  return joined.toLowerCase().includes('kit') ? joined : `${joined} Kit`;
}

export const BRAND_MATCHER_PRESETS: {
  label: string;
  vibe: string;
  colors: string[];
}[] = [
  {
    label: 'Matcha Cafe Landing',
    vibe: 'matcha cafe landing page cozy bakery',
    colors: ['#15803D', '#D97706'],
  },
  {
    label: 'Developer CLI Changelog',
    vibe: 'developer CLI changelog open source release',
    colors: ['#2563EB', '#059669'],
  },
  {
    label: 'Indie Finance SaaS',
    vibe: 'indie finance SaaS dashboard trust metrics',
    colors: ['#0F172A', '#059669', '#2563EB'],
  },
  {
    label: 'Design Portfolio',
    vibe: 'minimal editorial design portfolio notebook',
    colors: ['#111111', '#2563EB'],
  },
  {
    label: 'Hackathon Launch Drop',
    vibe: 'hackathon launch celebration prism foil hype',
    colors: ['#2563EB', '#E11D48', '#D97706'],
  },
];

export function matchBrandStickers(input: BrandMatchInput): BrandMatchResult {
  const count = Math.min(Math.max(input.count ?? 6, 4), 8);
  const tokens = tokenize(input.vibeText);

  // Score clusters deterministically
  const clusterScores = VIBE_CLUSTERS.map((cluster) => {
    let score = 0;
    for (const token of tokens) {
      for (const kw of cluster.keywords) {
        if (kw === token) score += 14;
        else if (kw.startsWith(token) || token.startsWith(kw)) score += 7;
        else if (kw.includes(token)) score += 4;
      }
    }
    return { cluster, score };
  }).sort((a, b) => b.score - a.score);

  const activeClusters =
    clusterScores[0].score > 0
      ? clusterScores.filter((c) => c.score > 0).slice(0, 2)
      : [clusterScores[1]]; // Default to Developer & CLI if prompt is blank

  const primaryCluster = activeClusters[0].cluster;
  const palette = normalizePalette(
    input.brandColors,
    primaryCluster.defaultPalette
  );

  // Determine recommended finish deterministically from prompt + color vibrancy
  let recommendedFinish: StickerFinish = primaryCluster.finishBias;
  if (tokens.some((t) => ['foil', 'prism', 'holo', 'holographic', 'metallic', 'shiny', 'award', 'drop'].includes(t))) {
    recommendedFinish = 'foil';
  } else if (tokens.some((t) => ['minimal', 'editorial', 'matte', 'flat', 'paper', 'print', 'calm', 'zine'].includes(t))) {
    recommendedFinish = 'flat';
  } else if (tokens.some((t) => ['gloss', 'glossy', 'vinyl', 'consumer', 'playful', 'app'].includes(t))) {
    recommendedFinish = 'glossy';
  } else if (
    input.brandColors.length > 0 &&
    getColorSaturation(palette[0]) < 0.15
  ) {
    recommendedFinish = 'flat';
  }

  const wantsStatic =
    tokens.some((t) => ['static', 'print', 'minimal', 'calm', 'editorial', 'paper'].includes(t)) ||
    Boolean(primaryCluster.preferStatic);
  const wantsAnimated = tokens.some((t) =>
    ['animated', 'motion', 'interactive', 'live', 'launch', 'playful', 'dynamic'].includes(t)
  );

  // Rank every sticker in STICKER_CATALOG deterministically
  const scoredStickers = STICKER_CATALOG.map((sticker, catalogIdx) => {
    let score = 0;
    const matchedReasons: string[] = [];

    const nameLower = sticker.name.toLowerCase();
    const descLower = sticker.description.toLowerCase();
    const useCaseLower = sticker.useCase.toLowerCase();
    const catLower = sticker.category.toLowerCase();
    const tagsLower = sticker.tags.map((t) => t.toLowerCase());

    // Direct token hits
    for (const token of tokens) {
      if (nameLower.includes(token)) {
        score += 36;
        matchedReasons.push(`Matches "${token}"`);
      }
      for (const tag of tagsLower) {
        if (tag === token) {
          score += 32;
          matchedReasons.push(`Tagged #${tag}`);
        } else if (tag.includes(token)) {
          score += 18;
        }
      }
      if (catLower.includes(token)) score += 16;
      if (useCaseLower.includes(token) || descLower.includes(token)) score += 12;
    }

    // Cluster alignment
    for (let i = 0; i < activeClusters.length; i++) {
      const weight = i === 0 ? 1 : 0.55;
      const cluster = activeClusters[i].cluster;

      if (cluster.preferredIds.includes(sticker.id)) {
        score += Math.round(34 * weight);
        if (matchedReasons.length === 0) {
          matchedReasons.push(`Curated for ${cluster.label}`);
        }
      }
      const catIndex = cluster.preferredCategories.indexOf(sticker.category);
      if (catIndex === 0) score += Math.round(22 * weight);
      else if (catIndex === 1) score += Math.round(13 * weight);
      else if (catIndex === 2) score += Math.round(7 * weight);

      for (const pTag of cluster.preferredTags) {
        if (tagsLower.includes(pTag)) {
          score += Math.round(10 * weight);
        }
      }
    }

    // Motion balance preference
    if (wantsStatic && sticker.isStatic) score += 8;
    if (wantsAnimated && !sticker.isStatic) score += 10;

    // Slight boost if sticker's native finish aligns with recommended finish
    if (sticker.defaultFinish === recommendedFinish) score += 4;

    return {
      sticker,
      score,
      catalogIdx,
      reason:
        matchedReasons[0] ??
        `${sticker.category} · ${sticker.isStatic ? 'Static print' : 'Animated'}`,
    };
  }).sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.catalogIdx - b.catalogIdx;
  });

  // Select top `count` while encouraging visual diversity (max 3 from same category)
  const picked: typeof scoredStickers = [];
  const categoryUsage = new Map<StickerCategory, number>();

  for (const candidate of scoredStickers) {
    if (picked.length >= count) break;
    const used = categoryUsage.get(candidate.sticker.category) ?? 0;
    if (used >= 3 && scoredStickers.length > count * 2) continue;
    picked.push(candidate);
    categoryUsage.set(candidate.sticker.category, used + 1);
  }

  // Fallback fill if category diversity cap skipped items
  if (picked.length < count) {
    for (const candidate of scoredStickers) {
      if (picked.length >= count) break;
      if (!picked.some((p) => p.sticker.id === candidate.sticker.id)) {
        picked.push(candidate);
      }
    }
  }

  const items: BrandMatchItem[] = picked.map((entry, idx) => ({
    sticker: entry.sticker,
    accentColor: palette[idx % palette.length],
    finish: recommendedFinish,
    peel: true,
    motion: entry.sticker.isStatic ? 'paused' : 'hover',
    size: 96,
    reason: entry.reason,
  }));

  const suggestedTags = Array.from(
    new Set([
      primaryCluster.tag,
      recommendedFinish === 'flat' ? 'Minimal' : recommendedFinish === 'foil' ? 'Playful' : 'Editorial',
      ...activeClusters.slice(1).map((c) => c.cluster.tag),
    ])
  ).slice(0, 3);

  const suggestedTitle = buildTitleFromVibe(input.vibeText, primaryCluster);
  const suggestedDescription = input.vibeText.trim()
    ? `Curated 6-sticker kit tuned for "${input.vibeText.trim()}" with ${palette.join(', ')} accents.`
    : `Curated ${primaryCluster.label.toLowerCase()} vinyl sticker pack harmonized to your brand palette.`;

  return {
    items,
    recommendedFinish,
    palette,
    suggestedTitle,
    suggestedDescription,
    suggestedTags,
    matchedThemes: activeClusters.map((c) => c.cluster.label),
  };
}

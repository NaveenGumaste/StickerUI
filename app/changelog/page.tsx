import type { Metadata } from 'next';
import { ChangelogView } from '@/components/ChangelogView';
import { buildRouteMetadata } from '@/lib/site-url';
import { pickStickersByIds, TOTAL_STICKER_COUNT } from '@/lib/stickers/subset';

export const metadata: Metadata = buildRouteMetadata({
  title: 'Changelog · StickerUI',
  description:
    'Release history for StickerUI animated vector stickers, studio shading upgrades, and code compilers.',
  path: '/changelog',
  ogImagePath: '/og-image.png',
  ogImageAlt: 'StickerUI Changelog — Release history and studio upgrades',
});

const CHANGELOG_STICKER_IDS = [
  'zero-deps-seal',
  'octo-buddy',
  'disco-ball',
  'ai-chip-core',
  'chill-capybara',
  'moka-pot',
  'lava-lamp',
  'cobalt-pup',
  'fresh-strawberry',
  'matcha-cup',
  'tokyo-stamp',
  'open-source-heart',
  'command-key',
  'sparkle-cluster',
  'verified-seal',
  'night-mode-moon',
  'drag-peel',
  'fps-dial',
  'privacy-lock',
  'pixel-palette',
  'gold-starburst',
  'trophy-cup',
  'fresh-release',
  'trending-climb',
  'live-signal',
  'git-merge-ticket',
  'shipped-stamp',
  'terminal-prompt',
  'coffee-cup',
] as const;

export default function ChangelogPage() {
  const changelogStickers = pickStickersByIds(CHANGELOG_STICKER_IDS);
  return (
    <ChangelogView
      stickers={changelogStickers}
      totalCount={TOTAL_STICKER_COUNT}
    />
  );
}

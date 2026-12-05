import type { Metadata } from 'next';
import { ChangelogView } from '@/components/ChangelogView';
import { buildRouteMetadata } from '@/lib/site-url';

export const metadata: Metadata = buildRouteMetadata({
  title: 'Changelog · StickerUI',
  description:
    'Release history for StickerUI animated vector stickers, studio shading upgrades, and code compilers.',
  path: '/changelog',
  ogImagePath: '/og/changelog.png',
  ogImageAlt: 'StickerUI Changelog — Release history and studio upgrades',
});

export default function ChangelogPage() {
  return <ChangelogView />;
}

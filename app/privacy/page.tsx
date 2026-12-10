import type { Metadata } from 'next';
import { PrivacyView } from '@/components/PrivacyView';
import { buildRouteMetadata } from '@/lib/site-url';
import { pickStickersByIds } from '@/lib/stickers/subset';

export const metadata: Metadata = buildRouteMetadata({
  title: 'Privacy Policy · StickerUI',
  description:
    'StickerUI runs 100% client-side with zero tracking cookies, zero analytics, and transparent local browser storage controls.',
  path: '/privacy',
  ogImagePath: '/og-image.png',
  ogImageAlt: 'StickerUI Privacy Policy — 100% client-side with zero tracking',
});

const PRIVACY_STICKER_IDS = [
  'privacy-lock',
  'shield-guard',
  'zero-deps-seal',
] as const;

export default function PrivacyPage() {
  const privacyStickers = pickStickersByIds(PRIVACY_STICKER_IDS);
  return <PrivacyView stickers={privacyStickers} />;
}

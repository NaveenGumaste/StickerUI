import { PageJsonLd } from '@/components/JsonLd';
import { PrivacyView } from '@/components/PrivacyView';
import { buildRouteMetadata } from '@/lib/site-url';
import { pickStickersByIds } from '@/lib/stickers/subset';

export const metadata = buildRouteMetadata({
  title: 'Privacy Policy · StickerUI',
  description:
    'Learn what StickerUI saves in your browser, how optional accounts work, and what becomes public when you share sticker kits and Studio canvases.',
  path: '/privacy',
  ogImagePath: '/og/privacy.png',
  ogImageAlt: 'Privacy policy for accounts, sharing, and storage',
});

const PRIVACY_STICKER_IDS = [
  'privacy-lock',
  'shield-guard',
  'zero-deps-seal',
] as const;

export default function PrivacyPage() {
  const privacyStickers = pickStickersByIds(PRIVACY_STICKER_IDS);
  return (
    <>
      <PageJsonLd metadata={metadata} />
      <PrivacyView stickers={privacyStickers} />
    </>
  );
}

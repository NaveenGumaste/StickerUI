import './landing.css';
import { StickerUIApp } from '@/components/StickerUIApp';
import { JsonLd } from '@/components/JsonLd';
import { FAQ_ITEMS } from '@/lib/faq-data';
import { pickStickersByIds, TOTAL_STICKER_COUNT } from '@/lib/stickers/subset';
import {
  absoluteUrl,
  buildRouteMetadata,
  ROOT_TITLE,
  ROOT_DESCRIPTION,
  SITE_LANGUAGE,
  SITE_NAME,
} from '@/lib/site-url';

const HOME_STICKER_IDS = [
  'octo-buddy',
  'sunny-face',
  'open-source-heart',
  'midnight-cat',
  'paper-plane-send',
  'fast-build-bolt',
  'cherry-pair',
  'coffee-cup',
  'rocket-launch',
  'party-popper',
  'cobalt-pup',
  'disco-ball',
  'fresh-strawberry',
  'moka-pot',
  'tokyo-stamp',
  'night-mode-moon',
  'verified-seal',
  'saturn-rings',
  'shipped-stamp',
  'trophy-cup',
  'happy-frog',
  'rainbow-arc',
] as const;

const homeMetadata = buildRouteMetadata({
  title: ROOT_TITLE,
  description: ROOT_DESCRIPTION,
  path: '/',
});

export const metadata = {
  ...homeMetadata,
  other: { ...homeMetadata.other, 'page-type': 'software', 'site-kind': 'software' },
};

export default function HomePage() {
  const homeStickers = pickStickersByIds(HOME_STICKER_IDS);
  const homeUrl = absoluteUrl('/');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${homeUrl}/#website`,
        url: homeUrl,
        name: SITE_NAME,
        description: ROOT_DESCRIPTION,
        inLanguage: SITE_LANGUAGE,
        publisher: {
          '@id': `${homeUrl}/#org`,
        },
      },
      {
        '@type': 'Organization',
        '@id': `${homeUrl}/#org`,
        name: SITE_NAME,
        url: homeUrl,
        logo: absoluteUrl('/icons/icon-512.png'),
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${homeUrl}/#app`,
        name: SITE_NAME,
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Web',
        description: ROOT_DESCRIPTION,
        url: homeUrl,
        publisher: {
          '@id': `${homeUrl}/#org`,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${homeUrl}/#faq`,
        url: `${homeUrl}/#faq`,
        inLanguage: SITE_LANGUAGE,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StickerUIApp stickers={homeStickers} count={TOTAL_STICKER_COUNT} />
    </>
  );
}

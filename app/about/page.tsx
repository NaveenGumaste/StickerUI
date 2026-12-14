import type { Metadata } from 'next';
import { AboutView } from '@/components/AboutView';
import { JsonLd } from '@/components/JsonLd';
import { pickStickersByIds } from '@/lib/stickers/subset';
import {
  absoluteUrl,
  buildRouteMetadata,
  SITE_LANGUAGE,
} from '@/lib/site-url';

const ABOUT_TITLE = 'About · StickerUI';
const ABOUT_DESCRIPTION =
  'Learn how StickerUI crafts zero-dependency animated die-cut vector stickers and meet creator Naveen Gumaste.';

export const metadata: Metadata = buildRouteMetadata({
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  path: '/about',
  ogImagePath: '/og/about.png',
  ogImageAlt: 'About StickerUI, behind the sticker library',
});

const ABOUT_STICKER_IDS = [
  'handcrafted-badge',
  'pixel-palette',
  'zero-deps-seal',
  'fps-dial',
  'open-source-heart',
] as const;

export default function AboutPage() {
  const aboutStickers = pickStickersByIds(ABOUT_STICKER_IDS);
  const homeUrl = absoluteUrl('/');
  const pageUrl = absoluteUrl('/about');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: ABOUT_TITLE,
        description: ABOUT_DESCRIPTION,
        inLanguage: SITE_LANGUAGE,
        isPartOf: {
          '@id': `${homeUrl}/#website`,
        },
        mainEntity: {
          '@id': `${pageUrl}#creator`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${pageUrl}#creator`,
        name: 'Naveen Gumaste',
        alternateName: 'zod404',
        jobTitle: 'DevOps Engineer & Web Developer',
        url: 'https://naveengumaste.me/',
        sameAs: [
          'https://x.com/Z0D404',
          'https://github.com/NaveenGumaste',
          'https://peerlist.io/naveengumaste',
          'https://naveengumaste.me/',
          'https://buymeacoffee.com/zod404',
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AboutView stickers={aboutStickers} />
    </>
  );
}

import React from 'react';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { StickerbookView } from '@/components/StickerbookView';
import {
  absoluteUrl,
  buildRouteMetadata,
  SITE_LANGUAGE,
} from '@/lib/site-url';

const STICKERBOOK_TITLE = 'Stickerbook · StickerUI';
const STICKERBOOK_DESCRIPTION =
  'Browse, search, filter, and customize animated and static die-cut vector stickers with instant React TSX, Pure SVG, and HTML/CSS export.';

export const metadata: Metadata = buildRouteMetadata({
  title: STICKERBOOK_TITLE,
  description: STICKERBOOK_DESCRIPTION,
  path: '/stickerbook',
  ogImagePath: '/og-image.png',
  ogImageAlt:
    'StickerUI Stickerbook — Animated and static SVG stickers ready to copy for React, SVG, or CSS',
});

export default function StickerbookPage() {
  const homeUrl = absoluteUrl('/');
  const pageUrl = absoluteUrl('/stickerbook');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: STICKERBOOK_TITLE,
        description: STICKERBOOK_DESCRIPTION,
        inLanguage: SITE_LANGUAGE,
        isPartOf: {
          '@id': `${homeUrl}/#website`,
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StickerbookView />
    </>
  );
}

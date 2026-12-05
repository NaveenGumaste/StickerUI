import React, { Suspense } from 'react';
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
  'Browse, search, filter, and customize all 45 animated die-cut vector stickers with instant React TSX, Pure SVG, and HTML/CSS export.';

export const metadata: Metadata = buildRouteMetadata({
  title: STICKERBOOK_TITLE,
  description: STICKERBOOK_DESCRIPTION,
  path: '/stickerbook',
  ogImagePath: '/og/stickerbook.png',
  ogImageAlt:
    'StickerUI Stickerbook — 45 animated die-cut vector stickers ready to copy as React TSX, Pure SVG, and HTML/CSS',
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
      <Suspense
        fallback={
          <section className="bg-white dark:bg-[#090909] pt-8 pb-16 lg:pt-10 lg:pb-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="h-8 w-44 rounded-lg bg-[#F1F5F9] dark:bg-[#161616] animate-pulse" />
              <div className="mt-6 h-11 w-full max-w-xl rounded-xl bg-[#F1F5F9] dark:bg-[#141414] animate-pulse" />
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-64 rounded-xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#121212] animate-pulse"
                  />
                ))}
              </div>
            </div>
          </section>
        }
      >
        <StickerbookView />
      </Suspense>
    </>
  );
}

import type { Metadata } from 'next';

// Keep canonicals stable even when hosting providers inject preview URLs.
export const SITE_URL = 'https://stickerui.ngxlabs.tech';

export const SITE_NAME = 'StickerUI';
export const SITE_LOCALE = 'en_US';
export const SITE_LANGUAGE = 'en';

export const ROOT_TITLE =
  'StickerUI — Animated Vector Stickers for Modern Interfaces';
export const ROOT_DESCRIPTION =
  'Animated and static die-cut vector stickers ready to copy as React TSX, Pure SVG, and HTML/CSS for dashboards and personal sites.';
export const OG_IMAGE_ALT =
  'StickerUI stickers for modern UI, available as React, SVG, or HTML + CSS.';

/**
 * Builds a canonical absolute URL matching Next.js Metadata API normalization
 * (no trailing slash on root or inner routes) so canonical, og:url, sitemap,
 * JSON-LD, and llms.txt agree character-for-character.
 */
export function absoluteUrl(path: string): string {
  if (!path || path === '/') {
    return SITE_URL;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}

export function buildRouteMetadata({
  title,
  description,
  path,
  ogImagePath = '/og-image.png',
  ogImageAlt = OG_IMAGE_ALT,
}: {
  title: string;
  description: string;
  path: string;
  ogImagePath?: string;
  ogImageAlt?: string;
}) {
  const url = absoluteUrl(path);
  const ogImageUrl = absoluteUrl(ogImagePath);

  return {
    title,
    description,
    other: { thumbnail: ogImageUrl },
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          alt: ogImageAlt,
        },
      ],
    },
  } satisfies Metadata;
}

import type { Metadata } from 'next';

const FALLBACK_SITE_URL =
  'https://ais-pre-plponi4l6teydfudk73j2m-661224794666.asia-southeast1.run.app';

export const SITE_NAME = 'StickerUI';
export const SITE_LOCALE = 'en_US';
export const SITE_LANGUAGE = 'en';

export const ROOT_TITLE =
  'StickerUI — Animated Vector Stickers for Modern Interfaces';
export const ROOT_DESCRIPTION =
  'Animated and static die-cut vector stickers ready to copy as React TSX, Pure SVG, and HTML/CSS for dashboards and personal sites.';
export const OG_IMAGE_ALT =
  'StickerUI — Stickers for modern UI. Crisp animated and static SVG stickers for React, SVG, and CSS.';

function parseValidOrigin(candidate?: string): string | null {
  if (!candidate) return null;
  const trimmed = candidate.trim();
  if (!trimmed || trimmed === 'MY_APP_URL') return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

/**
 * Single source of truth for the site's canonical origin.
 * Shared across Metadata API, sitemap.xml, robots.txt, JSON-LD, and llms.txt
 * so canonical, Open Graph, sitemap, and schema URLs always agree.
 */
export function getSiteUrl(): string {
  return (
    parseValidOrigin(process.env.APP_URL) ??
    parseValidOrigin(process.env.AMPLIFY_APP_URL) ??
    parseValidOrigin(process.env.NEXT_PUBLIC_SITE_URL) ??
    FALLBACK_SITE_URL
  );
}

/**
 * Builds a canonical absolute URL matching Next.js Metadata API normalization
 * (no trailing slash on root or inner routes) so canonical, og:url, sitemap,
 * JSON-LD, and llms.txt agree character-for-character.
 */
export function absoluteUrl(path: string): string {
  const origin = getSiteUrl();
  if (!path || path === '/') {
    return origin;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${origin}${normalized.replace(/\/+$/, '')}`;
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
}): Metadata {
  const url = absoluteUrl(path);
  const ogImageUrl = absoluteUrl(ogImagePath);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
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
  };
}

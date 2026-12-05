import type { MetadataRoute } from 'next';
import { ROOT_DESCRIPTION, SITE_NAME } from '@/lib/site-url';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Animated Vector Stickers`,
    short_name: SITE_NAME,
    description: ROOT_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#F8F9FA',
    theme_color: '#2563EB',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512-maskable.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}

import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site-url';

const PUBLIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '/', changeFrequency: 'monthly', priority: 1.0 },
  { path: '/stickerbook', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/studio', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/community', changeFrequency: 'daily', priority: 0.85 },
  { path: '/profile', changeFrequency: 'monthly', priority: 0.75 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/changelog', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
  }));
}

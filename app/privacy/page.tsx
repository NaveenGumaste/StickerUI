import type { Metadata } from 'next';
import { PrivacyView } from '@/components/PrivacyView';
import { buildRouteMetadata } from '@/lib/site-url';

export const metadata: Metadata = buildRouteMetadata({
  title: 'Privacy Policy · StickerUI',
  description:
    'StickerUI runs 100% client-side with zero tracking cookies, zero analytics, and transparent local browser storage controls.',
  path: '/privacy',
  ogImagePath: '/og/privacy.png',
  ogImageAlt: 'StickerUI Privacy Policy — 100% client-side with zero tracking',
});

export default function PrivacyPage() {
  return <PrivacyView />;
}

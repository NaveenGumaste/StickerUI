import { PageJsonLd } from '@/components/JsonLd';
import { CommunityView } from '@/components/CommunityView';
import { buildRouteMetadata } from '@/lib/site-url';

export const metadata = buildRouteMetadata({
  title: 'Community Kits — StickerUI',
  description:
    'Browse, remix, and publish shareable animated and static SVG sticker kits matched to your brand palette.',
  path: '/community',
  ogImagePath: '/og/community.png',
  ogImageAlt: 'Community Kits, discover and remix sticker packs',
});

export default function CommunityPage() {
  return (
    <>
      <PageJsonLd metadata={metadata} type="CollectionPage" />
      <CommunityView />
    </>
  );
}

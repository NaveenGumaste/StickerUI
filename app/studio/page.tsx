import { PageJsonLd } from '@/components/JsonLd';
import { StudioCanvasView } from '@/components/StudioCanvasView';
import { buildRouteMetadata } from '@/lib/site-url';

export const metadata = buildRouteMetadata({
  title: 'Sticker Studio — StickerUI',
  description:
    'Compose interactive animated and static SVG stickers onto UI cards, export crisp PNG or React/HTML code, and share permanent studio links.',
  path: '/studio',
  ogImagePath: '/og/studio.png',
  ogImageAlt: 'Sticker Studio, compose, share, and export',
});

export default function StudioPage() {
  return (
    <>
      <PageJsonLd metadata={metadata} />
      <StudioCanvasView />
    </>
  );
}

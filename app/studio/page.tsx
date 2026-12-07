import type { Metadata } from 'next';
import { StudioCanvasView } from '@/components/StudioCanvasView';

export const metadata: Metadata = {
  title: 'Sticker Studio — StickerUI',
  description:
    'Compose interactive animated and static SVG stickers onto UI cards, export crisp PNG or React/HTML code, and share permanent studio links.',
};

export default function StudioPage() {
  return <StudioCanvasView />;
}

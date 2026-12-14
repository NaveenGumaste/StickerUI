import type { Metadata } from 'next';
import { SharedCanvasView } from '@/components/SharedCanvasView';
import { buildRouteMetadata } from '@/lib/site-url';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildRouteMetadata({
    title: 'Shared Sticker Canvas — StickerUI',
    description:
      'Interactive sticker canvas created in StickerUI Studio. Export code, download crisp 2x PNG, or remix in Studio.',
    path: `/studio/${encodeURIComponent(slug)}`,
    ogImagePath: '/og/canvas.png',
    ogImageAlt: 'Shared Canvas, a design from Sticker Studio',
  });
}

export default async function SharedCanvasPage({ params }: PageProps) {
  const { slug } = await params;
  return <SharedCanvasView slug={slug} />;
}

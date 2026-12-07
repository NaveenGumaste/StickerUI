import type { Metadata } from 'next';
import { SharedCanvasView } from '@/components/SharedCanvasView';

export const metadata: Metadata = {
  title: 'Shared Sticker Canvas — StickerUI',
  description:
    'Interactive sticker canvas created in StickerUI Studio. Export code, download crisp 2x PNG, or remix in Studio.',
};

export default async function SharedCanvasPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <SharedCanvasView slug={slug} />;
}

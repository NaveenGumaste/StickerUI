import type { Metadata } from 'next';
import { KitDetailView } from '@/components/KitDetailView';

export const metadata: Metadata = {
  title: 'Sticker Kit — StickerUI',
  description:
    'Inspect, customize, and remix a shared SVG sticker kit with zero dependencies.',
};

export default async function KitPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <KitDetailView slug={slug} />;
}

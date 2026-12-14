import type { Metadata } from 'next';
import { KitDetailView } from '@/components/KitDetailView';
import { buildRouteMetadata } from '@/lib/site-url';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildRouteMetadata({
    title: 'Sticker Kit — StickerUI',
    description:
      'Inspect, customize, and remix a shared SVG sticker kit with zero dependencies.',
    path: `/kit/${encodeURIComponent(slug)}`,
    ogImagePath: '/og/kit.png',
    ogImageAlt: 'Sticker Kit, customize and remix this collection',
  });
}

export default async function KitPage({ params }: PageProps) {
  const { slug } = await params;
  return <KitDetailView slug={slug} />;
}

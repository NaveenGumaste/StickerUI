import type { Metadata } from 'next';
import { PublicProfileView } from '@/components/PublicProfileView';
import { buildRouteMetadata, SITE_NAME } from '@/lib/site-url';

interface PageProps {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const clean = handle.trim();
  return buildRouteMetadata({
    title: `@${clean} — Creator Profile · ${SITE_NAME}`,
    description: `Explore @${clean}'s StickerUI creator profile, 3D animated avatar, web links, and published sticker kits.`,
    path: `/u/${encodeURIComponent(clean)}`,
    ogImagePath: '/og/profile.png',
    ogImageAlt: 'Creator Profile, StickerUI creators and their work',
  });
}

export default async function PublicCreatorProfilePage({ params }: PageProps) {
  const { handle } = await params;
  const clean = handle.trim();
  return <PublicProfileView handle={clean} />;
}

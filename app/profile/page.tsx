import { PageJsonLd } from '@/components/JsonLd';
import { ProfileView } from '@/components/ProfileView';
import { buildRouteMetadata, SITE_NAME } from '@/lib/site-url';

export const metadata = buildRouteMetadata({
  title: `Creator Profile — ${SITE_NAME}`,
  description:
    'Customize your StickerUI creator profile, pick from 20 modern 3D animated character headshots, and connect your website, GitHub, and Medium links.',
  path: '/profile',
  ogImagePath: '/og/profile.png',
  ogImageAlt: 'Creator Profile, StickerUI creators and their work',
});

export default function ProfilePage() {
  return (
    <>
      <PageJsonLd metadata={metadata} />
      <ProfileView />
    </>
  );
}

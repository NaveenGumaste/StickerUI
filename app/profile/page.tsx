import type { Metadata } from 'next';
import { ProfileView } from '@/components/ProfileView';
import { absoluteUrl, SITE_NAME } from '@/lib/site-url';

export const metadata: Metadata = {
  title: `Creator Profile — ${SITE_NAME}`,
  description:
    'Customize your StickerUI creator profile, pick from 20 modern 3D animated character headshots, and connect your website, GitHub, and Medium links.',
  alternates: {
    canonical: absoluteUrl('/profile'),
  },
};

export default function ProfilePage() {
  return <ProfileView />;
}

import type { Metadata } from 'next';
import { CommunityView } from '@/components/CommunityView';

export const metadata: Metadata = {
  title: 'Community Kits — StickerUI',
  description:
    'Browse, remix, and publish shareable animated and static SVG sticker kits matched to your brand palette.',
};

export default function CommunityPage() {
  return <CommunityView />;
}

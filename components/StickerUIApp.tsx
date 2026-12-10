'use client';

import React from 'react';
import type { StickerDefinition } from '@/lib/stickers/types';
import { useStudio } from './StudioProvider';
import { HeroSection } from './HeroSection';
import { StickerParallaxStrip } from './StickerParallaxStrip';
import { ShowcaseSection } from './ShowcaseSection';
import { UsageGuideSection } from './UsageGuideSection';
import { FaqSection } from './FaqSection';

export function StickerUIApp({
  stickers,
}: {
  stickers: StickerDefinition[];
}) {
  const { selectSticker } = useStudio();

  return (
    <>
      <HeroSection allStickers={stickers} onSelectSticker={selectSticker} />

      <StickerParallaxStrip
        stickers={stickers}
        onSelectSticker={selectSticker}
      />

      <ShowcaseSection stickers={stickers} onSelectSticker={selectSticker} />

      <UsageGuideSection
        stickers={stickers}
        onSelectSticker={selectSticker}
        onOpenFirstSticker={() => {
          if (stickers[0]) selectSticker(stickers[0]);
        }}
      />

      <FaqSection stickers={stickers} onSelectSticker={selectSticker} />
    </>
  );
}

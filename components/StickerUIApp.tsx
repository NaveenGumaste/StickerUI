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
  count,
}: {
  count: number;
  stickers: StickerDefinition[];
}) {
  const { selectSticker } = useStudio();

  return (
    <>
      <HeroSection count={count} allStickers={stickers} onSelectSticker={selectSticker} />

      <ShowcaseSection stickers={stickers} onSelectSticker={selectSticker}>
        <StickerParallaxStrip stickers={stickers} onSelectSticker={selectSticker} />
      </ShowcaseSection>

      <UsageGuideSection
        stickers={stickers}
        onSelectSticker={selectSticker}
      />

      <FaqSection stickers={stickers} onSelectSticker={selectSticker} />
    </>
  );
}

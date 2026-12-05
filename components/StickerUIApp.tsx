'use client';

import React, { useMemo } from 'react';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import { useStudio } from './StudioProvider';
import { HeroSection } from './HeroSection';
import { StickerParallaxStrip } from './StickerParallaxStrip';
import { ShowcaseSection } from './ShowcaseSection';
import { AboutSection } from './AboutSection';
import { UsageGuideSection } from './UsageGuideSection';

export function StickerUIApp() {
  const { selectSticker } = useStudio();

  const featuredStickers = useMemo(
    () => STICKER_CATALOG.filter((s) => s.featuredInHero),
    []
  );

  return (
    <>
      <HeroSection
        totalCount={STICKER_CATALOG.length}
        featuredStickers={featuredStickers}
        allStickers={STICKER_CATALOG}
        onSelectSticker={selectSticker}
      />

      <StickerParallaxStrip
        stickers={STICKER_CATALOG}
        onSelectSticker={selectSticker}
      />

      <ShowcaseSection
        stickers={STICKER_CATALOG}
        onSelectSticker={selectSticker}
      />

      <AboutSection
        stickers={STICKER_CATALOG}
        onSelectSticker={selectSticker}
      />

      <UsageGuideSection
        totalCount={STICKER_CATALOG.length}
        stickers={STICKER_CATALOG}
        onSelectSticker={selectSticker}
        onOpenFirstSticker={() => selectSticker(STICKER_CATALOG[0])}
      />
    </>
  );
}

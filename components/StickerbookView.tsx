'use client';

import React from 'react';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import { primeCatalogCache } from '@/lib/stickers/catalog-loader';
import { useStudio } from './StudioProvider';
import { CatalogSection } from './CatalogSection';

primeCatalogCache(STICKER_CATALOG);

export function StickerbookView() {
  const {
    savedIds,
    customConfigs,
    stickerStats,
    toggleSave,
    selectSticker,
    trackStickerCopy,
    openBrandMatcher,
  } = useStudio();

  return (
    <CatalogSection
      variant="page"
      syncUrl
      stickers={STICKER_CATALOG}
      savedIds={savedIds}
      customConfigs={customConfigs}
      stickerStats={stickerStats}
      onSelectSticker={selectSticker}
      onToggleSave={toggleSave}
      onTrackCopy={trackStickerCopy}
      onOpenBrandMatcher={openBrandMatcher}
    />
  );
}

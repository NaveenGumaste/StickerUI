'use client';

import React from 'react';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import { useStudio } from './StudioProvider';
import { CatalogSection } from './CatalogSection';

export function StickerbookView() {
  const { savedIds, customConfigs, toggleSave, selectSticker } = useStudio();

  return (
    <CatalogSection
      variant="page"
      syncUrl
      stickers={STICKER_CATALOG}
      savedIds={savedIds}
      customConfigs={customConfigs}
      onSelectSticker={selectSticker}
      onToggleSave={toggleSave}
    />
  );
}

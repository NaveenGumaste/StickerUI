'use client';

import React, { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import { parseFilterParams } from '@/lib/stickers/search';
import { useStudio } from './StudioProvider';
import { CatalogSection } from './CatalogSection';

export function StickerbookView() {
  const { savedIds, customConfigs, toggleSave, selectSticker } = useStudio();
  const searchParams = useSearchParams();

  const initialFilter = useMemo(
    () => parseFilterParams(new URLSearchParams(searchParams.toString())),
    [searchParams]
  );

  return (
    <CatalogSection
      variant="page"
      syncUrl
      initialFilter={initialFilter}
      stickers={STICKER_CATALOG}
      savedIds={savedIds}
      customConfigs={customConfigs}
      onSelectSticker={selectSticker}
      onToggleSave={toggleSave}
    />
  );
}

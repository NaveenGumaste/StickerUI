import { STICKER_CATALOG } from './catalog';
import type { StickerDefinition } from './types';

const CATALOG_BY_ID = new Map<string, StickerDefinition>(
  STICKER_CATALOG.map((sticker) => [sticker.id, sticker])
);

export const TOTAL_STICKER_COUNT = STICKER_CATALOG.length;

/**
 * Server-side helper to slice only the exact stickers a lightweight route needs,
 * avoiding shipping all 134 SVG definitions in that route's client JS bundle.
 */
export function pickStickersByIds(ids: readonly string[]): StickerDefinition[] {
  const seen = new Set<string>();
  const picked: StickerDefinition[] = [];

  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    const sticker = CATALOG_BY_ID.get(id);
    if (sticker) {
      picked.push(sticker);
    }
  }

  return picked;
}

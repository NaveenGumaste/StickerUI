import type { StickerDefinition } from './types';

let cachedCatalog: StickerDefinition[] | null = null;
let cachedCatalogMap: Map<string, StickerDefinition> | null = null;
let inflightPromise: Promise<StickerDefinition[]> | null = null;

/**
 * Dynamically loads the full 134+ sticker catalog chunk on demand and caches
 * it in memory. Routes like Home, About, and Privacy never pay the JS parse
 * cost of the full catalog until the user navigates to Stickerbook/Studio or
 * opens a Saved Pack containing non-core stickers.
 */
export async function loadFullCatalog(): Promise<StickerDefinition[]> {
  if (cachedCatalog) return cachedCatalog;
  if (!inflightPromise) {
    inflightPromise = import('./catalog').then((mod) => {
      cachedCatalog = mod.STICKER_CATALOG;
      cachedCatalogMap = new Map(mod.STICKER_CATALOG.map((s) => [s.id, s]));
      return mod.STICKER_CATALOG;
    });
  }
  return inflightPromise;
}

export function getLoadedFullCatalogSync(): StickerDefinition[] | null {
  return cachedCatalog;
}

export function getLoadedStickerByIdSync(
  id: string
): StickerDefinition | undefined {
  return cachedCatalogMap?.get(id);
}

/**
 * Allows routes that already bundled the full catalog (e.g. /stickerbook or /studio)
 * to seed the shared loader cache without triggering an extra dynamic import.
 */
export function primeCatalogCache(catalog: StickerDefinition[]): void {
  if (cachedCatalog && cachedCatalog.length >= catalog.length) return;
  cachedCatalog = catalog;
  cachedCatalogMap = new Map(catalog.map((s) => [s.id, s]));
}

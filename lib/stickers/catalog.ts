import type { StickerDefinition } from './types';
import { DASHBOARD_STICKERS } from './sets/dashboard';
import { CELEBRATION_STICKERS } from './sets/celebration';
import { DEVELOPER_STICKERS } from './sets/developer';
import { NAVIGATION_STICKERS } from './sets/navigation';
import { EDITORIAL_STICKERS } from './sets/editorial';
import { FLAGSHIP_STICKERS } from './sets/flagship';

export const STICKER_CATALOG: StickerDefinition[] = [
  ...DASHBOARD_STICKERS,
  ...CELEBRATION_STICKERS,
  ...DEVELOPER_STICKERS,
  ...NAVIGATION_STICKERS,
  ...EDITORIAL_STICKERS,
  ...FLAGSHIP_STICKERS,
];

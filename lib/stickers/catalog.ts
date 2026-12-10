import type { StickerDefinition } from './types';
import { DROP_V16_ANIMATED_STICKERS } from './sets/drop-v16-animated';
import { DROP_V16_STATIC_STICKERS } from './sets/drop-v16-static';
import { DASHBOARD_STICKERS } from './sets/dashboard';
import { CELEBRATION_STICKERS } from './sets/celebration';
import { DEVELOPER_STICKERS } from './sets/developer';
import { NAVIGATION_STICKERS } from './sets/navigation';
import { EDITORIAL_STICKERS } from './sets/editorial';
import { FLAGSHIP_STICKERS } from './sets/flagship';
import { STATIC_MASCOT_STICKERS } from './sets/static-mascots';
import { STATIC_FOOD_STICKERS } from './sets/static-food';
import { STATIC_DEV_UI_STICKERS } from './sets/static-dev-ui';
import { STATIC_EDITORIAL_STICKERS } from './sets/static-editorial';

export const STICKER_CATALOG: StickerDefinition[] = [
  ...DROP_V16_ANIMATED_STICKERS,
  ...DROP_V16_STATIC_STICKERS,
  ...DASHBOARD_STICKERS,
  ...CELEBRATION_STICKERS,
  ...DEVELOPER_STICKERS,
  ...NAVIGATION_STICKERS,
  ...EDITORIAL_STICKERS,
  ...FLAGSHIP_STICKERS,
  ...STATIC_MASCOT_STICKERS,
  ...STATIC_FOOD_STICKERS,
  ...STATIC_DEV_UI_STICKERS,
  ...STATIC_EDITORIAL_STICKERS,
];

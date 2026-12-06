import type { StickerDefinition } from '../types';

export const STATIC_MASCOT_STICKERS: StickerDefinition[] = [
  {
    id: 'cobalt-pup',
    name: 'Cobalt Pup',
    componentName: 'CobaltPupSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Playful cobalt vinyl pup with floppy ears, rosy blush, and cheerful smile.',
    useCase: 'Friendly empty states, onboarding cards, maker bios',
    tags: ['dog', 'pup', 'mascot', 'pet', 'cute', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'ellipse', attrs: { cx: 26, cy: 64, rx: 14, ry: 24, transform: 'rotate(16 26 64)' } },
      { tag: 'ellipse', attrs: { cx: 94, cy: 64, rx: 14, ry: 24, transform: 'rotate(-16 94 64)' } },
      { tag: 'circle', attrs: { cx: 60, cy: 62, r: 36 } },
    ],
    layers: [
      // Floppy outer ears
      { tag: 'ellipse', attrs: { cx: 26, cy: 64, rx: 14, ry: 24, transform: 'rotate(16 26 64)', fill: '$accentDark' } },
      { tag: 'ellipse', attrs: { cx: 94, cy: 64, rx: 14, ry: 24, transform: 'rotate(-16 94 64)', fill: '$accentDark' } },
      // Round head
      { tag: 'circle', attrs: { cx: 60, cy: 62, r: 36, fill: '$accent' } },
      // Soft muzzle patch
      { tag: 'ellipse', attrs: { cx: 60, cy: 74, rx: 21, ry: 15, fill: '#FFFFFF' } },
      // Forehead tuft highlight
      { tag: 'path', attrs: { d: 'M53 31 C56 26 64 26 67 31', fill: 'none', stroke: '$accentLight', strokeWidth: 4, strokeLinecap: 'round' } },
      // Rosy cheeks
      { tag: 'circle', attrs: { cx: 36, cy: 68, r: 5, fill: '#FF8FA3', fillOpacity: 0.75 } },
      { tag: 'circle', attrs: { cx: 84, cy: 68, r: 5, fill: '#FF8FA3', fillOpacity: 0.75 } },
      // Crisp eyes with sparkle
      { tag: 'circle', attrs: { cx: 45, cy: 56, r: 5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 75, cy: 56, r: 5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 43.5, cy: 54.2, r: 1.8, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 73.5, cy: 54.2, r: 1.8, fill: '#FFFFFF' } },
      // Button nose & happy mouth
      { tag: 'ellipse', attrs: { cx: 60, cy: 68, rx: 5.5, ry: 4, fill: '#141414' } },
      { tag: 'path', attrs: { d: 'M53 76 Q60 83 67 76', fill: 'none', stroke: '#141414', strokeWidth: 3.2, strokeLinecap: 'round' } },
      // Little coral tongue
      { tag: 'path', attrs: { d: 'M56.5 79.5 Q60 86 63.5 79.5 Z', fill: '#FF5A52' } },
    ],
  },
  {
    id: 'midnight-cat',
    name: 'Midnight Cat',
    componentName: 'MidnightCatSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Sleek jet-black kitty with pointed ears, golden eyes, and tiny whiskers.',
    useCase: 'Dark mode badges, developer profiles, playful callouts',
    tags: ['cat', 'kitty', 'black-cat', 'pet', 'mascot', 'static'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '26,56 30,20 55,36' } },
      { tag: 'polygon', attrs: { points: '94,56 90,20 65,36' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 68, rx: 38, ry: 32 } },
    ],
    layers: [
      // Pointed ears
      { tag: 'polygon', attrs: { points: '26,56 30,20 55,36', fill: '#141414' } },
      { tag: 'polygon', attrs: { points: '94,56 90,20 65,36', fill: '#141414' } },
      // Inner ear coral tint
      { tag: 'polygon', attrs: { points: '32,49 34,29 48,39', fill: '#FF8FA3' } },
      { tag: 'polygon', attrs: { points: '88,49 86,29 72,39', fill: '#FF8FA3' } },
      // Plump cat head
      { tag: 'ellipse', attrs: { cx: 60, cy: 68, rx: 38, ry: 32, fill: '#141414' } },
      // Subtle top crown sheen
      { tag: 'path', attrs: { d: 'M46 43 Q60 38 74 43', fill: 'none', stroke: '#3F3F46', strokeWidth: 3.5, strokeLinecap: 'round' } },
      // Bright accent eyes
      { tag: 'circle', attrs: { cx: 45, cy: 64, r: 7, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 75, cy: 64, r: 7, fill: '$accent' } },
      { tag: 'ellipse', attrs: { cx: 45, cy: 64, rx: 2.6, ry: 5, fill: '#141414' } },
      { tag: 'ellipse', attrs: { cx: 75, cy: 64, rx: 2.6, ry: 5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 43, cy: 61.5, r: 1.6, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 73, cy: 61.5, r: 1.6, fill: '#FFFFFF' } },
      // Pink triangle nose & cat mouth
      { tag: 'polygon', attrs: { points: '56.5,73 63.5,73 60,77.5', fill: '#FF8FA3' } },
      { tag: 'path', attrs: { d: 'M52 80 Q56 84 60 79 Q64 84 68 80', fill: 'none', stroke: '#FFFFFF', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' } },
      // Crisp whiskers
      { tag: 'line', attrs: { x1: 24, y1: 71, x2: 36, y2: 73, stroke: '#52525B', strokeWidth: 2.5, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 25, y1: 79, x2: 36, y2: 78, stroke: '#52525B', strokeWidth: 2.5, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 96, y1: 71, x2: 84, y2: 73, stroke: '#52525B', strokeWidth: 2.5, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 95, y1: 79, x2: 84, y2: 78, stroke: '#52525B', strokeWidth: 2.5, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'coral-kitty',
    name: 'Coral Kitty',
    componentName: 'CoralKittySticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Vibrant coral tabby cat head with forehead stripes and sweet smile.',
    useCase: 'Creator portfolios, community badges, friendly avatars',
    tags: ['cat', 'tabby', 'coral', 'cute', 'mascot', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '25,57 29,21 54,36' } },
      { tag: 'polygon', attrs: { points: '95,57 91,21 66,36' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 68, rx: 38, ry: 32 } },
    ],
    layers: [
      { tag: 'polygon', attrs: { points: '25,57 29,21 54,36', fill: '$accent' } },
      { tag: 'polygon', attrs: { points: '95,57 91,21 66,36', fill: '$accent' } },
      { tag: 'polygon', attrs: { points: '31,49 34,29 47,39', fill: '#FFFDF7' } },
      { tag: 'polygon', attrs: { points: '89,49 86,29 73,39', fill: '#FFFDF7' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 68, rx: 38, ry: 32, fill: '$accent' } },
      // Cream lower muzzle
      { tag: 'ellipse', attrs: { cx: 60, cy: 80, rx: 22, ry: 14, fill: '#FFFDF7' } },
      // Tabby forehead stripes
      { tag: 'rect', attrs: { x: 58, y: 36, width: 4, height: 12, rx: 2, fill: '$accentDeep' } },
      { tag: 'rect', attrs: { x: 49, y: 38, width: 4, height: 9, rx: 2, fill: '$accentDeep' } },
      { tag: 'rect', attrs: { x: 67, y: 38, width: 4, height: 9, rx: 2, fill: '$accentDeep' } },
      // Happy crescent eyes
      { tag: 'path', attrs: { d: 'M39 64 Q45 57 51 64', fill: 'none', stroke: '#141414', strokeWidth: 3.6, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M69 64 Q75 57 81 64', fill: 'none', stroke: '#141414', strokeWidth: 3.6, strokeLinecap: 'round' } },
      // Nose & smile
      { tag: 'polygon', attrs: { points: '56.5,73 63.5,73 60,77.5', fill: '#141414' } },
      { tag: 'path', attrs: { d: 'M53 80 Q56.5 84 60 79.5 Q63.5 84 67 80', fill: 'none', stroke: '#141414', strokeWidth: 2.8, strokeLinecap: 'round', strokeLinejoin: 'round' } },
      // Cheeks
      { tag: 'circle', attrs: { cx: 34, cy: 73, r: 4.5, fill: '#F7C631', fillOpacity: 0.7 } },
      { tag: 'circle', attrs: { cx: 86, cy: 73, r: 4.5, fill: '#F7C631', fillOpacity: 0.7 } },
    ],
  },
  {
    id: 'marigold-cat',
    name: 'Marigold Cat',
    componentName: 'MarigoldCatSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Sunny golden-orange ginger cat with wide curious eyes and rosy cheeks.',
    useCase: 'Warm welcome cards, newsletters, side-project footers',
    tags: ['cat', 'ginger', 'yellow', 'cute', 'mascot', 'static'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '25,58 29,22 54,37' } },
      { tag: 'polygon', attrs: { points: '95,58 91,22 66,37' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 68, rx: 38, ry: 32 } },
    ],
    layers: [
      { tag: 'polygon', attrs: { points: '25,58 29,22 54,37', fill: '$accent' } },
      { tag: 'polygon', attrs: { points: '95,58 91,22 66,37', fill: '$accent' } },
      { tag: 'polygon', attrs: { points: '32,50 34,30 47,40', fill: '#FF9F1C' } },
      { tag: 'polygon', attrs: { points: '88,50 86,30 73,40', fill: '#FF9F1C' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 68, rx: 38, ry: 32, fill: '$accent' } },
      // Ginger side stripes
      { tag: 'rect', attrs: { x: 23, y: 63, width: 10, height: 3.5, rx: 1.75, fill: '#F59E0B' } },
      { tag: 'rect', attrs: { x: 24, y: 70, width: 8, height: 3.5, rx: 1.75, fill: '#F59E0B' } },
      { tag: 'rect', attrs: { x: 87, y: 63, width: 10, height: 3.5, rx: 1.75, fill: '#F59E0B' } },
      { tag: 'rect', attrs: { x: 88, y: 70, width: 8, height: 3.5, rx: 1.75, fill: '#F59E0B' } },
      // Wide cute eyes
      { tag: 'circle', attrs: { cx: 45, cy: 64, r: 5.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 75, cy: 64, r: 5.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 43.2, cy: 62, r: 2, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 73.2, cy: 62, r: 2, fill: '#FFFFFF' } },
      // Blush & snout
      { tag: 'circle', attrs: { cx: 36, cy: 75, r: 4.8, fill: '#FF5A52', fillOpacity: 0.45 } },
      { tag: 'circle', attrs: { cx: 84, cy: 75, r: 4.8, fill: '#FF5A52', fillOpacity: 0.45 } },
      { tag: 'polygon', attrs: { points: '57,72 63,72 60,76', fill: '#FF5A52' } },
      { tag: 'path', attrs: { d: 'M53 79 Q56.5 83 60 78.5 Q63.5 83 67 79', fill: 'none', stroke: '#141414', strokeWidth: 2.8, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'happy-frog',
    name: 'Happy Frog',
    componentName: 'HappyFrogSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Vibrant emerald frog mascot with big dome eyes and rosy smile.',
    useCase: 'Success states, playful badges, green status themes',
    tags: ['frog', 'green', 'mascot', 'cute', 'animal', 'static'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 39, cy: 36, r: 17 } },
      { tag: 'circle', attrs: { cx: 81, cy: 36, r: 17 } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 68, rx: 41, ry: 31 } },
    ],
    layers: [
      { tag: 'circle', attrs: { cx: 39, cy: 36, r: 17, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 81, cy: 36, r: 17, fill: '$accent' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 68, rx: 41, ry: 31, fill: '$accent' } },
      // Soft belly chin
      { tag: 'ellipse', attrs: { cx: 60, cy: 81, rx: 28, ry: 14, fill: '$accentSoft' } },
      // Big eyes
      { tag: 'circle', attrs: { cx: 39, cy: 36, r: 10.5, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 81, cy: 36, r: 10.5, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 39, cy: 36, r: 5.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 81, cy: 36, r: 5.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 37, cy: 34, r: 2, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 79, cy: 34, r: 2, fill: '#FFFFFF' } },
      // Rosy cheeks
      { tag: 'ellipse', attrs: { cx: 33, cy: 68, rx: 6.5, ry: 4.5, fill: '#FF8FA3', fillOpacity: 0.8 } },
      { tag: 'ellipse', attrs: { cx: 87, cy: 68, rx: 6.5, ry: 4.5, fill: '#FF8FA3', fillOpacity: 0.8 } },
      // Wide cheerful smile
      { tag: 'path', attrs: { d: 'M43 66 Q60 80 77 66', fill: 'none', stroke: '#141414', strokeWidth: 3.6, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'shiba-smile',
    name: 'Shiba Smile',
    componentName: 'ShibaSmileSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Cheerful toasted-amber Shiba Inu with cream cheeks and crisp eyebrows.',
    useCase: 'Community rewards, team profiles, fun dashboards',
    tags: ['shiba', 'dog', 'mascot', 'japan', 'cute', 'static'],
    defaultAccent: '#F59E0B',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '25,52 31,20 53,36' } },
      { tag: 'polygon', attrs: { points: '95,52 89,20 67,36' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 66, rx: 39, ry: 34 } },
    ],
    layers: [
      { tag: 'polygon', attrs: { points: '25,52 31,20 53,36', fill: '$accent' } },
      { tag: 'polygon', attrs: { points: '95,52 89,20 67,36', fill: '$accent' } },
      { tag: 'polygon', attrs: { points: '31,46 34,28 46,38', fill: '#FFFDF7' } },
      { tag: 'polygon', attrs: { points: '89,46 86,28 74,38', fill: '#FFFDF7' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 66, rx: 39, ry: 34, fill: '$accent' } },
      // Signature Shiba cream cheeks & mask
      { tag: 'path', attrs: { d: 'M24 72 C24 58 40 58 47 64 C54 70 66 70 73 64 C80 58 96 58 96 72 C96 90 80 100 60 100 C40 100 24 90 24 72 Z', fill: '#FFFDF7' } },
      // Cute oval cream eyebrows
      { tag: 'ellipse', attrs: { cx: 47, cy: 50, rx: 4.5, ry: 2.8, fill: '#FFFDF7' } },
      { tag: 'ellipse', attrs: { cx: 73, cy: 50, rx: 4.5, ry: 2.8, fill: '#FFFDF7' } },
      // Happy squint eyes
      { tag: 'path', attrs: { d: 'M38 62 Q45 56 51 62', fill: 'none', stroke: '#141414', strokeWidth: 3.6, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M69 62 Q75 56 82 62', fill: 'none', stroke: '#141414', strokeWidth: 3.6, strokeLinecap: 'round' } },
      // Nose & smile
      { tag: 'ellipse', attrs: { cx: 60, cy: 71, rx: 5.5, ry: 4, fill: '#141414' } },
      { tag: 'path', attrs: { d: 'M52 79 Q60 86 68 79', fill: 'none', stroke: '#141414', strokeWidth: 3.2, strokeLinecap: 'round' } },
      { tag: 'circle', attrs: { cx: 34, cy: 75, r: 4.5, fill: '#FF8FA3', fillOpacity: 0.7 } },
      { tag: 'circle', attrs: { cx: 86, cy: 75, r: 4.5, fill: '#FF8FA3', fillOpacity: 0.7 } },
    ],
  },
  {
    id: 'cozy-bear',
    name: 'Cozy Bear',
    componentName: 'CozyBearSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Warm espresso teddy bear with round ears and friendly snout.',
    useCase: 'Personal blogs, cozy apps, warm brand accents',
    tags: ['bear', 'cozy', 'cute', 'animal', 'mascot', 'static'],
    defaultAccent: '#B45309',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 30, cy: 36, r: 15 } },
      { tag: 'circle', attrs: { cx: 90, cy: 36, r: 15 } },
      { tag: 'circle', attrs: { cx: 60, cy: 64, r: 37 } },
    ],
    layers: [
      { tag: 'circle', attrs: { cx: 30, cy: 36, r: 15, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 90, cy: 36, r: 15, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 30, cy: 36, r: 8, fill: '#FDE68A' } },
      { tag: 'circle', attrs: { cx: 90, cy: 36, r: 8, fill: '#FDE68A' } },
      { tag: 'circle', attrs: { cx: 60, cy: 64, r: 37, fill: '$accent' } },
      // Cream snout
      { tag: 'ellipse', attrs: { cx: 60, cy: 74, rx: 18, ry: 14, fill: '#FEF3C7' } },
      // Eyes
      { tag: 'circle', attrs: { cx: 44, cy: 57, r: 4.8, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 76, cy: 57, r: 4.8, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 42.5, cy: 55.4, r: 1.7, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 74.5, cy: 55.4, r: 1.7, fill: '#FFFFFF' } },
      // Nose & mouth
      { tag: 'ellipse', attrs: { cx: 60, cy: 68, rx: 6, ry: 4.2, fill: '#141414' } },
      { tag: 'line', attrs: { x1: 60, y1: 72, x2: 60, y2: 78, stroke: '#141414', strokeWidth: 2.8, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M53 77 Q60 83 67 77', fill: 'none', stroke: '#141414', strokeWidth: 2.8, strokeLinecap: 'round' } },
      { tag: 'circle', attrs: { cx: 34, cy: 69, r: 5, fill: '#FF8FA3', fillOpacity: 0.6 } },
      { tag: 'circle', attrs: { cx: 86, cy: 69, r: 5, fill: '#FF8FA3', fillOpacity: 0.6 } },
    ],
  },
  {
    id: 'bunny-ears',
    name: 'Bunny Pal',
    componentName: 'BunnyPalSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Clean white rabbit with tall pastel-lined ears and playful coral nose.',
    useCase: 'Spring promos, pastel UIs, playful onboarding',
    tags: ['bunny', 'rabbit', 'cute', 'animal', 'mascot', 'static'],
    defaultAccent: '#FF6B8A',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'ellipse', attrs: { cx: 43, cy: 36, rx: 11, ry: 24, transform: 'rotate(-8 43 36)' } },
      { tag: 'ellipse', attrs: { cx: 77, cy: 36, rx: 11, ry: 24, transform: 'rotate(8 77 36)' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 74, rx: 33, ry: 28 } },
    ],
    layers: [
      // Tall rabbit ears
      { tag: 'ellipse', attrs: { cx: 43, cy: 36, rx: 11, ry: 24, transform: 'rotate(-8 43 36)', fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3 } },
      { tag: 'ellipse', attrs: { cx: 77, cy: 36, rx: 11, ry: 24, transform: 'rotate(8 77 36)', fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3 } },
      { tag: 'ellipse', attrs: { cx: 43, cy: 37, rx: 5.5, ry: 15, transform: 'rotate(-8 43 37)', fill: '$accent' } },
      { tag: 'ellipse', attrs: { cx: 77, cy: 37, rx: 5.5, ry: 15, transform: 'rotate(8 77 37)', fill: '$accent' } },
      // Plump bunny face
      { tag: 'ellipse', attrs: { cx: 60, cy: 74, rx: 33, ry: 28, fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3 } },
      // Eyes & rosy cheeks
      { tag: 'circle', attrs: { cx: 47, cy: 70, r: 4.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 73, cy: 70, r: 4.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 45.6, cy: 68.5, r: 1.5, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 71.6, cy: 68.5, r: 1.5, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 38, cy: 78, r: 4.8, fill: '$accentLight', fillOpacity: 0.7 } },
      { tag: 'circle', attrs: { cx: 82, cy: 78, r: 4.8, fill: '$accentLight', fillOpacity: 0.7 } },
      // Tiny heart-triangle nose & mouth
      { tag: 'polygon', attrs: { points: '56.5,76 63.5,76 60,80', fill: '$accent' } },
      { tag: 'path', attrs: { d: 'M54 83 Q57 86.5 60 82.5 Q63 86.5 66 83', fill: 'none', stroke: '#141414', strokeWidth: 2.6, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'little-ghost',
    name: 'Little Ghost',
    componentName: 'LittleGhostSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Friendly scalloped ghost sticker with glossy lavender shadow and cheerful wink.',
    useCase: '404 pages, empty states, Halloween accents',
    tags: ['ghost', '404', 'empty', 'cute', 'mascot', 'static'],
    defaultAccent: '#6579F5',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M26 60 C26 32 41 18 60 18 C79 18 94 32 94 60 V94 C94 99 88 102 84 98 L77 92 L70 98 C66 102 60 102 56 98 L49 92 L42 98 C38 102 26 99 26 94 Z' } },
    ],
    layers: [
      { tag: 'path', attrs: { d: 'M26 60 C26 32 41 18 60 18 C79 18 94 32 94 60 V94 C94 99 88 102 84 98 L77 92 L70 98 C66 102 60 102 56 98 L49 92 L42 98 C38 102 26 99 26 94 Z', fill: '#F8FAFC', stroke: '#141414', strokeWidth: 3.5, strokeLinejoin: 'round' } },
      // Soft tinted bottom shade
      { tag: 'path', attrs: { d: 'M82 32 C89 41 92 52 92 64 V93 C92 96 89 98 86 96 L79 90 V50 C79 42 80 36 82 32 Z', fill: '$accentSoft' } },
      // Cute face
      { tag: 'circle', attrs: { cx: 48, cy: 55, r: 5.2, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 72, cy: 55, r: 5.2, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 46.5, cy: 53.2, r: 1.8, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 70.5, cy: 53.2, r: 1.8, fill: '#FFFFFF' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 67, rx: 5, ry: 6.5, fill: '$accent' } },
      // Blush dots
      { tag: 'circle', attrs: { cx: 38, cy: 63, r: 4.5, fill: '#FF8FA3', fillOpacity: 0.7 } },
      { tag: 'circle', attrs: { cx: 82, cy: 63, r: 4.5, fill: '#FF8FA3', fillOpacity: 0.7 } },
    ],
  },
  {
    id: 'friendly-alien',
    name: 'Friendly Alien',
    componentName: 'FriendlyAlienSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Vibrant neon-lime space visitor with twin antennae and big glossy eyes.',
    useCase: 'Experimental features, beta labs, developer Easter eggs',
    tags: ['alien', 'space', 'ufo', 'beta', 'mascot', 'static'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 38, cy: 20, r: 7 } },
      { tag: 'circle', attrs: { cx: 82, cy: 20, r: 7 } },
      { tag: 'path', attrs: { d: 'M24 58 C24 35 40 26 60 26 C80 26 96 35 96 58 C96 81 79 102 60 102 C41 102 24 81 24 58 Z' } },
    ],
    layers: [
      // Antennae stalks & bulbs
      { tag: 'line', attrs: { x1: 46, y1: 32, x2: 38, y2: 20, stroke: '$accentDark', strokeWidth: 4.5, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 74, y1: 32, x2: 82, y2: 20, stroke: '$accentDark', strokeWidth: 4.5, strokeLinecap: 'round' } },
      { tag: 'circle', attrs: { cx: 38, cy: 20, r: 7, fill: '#F7C631' } },
      { tag: 'circle', attrs: { cx: 82, cy: 20, r: 7, fill: '#F7C631' } },
      // Classic alien silhouette
      { tag: 'path', attrs: { d: 'M24 58 C24 35 40 26 60 26 C80 26 96 35 96 58 C96 81 79 102 60 102 C41 102 24 81 24 58 Z', fill: '$accent' } },
      // Forehead sheen
      { tag: 'path', attrs: { d: 'M43 35 Q60 30 77 35', fill: 'none', stroke: '$accentLight', strokeWidth: 4, strokeLinecap: 'round' } },
      // Big angled glossy eyes
      { tag: 'ellipse', attrs: { cx: 43, cy: 61, rx: 11, ry: 14, transform: 'rotate(-16 43 61)', fill: '#141414' } },
      { tag: 'ellipse', attrs: { cx: 77, cy: 61, rx: 11, ry: 14, transform: 'rotate(16 77 61)', fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 40, cy: 56, r: 3.4, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 74, cy: 56, r: 3.4, fill: '#FFFFFF' } },
      // Friendly smile
      { tag: 'path', attrs: { d: 'M51 82 Q60 89 69 82', fill: 'none', stroke: '#141414', strokeWidth: 3.2, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'rubber-duck',
    name: 'Debug Duck',
    componentName: 'DebugDuckSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Classic sunny yellow rubber ducky for rubber-duck debugging sessions.',
    useCase: 'Developer docs, debugging guides, engineering blogs',
    tags: ['duck', 'debug', 'developer', 'yellow', 'mascot', 'static'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 52, cy: 40, r: 22 } },
      { tag: 'ellipse', attrs: { cx: 63, cy: 76, rx: 36, ry: 23 } },
      { tag: 'ellipse', attrs: { cx: 28, cy: 44, rx: 12, ry: 7 } },
    ],
    layers: [
      // Bright orange bill
      { tag: 'path', attrs: { d: 'M34 38 C22 37 16 41 16 45 C16 50 24 52 35 50 Z', fill: '#FF5A52' } },
      // Duck body & tail
      { tag: 'path', attrs: { d: 'M28 74 C28 57 44 52 62 54 C76 55 86 58 95 49 C99 61 98 76 92 86 C85 96 72 99 58 99 C40 99 28 89 28 74 Z', fill: '$accent' } },
      // Duck head
      { tag: 'circle', attrs: { cx: 52, cy: 40, r: 22, fill: '$accent' } },
      // Sculpted wing
      { tag: 'path', attrs: { d: 'M48 67 C60 64 76 68 82 78 C75 86 60 88 49 82 C44 79 44 70 48 67 Z', fill: '$accentDark' } },
      // Cute eye & cheek
      { tag: 'circle', attrs: { cx: 44, cy: 37, r: 4.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 42.6, cy: 35.4, r: 1.6, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 54, cy: 45, r: 4.2, fill: '#FF8FA3', fillOpacity: 0.7 } },
      // Top head gloss
      { tag: 'path', attrs: { d: 'M48 24 Q58 22 65 29', fill: 'none', stroke: '#FFFFFF', strokeWidth: 3.5, strokeLinecap: 'round', strokeOpacity: 0.7 } },
    ],
  },
  {
    id: 'pixel-bot',
    name: 'Pocket Bot',
    componentName: 'PocketBotSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Friendly boxy studio robot with glowing visor eyes and antenna beacon.',
    useCase: 'Automation badges, developer tools, bot profiles',
    tags: ['robot', 'bot', 'automation', 'tech', 'mascot', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 20, r: 7 } },
      { tag: 'rect', attrs: { x: 20, y: 34, width: 80, height: 64, rx: 18 } },
    ],
    layers: [
      // Antenna
      { tag: 'line', attrs: { x1: 60, y1: 35, x2: 60, y2: 22, stroke: '#141414', strokeWidth: 5, strokeLinecap: 'round' } },
      { tag: 'circle', attrs: { cx: 60, cy: 20, r: 7, fill: '#FF5A52' } },
      // Side ear bolts
      { tag: 'rect', attrs: { x: 14, y: 54, width: 10, height: 22, rx: 5, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 96, y: 54, width: 10, height: 22, rx: 5, fill: '#F7C631' } },
      // Robot head chassis
      { tag: 'rect', attrs: { x: 22, y: 34, width: 76, height: 64, rx: 18, fill: '$accent' } },
      // Dark glass visor
      { tag: 'rect', attrs: { x: 31, y: 46, width: 58, height: 30, rx: 10, fill: '#141414' } },
      // Glowing cyan eyes
      { tag: 'circle', attrs: { cx: 47, cy: 61, r: 6, fill: '#38BDF8' } },
      { tag: 'circle', attrs: { cx: 73, cy: 61, r: 6, fill: '#38BDF8' } },
      { tag: 'circle', attrs: { cx: 45, cy: 59, r: 2, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 71, cy: 59, r: 2, fill: '#FFFFFF' } },
      // Mouth speaker grille
      { tag: 'rect', attrs: { x: 46, y: 83, width: 28, height: 6, rx: 3, fill: '#FFFFFF' } },
      { tag: 'line', attrs: { x1: 55, y1: 83, x2: 55, y2: 89, stroke: '$accent', strokeWidth: 2 } },
      { tag: 'line', attrs: { x1: 65, y1: 83, x2: 65, y2: 89, stroke: '$accent', strokeWidth: 2 } },
    ],
  },
  {
    id: 'lucky-maneki',
    name: 'Lucky Cat',
    componentName: 'LuckyCatSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Ivory Japanese maneki-neko charm with coral collar and gold koban coin.',
    useCase: 'Checkout success, lucky drops, indie shops',
    tags: ['lucky', 'cat', 'japan', 'charm', 'mascot', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '30,44 33,18 52,32' } },
      { tag: 'polygon', attrs: { points: '90,44 87,18 68,32' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 66, rx: 34, ry: 36 } },
    ],
    layers: [
      // Ears
      { tag: 'polygon', attrs: { points: '30,44 33,18 52,32', fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3 } },
      { tag: 'polygon', attrs: { points: '90,44 87,18 68,32', fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3 } },
      { tag: 'polygon', attrs: { points: '35,40 37,25 47,33', fill: '$accent' } },
      { tag: 'polygon', attrs: { points: '85,40 83,25 73,33', fill: '$accent' } },
      // Plump body + head
      { tag: 'ellipse', attrs: { cx: 60, cy: 66, rx: 34, ry: 36, fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3 } },
      // Happy crescent eyes
      { tag: 'path', attrs: { d: 'M42 54 Q47 48 52 54', fill: 'none', stroke: '#141414', strokeWidth: 3.2, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M68 54 Q73 48 78 54', fill: 'none', stroke: '#141414', strokeWidth: 3.2, strokeLinecap: 'round' } },
      // Nose & whiskers
      { tag: 'circle', attrs: { cx: 60, cy: 59, r: 2.8, fill: '$accent' } },
      { tag: 'path', attrs: { d: 'M55 63 Q57.5 66 60 62.5 Q62.5 66 65 63', fill: 'none', stroke: '#141414', strokeWidth: 2.4, strokeLinecap: 'round' } },
      // Coral collar & gold bell
      { tag: 'path', attrs: { d: 'M32 72 Q60 80 88 72', fill: 'none', stroke: '$accent', strokeWidth: 7, strokeLinecap: 'round' } },
      { tag: 'circle', attrs: { cx: 60, cy: 78, r: 7, fill: '#F7C631', stroke: '#141414', strokeWidth: 2.2 } },
      { tag: 'line', attrs: { x1: 56, y1: 78, x2: 64, y2: 78, stroke: '#141414', strokeWidth: 2 } },
      // Raised lucky paw
      { tag: 'ellipse', attrs: { cx: 88, cy: 58, rx: 9, ry: 12, transform: 'rotate(18 88 58)', fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3 } },
      { tag: 'circle', attrs: { cx: 88, cy: 57, r: 3.2, fill: '#FF8FA3' } },
    ],
  },
  {
    id: 'penguin-pal',
    name: 'Penguin Pal',
    componentName: 'PenguinPalSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Plump tuxedo penguin with cozy scarf and bright marigold beak.',
    useCase: 'Linux & open-source badges, winter releases, docs',
    tags: ['penguin', 'linux', 'winter', 'cute', 'mascot', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'ellipse', attrs: { cx: 60, cy: 62, rx: 35, ry: 41 } },
    ],
    layers: [
      // Feet
      { tag: 'ellipse', attrs: { cx: 45, cy: 100, rx: 10, ry: 5, fill: '#F59E0B' } },
      { tag: 'ellipse', attrs: { cx: 75, cy: 100, rx: 10, ry: 5, fill: '#F59E0B' } },
      // Dark tuxedo body
      { tag: 'ellipse', attrs: { cx: 60, cy: 61, rx: 34, ry: 40, fill: '#141414' } },
      // White heart-shaped face & belly
      { tag: 'path', attrs: { d: 'M60 44 C52 34 36 39 36 53 C36 60 39 65 36 76 C36 90 47 97 60 97 C73 97 84 90 84 76 C81 65 84 60 84 53 C84 39 68 34 60 44 Z', fill: '#FFFFFF' } },
      // Eyes
      { tag: 'circle', attrs: { cx: 48, cy: 49, r: 4.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 72, cy: 49, r: 4.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 46.8, cy: 47.6, r: 1.5, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 70.8, cy: 47.6, r: 1.5, fill: '#FFFFFF' } },
      // Marigold beak
      { tag: 'polygon', attrs: { points: '52,55 68,55 60,64', fill: '#F7C631' } },
      // Cozy accent scarf
      { tag: 'rect', attrs: { x: 31, y: 65, width: 58, height: 11, rx: 5.5, fill: '$accent' } },
      { tag: 'rect', attrs: { x: 70, y: 70, width: 11, height: 19, rx: 4, fill: '$accentDark' } },
    ],
  },
  {
    id: 'sunny-face',
    name: 'Smiling Sun',
    componentName: 'SmilingSunSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Radiant golden sun with chunky scalloped rays and warm rosy grin.',
    useCase: 'Light mode badges, morning dashboards, upbeat callouts',
    tags: ['sun', 'light', 'weather', 'happy', 'mascot', 'static'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 46 } },
    ],
    layers: [
      // Scalloped sun rays
      { tag: 'circle', attrs: { cx: 60, cy: 20, r: 9, fill: '#FF9F1C' } },
      { tag: 'circle', attrs: { cx: 60, cy: 100, r: 9, fill: '#FF9F1C' } },
      { tag: 'circle', attrs: { cx: 20, cy: 60, r: 9, fill: '#FF9F1C' } },
      { tag: 'circle', attrs: { cx: 100, cy: 60, r: 9, fill: '#FF9F1C' } },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 9, fill: '#FF9F1C' } },
      { tag: 'circle', attrs: { cx: 88, cy: 32, r: 9, fill: '#FF9F1C' } },
      { tag: 'circle', attrs: { cx: 32, cy: 88, r: 9, fill: '#FF9F1C' } },
      { tag: 'circle', attrs: { cx: 88, cy: 88, r: 9, fill: '#FF9F1C' } },
      // Core sun disk
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 34, fill: '$accent' } },
      // Cheerful face
      { tag: 'circle', attrs: { cx: 48, cy: 55, r: 4.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 72, cy: 55, r: 4.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 40, cy: 64, r: 4.8, fill: '#FF5A52', fillOpacity: 0.55 } },
      { tag: 'circle', attrs: { cx: 80, cy: 64, r: 4.8, fill: '#FF5A52', fillOpacity: 0.55 } },
      { tag: 'path', attrs: { d: 'M49 66 Q60 76 71 66', fill: 'none', stroke: '#141414', strokeWidth: 3.4, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'cloud-wink',
    name: 'Wink Cloud',
    componentName: 'WinkCloudSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description: 'Fluffy sky-tinted cloud character giving a cheerful wink.',
    useCase: 'Cloud storage cards, weather widgets, playful status banners',
    tags: ['cloud', 'sky', 'weather', 'cute', 'mascot', 'static'],
    defaultAccent: '#38BDF8',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M32 88 H88 C99 88 106 80 106 70 C106 60 99 52 89 51 C86 36 74 28 60 28 C46 28 35 37 33 50 C22 52 14 60 14 70 C14 80 22 88 32 88 Z' } },
    ],
    layers: [
      { tag: 'path', attrs: { d: 'M32 88 H88 C99 88 106 80 106 70 C106 60 99 52 89 51 C86 36 74 28 60 28 C46 28 35 37 33 50 C22 52 14 60 14 70 C14 80 22 88 32 88 Z', fill: '$accent' } },
      // Bright cloud top puff highlight
      { tag: 'path', attrs: { d: 'M44 43 C48 36 55 34 62 35', fill: 'none', stroke: '#FFFFFF', strokeWidth: 4.5, strokeLinecap: 'round', strokeOpacity: 0.7 } },
      // One open eye, one winking eye
      { tag: 'circle', attrs: { cx: 47, cy: 62, r: 4.8, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 45.6, cy: 60.5, r: 1.6, fill: '#FFFFFF' } },
      { tag: 'path', attrs: { d: 'M68 62 Q73 56 78 62', fill: 'none', stroke: '#141414', strokeWidth: 3.4, strokeLinecap: 'round' } },
      // Smile & blush
      { tag: 'path', attrs: { d: 'M53 71 Q60 77 67 71', fill: 'none', stroke: '#141414', strokeWidth: 3, strokeLinecap: 'round' } },
      { tag: 'circle', attrs: { cx: 36, cy: 70, r: 4.5, fill: '#FF8FA3', fillOpacity: 0.8 } },
      { tag: 'circle', attrs: { cx: 84, cy: 70, r: 4.5, fill: '#FF8FA3', fillOpacity: 0.8 } },
    ],
  },
];

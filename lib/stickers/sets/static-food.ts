import type { StickerDefinition } from '../types';

export const STATIC_FOOD_STICKERS: StickerDefinition[] = [
  {
    id: 'fresh-strawberry',
    name: 'Sweet Berry',
    componentName: 'SweetBerrySticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Juicy coral-red strawberry with emerald leafy crown and golden seeds.',
    useCase: 'Fresh release badges, food blogs, playful lifestyle cards',
    tags: ['strawberry', 'berry', 'fruit', 'food', 'fresh', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M60 22 C84 22 96 42 91 66 C86 88 71 104 60 104 C49 104 34 88 29 66 C24 42 36 22 60 22 Z' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 28, rx: 24, ry: 11 } },
    ],
    layers: [
      // Berry body
      { tag: 'path', attrs: { d: 'M60 26 C84 26 96 44 91 66 C86 88 71 104 60 104 C49 104 34 88 29 66 C24 44 36 26 60 26 Z', fill: '$accent' } },
      // Highlight curve
      { tag: 'path', attrs: { d: 'M40 48 C38 58 41 69 46 78', fill: 'none', stroke: '#FFFFFF', strokeWidth: 4.5, strokeLinecap: 'round', strokeOpacity: 0.45 } },
      // Golden seeds
      { tag: 'ellipse', attrs: { cx: 49, cy: 52, rx: 2.3, ry: 3.6, fill: '#F7C631' } },
      { tag: 'ellipse', attrs: { cx: 71, cy: 52, rx: 2.3, ry: 3.6, fill: '#F7C631' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 64, rx: 2.3, ry: 3.6, fill: '#F7C631' } },
      { tag: 'ellipse', attrs: { cx: 47, cy: 74, rx: 2.3, ry: 3.6, fill: '#F7C631' } },
      { tag: 'ellipse', attrs: { cx: 73, cy: 74, rx: 2.3, ry: 3.6, fill: '#F7C631' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 86, rx: 2.3, ry: 3.6, fill: '#F7C631' } },
      // Leafy green crown
      { tag: 'path', attrs: { d: 'M36 31 C44 21 53 23 60 27 C67 23 76 21 84 31 C76 36 67 35 60 40 C53 35 44 36 36 31 Z', fill: '#22C55E' } },
      { tag: 'path', attrs: { d: 'M60 27 L60 16', stroke: '#15803D', strokeWidth: 5, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'fresh-blueberry',
    name: 'Blueberry',
    componentName: 'BlueberrySticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Plump cobalt blueberry cluster with bright emerald leaf and glossy shine.',
    useCase: 'Recipe cards, wellness apps, fresh flavor labels',
    tags: ['blueberry', 'berry', 'fruit', 'food', 'blue', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 49, cy: 67, r: 30 } },
      { tag: 'circle', attrs: { cx: 78, cy: 72, r: 24 } },
      { tag: 'ellipse', attrs: { cx: 72, cy: 33, rx: 22, ry: 12, transform: 'rotate(-24 72 33)' } },
    ],
    layers: [
      // Crisp leaf behind
      { tag: 'path', attrs: { d: 'M54 45 C58 24 78 18 96 24 C90 42 74 50 54 45 Z', fill: '#22C55E' } },
      { tag: 'path', attrs: { d: 'M58 42 L88 27', stroke: '#15803D', strokeWidth: 2.6, strokeLinecap: 'round' } },
      // Back smaller berry
      { tag: 'circle', attrs: { cx: 78, cy: 72, r: 24, fill: '$accentDark' } },
      { tag: 'circle', attrs: { cx: 88, cy: 62, r: 5, fill: '$accentDeep' } },
      // Front hero berry
      { tag: 'circle', attrs: { cx: 49, cy: 67, r: 30, fill: '$accent' } },
      // Glossy highlight arc
      { tag: 'path', attrs: { d: 'M32 58 C34 49 41 44 49 43', fill: 'none', stroke: '#FFFFFF', strokeWidth: 4.5, strokeLinecap: 'round', strokeOpacity: 0.55 } },
      // Berry calyx star
      { tag: 'polygon', attrs: { points: '42,76 47,73 49,68 51,73 56,76 51,79 49,84 47,79', fill: '$accentDeep' } },
    ],
  },
  {
    id: 'matcha-cup',
    name: 'Iced Matcha',
    componentName: 'IcedMatchaSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Layered iced matcha latte in a clear tumbler with green straw and ice cubes.',
    useCase: 'Creator bios, cafe menus, cozy workspace dashboards',
    tags: ['matcha', 'tea', 'drink', 'cafe', 'food', 'static'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 56, y: 12, width: 10, height: 28, rx: 4, transform: 'rotate(8 61 26)' } },
      { tag: 'path', attrs: { d: 'M31 36 H89 L81 102 C80 105 77 107 74 107 H46 C43 107 40 105 39 102 Z' } },
    ],
    layers: [
      // Straw
      { tag: 'rect', attrs: { x: 57, y: 13, width: 8, height: 34, rx: 4, transform: 'rotate(8 61 30)', fill: '$accentDark' } },
      // Clear cup silhouette
      { tag: 'path', attrs: { d: 'M33 41 H87 L80 101 C79.5 104 77 106 74 106 H46 C43 106 40.5 104 40 101 Z', fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3 } },
      // Vibrant matcha green upper pour
      { tag: 'path', attrs: { d: 'M35.5 48 H84.5 L81.5 76 H38.5 Z', fill: '$accent' } },
      // Oat milk base swirl
      { tag: 'path', attrs: { d: 'M38.5 76 Q50 71 60 76 Q70 81 81.5 76 L79.5 101 C79 103 77 104 74 104 H46 C43 104 41 103 40.5 101 Z', fill: '#FEF3C7' } },
      // Floating ice cubes
      { tag: 'rect', attrs: { x: 43, y: 54, width: 12, height: 11, rx: 3, transform: 'rotate(-10 49 59)', fill: '#FFFFFF', fillOpacity: 0.72 } },
      { tag: 'rect', attrs: { x: 63, y: 56, width: 12, height: 11, rx: 3, transform: 'rotate(12 69 61)', fill: '#FFFFFF', fillOpacity: 0.72 } },
      // Cup dome lid rim
      { tag: 'rect', attrs: { x: 29, y: 36, width: 62, height: 9, rx: 4.5, fill: '#E2E8F0', stroke: '#141414', strokeWidth: 2.8 } },
    ],
  },
  {
    id: 'boba-milk-tea',
    name: 'Boba Tea',
    componentName: 'BobaTeaSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Sweet brown-sugar milk tea cup packed with glossy tapioca pearls and wide straw.',
    useCase: 'Maker profiles, playful stickers, buy-me-a-boba links',
    tags: ['boba', 'bubble-tea', 'drink', 'sweet', 'food', 'static'],
    defaultAccent: '#F59E0B',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 54, y: 12, width: 12, height: 28, rx: 4 } },
      { tag: 'path', attrs: { d: 'M30 38 H90 L82 103 C81 106 78 107 75 107 H45 C42 107 39 106 38 103 Z' } },
    ],
    layers: [
      // Wide boba straw
      { tag: 'rect', attrs: { x: 54, y: 13, width: 12, height: 30, rx: 4, fill: '#FF5A52', stroke: '#141414', strokeWidth: 2.8 } },
      // Cup body filled with creamy milk tea
      { tag: 'path', attrs: { d: 'M33 43 H87 L80 101 C79.5 104 77 106 74 106 H46 C43 106 40.5 104 40 101 Z', fill: '$accentMid', stroke: '#141414', strokeWidth: 3 } },
      // Caramel tiger-stripe band
      { tag: 'path', attrs: { d: 'M35 55 Q48 61 60 56 Q72 51 85 56 L83 74 H37 Z', fill: '$accent', fillOpacity: 0.45 } },
      // Tapioca pearls at bottom
      { tag: 'circle', attrs: { cx: 47, cy: 96, r: 5.2, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 60, cy: 97, r: 5.2, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 73, cy: 96, r: 5.2, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 53, cy: 86, r: 4.8, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 67, cy: 86, r: 4.8, fill: '#141414' } },
      // Seal lid
      { tag: 'rect', attrs: { x: 29, y: 38, width: 62, height: 8, rx: 4, fill: '#FF5A52', stroke: '#141414', strokeWidth: 2.8 } },
    ],
  },
  {
    id: 'butter-croissant',
    name: 'Croissant',
    componentName: 'CroissantSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Golden-baked flaky French pastry with sculpted crescent ridges.',
    useCase: 'Morning newsletters, bakery menus, cozy portfolios',
    tags: ['croissant', 'bakery', 'pastry', 'breakfast', 'food', 'static'],
    defaultAccent: '#F59E0B',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M18 76 C18 46 38 30 60 30 C82 30 102 46 102 76 C102 88 91 93 82 87 C75 82 70 76 60 76 C50 76 45 82 38 87 C29 93 18 88 18 76 Z' } },
    ],
    layers: [
      // Outer pastry wings
      { tag: 'path', attrs: { d: 'M18 76 C18 46 38 30 60 30 C82 30 102 46 102 76 C102 88 91 93 82 87 C75 82 70 76 60 76 C50 76 45 82 38 87 C29 93 18 88 18 76 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3.2, strokeLinejoin: 'round' } },
      // Flaky layered folds
      { tag: 'path', attrs: { d: 'M42 36 C45 50 47 64 46 78', fill: 'none', stroke: '$accentDeep', strokeWidth: 4, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M78 36 C75 50 73 64 74 78', fill: 'none', stroke: '$accentDeep', strokeWidth: 4, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M28 56 C33 63 36 72 34 84', fill: 'none', stroke: '$accentDeep', strokeWidth: 3.5, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M92 56 C87 63 84 72 86 84', fill: 'none', stroke: '$accentDeep', strokeWidth: 3.5, strokeLinecap: 'round' } },
      // Golden butter gloss
      { tag: 'path', attrs: { d: 'M52 40 Q60 37 68 40', fill: 'none', stroke: '#FEF3C7', strokeWidth: 4.5, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'ramen-bowl',
    name: 'Ramen Bowl',
    componentName: 'RamenBowlSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Steaming bowl of Japanese ramen with ajitama egg, narutomaki, and chopsticks.',
    useCase: 'Late-night coding badges, food blogs, maker profiles',
    tags: ['ramen', 'noodles', 'japan', 'food', 'bowl', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M16 54 H104 C104 84 85 100 60 100 C35 100 16 84 16 54 Z' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 52, rx: 40, ry: 18 } },
      { tag: 'line', attrs: { x1: 62, y1: 34, x2: 100, y2: 18, fill: 'none', strokeWidth: 10 } },
    ],
    layers: [
      // Wooden chopsticks
      { tag: 'line', attrs: { x1: 58, y1: 42, x2: 101, y2: 20, stroke: '#B45309', strokeWidth: 4.5, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 63, y1: 47, x2: 103, y2: 29, stroke: '#92400E', strokeWidth: 4.5, strokeLinecap: 'round' } },
      // Nori seaweed sheet
      { tag: 'rect', attrs: { x: 24, y: 31, width: 18, height: 24, rx: 3, transform: 'rotate(-12 33 43)', fill: '#141414' } },
      // Soft-boiled egg half
      { tag: 'ellipse', attrs: { cx: 48, cy: 48, rx: 12, ry: 9, fill: '#FFFDF7', stroke: '#141414', strokeWidth: 2.2 } },
      { tag: 'circle', attrs: { cx: 48, cy: 48, r: 5, fill: '#F7C631' } },
      // Narutomaki fish cake
      { tag: 'circle', attrs: { cx: 73, cy: 48, r: 10, fill: '#FFFFFF', stroke: '#141414', strokeWidth: 2.2 } },
      { tag: 'path', attrs: { d: 'M73 48 C75 45 78 47 76 50 C74 53 69 51 70 47', fill: 'none', stroke: '#FF6B8A', strokeWidth: 2.6, strokeLinecap: 'round' } },
      // Bowl body
      { tag: 'path', attrs: { d: 'M16 55 H104 C103 83 84 97 60 97 C36 97 17 83 16 55 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3 } },
      // Bowl base foot
      { tag: 'rect', attrs: { x: 43, y: 95, width: 34, height: 7, rx: 3, fill: '#141414' } },
      // Decorative gold stripe on bowl
      { tag: 'line', attrs: { x1: 24, y1: 65, x2: 96, y2: 65, stroke: '#F7C631', strokeWidth: 4, strokeDasharray: '6 5', strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'rice-onigiri',
    name: 'Onigiri',
    componentName: 'OnigiriSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Plump rice triangle wrapped in crisp nori with a tiny happy expression.',
    useCase: 'Snack-sized tips, bento grids, cute portfolio accents',
    tags: ['onigiri', 'rice', 'japan', 'bento', 'food', 'static'],
    defaultAccent: '#FF6B8A',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M60 18 C72 18 100 68 98 86 C96 98 82 102 60 102 C38 102 24 98 22 86 C20 68 48 18 60 18 Z' } },
    ],
    layers: [
      { tag: 'path', attrs: { d: 'M60 18 C72 18 100 68 98 86 C96 98 82 102 60 102 C38 102 24 98 22 86 C20 68 48 18 60 18 Z', fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3.2 } },
      // Crisp dark nori wrap at bottom
      { tag: 'path', attrs: { d: 'M42 73 H78 V101 C72 102 66 102 60 102 C54 102 48 102 42 101 Z', fill: '#141414' } },
      // Cute face
      { tag: 'circle', attrs: { cx: 49, cy: 56, r: 4, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 71, cy: 56, r: 4, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 40, cy: 62, r: 4.2, fill: '$accent', fillOpacity: 0.7 } },
      { tag: 'circle', attrs: { cx: 80, cy: 62, r: 4.2, fill: '$accent', fillOpacity: 0.7 } },
      { tag: 'path', attrs: { d: 'M55 61 Q60 66 65 61', fill: 'none', stroke: '#141414', strokeWidth: 2.8, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'salmon-nigiri',
    name: 'Sushi Nigiri',
    componentName: 'SushiNigiriSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Fresh coral salmon nigiri draped over snowy rice with a neat nori band.',
    useCase: 'Food & restaurant UIs, bento layouts, playful cards',
    tags: ['sushi', 'salmon', 'japan', 'food', 'bento', 'static'],
    defaultAccent: '#FF6B4A',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 16, y: 38, width: 88, height: 50, rx: 24 } },
    ],
    layers: [
      // Rice bed
      { tag: 'rect', attrs: { x: 24, y: 54, width: 72, height: 34, rx: 16, fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3 } },
      // Fresh salmon slice
      { tag: 'path', attrs: { d: 'M17 57 C17 41 36 35 60 35 C84 35 103 41 103 57 C103 65 95 69 86 67 C74 64 46 64 34 67 C25 69 17 65 17 57 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3 } },
      // Marbling stripes
      { tag: 'path', attrs: { d: 'M32 42 L40 61', stroke: '#FFE4D6', strokeWidth: 3.2, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M46 39 L53 60', stroke: '#FFE4D6', strokeWidth: 3.2, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M74 39 L81 60', stroke: '#FFE4D6', strokeWidth: 3.2, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M87 43 L92 59', stroke: '#FFE4D6', strokeWidth: 3.2, strokeLinecap: 'round' } },
      // Center nori sash
      { tag: 'rect', attrs: { x: 52, y: 34, width: 16, height: 55, rx: 3, fill: '#141414' } },
    ],
  },
  {
    id: 'pizza-slice',
    name: 'Pizza Slice',
    componentName: 'PizzaSliceSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Melty golden cheese pizza wedge loaded with pepperoni and fresh basil.',
    useCase: 'Team lunch bots, hackathon pages, maker communities',
    tags: ['pizza', 'food', 'slice', 'party', 'hackathon', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M24 30 C46 18 74 18 96 30 L60 104 Z' } },
    ],
    layers: [
      // Cheese triangle
      { tag: 'path', attrs: { d: 'M26 36 C47 26 73 26 94 36 L60 103 Z', fill: '#F7C631', stroke: '#141414', strokeWidth: 3.2, strokeLinejoin: 'round' } },
      // Golden puffy crust
      { tag: 'path', attrs: { d: 'M22 33 C45 19 75 19 98 33 C101 35 100 41 94 42 C72 33 48 33 26 42 C20 41 19 35 22 33 Z', fill: '#E09132', stroke: '#141414', strokeWidth: 3.2, strokeLinejoin: 'round' } },
      // Pepperoni slices
      { tag: 'circle', attrs: { cx: 47, cy: 51, r: 8, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 70, cy: 55, r: 7.5, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 58, cy: 76, r: 7.5, fill: '$accent' } },
      // Basil leaves
      { tag: 'ellipse', attrs: { cx: 61, cy: 46, rx: 4.5, ry: 2.6, transform: 'rotate(-25 61 46)', fill: '#22C55E' } },
      { tag: 'ellipse', attrs: { cx: 50, cy: 66, rx: 4.2, ry: 2.4, transform: 'rotate(25 50 66)', fill: '#22C55E' } },
    ],
  },
  {
    id: 'glazed-donut',
    name: 'Glazed Donut',
    componentName: 'GlazedDonutSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Frosted pink-glazed ring donut topped with rainbow confetti sprinkles.',
    useCase: 'Sweet rewards, playful badges, creator shops',
    tags: ['donut', 'sweet', 'dessert', 'sprinkles', 'food', 'static'],
    defaultAccent: '#FF6B8A',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44 } },
    ],
    layers: [
      // Baked dough ring
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 43, fill: '#E8A85A', stroke: '#141414', strokeWidth: 3.2 } },
      // Wavy frosting glaze
      { tag: 'path', attrs: { d: 'M60 19 C83 19 101 37 101 60 C101 70 94 74 88 70 C83 67 80 78 72 82 C65 86 60 80 54 84 C47 88 38 82 34 74 C30 67 20 71 19 60 C19 37 37 19 60 19 Z', fill: '$accent' } },
      // Center hole
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 15, fill: '#FFFFFF', stroke: '#141414', strokeWidth: 3 } },
      // Colorful sprinkles
      { tag: 'rect', attrs: { x: 46, y: 27, width: 9, height: 3.6, rx: 1.8, transform: 'rotate(-24 50 29)', fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 70, y: 31, width: 9, height: 3.6, rx: 1.8, transform: 'rotate(28 74 33)', fill: '#38BDF8' } },
      { tag: 'rect', attrs: { x: 84, y: 52, width: 9, height: 3.6, rx: 1.8, transform: 'rotate(74 88 54)', fill: '#FFFFFF' } },
      { tag: 'rect', attrs: { x: 30, y: 45, width: 9, height: 3.6, rx: 1.8, transform: 'rotate(-50 34 47)', fill: '#22C55E' } },
      { tag: 'rect', attrs: { x: 56, y: 80, width: 9, height: 3.6, rx: 1.8, transform: 'rotate(12 60 82)', fill: '#F7C631' } },
    ],
  },
  {
    id: 'soft-serve',
    name: 'Soft Serve',
    componentName: 'SoftServeSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Tall swirled ice cream cone with crisp waffle crisscross pattern.',
    useCase: 'Summer drops, sweet perks, joyful UI accents',
    tags: ['ice-cream', 'cone', 'summer', 'dessert', 'food', 'static'],
    defaultAccent: '#FF6B8A',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M60 14 C75 24 85 40 84 56 L60 107 L36 56 C35 40 45 24 60 14 Z' } },
    ],
    layers: [
      // Crisp waffle cone
      { tag: 'polygon', attrs: { points: '38,60 82,60 60,106', fill: '#E8A85A', stroke: '#141414', strokeWidth: 3, strokeLinejoin: 'round' } },
      { tag: 'line', attrs: { x1: 45, y1: 68, x2: 71, y2: 83, stroke: '#B45309', strokeWidth: 2.2 } },
      { tag: 'line', attrs: { x1: 75, y1: 68, x2: 49, y2: 83, stroke: '#B45309', strokeWidth: 2.2 } },
      // Swirl tiers
      { tag: 'rect', attrs: { x: 34, y: 49, width: 52, height: 15, rx: 7.5, fill: '$accent', stroke: '#141414', strokeWidth: 2.8 } },
      { tag: 'rect', attrs: { x: 40, y: 36, width: 40, height: 15, rx: 7.5, fill: '$accentLight', stroke: '#141414', strokeWidth: 2.8 } },
      { tag: 'path', attrs: { d: 'M46 38 C46 26 57 22 61 14 C67 22 74 28 74 38 Z', fill: '$accent', stroke: '#141414', strokeWidth: 2.8, strokeLinejoin: 'round' } },
      // Cherry on side
      { tag: 'circle', attrs: { cx: 74, cy: 33, r: 5.5, fill: '#FF5A52' } },
    ],
  },
  {
    id: 'avocado-half',
    name: 'Avocado Half',
    componentName: 'AvocadoHalfSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Fresh sliced avocado with dark green rind, creamy center, and glossy pit.',
    useCase: 'Wellness apps, fresh product tags, lifestyle sites',
    tags: ['avocado', 'healthy', 'green', 'fresh', 'food', 'static'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M60 16 C75 16 86 38 90 62 C94 86 80 104 60 104 C40 104 26 86 30 62 C34 38 45 16 60 16 Z' } },
    ],
    layers: [
      // Dark green outer rind
      { tag: 'path', attrs: { d: 'M60 16 C75 16 86 38 90 62 C94 86 80 104 60 104 C40 104 26 86 30 62 C34 38 45 16 60 16 Z', fill: '#15803D' } },
      // Fresh lime flesh
      { tag: 'path', attrs: { d: 'M60 22 C72 22 81 41 84 62 C87 82 76 98 60 98 C44 98 33 82 36 62 C39 41 48 22 60 22 Z', fill: '$accent' } },
      // Creamy pale inner flesh
      { tag: 'path', attrs: { d: 'M60 30 C69 30 75 45 77 62 C80 78 72 91 60 91 C48 91 40 78 43 62 C45 45 51 30 60 30 Z', fill: '#ECFCCB' } },
      // Glossy brown seed pit
      { tag: 'ellipse', attrs: { cx: 60, cy: 71, rx: 14, ry: 16, fill: '#92400E' } },
      { tag: 'ellipse', attrs: { cx: 55, cy: 65, rx: 3.5, ry: 5.5, transform: 'rotate(-16 55 65)', fill: '#FFFFFF', fillOpacity: 0.35 } },
    ],
  },
  {
    id: 'cherry-pair',
    name: 'Cherry Pair',
    componentName: 'CherryPairSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Glossy twin crimson cherries joined by arching emerald stems and a leaf.',
    useCase: 'Retro aesthetics, creative portfolios, sweet highlights',
    tags: ['cherry', 'fruit', 'retro', 'red', 'food', 'static'],
    defaultAccent: '#FF3B5C',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 40, cy: 80, r: 21 } },
      { tag: 'circle', attrs: { cx: 80, cy: 82, r: 21 } },
      { tag: 'path', attrs: { d: 'M40 60 C46 36 60 22 72 20 C68 38 74 52 80 62', fill: 'none', strokeWidth: 12 } },
      { tag: 'ellipse', attrs: { cx: 82, cy: 28, rx: 16, ry: 9, transform: 'rotate(-18 82 28)' } },
    ],
    layers: [
      // Joined curved stems
      { tag: 'path', attrs: { d: 'M40 62 C45 36 58 24 68 20', fill: 'none', stroke: '#15803D', strokeWidth: 4.5, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M80 64 C77 42 73 28 68 20', fill: 'none', stroke: '#15803D', strokeWidth: 4.5, strokeLinecap: 'round' } },
      // Leaf
      { tag: 'path', attrs: { d: 'M68 22 C76 16 90 18 98 28 C88 36 74 34 68 22 Z', fill: '#22C55E' } },
      // Twin cherries
      { tag: 'circle', attrs: { cx: 40, cy: 80, r: 21, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 80, cy: 82, r: 21, fill: '$accentDark' } },
      // Crisp specular shines
      { tag: 'path', attrs: { d: 'M30 75 C31 69 35 66 40 65', fill: 'none', stroke: '#FFFFFF', strokeWidth: 4, strokeLinecap: 'round', strokeOpacity: 0.75 } },
      { tag: 'path', attrs: { d: 'M70 77 C71 71 75 68 80 67', fill: 'none', stroke: '#FFFFFF', strokeWidth: 4, strokeLinecap: 'round', strokeOpacity: 0.75 } },
    ],
  },
  {
    id: 'taco-treat',
    name: 'Crispy Taco',
    componentName: 'CrispyTacoSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Golden folded taco shell brimming with bright lettuce, tomatoes, and cheddar.',
    useCase: 'Team kudos, casual Slack-style celebrations, food apps',
    tags: ['taco', 'food', 'kudos', 'fun', 'lunch', 'static'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M16 74 C16 42 36 28 60 28 C84 28 104 42 104 74 C104 83 97 88 88 88 H32 C23 88 16 83 16 74 Z' } },
    ],
    layers: [
      // Fresh lettuce frills
      { tag: 'circle', attrs: { cx: 36, cy: 48, r: 12, fill: '#22C55E' } },
      { tag: 'circle', attrs: { cx: 54, cy: 42, r: 13, fill: '#16A34A' } },
      { tag: 'circle', attrs: { cx: 74, cy: 44, r: 12, fill: '#22C55E' } },
      { tag: 'circle', attrs: { cx: 87, cy: 52, r: 10, fill: '#16A34A' } },
      // Tomato chunks
      { tag: 'circle', attrs: { cx: 45, cy: 46, r: 6, fill: '#FF5A52' } },
      { tag: 'circle', attrs: { cx: 67, cy: 43, r: 6, fill: '#FF5A52' } },
      // Golden taco shell
      { tag: 'path', attrs: { d: 'M16 74 C16 51 36 42 60 42 C84 42 104 51 104 74 C104 83 97 88 88 88 H32 C23 88 16 83 16 74 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3.2 } },
      // Toasted tortilla spots
      { tag: 'circle', attrs: { cx: 38, cy: 68, r: 3, fill: '#D97706' } },
      { tag: 'circle', attrs: { cx: 57, cy: 60, r: 2.8, fill: '#D97706' } },
      { tag: 'circle', attrs: { cx: 74, cy: 73, r: 3.2, fill: '#D97706' } },
      { tag: 'circle', attrs: { cx: 85, cy: 61, r: 2.5, fill: '#D97706' } },
    ],
  },
  {
    id: 'peach-fruit',
    name: 'Sweet Peach',
    componentName: 'SweetPeachSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Velvety coral-blush peach with lush green leaf and warm sunlit highlight.',
    useCase: 'Editorial badges, wellness journals, warm hero accents',
    tags: ['peach', 'fruit', 'pastel', 'summer', 'food', 'static'],
    defaultAccent: '#FF7E67',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M60 32 C42 22 20 35 22 60 C24 85 45 98 60 103 C75 98 96 85 98 60 C100 35 78 22 60 32 Z' } },
      { tag: 'ellipse', attrs: { cx: 75, cy: 25, rx: 16, ry: 9, transform: 'rotate(-22 75 25)' } },
    ],
    layers: [
      // Stem & leaf
      { tag: 'line', attrs: { x1: 60, y1: 34, x2: 60, y2: 18, stroke: '#92400E', strokeWidth: 4.5, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M60 28 C67 16 83 15 92 24 C83 34 69 36 60 28 Z', fill: '#22C55E' } },
      // Plump heart-peach body
      { tag: 'path', attrs: { d: 'M60 34 C42 24 20 36 22 61 C24 86 46 98 60 103 C74 98 96 86 98 61 C100 36 78 24 60 34 Z', fill: '$accent' } },
      // Rosy right lobe tint
      { tag: 'path', attrs: { d: 'M60 34 C78 24 100 36 98 61 C96 84 77 96 62 102 C69 83 68 55 60 34 Z', fill: '#FF5A52', fillOpacity: 0.25 } },
      // Subtle cleft line
      { tag: 'path', attrs: { d: 'M60 34 C66 47 67 62 63 78', fill: 'none', stroke: '$accentDeep', strokeWidth: 3, strokeLinecap: 'round', strokeOpacity: 0.45 } },
      // Soft highlight
      { tag: 'path', attrs: { d: 'M34 54 C35 45 41 40 48 39', fill: 'none', stroke: '#FFFFFF', strokeWidth: 4.5, strokeLinecap: 'round', strokeOpacity: 0.55 } },
    ],
  },
  {
    id: 'bento-straw-hat',
    name: 'Sun Hat',
    componentName: 'SunHatSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description: 'Classic woven golden straw hat banded with a bold coral ribbon.',
    useCase: 'Vacation mode, out-of-office banners, summer blogs',
    tags: ['hat', 'summer', 'travel', 'lifestyle', 'vacation', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'ellipse', attrs: { cx: 60, cy: 72, rx: 46, ry: 20 } },
      { tag: 'path', attrs: { d: 'M32 66 C34 38 45 28 60 28 C75 28 86 38 88 66 Z' } },
    ],
    layers: [
      // Wide woven brim
      { tag: 'ellipse', attrs: { cx: 60, cy: 72, rx: 46, ry: 19, fill: '#F7C631', stroke: '#141414', strokeWidth: 3.2 } },
      // Brim weave curve
      { tag: 'ellipse', attrs: { cx: 60, cy: 72, rx: 37, ry: 13, fill: 'none', stroke: '#D97706', strokeWidth: 2, strokeDasharray: '6 5' } },
      // Hat crown dome
      { tag: 'path', attrs: { d: 'M34 67 C35 39 45 29 60 29 C75 29 85 39 86 67 Z', fill: '#FDE047', stroke: '#141414', strokeWidth: 3.2 } },
      // Vibrant ribbon band
      { tag: 'path', attrs: { d: 'M34 60 Q60 68 86 60 L87 69 Q60 77 33 69 Z', fill: '$accent', stroke: '#141414', strokeWidth: 2.5, strokeLinejoin: 'round' } },
      // Crown highlight
      { tag: 'path', attrs: { d: 'M45 43 Q55 37 68 39', fill: 'none', stroke: '#FFFFFF', strokeWidth: 3.5, strokeLinecap: 'round', strokeOpacity: 0.7 } },
    ],
  },
];

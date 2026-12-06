import type { StickerDefinition } from '../types';

export const STATIC_EDITORIAL_STICKERS: StickerDefinition[] = [
  {
    id: 'tokyo-stamp',
    name: 'Tokyo Stamp',
    componentName: 'TokyoStampSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description: 'Scenic travel postage stamp featuring snow-capped Mt. Fuji and rising sun.',
    useCase: 'Travel blogs, location tags, personal site hero clusters',
    tags: ['japan', 'fuji', 'stamp', 'travel', 'editorial', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 16, y: 18, width: 88, height: 84, rx: 8, transform: 'rotate(3 60 60)' } },
    ],
    layers: [
      {
        tag: 'g',
        attrs: { transform: 'rotate(3 60 60)' },
        children: [
          { tag: 'rect', attrs: { x: 16, y: 18, width: 88, height: 84, rx: 8, fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3 } },
          // Sky frame
          { tag: 'rect', attrs: { x: 24, y: 26, width: 72, height: 68, rx: 4, fill: '#DBEAFE' } },
          // Coral sun
          { tag: 'circle', attrs: { cx: 74, cy: 44, r: 11, fill: '#FF5A52' } },
          // Mt Fuji silhouette
          { tag: 'path', attrs: { d: 'M24 94 L52 52 H68 L96 94 Z', fill: '$accent' } },
          // Snow cap
          { tag: 'path', attrs: { d: 'M52 52 H68 L74 63 L66 59 L60 65 L54 59 L46 63 Z', fill: '#FFFFFF' } },
          // Stamp border perforation accents
          { tag: 'rect', attrs: { x: 24, y: 26, width: 72, height: 68, rx: 4, fill: 'none', stroke: '#141414', strokeWidth: 2 } },
        ],
      },
    ],
  },
  {
    id: 'origami-crane',
    name: 'Paper Crane',
    componentName: 'PaperCraneSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description: 'Crisp folded geometric origami crane with two-tone faceted wings.',
    useCase: 'Creative studios, thoughtful articles, craft portfolios',
    tags: ['origami', 'crane', 'paper', 'craft', 'editorial', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '16,44 42,50 62,20 82,58 104,34 86,82 48,88 30,68' } },
    ],
    layers: [
      // Back wing
      { tag: 'polygon', attrs: { points: '44,58 66,22 76,62', fill: '$accentDark', stroke: '#141414', strokeWidth: 2.8, strokeLinejoin: 'round' } },
      // Neck & beak
      { tag: 'polygon', attrs: { points: '34,64 26,42 16,47 29,51', fill: '$accent', stroke: '#141414', strokeWidth: 2.8, strokeLinejoin: 'round' } },
      // Tail spire
      { tag: 'polygon', attrs: { points: '74,70 102,36 86,82', fill: '$accent', stroke: '#141414', strokeWidth: 2.8, strokeLinejoin: 'round' } },
      // Center folded body
      { tag: 'polygon', attrs: { points: '30,64 60,52 86,82 48,88', fill: '$accentLight', stroke: '#141414', strokeWidth: 2.8, strokeLinejoin: 'round' } },
      // Front wing
      { tag: 'polygon', attrs: { points: '46,66 78,42 74,78', fill: '$accent', stroke: '#141414', strokeWidth: 2.8, strokeLinejoin: 'round' } },
    ],
  },
  {
    id: 'bonsai-pot',
    name: 'Studio Bonsai',
    componentName: 'StudioBonsaiSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description: 'Sculpted miniature bonsai tree with lush emerald foliage in a glazed pot.',
    useCase: 'Calm workspaces, focus apps, studio bios',
    tags: ['bonsai', 'plant', 'zen', 'nature', 'desk', 'static'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 44, cy: 45, r: 22 } },
      { tag: 'circle', attrs: { cx: 74, cy: 38, r: 24 } },
      { tag: 'rect', attrs: { x: 30, y: 74, width: 60, height: 28, rx: 8 } },
    ],
    layers: [
      // Winding trunk
      { tag: 'path', attrs: { d: 'M58 78 C54 66 68 58 64 44', fill: 'none', stroke: '#92400E', strokeWidth: 9, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M58 64 C50 61 46 56 44 48', fill: 'none', stroke: '#92400E', strokeWidth: 6.5, strokeLinecap: 'round' } },
      // Foliage pads
      { tag: 'ellipse', attrs: { cx: 44, cy: 44, rx: 22, ry: 14, fill: '$accent', stroke: '#141414', strokeWidth: 3 } },
      { tag: 'ellipse', attrs: { cx: 74, cy: 38, rx: 24, ry: 15, fill: '$accentDark', stroke: '#141414', strokeWidth: 3 } },
      { tag: 'ellipse', attrs: { cx: 61, cy: 31, rx: 18, ry: 12, fill: '$accent', stroke: '#141414', strokeWidth: 3 } },
      // Ceramic bonsai pot
      { tag: 'path', attrs: { d: 'M32 76 H88 L82 99 H38 Z', fill: '#3B55E6', stroke: '#141414', strokeWidth: 3, strokeLinejoin: 'round' } },
      { tag: 'rect', attrs: { x: 28, y: 72, width: 64, height: 8, rx: 4, fill: '#1D4ED8', stroke: '#141414', strokeWidth: 2.8 } },
    ],
  },
  {
    id: 'monstera-leaf',
    name: 'Monstera Leaf',
    componentName: 'MonsteraLeafSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description: 'Bold tropical emerald monstera leaf with crisp fenestrations and center rib.',
    useCase: 'Sustainability pages, lifestyle journals, fresh visual dividers',
    tags: ['monstera', 'leaf', 'plant', 'green', 'nature', 'static'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M60 16 C86 16 100 38 96 66 C92 90 76 96 60 104 C44 96 28 90 24 66 C20 38 34 16 60 16 Z' } },
    ],
    layers: [
      // Stem
      { tag: 'line', attrs: { x1: 60, y1: 86, x2: 60, y2: 106, stroke: '#15803D', strokeWidth: 6, strokeLinecap: 'round' } },
      // Leaf silhouette with notched cuts
      { tag: 'path', attrs: { d: 'M60 18 C80 18 96 32 97 50 L79 54 L96 62 C94 74 87 82 77 86 L67 74 L70 90 C66 91 63 92 60 92 C57 92 54 91 50 90 L53 74 L43 86 C33 82 26 74 24 62 L41 54 L23 50 C24 32 40 18 60 18 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3, strokeLinejoin: 'round' } },
      // Center midrib vein
      { tag: 'line', attrs: { x1: 60, y1: 26, x2: 60, y2: 90, stroke: '$accentSoft', strokeWidth: 3.5, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 60, y1: 42, x2: 43, y2: 36, stroke: '$accentSoft', strokeWidth: 2.5, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 60, y1: 42, x2: 77, y2: 36, stroke: '$accentSoft', strokeWidth: 2.5, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'potted-cactus',
    name: 'Desk Cactus',
    componentName: 'DeskCactusSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description: 'Cheerful potted saguaro cactus crowned with a tiny coral desert bloom.',
    useCase: 'Workspace widgets, plant lover sites, cozy sidebars',
    tags: ['cactus', 'plant', 'pot', 'desert', 'desk', 'static'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 43, y: 18, width: 34, height: 60, rx: 17 } },
      { tag: 'rect', attrs: { x: 24, y: 38, width: 22, height: 26, rx: 10 } },
      { tag: 'rect', attrs: { x: 74, y: 34, width: 22, height: 26, rx: 10 } },
      { tag: 'rect', attrs: { x: 35, y: 72, width: 50, height: 32, rx: 8 } },
    ],
    layers: [
      // Left & right cactus arms
      { tag: 'path', attrs: { d: 'M46 58 H34 C29 58 26 54 26 49 V44 C26 39 30 37 34 37 C38 37 41 40 41 44 V49 H46 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3, strokeLinejoin: 'round' } },
      { tag: 'path', attrs: { d: 'M74 54 H86 C91 54 94 50 94 45 V40 C94 35 90 33 86 33 C82 33 79 36 79 40 V45 H74 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3, strokeLinejoin: 'round' } },
      // Main saguaro trunk
      { tag: 'rect', attrs: { x: 45, y: 24, width: 30, height: 54, rx: 15, fill: '$accent', stroke: '#141414', strokeWidth: 3 } },
      // Vertical rib lines
      { tag: 'line', attrs: { x1: 55, y1: 30, x2: 55, y2: 72, stroke: '$accentDark', strokeWidth: 2.4, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 65, y1: 30, x2: 65, y2: 72, stroke: '$accentDark', strokeWidth: 2.4, strokeLinecap: 'round' } },
      // Desert bloom flower on top
      { tag: 'circle', attrs: { cx: 60, cy: 22, r: 7, fill: '#FF5A52', stroke: '#141414', strokeWidth: 2.4 } },
      { tag: 'circle', attrs: { cx: 60, cy: 22, r: 2.8, fill: '#F7C631' } },
      // Terracotta pot
      { tag: 'path', attrs: { d: 'M38 77 H82 L76 102 H44 Z', fill: '#E07A5F', stroke: '#141414', strokeWidth: 3, strokeLinejoin: 'round' } },
      { tag: 'rect', attrs: { x: 34, y: 71, width: 52, height: 9, rx: 4, fill: '#EA8C72', stroke: '#141414', strokeWidth: 2.8 } },
    ],
  },
  {
    id: 'toadstool-shroom',
    name: 'Red Toadstool',
    componentName: 'RedToadstoolSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description: 'Playful storybook crimson mushroom with snowy polka dots and plump stem.',
    useCase: 'Power-ups, creative blogs, whimsical badges',
    tags: ['mushroom', 'toadstool', 'nature', 'forest', 'game', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M18 64 C18 32 37 18 60 18 C83 18 102 32 102 64 C102 72 95 75 84 74 V94 C84 100 76 104 60 104 C44 104 36 100 36 94 V74 C25 75 18 72 18 64 Z' } },
    ],
    layers: [
      // Plump ivory stem
      { tag: 'path', attrs: { d: 'M43 66 H77 L81 94 C81 100 72 103 60 103 C48 103 39 100 39 94 Z', fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3.2 } },
      // Mushroom cap dome
      { tag: 'path', attrs: { d: 'M19 63 C19 33 38 19 60 19 C82 19 101 33 101 63 C101 70 84 72 60 72 C36 72 19 70 19 63 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3.2 } },
      // White polka dots
      { tag: 'circle', attrs: { cx: 60, cy: 35, r: 8.5, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 36, cy: 52, r: 6.5, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 84, cy: 50, r: 7, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 56, cy: 57, r: 5, fill: '#FFFFFF' } },
    ],
  },
  {
    id: 'sakura-petal',
    name: 'Sakura Bloom',
    componentName: 'SakuraBloomSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description: 'Five-petal cherry blossom with notched pastel petals and golden stamen.',
    useCase: 'Spring launches, aesthetic portfolios, editorial headers',
    tags: ['sakura', 'flower', 'cherry-blossom', 'spring', 'pink', 'static'],
    defaultAccent: '#FF8FA3',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44 } },
    ],
    layers: [
      // Five rounded sakura petals
      { tag: 'circle', attrs: { cx: 60, cy: 33, r: 17, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 85, cy: 51, r: 17, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 76, cy: 81, r: 17, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 44, cy: 81, r: 17, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 35, cy: 51, r: 17, fill: '$accent' } },
      // Soft inner petal glow
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 18, fill: '$accentLight' } },
      // Stamen center & golden tips
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 8, fill: '#FF5A52' } },
      { tag: 'circle', attrs: { cx: 60, cy: 46, r: 2.8, fill: '#F7C631' } },
      { tag: 'circle', attrs: { cx: 73, cy: 56, r: 2.8, fill: '#F7C631' } },
      { tag: 'circle', attrs: { cx: 68, cy: 71, r: 2.8, fill: '#F7C631' } },
      { tag: 'circle', attrs: { cx: 52, cy: 71, r: 2.8, fill: '#F7C631' } },
      { tag: 'circle', attrs: { cx: 47, cy: 56, r: 2.8, fill: '#F7C631' } },
    ],
  },
  {
    id: 'saturn-rings',
    name: 'Saturn Planet',
    componentName: 'SaturnPlanetSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description: 'Striped periwinkle ringed planet tilted gracefully across an orbital loop.',
    useCase: 'Space themes, exploratory launches, portfolio heroes',
    tags: ['planet', 'saturn', 'space', 'orbit', 'galaxy', 'static'],
    defaultAccent: '#6579F5',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 30 } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 60, rx: 50, ry: 16, transform: 'rotate(-22 60 60)' } },
    ],
    layers: [
      // Back half of ring
      { tag: 'ellipse', attrs: { cx: 60, cy: 60, rx: 48, ry: 14, transform: 'rotate(-22 60 60)', fill: 'none', stroke: '#F7C631', strokeWidth: 8 } },
      // Planet sphere
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 29, fill: '$accent', stroke: '#141414', strokeWidth: 3 } },
      // Atmospheric bands
      { tag: 'path', attrs: { d: 'M34 50 Q60 44 86 50', fill: 'none', stroke: '$accentLight', strokeWidth: 4.5, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M36 71 Q60 76 84 71', fill: 'none', stroke: '$accentDark', strokeWidth: 5, strokeLinecap: 'round' } },
      // Front overlapping ring arc
      { tag: 'path', attrs: { d: 'M15 78 C29 88 86 67 105 42', fill: 'none', stroke: '#F7C631', strokeWidth: 8.5, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M19 77 C33 85 83 66 101 44', fill: 'none', stroke: '#FEF08A', strokeWidth: 2.5, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'rainbow-arc',
    name: 'Pastel Rainbow',
    componentName: 'PastelRainbowSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description: 'Four-band vibrant rainbow arch nestled between two fluffy white clouds.',
    useCase: 'Joyful banners, pride & community badges, upbeat empty states',
    tags: ['rainbow', 'clouds', 'colorful', 'happy', 'sky', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M18 76 A42 42 0 0 1 102 76 V88 H18 Z' } },
      { tag: 'circle', attrs: { cx: 28, cy: 84, r: 15 } },
      { tag: 'circle', attrs: { cx: 92, cy: 84, r: 15 } },
    ],
    layers: [
      // Rainbow bands
      { tag: 'path', attrs: { d: 'M22 80 A38 38 0 0 1 98 80', fill: 'none', stroke: '$accent', strokeWidth: 10, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M31 80 A29 29 0 0 1 89 80', fill: 'none', stroke: '#F7C631', strokeWidth: 9, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M39 80 A21 21 0 0 1 81 80', fill: 'none', stroke: '#22C55E', strokeWidth: 8.5, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M47 80 A13 13 0 0 1 73 80', fill: 'none', stroke: '#3B55E6', strokeWidth: 8, strokeLinecap: 'round' } },
      // Left & right cloud puffs
      { tag: 'path', attrs: { d: 'M17 91 H41 C46 91 49 87 49 83 C49 79 45 76 41 76 C39 71 34 69 29 70 C25 69 21 72 20 76 C15 77 13 80 13 84 C13 88 15 91 17 91 Z', fill: '#FFFFFF', stroke: '#141414', strokeWidth: 2.8, strokeLinejoin: 'round' } },
      { tag: 'path', attrs: { d: 'M79 91 H103 C106 91 108 88 108 84 C108 80 105 77 100 76 C99 72 95 69 91 70 C86 69 81 71 79 76 C75 76 71 79 71 83 C71 87 74 91 79 91 Z', fill: '#FFFFFF', stroke: '#141414', strokeWidth: 2.8, strokeLinejoin: 'round' } },
    ],
  },
  {
    id: 'cassette-mix',
    name: 'Mixtape Deck',
    componentName: 'MixtapeDeckSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description: 'Retro coral-banded audio cassette tape with dual sprocket reels.',
    useCase: 'Playlists, podcast links, music & audio portfolios',
    tags: ['cassette', 'mixtape', 'music', 'audio', 'retro', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 14, y: 27, width: 92, height: 66, rx: 10 } },
    ],
    layers: [
      // Dark cassette shell
      { tag: 'rect', attrs: { x: 14, y: 27, width: 92, height: 66, rx: 10, fill: '#141414' } },
      // Cream paper label with vibrant top stripe
      { tag: 'rect', attrs: { x: 22, y: 34, width: 76, height: 39, rx: 4, fill: '#FFFDF7' } },
      { tag: 'rect', attrs: { x: 22, y: 34, width: 76, height: 11, rx: 2, fill: '$accent' } },
      // Tape window & spools
      { tag: 'rect', attrs: { x: 32, y: 49, width: 56, height: 18, rx: 9, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 44, cy: 58, r: 5.5, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 76, cy: 58, r: 5.5, fill: '#FFFFFF' } },
      { tag: 'rect', attrs: { x: 53, y: 54, width: 14, height: 8, rx: 2, fill: '#F7C631' } },
      // Bottom trapezoid bridge
      { tag: 'polygon', attrs: { points: '34,93 40,79 80,79 86,93', fill: '#27272A' } },
      { tag: 'circle', attrs: { cx: 46, cy: 86, r: 2.5, fill: '#71717A' } },
      { tag: 'circle', attrs: { cx: 74, cy: 86, r: 2.5, fill: '#71717A' } },
    ],
  },
  {
    id: 'studio-headphones',
    name: 'Studio Cans',
    componentName: 'StudioCansSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description: 'Cushioned over-ear studio headphones in cobalt and jet black.',
    useCase: 'Focus playlists, audio widgets, maker desks',
    tags: ['headphones', 'music', 'podcast', 'audio', 'focus', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M22 66 V58 C22 35 39 18 60 18 C81 18 98 35 98 58 V66 C103 68 106 74 106 81 C106 91 99 98 90 98 H82 V64 H90 V58 C90 40 77 27 60 27 C43 27 30 40 30 58 V64 H38 V98 H30 C21 98 14 91 14 81 C14 74 17 68 22 66 Z' } },
    ],
    layers: [
      // Padded headband arc
      { tag: 'path', attrs: { d: 'M26 66 V56 C26 36 41 21 60 21 C79 21 94 36 94 56 V66', fill: 'none', stroke: '#141414', strokeWidth: 11, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M42 26 Q60 19 78 26', fill: 'none', stroke: '$accent', strokeWidth: 5, strokeLinecap: 'round' } },
      // Outer ear cups
      { tag: 'rect', attrs: { x: 16, y: 60, width: 18, height: 36, rx: 9, fill: '$accent', stroke: '#141414', strokeWidth: 3 } },
      { tag: 'rect', attrs: { x: 86, y: 60, width: 18, height: 36, rx: 9, fill: '$accent', stroke: '#141414', strokeWidth: 3 } },
      // Plush ear pads
      { tag: 'rect', attrs: { x: 30, y: 62, width: 11, height: 32, rx: 5.5, fill: '#27272A', stroke: '#141414', strokeWidth: 2.5 } },
      { tag: 'rect', attrs: { x: 79, y: 62, width: 11, height: 32, rx: 5.5, fill: '#27272A', stroke: '#141414', strokeWidth: 2.5 } },
    ],
  },
  {
    id: 'polaroid-frame',
    name: 'Polaroid Snap',
    componentName: 'PolaroidSnapSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description: 'Tilted instant photo print framing a sunny coastal sunset scene.',
    useCase: 'Photo albums, travel journals, team memory boards',
    tags: ['polaroid', 'photo', 'camera', 'memories', 'editorial', 'static'],
    defaultAccent: '#38BDF8',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 20, y: 15, width: 80, height: 90, rx: 6, transform: 'rotate(-5 60 60)' } },
    ],
    layers: [
      {
        tag: 'g',
        attrs: { transform: 'rotate(-5 60 60)' },
        children: [
          // Classic instant film white card
          { tag: 'rect', attrs: { x: 20, y: 15, width: 80, height: 90, rx: 5, fill: '#FFFFFF', stroke: '#141414', strokeWidth: 3 } },
          // Photo viewport
          { tag: 'rect', attrs: { x: 27, y: 22, width: 66, height: 58, rx: 2, fill: '$accent' } },
          // Sun & hills inside photo
          { tag: 'circle', attrs: { cx: 74, cy: 38, r: 9, fill: '#F7C631' } },
          { tag: 'path', attrs: { d: 'M27 80 V62 Q48 48 64 62 Q78 52 93 60 V80 Z', fill: '#22C55E' } },
          { tag: 'rect', attrs: { x: 27, y: 22, width: 66, height: 58, rx: 2, fill: 'none', stroke: '#141414', strokeWidth: 2 } },
          // Handwritten caption line
          { tag: 'line', attrs: { x1: 37, y1: 93, x2: 73, y2: 93, stroke: '#94A3B8', strokeWidth: 3, strokeLinecap: 'round' } },
        ],
      },
    ],
  },
  {
    id: 'search-loupe',
    name: 'Quick Search',
    componentName: 'QuickSearchSticker',
    category: 'UI & Navigation',
    motionLabel: 'Static',
    description: 'Bold magnifying glass loupe with icy lens reflection and cobalt handle.',
    useCase: 'Search empty states, command palettes, discovery guides',
    tags: ['search', 'find', 'magnifier', 'ui', 'navigation', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 52, cy: 50, r: 32 } },
      { tag: 'line', attrs: { x1: 74, y1: 72, x2: 98, y2: 96, fill: 'none', strokeWidth: 16 } },
    ],
    layers: [
      // Handle
      { tag: 'line', attrs: { x1: 72, y1: 70, x2: 98, y2: 96, stroke: '#141414', strokeWidth: 15, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 76, y1: 74, x2: 96, y2: 94, stroke: '$accent', strokeWidth: 9, strokeLinecap: 'round' } },
      // Rim & icy sky glass
      { tag: 'circle', attrs: { cx: 52, cy: 50, r: 31, fill: '$accent', stroke: '#141414', strokeWidth: 3.2 } },
      { tag: 'circle', attrs: { cx: 52, cy: 50, r: 22, fill: '#E0F2FE', stroke: '#141414', strokeWidth: 2.5 } },
      // Specular glass glint
      { tag: 'path', attrs: { d: 'M38 45 C39 38 44 34 51 34', fill: 'none', stroke: '#FFFFFF', strokeWidth: 4.5, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'chat-bubble-hi',
    name: 'Say Hi Bubble',
    componentName: 'SayHiBubbleSticker',
    category: 'UI & Navigation',
    motionLabel: 'Static',
    description: 'Friendly rounded speech bubble greeting visitors with a crisp HI! mark.',
    useCase: 'Support widgets, contact sections, onboarding greetings',
    tags: ['chat', 'hi', 'hello', 'contact', 'message', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M18 56 C18 33 36 22 60 22 C84 22 102 33 102 56 C102 79 84 90 60 90 C52 90 45 89 39 87 L21 98 L26 78 C21 72 18 64 18 56 Z' } },
    ],
    layers: [
      { tag: 'path', attrs: { d: 'M18 56 C18 33 36 22 60 22 C84 22 102 33 102 56 C102 79 84 90 60 90 C52 90 45 89 39 87 L21 98 L26 78 C21 72 18 64 18 56 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3.2, strokeLinejoin: 'round' } },
      { tag: 'text', attrs: { x: 60, y: 66, textAnchor: 'middle', fill: '#FFFFFF', fontSize: 28, fontWeight: 900, fontFamily: 'system-ui, sans-serif' }, text: 'HI!' },
    ],
  },
  {
    id: 'map-location-pin',
    name: 'Location Pin',
    componentName: 'LocationPinSticker',
    category: 'UI & Navigation',
    motionLabel: 'Static',
    description: 'Crisp coral map teardrop pin hovering over a subtle blue location ring.',
    useCase: 'Location badges, event pages, office & city bios',
    tags: ['map', 'pin', 'location', 'place', 'navigation', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M60 16 C80 16 94 31 94 50 C94 74 60 104 60 104 C60 104 26 74 26 50 C26 31 40 16 60 16 Z' } },
    ],
    layers: [
      // Ground ring
      { tag: 'ellipse', attrs: { cx: 60, cy: 100, rx: 22, ry: 6, fill: '#3B55E6', fillOpacity: 0.28 } },
      // Pin teardrop
      { tag: 'path', attrs: { d: 'M60 16 C80 16 94 31 94 50 C94 74 60 102 60 102 C60 102 26 74 26 50 C26 31 40 16 60 16 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3.2, strokeLinejoin: 'round' } },
      // Center white cutout
      { tag: 'circle', attrs: { cx: 60, cy: 49, r: 14, fill: '#FFFFFF', stroke: '#141414', strokeWidth: 2.6 } },
    ],
  },
  {
    id: 'heart-like-pill',
    name: 'Favorite Pill',
    componentName: 'FavoritePillSticker',
    category: 'UI & Navigation',
    motionLabel: 'Static',
    description: 'Glossy rose-pink heart capsule built for likes, saves, and sponsor buttons.',
    useCase: 'Favorites, wishlist buttons, creator support sections',
    tags: ['heart', 'like', 'love', 'favorite', 'ui', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M60 98 C60 98 18 72 18 44 C18 28 30 18 44 18 C52 18 57 22 60 28 C63 22 68 18 76 18 C90 18 102 28 102 44 C102 72 60 98 60 98 Z' } },
    ],
    layers: [
      { tag: 'path', attrs: { d: 'M60 98 C60 98 18 72 18 44 C18 28 30 18 44 18 C52 18 57 22 60 28 C63 22 68 18 76 18 C90 18 102 28 102 44 C102 72 60 98 60 98 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3.2, strokeLinejoin: 'round' } },
      // Crisp shine curve
      { tag: 'path', attrs: { d: 'M32 45 C32 36 37 31 44 30', fill: 'none', stroke: '#FFFFFF', strokeWidth: 5, strokeLinecap: 'round', strokeOpacity: 0.72 } },
    ],
  },
];

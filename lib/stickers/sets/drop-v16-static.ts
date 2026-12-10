import type { StickerDefinition } from '../types';

export const DROP_V16_STATIC_STICKERS: StickerDefinition[] = [
  // 16. Celebration & Feedback — Champagne Toast
  {
    id: 'toast-clink',
    name: 'Champagne Toast',
    componentName: 'ToastClinkSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Static',
    description:
      'Crisp die-cut pair of clinking celebratory flutes with golden bubbly and sparkling fizz.',
    useCase: 'Anniversary announcements, funding news, launch parties, thank-you cards',
    tags: ['champagne', 'cheers', 'toast', 'party', 'celebration', 'drinks', 'static'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 25, y: 24, width: 28, height: 68, rx: 12, transform: 'rotate(-16 39 58)' } },
      { tag: 'rect', attrs: { x: 67, y: 24, width: 28, height: 68, rx: 12, transform: 'rotate(16 81 58)' } },
      { tag: 'circle', attrs: { cx: 60, cy: 24, r: 12 } },
    ],
    layers: [
      // Left tilted flute
      {
        tag: 'g',
        attrs: { transform: 'rotate(-16 42 64)' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M32 24 H52 L49 58 C48.5 64 45.5 68 42 68 C38.5 68 35.5 64 35 58 Z',
              fill: '#FFFFFF',
              stroke: '#141414',
              strokeWidth: 3.5,
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M34 38 H50 L48 57 C47.5 62 45 65 42 65 C39 65 36.5 62 36 57 Z',
              fill: '$accent',
            },
          },
          { tag: 'line', attrs: { x1: 42, y1: 68, x2: 42, y2: 92, stroke: '#141414', strokeWidth: 4, strokeLinecap: 'round' } },
          { tag: 'line', attrs: { x1: 31, y1: 92, x2: 53, y2: 92, stroke: '#141414', strokeWidth: 4.5, strokeLinecap: 'round' } },
        ],
      },
      // Right tilted flute
      {
        tag: 'g',
        attrs: { transform: 'rotate(16 78 64)' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M68 24 H88 L85 58 C84.5 64 81.5 68 78 68 C74.5 68 71.5 64 71 58 Z',
              fill: '#FFFFFF',
              stroke: '#141414',
              strokeWidth: 3.5,
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M70 38 H86 L84 57 C83.5 62 81 65 78 65 C75 65 72.5 62 72 57 Z',
              fill: '$accent',
            },
          },
          { tag: 'line', attrs: { x1: 78, y1: 68, x2: 78, y2: 92, stroke: '#141414', strokeWidth: 4, strokeLinecap: 'round' } },
          { tag: 'line', attrs: { x1: 67, y1: 92, x2: 89, y2: 92, stroke: '#141414', strokeWidth: 4.5, strokeLinecap: 'round' } },
        ],
      },
      // Clink star & bubbles at top center
      {
        tag: 'path',
        attrs: {
          d: 'M60 12 L62.5 18.5 L69 21 L62.5 23.5 L60 30 L57.5 23.5 L51 21 L57.5 18.5 Z',
          fill: '#FF5A52',
        },
      },
      { tag: 'circle', attrs: { cx: 46, cy: 19, r: 3, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 74, cy: 19, r: 3, fill: '$accent' } },
    ],
  },

  // 17. UI & Navigation — Paper Plane Send
  {
    id: 'paper-plane-send',
    name: 'Paper Plane Send',
    componentName: 'PaperPlaneSendSticker',
    category: 'UI & Navigation',
    motionLabel: 'Static',
    description:
      'Crisp folded origami send dart with shaded wing crease and bold launch silhouette.',
    useCase: 'Newsletter signups, contact forms, messaging empty states, send confirmations',
    tags: ['send', 'plane', 'message', 'email', 'newsletter', 'contact', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '16,56 102,20 82,98 54,74 44,92 42,68' } },
    ],
    layers: [
      // Lower tail pocket fold
      {
        tag: 'polygon',
        attrs: {
          points: '44,68 58,74 46,93',
          fill: '$accentDeep',
        },
      },
      // Outer left & right wings
      {
        tag: 'polygon',
        attrs: {
          points: '16,56 102,20 81,98 54,74',
          fill: '$accent',
        },
      },
      // Crisp bright top wing highlight
      {
        tag: 'polygon',
        attrs: {
          points: '16,56 102,20 44,68',
          fill: '$accentLight',
        },
      },
      // Center folded crease shadow
      {
        tag: 'polygon',
        attrs: {
          points: '44,68 102,20 54,74',
          fill: '$accentDark',
        },
      },
      // Clean dark outer contour stroke for crispness
      {
        tag: 'polygon',
        attrs: {
          points: '16,56 102,20 81,98 54,74 46,93 44,68',
          fill: 'none',
          stroke: '#141414',
          strokeWidth: 3.5,
          strokeLinejoin: 'round',
        },
      },
      {
        tag: 'line',
        attrs: {
          x1: 44,
          y1: 68,
          x2: 98,
          y2: 23,
          stroke: '#141414',
          strokeWidth: 2.8,
          strokeLinecap: 'round',
        },
      },
      // Little sunlit speed accent dot
      { tag: 'circle', attrs: { cx: 26, cy: 84, r: 4, fill: '#F7C631' } },
      { tag: 'circle', attrs: { cx: 18, cy: 93, r: 2.8, fill: '#FF5A52' } },
    ],
  },

  // 18. Dashboard & Status — Metric Bars
  {
    id: 'metric-bars',
    name: 'Metric Bars',
    componentName: 'MetricBarsSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Static',
    description:
      'Ascending three-column analytics tile topped with a crisp emerald growth trend arrow.',
    useCase: 'KPI headers, SaaS metrics sections, investor decks, reporting widgets',
    tags: ['chart', 'bars', 'analytics', 'growth', 'kpi', 'metrics', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 16, y: 18, width: 88, height: 84, rx: 18 } },
    ],
    layers: [
      // Outer tile frame
      {
        tag: 'rect',
        attrs: { x: 16, y: 18, width: 88, height: 84, rx: 18, fill: '#141414' },
      },
      {
        tag: 'rect',
        attrs: { x: 22, y: 24, width: 76, height: 72, rx: 13, fill: '#FFFFFF' },
      },
      // Subtle baseline axis
      {
        tag: 'line',
        attrs: { x1: 30, y1: 86, x2: 90, y2: 86, stroke: '#141414', strokeWidth: 3.5, strokeLinecap: 'round' },
      },
      // Ascending columns
      { tag: 'rect', attrs: { x: 33, y: 66, width: 14, height: 20, rx: 4, fill: '$accentMid' } },
      { tag: 'rect', attrs: { x: 53, y: 54, width: 14, height: 32, rx: 4, fill: '$accentLight' } },
      { tag: 'rect', attrs: { x: 73, y: 40, width: 14, height: 46, rx: 4, fill: '$accent' } },
      // Upward emerald trend line & arrowhead
      {
        tag: 'polyline',
        attrs: {
          points: '34,54 54,43 79,30',
          fill: 'none',
          stroke: '#22C55E',
          strokeWidth: 4.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      },
      {
        tag: 'polyline',
        attrs: {
          points: '70,30 81,29 80,40',
          fill: 'none',
          stroke: '#22C55E',
          strokeWidth: 4.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      },
      { tag: 'circle', attrs: { cx: 34, cy: 54, r: 3.5, fill: '#141414' } },
    ],
  },

  // 19. Characters & Mascots — Red Panda
  {
    id: 'red-panda',
    name: 'Red Panda',
    componentName: 'RedPandaSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description:
      'Expressive rust-red panda mascot with cream eyebrow spots, fluffy white cheeks, and dark muzzle.',
    useCase: 'Playful bios, open-source mascots, community badges, friendly onboarding',
    tags: ['panda', 'red-panda', 'animal', 'cute', 'mascot', 'wildlife', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 31, cy: 36, r: 15 } },
      { tag: 'circle', attrs: { cx: 89, cy: 36, r: 15 } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 66, rx: 40, ry: 33 } },
    ],
    layers: [
      // Rounded ears with white rims
      { tag: 'circle', attrs: { cx: 31, cy: 36, r: 15, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 89, cy: 36, r: 15, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 33, cy: 38, r: 10, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 87, cy: 38, r: 10, fill: '#141414' } },
      // Fluffy head
      { tag: 'ellipse', attrs: { cx: 60, cy: 66, rx: 40, ry: 33, fill: '$accent' } },
      // Signature cream cheek tufts
      { tag: 'ellipse', attrs: { cx: 33, cy: 73, rx: 14, ry: 11, fill: '#FFFDF7' } },
      { tag: 'ellipse', attrs: { cx: 87, cy: 73, rx: 14, ry: 11, fill: '#FFFDF7' } },
      // Cream muzzle
      { tag: 'ellipse', attrs: { cx: 60, cy: 78, rx: 19, ry: 14, fill: '#FFFDF7' } },
      // Rust tear-stripe markings below eyes
      {
        tag: 'path',
        attrs: {
          d: 'M40 68 C42 78 46 84 49 85',
          fill: 'none',
          stroke: '$accentDeep',
          strokeWidth: 5,
          strokeLinecap: 'round',
        },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M80 68 C78 78 74 84 71 85',
          fill: 'none',
          stroke: '$accentDeep',
          strokeWidth: 5,
          strokeLinecap: 'round',
        },
      },
      // Cute cream eyebrow dots
      { tag: 'ellipse', attrs: { cx: 45, cy: 50, rx: 5.5, ry: 3.5, fill: '#FFFDF7' } },
      { tag: 'ellipse', attrs: { cx: 75, cy: 50, rx: 5.5, ry: 3.5, fill: '#FFFDF7' } },
      // Sparkling dark eyes
      { tag: 'circle', attrs: { cx: 45, cy: 61, r: 5.2, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 75, cy: 61, r: 5.2, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 43.3, cy: 59.2, r: 1.8, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 73.3, cy: 59.2, r: 1.8, fill: '#FFFFFF' } },
      // Button nose & gentle smile
      { tag: 'ellipse', attrs: { cx: 60, cy: 72, rx: 6, ry: 4.2, fill: '#141414' } },
      {
        tag: 'path',
        attrs: {
          d: 'M53 80 Q60 86 67 80',
          fill: 'none',
          stroke: '#141414',
          strokeWidth: 3,
          strokeLinecap: 'round',
        },
      },
    ],
  },

  // 20. Characters & Mascots — Chill Capybara
  {
    id: 'chill-capybara',
    name: 'Chill Capybara',
    componentName: 'ChillCapybaraSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Static',
    description:
      'Unbothered warm-brown capybara balancing a sunny yuzu citrus fruit on its head.',
    useCase: 'Zen mode banners, chill playlists, indie portfolios, cozy community badges',
    tags: ['capybara', 'chill', 'yuzu', 'zen', 'mascot', 'cute', 'animal', 'static'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 27, r: 13 } },
      { tag: 'rect', attrs: { x: 20, y: 36, width: 80, height: 64, rx: 30 } },
    ],
    layers: [
      // Tiny rounded ears
      { tag: 'circle', attrs: { cx: 34, cy: 44, r: 9, fill: '#7C4D30' } },
      { tag: 'circle', attrs: { cx: 86, cy: 44, r: 9, fill: '#7C4D30' } },
      { tag: 'circle', attrs: { cx: 35, cy: 45, r: 4.5, fill: '#57331E' } },
      { tag: 'circle', attrs: { cx: 85, cy: 45, r: 4.5, fill: '#57331E' } },
      // Signature wide boxy-round capybara head
      { tag: 'rect', attrs: { x: 20, y: 38, width: 80, height: 62, rx: 28, fill: '#A86E48' } },
      // Deeper warm snout block
      { tag: 'rect', attrs: { x: 35, y: 61, width: 50, height: 35, rx: 16, fill: '#7C4D30' } },
      // Serene closed chill eyes
      {
        tag: 'path',
        attrs: {
          d: 'M33 58 H47',
          fill: 'none',
          stroke: '#141414',
          strokeWidth: 4,
          strokeLinecap: 'round',
        },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M73 58 H87',
          fill: 'none',
          stroke: '#141414',
          strokeWidth: 4,
          strokeLinecap: 'round',
        },
      },
      // Rosy warm blush
      { tag: 'ellipse', attrs: { cx: 31, cy: 67, rx: 5.5, ry: 3.5, fill: '#FF8FA3', fillOpacity: 0.68 } },
      { tag: 'ellipse', attrs: { cx: 89, cy: 67, rx: 5.5, ry: 3.5, fill: '#FF8FA3', fillOpacity: 0.68 } },
      // Nostrils & classic Y-shaped mouth
      { tag: 'circle', attrs: { cx: 52, cy: 71, r: 2.8, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 68, cy: 71, r: 2.8, fill: '#141414' } },
      {
        tag: 'path',
        attrs: {
          d: 'M60 74 V82 M53 86 Q60 81 67 86',
          fill: 'none',
          stroke: '#141414',
          strokeWidth: 3.2,
          strokeLinecap: 'round',
        },
      },
      // Balanced yuzu citrus on crown (uses $accent)
      { tag: 'circle', attrs: { cx: 60, cy: 28, r: 12.5, fill: '$accent' } },
      {
        tag: 'ellipse',
        attrs: { cx: 55, cy: 23, rx: 3.5, ry: 2, transform: 'rotate(-25 55 23)', fill: '#FFFFFF', fillOpacity: 0.6 },
      },
      // Green yuzu leaf
      {
        tag: 'path',
        attrs: {
          d: 'M60 16 C65 10 73 11 74 16 C69 19 64 19 60 16 Z',
          fill: '#22C55E',
        },
      },
    ],
  },

  // 21. Food & Lifestyle — Pancake Stack
  {
    id: 'pancake-stack',
    name: 'Pancake Stack',
    componentName: 'PancakeStackSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description:
      'Fluffy golden three-tier pancake stack crowned with dripping amber syrup and a pat of butter.',
    useCase: 'Brunch menus, morning newsletters, recipe blogs, cozy lifestyle cards',
    tags: ['pancake', 'breakfast', 'brunch', 'syrup', 'butter', 'food', 'static'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'ellipse', attrs: { cx: 60, cy: 86, rx: 44, ry: 16 } },
      { tag: 'rect', attrs: { x: 24, y: 34, width: 72, height: 52, rx: 22 } },
      { tag: 'rect', attrs: { x: 46, y: 24, width: 28, height: 18, rx: 5 } },
    ],
    layers: [
      // White ceramic plate
      { tag: 'ellipse', attrs: { cx: 60, cy: 89, rx: 45, ry: 14, fill: '#E2E8F0' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 86, rx: 43, ry: 12, fill: '#FFFFFF', stroke: '#141414', strokeWidth: 3 } },
      // Bottom pancake
      { tag: 'rect', attrs: { x: 24, y: 69, width: 72, height: 18, rx: 9, fill: '#D97706' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 71, rx: 36, ry: 9, fill: '$accent' } },
      // Middle pancake
      { tag: 'rect', attrs: { x: 26, y: 53, width: 68, height: 18, rx: 9, fill: '#D97706' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 55, rx: 34, ry: 9, fill: '$accent' } },
      // Top pancake
      { tag: 'rect', attrs: { x: 28, y: 37, width: 64, height: 18, rx: 9, fill: '#D97706' } },
      { tag: 'ellipse', attrs: { cx: 60, cy: 39, rx: 32, ry: 9.5, fill: '#FDE047' } },
      // Glossy maple syrup drip
      {
        tag: 'path',
        attrs: {
          d: 'M36 39 C36 34 84 34 84 39 C84 44 79 45 77 50 C76 55 72 56 70 51 C68 46 63 48 62 59 C61 65 55 65 54 58 C53 49 48 46 46 53 C44 58 39 56 39 49 C39 44 36 43 36 39 Z',
          fill: '#92400E',
        },
      },
      // Melting butter square on top
      {
        tag: 'rect',
        attrs: {
          x: 49,
          y: 25,
          width: 22,
          height: 14,
          rx: 3.5,
          transform: 'rotate(-6 60 32)',
          fill: '#FEF9C3',
          stroke: '#141414',
          strokeWidth: 2.8,
        },
      },
      // Bright berry garnish
      { tag: 'circle', attrs: { cx: 82, cy: 84, r: 5.5, fill: '#3B55E6' } },
      { tag: 'circle', attrs: { cx: 90, cy: 86, r: 4.5, fill: '#FF5A52' } },
    ],
  },

  // 22. Food & Lifestyle — Citrus Slice
  {
    id: 'citrus-slice',
    name: 'Citrus Slice',
    componentName: 'CitrusSliceSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Static',
    description:
      'Fresh blood-orange citrus wheel with crisp white pith, radial juice wedges, and emerald leaf.',
    useCase: 'Summer launches, beverage brands, wellness apps, fresh recipe tags',
    tags: ['citrus', 'orange', 'fruit', 'fresh', 'summer', 'juice', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 58, cy: 64, r: 40 } },
      { tag: 'ellipse', attrs: { cx: 88, cy: 27, rx: 14, ry: 9, transform: 'rotate(-30 88 27)' } },
    ],
    layers: [
      // Crisp leaf sprout top right
      {
        tag: 'path',
        attrs: {
          d: 'M74 34 C79 18 96 15 102 22 C96 34 84 39 74 34 Z',
          fill: '#22C55E',
          stroke: '#141414',
          strokeWidth: 3,
          strokeLinejoin: 'round',
        },
      },
      // Outer orange rind
      { tag: 'circle', attrs: { cx: 58, cy: 64, r: 40, fill: '$accent' } },
      // White inner pith ring
      { tag: 'circle', attrs: { cx: 58, cy: 64, r: 33.5, fill: '#FFFDF7' } },
      // Juicy pulp disc
      { tag: 'circle', attrs: { cx: 58, cy: 64, r: 28, fill: '$accentLight' } },
      // Radial white segment dividers
      { tag: 'line', attrs: { x1: 58, y1: 35, x2: 58, y2: 93, stroke: '#FFFDF7', strokeWidth: 4 } },
      { tag: 'line', attrs: { x1: 29, y1: 64, x2: 87, y2: 64, stroke: '#FFFDF7', strokeWidth: 4 } },
      { tag: 'line', attrs: { x1: 37.5, y1: 43.5, x2: 78.5, y2: 84.5, stroke: '#FFFDF7', strokeWidth: 4 } },
      { tag: 'line', attrs: { x1: 78.5, y1: 43.5, x2: 37.5, y2: 84.5, stroke: '#FFFDF7', strokeWidth: 4 } },
      // Inner juicy drop highlights
      { tag: 'circle', attrs: { cx: 58, cy: 64, r: 5.5, fill: '#FFFDF7' } },
      { tag: 'circle', attrs: { cx: 69, cy: 52, r: 2.5, fill: '#FFFFFF', fillOpacity: 0.75 } },
      { tag: 'circle', attrs: { cx: 47, cy: 76, r: 2.5, fill: '#FFFFFF', fillOpacity: 0.75 } },
      // Crisp outer dark accent ring
      {
        tag: 'circle',
        attrs: {
          cx: 58,
          cy: 64,
          r: 40,
          fill: 'none',
          stroke: '#141414',
          strokeWidth: 3.5,
        },
      },
    ],
  },

  // 23. Developer & Code — Mechanical Switch
  {
    id: 'mech-keycap',
    name: 'Mechanical Switch',
    componentName: 'MechKeycapSticker',
    category: 'Developer & Code',
    motionLabel: 'Static',
    description:
      'Sculpted glossy mechanical keyboard keycap and tactile cross-stem switch housing.',
    useCase: 'Keyboard shortcuts, developer docs, hardware blogs, desk setups',
    tags: ['keyboard', 'switch', 'keycap', 'mechanical', 'hardware', 'dev', 'static'],
    defaultAccent: '#6579F5',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 20, y: 18, width: 80, height: 84, rx: 16 } },
    ],
    layers: [
      // Lower switch housing base
      {
        tag: 'path',
        attrs: {
          d: 'M24 62 H96 L92 94 C91.5 98 88 101 84 101 H36 C32 101 28.5 98 28 94 Z',
          fill: '#141414',
        },
      },
      // Contact brass pins peeking below
      { tag: 'rect', attrs: { x: 42, y: 97, width: 6, height: 7, rx: 2, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 72, y: 97, width: 6, height: 7, rx: 2, fill: '#F7C631' } },
      // Translucent middle housing band
      {
        tag: 'rect',
        attrs: { x: 24, y: 54, width: 72, height: 22, rx: 6, fill: '$accentSoft', stroke: '#141414', strokeWidth: 3.5 },
      },
      // Sculpted top keycap block
      {
        tag: 'rect',
        attrs: { x: 22, y: 20, width: 76, height: 48, rx: 13, fill: '$accent', stroke: '#141414', strokeWidth: 3.5 },
      },
      // Inner top key dish
      {
        tag: 'rect',
        attrs: { x: 31, y: 26, width: 58, height: 32, rx: 8, fill: '$accentLight' },
      },
      // Crisp '+' tactile cross legend
      { tag: 'rect', attrs: { x: 56.5, y: 33, width: 7, height: 18, rx: 2.5, fill: '#FFFFFF' } },
      { tag: 'rect', attrs: { x: 51, y: 38.5, width: 18, height: 7, rx: 2.5, fill: '#FFFFFF' } },
      // Switch LED indicator dot on housing
      { tag: 'circle', attrs: { cx: 60, cy: 84, r: 4.5, fill: '#22C55E' } },
    ],
  },

  // 24. Editorial & Objects — Fountain Nib
  {
    id: 'fountain-nib',
    name: 'Fountain Nib',
    componentName: 'FountainNibSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description:
      'Editorial gold-and-ink fountain pen nib with clean breather hole, split tine, and ink droplet.',
    useCase: 'Writers, blogs, design notes, documentation headers, copywriting sections',
    tags: ['pen', 'nib', 'write', 'editorial', 'blog', 'typography', 'author', 'static'],
    defaultAccent: '#141414',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '60,14 90,56 76,88 44,88 30,56' } },
      { tag: 'rect', attrs: { x: 38, y: 82, width: 44, height: 22, rx: 6 } },
    ],
    layers: [
      // Pen collar cuff
      {
        tag: 'rect',
        attrs: { x: 39, y: 84, width: 42, height: 20, rx: 6, fill: '$accent' },
      },
      {
        tag: 'rect',
        attrs: { x: 43, y: 89, width: 34, height: 4, rx: 2, fill: '#F7C631' },
      },
      // Classic pointed fountain nib body
      {
        tag: 'path',
        attrs: {
          d: 'M60 15 L88 56 L76 84 H44 L32 56 Z',
          fill: '#F7C631',
          stroke: '#141414',
          strokeWidth: 4,
          strokeLinejoin: 'round',
        },
      },
      // Left metallic shading plane
      {
        tag: 'polygon',
        attrs: {
          points: '60,18 60,82 45,82 35,56',
          fill: '#FFE46B',
        },
      },
      // Split ink tine slit
      {
        tag: 'line',
        attrs: {
          x1: 60,
          y1: 18,
          x2: 60,
          y2: 56,
          stroke: '#141414',
          strokeWidth: 3.5,
          strokeLinecap: 'round',
        },
      },
      // Breather hole
      { tag: 'circle', attrs: { cx: 60, cy: 56, r: 6.5, fill: '#141414' } },
      // Tiny ink dot near nib tip
      { tag: 'circle', attrs: { cx: 88, cy: 26, r: 4.5, fill: '#3B55E6' } },
    ],
  },

  // 25. Editorial & Objects — Camp Lantern
  {
    id: 'camp-lantern',
    name: 'Camp Lantern',
    componentName: 'CampLanternSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Static',
    description:
      'Cozy enamel outdoor camp lantern with curved carry handle, glass globe, and warm inner glow.',
    useCase: 'Guides, discovery sections, adventure portfolios, dark-mode accents',
    tags: ['lantern', 'camp', 'light', 'glow', 'outdoor', 'cozy', 'explore', 'static'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 36, r: 20 } },
      { tag: 'rect', attrs: { x: 28, y: 34, width: 64, height: 68, rx: 14 } },
    ],
    layers: [
      // Curved wire bail handle
      {
        tag: 'path',
        attrs: {
          d: 'M42 36 C42 15 78 15 78 36',
          fill: 'none',
          stroke: '#141414',
          strokeWidth: 5.5,
          strokeLinecap: 'round',
        },
      },
      // Enamel hood cap
      {
        tag: 'path',
        attrs: {
          d: 'M32 42 C36 31 84 31 88 42 Z',
          fill: '#22C55E',
          stroke: '#141414',
          strokeWidth: 3.5,
          strokeLinejoin: 'round',
        },
      },
      // Glass chamber with warm golden glow
      {
        tag: 'rect',
        attrs: {
          x: 35,
          y: 42,
          width: 50,
          height: 41,
          rx: 8,
          fill: '$accentSoft',
          stroke: '#141414',
          strokeWidth: 3.5,
        },
      },
      // Warm inner light aura & flame mantle
      { tag: 'circle', attrs: { cx: 60, cy: 63, r: 16, fill: '$accent', fillOpacity: 0.45 } },
      {
        tag: 'path',
        attrs: {
          d: 'M60 49 C67 57 68 68 60 74 C52 68 53 57 60 49 Z',
          fill: '$accent',
        },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M60 57 C63.5 61 64 67 60 70 C56 67 56.5 61 60 57 Z',
          fill: '#FFFFFF',
        },
      },
      // Protective side guard bars
      { tag: 'line', attrs: { x1: 45, y1: 43, x2: 45, y2: 82, stroke: '#141414', strokeWidth: 2.5 } },
      { tag: 'line', attrs: { x1: 75, y1: 43, x2: 75, y2: 82, stroke: '#141414', strokeWidth: 2.5 } },
      // Enamel fuel base
      {
        tag: 'rect',
        attrs: {
          x: 30,
          y: 82,
          width: 60,
          height: 19,
          rx: 8,
          fill: '#22C55E',
          stroke: '#141414',
          strokeWidth: 3.5,
        },
      },
      // Adjustment dial knob on base
      { tag: 'circle', attrs: { cx: 60, cy: 91.5, r: 4, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 60, cy: 91.5, r: 1.8, fill: '#F7C631' } },
    ],
  },
];

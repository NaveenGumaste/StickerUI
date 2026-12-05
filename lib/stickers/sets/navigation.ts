import type { StickerDefinition } from '../types';

export const NAVIGATION_STICKERS: StickerDefinition[] = [
  {
    id: 'pin-note',
    name: 'Pinned Note',
    componentName: 'PinNoteSticker',
    category: 'UI & Navigation',
    motionLabel: 'Gentle Sway',
    description: 'Ruled sticky memo with curled corner shadow hanging from a glossy 3D enamel pushpin.',
    useCase: 'Pinned announcements, kanban notes, sticky callouts',
    tags: ['pin', 'note', 'memo', 'sticky', 'announcement'],
    defaultAccent: '#D97706',
    defaultFinish: 'matte',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 20, y: 26, width: 80, height: 78, rx: 12 } },
      { tag: 'circle', attrs: { cx: 60, cy: 23, r: 11 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-swing', duration: 3.2, origin: '60px 24px' },
        children: [
          // Paper body with folded bottom corner
          {
            tag: 'path',
            attrs: {
              d: 'M21 36 C21 30.5 25.5 26 31 26 H89 C94.5 26 99 30.5 99 36 V86 L82 103 H31 C25.5 103 21 98.5 21 93 Z',
              fill: '$gradWarm',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Top header tint band
          {
            tag: 'path',
            attrs: {
              d: 'M22 36 C22 31 26 27 31 27 H89 C94 27 98 31 98 36 V42 H22 Z',
              fill: '$accentSoft',
            },
          },
          // Ruled writing lines
          { tag: 'line', attrs: { x1: 34, y1: 55, x2: 86, y2: 55, stroke: '$ink', strokeWidth: 3.4, strokeLinecap: 'round' } },
          { tag: 'line', attrs: { x1: 34, y1: 69, x2: 78, y2: 69, stroke: '$inkMuted', strokeWidth: 3.2, strokeLinecap: 'round' } },
          { tag: 'line', attrs: { x1: 34, y1: 83, x2: 62, y2: 83, stroke: '$accent', strokeWidth: 3.4, strokeLinecap: 'round' } },
          // Folded memo corner flap
          {
            tag: 'path',
            attrs: {
              d: 'M82 103 V90 C82 87.8 83.8 86 86 86 H99 Z',
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.4,
              strokeLinejoin: 'round',
            },
          },
          // Pushpin cast shadow
          { tag: 'ellipse', attrs: { cx: 63, cy: 33, rx: 9, ry: 4.5, fill: '$ink', fillOpacity: 0.16 } },
          // Glossy spherical pushpin head
          { tag: 'circle', attrs: { cx: 60, cy: 24, r: 10.5, fill: '$gradMain', stroke: '$ink', strokeWidth: 2.6 } },
          { tag: 'circle', attrs: { cx: 56.5, cy: 20.5, r: 3, fill: '$paper', fillOpacity: 0.85 } },
        ],
      },
    ],
  },
  {
    id: 'hot-flame',
    name: 'Trending Flame',
    componentName: 'HotFlameSticker',
    category: 'UI & Navigation',
    motionLabel: 'Warm Flicker',
    description: 'Three-core luminous vector flame with sculpted silhouette and energetic upward flicker.',
    useCase: 'Trending tags, streak counters, hot deals',
    tags: ['flame', 'hot', 'fire', 'streak', 'trending'],
    defaultAccent: '#EA580C',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M62 12 C70 31 92 43 92 69 C92 90 76 105 58 105 C39 105 26 90 26 71 C26 54 36 42 43 35 C43 45 48 49 51 49 C48 33 55 19 62 12 Z',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-flicker', duration: 1.45, origin: '60px 100px' },
        children: [
          // Outer fiery envelope
          {
            tag: 'path',
            attrs: {
              d: 'M62 13 C70 31 91 43 91 69 C91 90 76 104 58 104 C40 104 27 90 27 71 C27 54 37 42 43 36 C43 45 48 49 51 49 C48 33 55 20 62 13 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Mid golden ember core
          {
            tag: 'path',
            attrs: {
              d: 'M60 44 C66 56 77 65 77 79 C77 91 69 98 58 98 C48 98 41 90 41 79 C41 69 47 62 51 57 C51 63 54 66 57 66 C56 57 58 50 60 44 Z',
              fill: '$gradGold',
              stroke: '$ink',
              strokeWidth: 2.2,
              strokeLinejoin: 'round',
            },
          },
          // Inner incandescent heart
          {
            tag: 'path',
            attrs: {
              d: 'M59 71 C63 77 67 81 67 87 C67 93 63 96 58 96 C53 96 50 93 50 87 C50 82 54 77 59 71 Z',
              fill: '$gradWarm',
            },
          },
          // Floating spark ember
          {
            tag: 'circle',
            attrs: { cx: 82, cy: 27, r: 4.2, fill: '$gradGold', stroke: '$ink', strokeWidth: 2 },
            anim: { name: 'dc-twinkle', duration: 1.6, origin: '82px 27px' },
          },
        ],
      },
    ],
  },
  {
    id: 'bookmark-ribbon',
    name: 'Bookmark Tab',
    componentName: 'BookmarkRibbonSticker',
    category: 'UI & Navigation',
    motionLabel: 'Tuck Bounce',
    description: 'Stitched silk bookmark pennant with beveled top fold and gold-foil star emblem.',
    useCase: 'Saved lists, reading hubs, documentation callouts',
    tags: ['bookmark', 'save', 'ribbon', 'read', 'tab'],
    defaultAccent: '#2563EB',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M30 15 H90 V104 L60 83 L30 104 Z' } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tuck', duration: 2.3, origin: '60px 58px' },
        children: [
          // Depth offset
          {
            tag: 'path',
            attrs: { d: 'M30 19 H90 V106 L60 86 L30 106 Z', fill: '$accentDeep' },
          },
          // Main pennant silhouette
          {
            tag: 'path',
            attrs: {
              d: 'M30 15 H90 V103 L60 82 L30 103 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Stitched inner border
          {
            tag: 'path',
            attrs: {
              d: 'M37 22 H83 V90 L60 74 L37 90 Z',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 1.6,
              strokeDasharray: '4 3',
              strokeOpacity: 0.65,
            },
          },
          // Embossed gold star medallion
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 49, r: 17, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.2 },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M60 36.5 L63.5 44.5 L72 45.2 L65.5 51 L67.4 59.5 L60 55 L52.6 59.5 L54.5 51 L48 45.2 L56.5 44.5 Z',
              fill: '$gradGold',
              stroke: '$ink',
              strokeWidth: 2,
              strokeLinejoin: 'round',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'compass-dial',
    name: 'Compass Dial',
    componentName: 'CompassDialSticker',
    category: 'UI & Navigation',
    motionLabel: 'Needle Seek',
    description: 'Precision machined bezel compass with engraved cardinal markers and oscillating ruby needle.',
    useCase: 'Explore tabs, onboarding guides, navigation landmarks',
    tags: ['compass', 'explore', 'guide', 'navigate', 'direction'],
    defaultAccent: '#E11D48',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45 } },
    ],
    layers: [
      // Machined dark steel bezel
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 45, fill: '$gradDark', stroke: '$ink', strokeWidth: 2.8 },
      },
      // Inner brushed metallic ring
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 38, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.2 },
      },
      // Recessed dial face
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 32, fill: '$gradSoft', stroke: '#CBD5E1', strokeWidth: 1.2 },
      },
      // Cardinal ticks
      { tag: 'line', attrs: { x1: 60, y1: 29, x2: 60, y2: 35, stroke: '$accent', strokeWidth: 3, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 60, y1: 85, x2: 60, y2: 91, stroke: '$ink', strokeWidth: 2.4, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 29, y1: 60, x2: 35, y2: 60, stroke: '$ink', strokeWidth: 2.4, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 85, y1: 60, x2: 91, y2: 60, stroke: '$ink', strokeWidth: 2.4, strokeLinecap: 'round' } },
      // Diagonal degree ticks
      { tag: 'circle', attrs: { cx: 38, cy: 38, r: 1.8, fill: '$inkMuted' } },
      { tag: 'circle', attrs: { cx: 82, cy: 38, r: 1.8, fill: '$inkMuted' } },
      { tag: 'circle', attrs: { cx: 38, cy: 82, r: 1.8, fill: '$inkMuted' } },
      { tag: 'circle', attrs: { cx: 82, cy: 82, r: 1.8, fill: '$inkMuted' } },
      // Oscillating sculpted compass needle
      {
        tag: 'g',
        anim: { name: 'dc-compass', duration: 2.9, origin: '60px 60px' },
        children: [
          {
            tag: 'polygon',
            attrs: {
              points: '60,31 69,60 51,60',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.3,
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'polygon',
            attrs: {
              points: '60,89 69,60 51,60',
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.3,
              strokeLinejoin: 'round',
            },
          },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 5.5, fill: '$gradGold', stroke: '$ink', strokeWidth: 2 } },
        ],
      },
    ],
  },
  {
    id: 'bell-alert',
    name: 'Notification Bell',
    componentName: 'BellAlertSticker',
    category: 'UI & Navigation',
    motionLabel: 'Crisp Ring',
    description: 'Sculpted metallic brass bell with curved dome sheen, top loop, and live crimson badge.',
    useCase: 'Inbox zero cards, alert preferences, update banners',
    tags: ['bell', 'alert', 'notification', 'inbox', 'ring'],
    defaultAccent: '#D97706',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M60 14 C42 14 31 30 31 49 V68 L20 83 H100 L89 68 V49 C89 30 78 14 60 14 Z' } },
      { tag: 'circle', attrs: { cx: 60, cy: 93, r: 11 } },
      { tag: 'circle', attrs: { cx: 87, cy: 33, r: 12 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-bell', duration: 2.5, origin: '60px 22px' },
        children: [
          // Top suspension ring
          { tag: 'circle', attrs: { cx: 60, cy: 18, r: 6.5, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.6 } },
          // Clapper sphere
          { tag: 'circle', attrs: { cx: 60, cy: 91, r: 10, fill: '$gradDark', stroke: '$ink', strokeWidth: 2.4 } },
          // Bell flared dome
          {
            tag: 'path',
            attrs: {
              d: 'M60 21 C43 21 32 34 32 51 V68 L22 83 H98 L88 68 V51 C88 34 77 21 60 21 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Lower rim flare band
          {
            tag: 'rect',
            attrs: { x: 20, y: 78, width: 80, height: 8, rx: 4, fill: '$gradSoft', stroke: '$ink', strokeWidth: 2.4 },
          },
          // Curved dome specular reflection
          {
            tag: 'path',
            attrs: {
              d: 'M43 52 C43 38 50 31 58 29',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 3.8,
              strokeLinecap: 'round',
              strokeOpacity: 0.72,
            },
          },
          // Unread notification orb
          { tag: 'circle', attrs: { cx: 86, cy: 34, r: 11, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.4 } },
          { tag: 'circle', attrs: { cx: 86, cy: 34, r: 6.8, fill: '#E11D48' } },
          { tag: 'circle', attrs: { cx: 84, cy: 32, r: 2, fill: '$paper', fillOpacity: 0.85 } },
        ],
      },
    ],
  },
  {
    id: 'sparkle-cluster',
    name: 'Geometric Gleam',
    componentName: 'SparkleClusterSticker',
    category: 'UI & Navigation',
    motionLabel: 'Stagger Twinkle',
    description: 'Faceted diamond-cut studio star cluster with split-tone shading and staggered twinkle.',
    useCase: 'New polish notes, creative portfolios, highlight accents',
    tags: ['gleam', 'sparkle', 'magic', 'stars', 'shine'],
    defaultAccent: '#2563EB',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M51 14 L60 43 L89 52 L60 61 L51 90 L42 61 L13 52 L42 43 Z' } },
      { tag: 'path', attrs: { d: 'M88 63 L93 76 L106 81 L93 86 L88 99 L83 86 L70 81 L83 76 Z' } },
      { tag: 'circle', attrs: { cx: 88, cy: 27, r: 10 } },
    ],
    layers: [
      // Primary faceted star
      {
        tag: 'g',
        anim: { name: 'dc-twinkle', duration: 2.4, origin: '51px 52px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M51 16 L60 43 L87 52 L60 61 L51 88 L42 61 L15 52 L42 43 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Inner bright diamond facet
          {
            tag: 'path',
            attrs: {
              d: 'M51 28 L55 46 L73 52 L55 58 L51 76 L47 58 L29 52 L47 46 Z',
              fill: '$paper',
              fillOpacity: 0.4,
            },
          },
        ],
      },
      // Secondary companion star
      {
        tag: 'path',
        attrs: {
          d: 'M88 64 L92.5 76.5 L105 81 L92.5 85.5 L88 98 L83.5 85.5 L71 81 L83.5 76.5 Z',
          fill: '$gradGold',
          stroke: '$ink',
          strokeWidth: 2.4,
          strokeLinejoin: 'round',
        },
        anim: { name: 'dc-twinkle', duration: 2.4, delay: 0.65, origin: '88px 81px' },
      },
      // Tiny luminous pearl dot
      {
        tag: 'circle',
        attrs: { cx: 88, cy: 27, r: 8, fill: '$gradSoft', stroke: '$ink', strokeWidth: 2.4 },
        anim: { name: 'dc-twinkle', duration: 2.4, delay: 1.15, origin: '88px 27px' },
      },
    ],
  },
  {
    id: 'eye-preview',
    name: 'Live Preview Eye',
    componentName: 'EyePreviewSticker',
    category: 'UI & Navigation',
    motionLabel: 'Iris Scan',
    description: 'Editorial almond emblem with subtle eyelid depth, multi-ring iris, and twin studio catchlights.',
    useCase: 'Preview toggles, accessibility audits, view-count badges',
    tags: ['eye', 'view', 'preview', 'inspect', 'visibility'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M12 60 C27 29 93 29 108 60 C93 91 27 91 12 60 Z' } },
    ],
    layers: [
      // Almond outer sclera frame
      {
        tag: 'path',
        attrs: {
          d: 'M13 60 C27 31 93 31 107 60 C93 89 27 89 13 60 Z',
          fill: '$gradPaper',
          stroke: '$ink',
          strokeWidth: 3,
          strokeLinejoin: 'round',
        },
      },
      // Upper eyelid inner shadow
      {
        tag: 'path',
        attrs: {
          d: 'M18 59 C32 36 88 36 102 59 C88 44 32 44 18 59 Z',
          fill: '$accentSoft',
        },
      },
      // Scanning detailed iris
      {
        tag: 'g',
        anim: { name: 'dc-gleam', duration: 2.8, origin: '60px 60px' },
        children: [
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 19, fill: '$gradMain', stroke: '$ink', strokeWidth: 2.6 } },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 14, fill: 'none', stroke: '$paper', strokeWidth: 1.4, strokeDasharray: '2 3.5', strokeOpacity: 0.65 } },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 8.5, fill: '$gradDark' } },
          { tag: 'circle', attrs: { cx: 65.5, cy: 54.5, r: 4, fill: '$paper' } },
          { tag: 'circle', attrs: { cx: 54, cy: 65, r: 1.8, fill: '$paper', fillOpacity: 0.7 } },
        ],
      },
    ],
  },
  {
    id: 'arrow-jump',
    name: 'Quick Jump',
    componentName: 'QuickJumpSticker',
    category: 'UI & Navigation',
    motionLabel: 'Diagonal Hop',
    description: 'Beveled porcelain compass button with a bold diagonal arrow that hops cleanly outward.',
    useCase: 'Outbound links, case study cards, CTA anchors',
    tags: ['arrow', 'link', 'external', 'jump', 'navigate'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44 } },
    ],
    layers: [
      // Bottom 3D rim
      { tag: 'circle', attrs: { cx: 60, cy: 63, r: 43, fill: '$accentDeep' } },
      // Main vibrant disc
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 43, fill: '$gradMain', stroke: '$ink', strokeWidth: 2.8 } },
      // Inner porcelain well
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 32, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.3 } },
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 27, fill: '$gradSoft' } },
      // Diagonal animated hop arrow
      {
        tag: 'g',
        anim: { name: 'dc-bounce-climb', duration: 1.7, origin: '60px 60px' },
        children: [
          {
            tag: 'line',
            attrs: { x1: 45, y1: 75, x2: 74, y2: 46, stroke: '$ink', strokeWidth: 6.5, strokeLinecap: 'round' },
          },
          {
            tag: 'polyline',
            attrs: {
              points: '52,46 74,46 74,68',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 6.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
        ],
      },
    ],
  },
];

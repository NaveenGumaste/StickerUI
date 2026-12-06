import type { StickerDefinition } from '../types';

export const NAVIGATION_STICKERS: StickerDefinition[] = [
  {
    id: 'pin-note',
    name: 'Pinned Note',
    componentName: 'PinNoteSticker',
    category: 'UI & Navigation',
    motionLabel: 'Gentle Sway',
    description: 'Sunny flat sticky memo with curled corner and coral pushpin.',
    useCase: 'Pinned announcements, kanban notes, sticky callouts',
    tags: ['pin', 'note', 'memo', 'sticky', 'announcement'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 19, y: 26, width: 82, height: 78, rx: 14 } },
      { tag: 'circle', attrs: { cx: 60, cy: 23, r: 12 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-swing', duration: 3.2, origin: '60px 24px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M20 38 C20 31.4 25.4 26 32 26 H88 C94.6 26 100 31.4 100 38 V84 L80 104 H32 C25.4 104 20 98.6 20 92 Z',
              fill: '$accent',
            },
          },
          // Memo ruled bars
          {
            tag: 'rect',
            attrs: { x: 33, y: 51, width: 54, height: 6.5, rx: 3.25, fill: '#141414' },
          },
          {
            tag: 'rect',
            attrs: {
              x: 33,
              y: 65,
              width: 44,
              height: 6,
              rx: 3,
              fill: '#141414',
              fillOpacity: 0.45,
            },
          },
          {
            tag: 'rect',
            attrs: { x: 33, y: 79, width: 30, height: 6, rx: 3, fill: '#FF5A52' },
          },
          // Curled corner flap
          {
            tag: 'path',
            attrs: {
              d: 'M80 104 V89 C80 86.2 82.2 84 85 84 H100 Z',
              fill: '#FFF3B0',
            },
          },
          // Pushpin shadow & glossy coral head
          {
            tag: 'ellipse',
            attrs: { cx: 63, cy: 34, rx: 9.5, ry: 4.5, fill: '#141414', fillOpacity: 0.16 },
          },
          { tag: 'circle', attrs: { cx: 60, cy: 24, r: 11.5, fill: '#FF5A52' } },
          {
            tag: 'circle',
            attrs: { cx: 56, cy: 20, r: 3.5, fill: '#FFFFFF', fillOpacity: 0.85 },
          },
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
    description: 'Sculpted three-tone coral and marigold flame with lively flicker.',
    useCase: 'Trending tags, streak counters, hot deals',
    tags: ['flame', 'hot', 'fire', 'streak', 'trending'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M62 11 C71 30 94 42 94 69 C94 91 77 107 58 107 C38 107 24 91 24 71 C24 53 35 41 43 34 C43 44 48 49 51 49 C48 32 55 18 62 11 Z',
        },
      },
      {
        tag: 'circle',
        attrs: { cx: 83, cy: 26, r: 5 },
        anim: { name: 'dc-twinkle', duration: 1.6, origin: '83px 26px' },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-flicker', duration: 1.45, origin: '60px 100px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M62 12 C71 30 93 43 93 69 C93 91 77 106 58 106 C39 106 25 91 25 71 C25 53 36 41 43 35 C43 45 48 49 51 49 C48 33 55 19 62 12 Z',
              fill: '$accent',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M60 44 C66 56 78 65 78 80 C78 92 69 100 58 100 C47 100 40 91 40 80 C40 69 47 62 51 57 C51 63 54 66 57 66 C56 57 58 50 60 44 Z',
              fill: '#F7C631',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M59 71 C63 77 68 82 68 88 C68 94 64 98 58 98 C53 98 49 94 49 88 C49 82 54 77 59 71 Z',
              fill: '#FFF8D6',
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 83, cy: 26, r: 5, fill: '#F7C631' },
            anim: { name: 'dc-twinkle', duration: 1.6, origin: '83px 26px' },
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
    description: 'Vibrant cobalt ribbon pennant crowned with a sunny golden star.',
    useCase: 'Saved lists, reading hubs, documentation callouts',
    tags: ['bookmark', 'save', 'ribbon', 'read', 'tab'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M29 14 H91 V105 L60 83 L29 105 Z' } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tuck', duration: 2.3, origin: '60px 58px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M29 22 C29 17.6 32.6 14 37 14 H83 C87.4 14 91 17.6 91 22 V104 L60 82 L29 104 Z',
              fill: '$accent',
            },
          },
          // Right side crisp tonal fold
          {
            tag: 'path',
            attrs: {
              d: 'M60 14 H83 C87.4 14 91 17.6 91 22 V104 L60 82 Z',
              fill: '$accentDark',
              fillOpacity: 0.3,
            },
          },
          // Stitched inner dash
          {
            tag: 'path',
            attrs: {
              d: 'M37 22 H83 V89 L60 73 L37 89 Z',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 2,
              strokeDasharray: '4 4',
              strokeOpacity: 0.65,
            },
          },
          // Bright golden star
          {
            tag: 'path',
            attrs: {
              d: 'M60 33 L64.5 44 L76.5 45 L67.2 52.8 L70 64.5 L60 58.2 L50 64.5 L52.8 52.8 L43.5 45 L55.5 44 Z',
              fill: '#F7C631',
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
    description: 'High-contrast graphic compass with crisp coral & cobalt seeking needle.',
    useCase: 'Explore tabs, onboarding guides, navigation landmarks',
    tags: ['compass', 'explore', 'guide', 'navigate', 'direction'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45 } },
    ],
    layers: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 36, fill: '#FFFFFF' } },
      // Cardinal ticks
      {
        tag: 'rect',
        attrs: { x: 57.5, y: 27, width: 5, height: 8, rx: 2.5, fill: '$accent' },
      },
      {
        tag: 'rect',
        attrs: { x: 57.5, y: 85, width: 5, height: 8, rx: 2.5, fill: '#CBD5E1' },
      },
      {
        tag: 'rect',
        attrs: { x: 27, y: 57.5, width: 8, height: 5, rx: 2.5, fill: '#CBD5E1' },
      },
      {
        tag: 'rect',
        attrs: { x: 85, y: 57.5, width: 8, height: 5, rx: 2.5, fill: '#CBD5E1' },
      },
      // Oscillating split needle
      {
        tag: 'g',
        anim: { name: 'dc-compass', duration: 2.9, origin: '60px 60px' },
        children: [
          {
            tag: 'polygon',
            attrs: { points: '60,30 70,60 50,60', fill: '$accent' },
          },
          {
            tag: 'polygon',
            attrs: { points: '60,90 70,60 50,60', fill: '#3B55E6' },
          },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 6.5, fill: '#F7C631' } },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 2.5, fill: '#141414' } },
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
    description: 'Vibrant marigold bell with bold clapper and coral unread notification dot.',
    useCase: 'Inbox zero cards, alert preferences, update banners',
    tags: ['bell', 'alert', 'notification', 'inbox', 'ring'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M60 14 C42 14 31 30 31 49 V68 L20 84 H100 L89 68 V49 C89 30 78 14 60 14 Z',
        },
      },
      { tag: 'circle', attrs: { cx: 60, cy: 93, r: 11 } },
      { tag: 'circle', attrs: { cx: 87, cy: 33, r: 13 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-bell', duration: 2.5, origin: '60px 22px' },
        children: [
          { tag: 'circle', attrs: { cx: 60, cy: 19, r: 7, fill: '#141414' } },
          { tag: 'circle', attrs: { cx: 60, cy: 92, r: 10.5, fill: '#141414' } },
          {
            tag: 'path',
            attrs: {
              d: 'M60 21 C43 21 32 34 32 51 V68 L21 84 H99 L88 68 V51 C88 34 77 21 60 21 Z',
              fill: '$accent',
            },
          },
          {
            tag: 'rect',
            attrs: { x: 19, y: 78, width: 82, height: 9, rx: 4.5, fill: '#FF9F1C' },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M43 52 C43 38 50 31 58 29',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 4.8,
              strokeLinecap: 'round',
              strokeOpacity: 0.78,
            },
          },
          // Crisp unread alert orb
          { tag: 'circle', attrs: { cx: 87, cy: 33, r: 12.5, fill: '#FFFFFF' } },
          { tag: 'circle', attrs: { cx: 87, cy: 33, r: 9, fill: '#FF5A52' } },
          { tag: 'circle', attrs: { cx: 84, cy: 30, r: 2.5, fill: '#FFFFFF' } },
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
    description: 'Vibrant cobalt and marigold star cluster with playful staggered twinkle.',
    useCase: 'New polish notes, creative portfolios, highlight accents',
    tags: ['gleam', 'sparkle', 'magic', 'stars', 'shine'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M51 14 L61 42 L89 52 L61 62 L51 90 L41 62 L13 52 L41 42 Z',
        },
        anim: { name: 'dc-twinkle', duration: 2.4, origin: '51px 52px' },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M88 63 L93 76 L106 81 L93 86 L88 99 L83 86 L70 81 L83 76 Z',
        },
        anim: { name: 'dc-twinkle', duration: 2.4, delay: 0.65, origin: '88px 81px' },
      },
      {
        tag: 'circle',
        attrs: { cx: 88, cy: 26, r: 8.5 },
        anim: { name: 'dc-twinkle', duration: 2.4, delay: 1.15, origin: '88px 26px' },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-twinkle', duration: 2.4, origin: '51px 52px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M51 14 L61 42 L89 52 L61 62 L51 90 L41 62 L13 52 L41 42 Z',
              fill: '$accent',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M51 31 L55 47 L71 52 L55 57 L51 73 L47 57 L31 52 L47 47 Z',
              fill: '#FFFFFF',
            },
          },
        ],
      },
      {
        tag: 'path',
        attrs: {
          d: 'M88 63 L93 76 L106 81 L93 86 L88 99 L83 86 L70 81 L83 76 Z',
          fill: '#F7C631',
        },
        anim: { name: 'dc-twinkle', duration: 2.4, delay: 0.65, origin: '88px 81px' },
      },
      {
        tag: 'circle',
        attrs: { cx: 88, cy: 26, r: 8.5, fill: '#FF5A52' },
        anim: { name: 'dc-twinkle', duration: 2.4, delay: 1.15, origin: '88px 26px' },
      },
    ],
  },
  {
    id: 'eye-preview',
    name: 'Live Preview Eye',
    componentName: 'EyePreviewSticker',
    category: 'UI & Navigation',
    motionLabel: 'Iris Scan',
    description: 'Bold graphic editorial eye with vivid cobalt iris and crisp catchlights.',
    useCase: 'Preview toggles, accessibility audits, view-count badges',
    tags: ['eye', 'view', 'preview', 'inspect', 'visibility'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: { d: 'M10 60 C26 26 94 26 110 60 C94 94 26 94 10 60 Z' },
      },
    ],
    layers: [
      // Bold jet framing lid silhouette
      {
        tag: 'path',
        attrs: {
          d: 'M11 60 C26 27 94 27 109 60 C94 93 26 93 11 60 Z',
          fill: '#141414',
        },
      },
      // Clean white almond sclera
      {
        tag: 'path',
        attrs: {
          d: 'M20 60 C33 36 87 36 100 60 C87 84 33 84 20 60 Z',
          fill: '#FFFFFF',
        },
      },
      // Scanning graphic iris
      {
        tag: 'g',
        anim: { name: 'dc-gleam', duration: 2.8, origin: '60px 60px' },
        children: [
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 19, fill: '$accent' } },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 9.5, fill: '#141414' } },
          { tag: 'circle', attrs: { cx: 66, cy: 54, r: 4.5, fill: '#FFFFFF' } },
          { tag: 'circle', attrs: { cx: 53.5, cy: 65.5, r: 2.2, fill: '#FFFFFF' } },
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
    description: 'Saturated cobalt disc with a bold hopping north-east arrow.',
    useCase: 'Outbound links, case study cards, CTA anchors',
    tags: ['arrow', 'link', 'external', 'jump', 'navigate'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44 } },
    ],
    layers: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 33, fill: '#FFFFFF' } },
      {
        tag: 'g',
        anim: { name: 'dc-bounce-climb', duration: 1.7, origin: '60px 60px' },
        children: [
          {
            tag: 'line',
            attrs: {
              x1: 44,
              y1: 76,
              x2: 75,
              y2: 45,
              stroke: '#141414',
              strokeWidth: 8.5,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'polyline',
            attrs: {
              points: '51,45 75,45 75,69',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 8.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
        ],
      },
    ],
  },
];

import type { StickerDefinition } from '../types';

export const FLAGSHIP_STICKERS: StickerDefinition[] = [
  {
    id: 'night-mode-moon',
    name: 'Night Mode Moon',
    componentName: 'NightModeMoonSticker',
    category: 'UI & Navigation',
    motionLabel: 'Lunar Float',
    description: 'Obsidian night medallion framing a golden sculpted crescent moon and twinkling companion star.',
    useCase: 'Theme toggles, dark-mode announcements, night-owl footers',
    tags: ['dark', 'moon', 'night', 'theme', 'stars', 'mode'],
    defaultAccent: '#2563EB',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.4, origin: '60px 60px' },
        children: [
          { tag: 'circle', attrs: { cx: 60, cy: 62, r: 44, fill: '#020617' } },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44, fill: '$gradDark', stroke: '$ink', strokeWidth: 2.8 } },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 36, fill: 'none', stroke: '$accentLight', strokeWidth: 1.4, strokeDasharray: '3 4', strokeOpacity: 0.45 } },
          // Sculpted golden crescent moon
          {
            tag: 'path',
            attrs: {
              d: 'M64 31 C48 33 36 46 37 62 C38 78 52 90 68 88 C75 87 81 84 85 79 C73 80 61 72 59 59 C57 48 61 38 69 32 C67 31.3 65.5 31 64 31 Z',
              fill: '$gradGold',
              stroke: '$ink',
              strokeWidth: 2.5,
              strokeLinejoin: 'round',
            },
          },
          // Crescent rim sheen
          {
            tag: 'path',
            attrs: {
              d: 'M44 58 C44 48 50 40 58 36',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 2.6,
              strokeLinecap: 'round',
              strokeOpacity: 0.65,
            },
          },
          // Twinkling companion star
          {
            tag: 'path',
            attrs: {
              d: 'M79 34 L82 42 L90 45 L82 48 L79 56 L76 48 L68 45 L76 42 Z',
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 1.8,
              strokeLinejoin: 'round',
            },
            anim: { name: 'dc-twinkle', duration: 2.2, origin: '79px 45px' },
          },
          { tag: 'circle', attrs: { cx: 74, cy: 64, r: 2.3, fill: '$accentLight' } },
        ],
      },
    ],
  },
  {
    id: 'zero-deps-seal',
    name: 'Zero Deps Seal',
    componentName: 'ZeroDepsSealSticker',
    category: 'Developer & Code',
    motionLabel: 'Precision Tilt',
    description: 'Octagonal foundry engineering stamp celebrating zero-dependency lightweight code.',
    useCase: 'Library homepages, README badges, developer landing sections',
    tags: ['zero', 'deps', 'lightweight', 'fast', 'clean', 'code'],
    defaultAccent: '#059669',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '42,14 78,14 106,42 106,78 78,106 42,106 14,78 14,42' } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.4, origin: '60px 60px' },
        children: [
          { tag: 'polygon', attrs: { points: '42,17 78,17 106,45 106,81 78,109 42,109 14,81 14,45', fill: '$accentDeep' } },
          {
            tag: 'polygon',
            attrs: {
              points: '42,14 78,14 106,42 106,78 78,106 42,106 14,78 14,42',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'polygon',
            attrs: {
              points: '45,22 75,22 98,45 98,75 75,98 45,98 22,75 22,45',
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.2,
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 61,
              textAnchor: 'middle',
              fill: '$ink',
              fontSize: 27,
              fontWeight: 900,
              fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            },
            text: '0KB',
          },
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 77,
              textAnchor: 'middle',
              fill: '$accentDark',
              fontSize: 10.5,
              fontWeight: 900,
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
              letterSpacing: '0.14em',
            },
            text: 'DEPS',
          },
        ],
      },
    ],
  },
  {
    id: 'fps-dial',
    name: '60 FPS Dial',
    componentName: 'FpsDialSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Needle Sweep',
    description: 'Machined studio tachometer badge with high-speed gauge arc and animated sweeping needle.',
    useCase: 'Performance callouts, animation showcases, speed benchmarks',
    tags: ['60fps', 'fps', 'speed', 'gauge', 'performance', 'motion'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45 } },
    ],
    layers: [
      { tag: 'circle', attrs: { cx: 60, cy: 62, r: 44, fill: '#020617' } },
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44, fill: '$gradDark', stroke: '$ink', strokeWidth: 2.8 } },
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 36, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.2 } },
      // Gauge track arc
      {
        tag: 'path',
        attrs: {
          d: 'M34 70 A28 28 0 1 1 86 70',
          fill: 'none',
          stroke: '#E2E8F0',
          strokeWidth: 7,
          strokeLinecap: 'round',
        },
      },
      // Active high-performance cobalt arc
      {
        tag: 'path',
        attrs: {
          d: 'M34 70 A28 28 0 0 1 83 45',
          fill: 'none',
          stroke: '$gradMain',
          strokeWidth: 7,
          strokeLinecap: 'round',
        },
      },
      // Sweeping tachometer needle
      {
        tag: 'g',
        anim: { name: 'dc-compass', duration: 2.4, origin: '60px 64px' },
        children: [
          {
            tag: 'line',
            attrs: { x1: 60, y1: 64, x2: 78, y2: 43, stroke: '#E11D48', strokeWidth: 4, strokeLinecap: 'round' },
          },
          { tag: 'circle', attrs: { cx: 60, cy: 64, r: 6.5, fill: '$gradDark', stroke: '$ink', strokeWidth: 2 } },
          { tag: 'circle', attrs: { cx: 60, cy: 64, r: 2.3, fill: '$paper' } },
        ],
      },
      {
        tag: 'text',
        attrs: {
          x: 60,
          y: 86,
          textAnchor: 'middle',
          fill: '$ink',
          fontSize: 11.5,
          fontWeight: 900,
          fontFamily: 'ui-monospace, SFMono-Regular, monospace',
          letterSpacing: '0.04em',
        },
        text: '60 FPS',
      },
    ],
  },
  {
    id: 'pixel-palette',
    name: 'Studio Swatch Fan',
    componentName: 'PixelPaletteSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Fan Swing',
    description: 'Tri-blade studio color swatch deck pivoted on a brass rivet for brand and theme craft.',
    useCase: 'About sections, design systems, customization callouts',
    tags: ['palette', 'color', 'swatch', 'design', 'craft', 'studio'],
    defaultAccent: '#EA580C',
    defaultFinish: 'matte',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 24, y: 18, width: 42, height: 84, rx: 10, transform: 'rotate(-16 54 88)' } },
      { tag: 'rect', attrs: { x: 40, y: 18, width: 42, height: 84, rx: 10, transform: 'rotate(18 54 88)' } },
    ],
    layers: [
      // Back left slate blade
      {
        tag: 'rect',
        attrs: {
          x: 26,
          y: 20,
          width: 38,
          height: 82,
          rx: 9,
          transform: 'rotate(-20 52 86)',
          fill: '$gradDark',
          stroke: '$ink',
          strokeWidth: 2.6,
        },
      },
      // Middle gold blade
      {
        tag: 'rect',
        attrs: {
          x: 37,
          y: 18,
          width: 38,
          height: 82,
          rx: 9,
          transform: 'rotate(2 52 86)',
          fill: '$gradGold',
          stroke: '$ink',
          strokeWidth: 2.6,
        },
      },
      // Animated fanning foreground accent blade
      {
        tag: 'g',
        anim: { name: 'dc-swing', duration: 2.8, origin: '52px 86px' },
        children: [
          {
            tag: 'rect',
            attrs: {
              x: 42,
              y: 22,
              width: 38,
              height: 82,
              rx: 9,
              transform: 'rotate(20 52 86)',
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.6,
            },
          },
          {
            tag: 'rect',
            attrs: {
              x: 47,
              y: 27,
              width: 28,
              height: 44,
              rx: 5,
              transform: 'rotate(20 52 86)',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 1.8,
            },
          },
        ],
      },
      // Brass pivot grommet
      { tag: 'circle', attrs: { cx: 52, cy: 86, r: 7.5, fill: '$gradGold', stroke: '$ink', strokeWidth: 2.3 } },
      { tag: 'circle', attrs: { cx: 52, cy: 86, r: 2.8, fill: '$paper', stroke: '$ink', strokeWidth: 1.5 } },
    ],
  },
  {
    id: 'drag-peel',
    name: 'Peel & Paste',
    componentName: 'DragPeelSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Corner Lift',
    description: 'Circular die-cut studio sticker with an animated curling peel edge revealing crisp backing.',
    useCase: 'Interactive hero accents, copy-paste tutorials, sticker packs',
    tags: ['peel', 'sticker', 'copy', 'paste', 'vinyl', 'craft'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44 } },
    ],
    layers: [
      // Revealed backing paper behind the peel
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 43, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.6 } },
      // Main vibrant disc clipped diagonally at bottom-right peel
      {
        tag: 'path',
        attrs: {
          d: 'M60 17 A43 43 0 1 0 100 75 L71 71 L75 100 A43 43 0 0 0 103 60 A43 43 0 0 0 60 17 Z',
          fill: '$gradMain',
          stroke: '$ink',
          strokeWidth: 2.6,
          strokeLinejoin: 'round',
        },
      },
      // Crisp PEEL label
      {
        tag: 'text',
        attrs: {
          x: 56,
          y: 62,
          textAnchor: 'middle',
          fill: '$paper',
          fontSize: 17,
          fontWeight: 900,
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          letterSpacing: '0.08em',
        },
        text: 'PEEL',
      },
      // Animated curling corner flap
      {
        tag: 'path',
        attrs: {
          d: 'M69 99 C70 84 74 75 80 71 C84 76 92 75 100 74 C94 87 83 96 69 99 Z',
          fill: '$gradSoft',
          stroke: '$ink',
          strokeWidth: 2.6,
          strokeLinejoin: 'round',
        },
        anim: { name: 'dc-peel', duration: 2.3, origin: '82px 82px' },
      },
    ],
  },
  {
    id: 'privacy-lock',
    name: 'Privacy Vault',
    componentName: 'PrivacyLockSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Vault Tilt',
    description: 'Sculpted steel-shackle vault padlock with metallic sheen and recessed keyhole plate.',
    useCase: 'Privacy pages, security docs, local-first storage badges',
    tags: ['privacy', 'lock', 'security', 'vault', 'local', 'safe'],
    defaultAccent: '#059669',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M38 52 V38 C38 24 48 16 60 16 C72 16 82 24 82 38 V52 Z' } },
      { tag: 'rect', attrs: { x: 24, y: 48, width: 72, height: 56, rx: 14 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.3, origin: '60px 66px' },
        children: [
          // Steel U-shackle
          {
            tag: 'path',
            attrs: {
              d: 'M40 52 V38 C40 26 49 18 60 18 C71 18 80 26 80 38 V52',
              fill: 'none',
              stroke: '$ink',
              strokeWidth: 13,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M40 52 V38 C40 26 49 18 60 18 C71 18 80 26 80 38 V52',
              fill: 'none',
              stroke: '$gradPaper',
              strokeWidth: 6.5,
              strokeLinecap: 'round',
            },
          },
          // Lock body bottom bevel
          { tag: 'rect', attrs: { x: 24, y: 52, width: 72, height: 54, rx: 14, fill: '$accentDeep' } },
          // Main padlock body
          {
            tag: 'rect',
            attrs: {
              x: 24,
              y: 48,
              width: 72,
              height: 54,
              rx: 14,
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
            },
          },
          // Recessed metallic center escutcheon
          {
            tag: 'rect',
            attrs: {
              x: 42,
              y: 59,
              width: 36,
              height: 32,
              rx: 9,
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.2,
            },
          },
          // Keyhole
          { tag: 'circle', attrs: { cx: 60, cy: 71, r: 5.5, fill: '$gradDark' } },
          { tag: 'path', attrs: { d: 'M57.5 74 L56 84 H64 L62.5 74 Z', fill: '$gradDark' } },
          // Side vertical highlight
          {
            tag: 'line',
            attrs: { x1: 32, y1: 57, x2: 32, y2: 91, stroke: '$paper', strokeWidth: 3, strokeLinecap: 'round', strokeOpacity: 0.55 },
          },
        ],
      },
    ],
  },
];

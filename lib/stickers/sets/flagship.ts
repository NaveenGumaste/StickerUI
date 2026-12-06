import type { StickerDefinition } from '../types';

export const FLAGSHIP_STICKERS: StickerDefinition[] = [
  {
    id: 'night-mode-moon',
    name: 'Night Mode Moon',
    componentName: 'NightModeMoonSticker',
    category: 'UI & Navigation',
    motionLabel: 'Lunar Float',
    description: 'Deep jet night disc with periwinkle rim, sunny crescent moon, and twinkling star.',
    useCase: 'Theme toggles, dark-mode announcements, night-owl footers',
    tags: ['dark', 'moon', 'night', 'theme', 'stars', 'mode'],
    defaultAccent: '#6579F5',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.4, origin: '60px 60px' },
        children: [
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45, fill: '$accent' } },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 38, fill: '#141414' } },
          // Lush golden crescent moon
          {
            tag: 'path',
            attrs: {
              d: 'M64 30 C47 32 35 46 36 62 C37 79 51 91 68 89 C75 88 82 84 86 79 C73 80 61 72 59 59 C57 48 61 38 70 31 C68 30.3 66 30 64 30 Z',
              fill: '#F7C631',
            },
          },
          // Twinkling white star
          {
            tag: 'path',
            attrs: {
              d: 'M79 33 L82.5 42 L91.5 45.5 L82.5 49 L79 58 L75.5 49 L66.5 45.5 L75.5 42 Z',
              fill: '#FFFFFF',
            },
            anim: { name: 'dc-twinkle', duration: 2.2, origin: '79px 45.5px' },
          },
          { tag: 'circle', attrs: { cx: 73, cy: 65, r: 3, fill: '#FF7A90' } },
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
    description: 'Vibrant emerald octagon badge celebrating zero-dependency lightweight code.',
    useCase: 'Library homepages, README badges, developer landing sections',
    tags: ['zero', 'deps', 'lightweight', 'fast', 'clean', 'code'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'polygon',
        attrs: { points: '42,13 78,13 107,42 107,78 78,107 42,107 13,78 13,42' },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.4, origin: '60px 60px' },
        children: [
          {
            tag: 'polygon',
            attrs: {
              points: '42,13 78,13 107,42 107,78 78,107 42,107 13,78 13,42',
              fill: '$accent',
            },
          },
          {
            tag: 'polygon',
            attrs: {
              points: '45,22 75,22 98,45 98,75 75,98 45,98 22,75 22,45',
              fill: '#FFFFFF',
            },
          },
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 62,
              textAnchor: 'middle',
              fill: '#141414',
              fontSize: 28,
              fontWeight: 900,
              fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            },
            text: '0KB',
          },
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 78,
              textAnchor: 'middle',
              fill: '$accent',
              fontSize: 11,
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
    description: 'High-contrast graphic tachometer with cobalt speed arc and sweeping coral needle.',
    useCase: 'Performance callouts, animation showcases, speed benchmarks',
    tags: ['60fps', 'fps', 'speed', 'gauge', 'performance', 'motion'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45 } },
    ],
    layers: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 37, fill: '#FFFFFF' } },
      // Gauge base arc
      {
        tag: 'path',
        attrs: {
          d: 'M34 70 A28 28 0 1 1 86 70',
          fill: 'none',
          stroke: '#E2E8F0',
          strokeWidth: 8,
          strokeLinecap: 'round',
        },
      },
      // Active cobalt speed arc
      {
        tag: 'path',
        attrs: {
          d: 'M34 70 A28 28 0 0 1 82 44',
          fill: 'none',
          stroke: '$accent',
          strokeWidth: 8,
          strokeLinecap: 'round',
        },
      },
      // Redline peak segment
      {
        tag: 'path',
        attrs: {
          d: 'M82 44 A28 28 0 0 1 86 70',
          fill: 'none',
          stroke: '#F7C631',
          strokeWidth: 8,
          strokeLinecap: 'round',
        },
      },
      // Sweeping needle
      {
        tag: 'g',
        anim: { name: 'dc-compass', duration: 2.4, origin: '60px 64px' },
        children: [
          {
            tag: 'line',
            attrs: {
              x1: 60,
              y1: 64,
              x2: 79,
              y2: 42,
              stroke: '#FF5A52',
              strokeWidth: 5,
              strokeLinecap: 'round',
            },
          },
          { tag: 'circle', attrs: { cx: 60, cy: 64, r: 6.5, fill: '#141414' } },
          { tag: 'circle', attrs: { cx: 60, cy: 64, r: 2.5, fill: '#FFFFFF' } },
        ],
      },
      {
        tag: 'text',
        attrs: {
          x: 60,
          y: 86,
          textAnchor: 'middle',
          fill: '#141414',
          fontSize: 12,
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
    description: 'Tri-blade graphic color swatch deck fanning vibrant ink samples.',
    useCase: 'About sections, design systems, customization callouts',
    tags: ['palette', 'color', 'swatch', 'design', 'craft', 'studio'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'rect',
        attrs: {
          x: 25,
          y: 19,
          width: 38,
          height: 84,
          rx: 10,
          transform: 'rotate(-20 52 86)',
        },
      },
      {
        tag: 'rect',
        attrs: {
          x: 37,
          y: 17,
          width: 38,
          height: 84,
          rx: 10,
          transform: 'rotate(2 52 86)',
        },
      },
      {
        tag: 'g',
        anim: { name: 'dc-swing', duration: 2.8, origin: '52px 86px' },
        children: [
          {
            tag: 'rect',
            attrs: {
              x: 42,
              y: 21,
              width: 38,
              height: 84,
              rx: 10,
              transform: 'rotate(20 52 86)',
            },
          },
        ],
      },
    ],
    layers: [
      // Back jet blade
      {
        tag: 'rect',
        attrs: {
          x: 25,
          y: 19,
          width: 38,
          height: 84,
          rx: 10,
          transform: 'rotate(-20 52 86)',
          fill: '#141414',
        },
      },
      // Middle sunny blade
      {
        tag: 'rect',
        attrs: {
          x: 37,
          y: 17,
          width: 38,
          height: 84,
          rx: 10,
          transform: 'rotate(2 52 86)',
          fill: '#F7C631',
        },
      },
      // Fanning front swatch blade
      {
        tag: 'g',
        anim: { name: 'dc-swing', duration: 2.8, origin: '52px 86px' },
        children: [
          {
            tag: 'rect',
            attrs: {
              x: 42,
              y: 21,
              width: 38,
              height: 84,
              rx: 10,
              transform: 'rotate(20 52 86)',
              fill: '#FFFFFF',
            },
          },
          {
            tag: 'rect',
            attrs: {
              x: 47,
              y: 26,
              width: 28,
              height: 44,
              rx: 6,
              transform: 'rotate(20 52 86)',
              fill: '$accent',
            },
          },
        ],
      },
      // Pivot rivet
      { tag: 'circle', attrs: { cx: 52, cy: 86, r: 8, fill: '#3B55E6' } },
      { tag: 'circle', attrs: { cx: 52, cy: 86, r: 3, fill: '#FFFFFF' } },
    ],
  },
  {
    id: 'drag-peel',
    name: 'Peel & Paste',
    componentName: 'DragPeelSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Corner Lift',
    description: 'Saturated cobalt vinyl sticker with an animated marigold curling peel flap.',
    useCase: 'Interactive hero accents, copy-paste tutorials, sticker packs',
    tags: ['peel', 'sticker', 'copy', 'paste', 'vinyl', 'craft'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44 } },
    ],
    layers: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44, fill: '#F1F5F9' } },
      {
        tag: 'path',
        attrs: {
          d: 'M60 16 A44 44 0 1 0 101 75 L71 71 L75 101 A44 44 0 0 0 104 60 A44 44 0 0 0 60 16 Z',
          fill: '$accent',
        },
      },
      {
        tag: 'text',
        attrs: {
          x: 56,
          y: 63,
          textAnchor: 'middle',
          fill: '#FFFFFF',
          fontSize: 18,
          fontWeight: 900,
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          letterSpacing: '0.08em',
        },
        text: 'PEEL',
      },
      // Curled marigold flap
      {
        tag: 'path',
        attrs: {
          d: 'M69 101 C70 84 74 75 80 71 C84 76 92 75 101 74 C95 88 84 98 69 101 Z',
          fill: '#F7C631',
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
    description: 'Chunky emerald vault padlock with jet shackle and crisp white keyhole plate.',
    useCase: 'Privacy pages, security docs, local-first storage badges',
    tags: ['privacy', 'lock', 'security', 'vault', 'local', 'safe'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M37 52 V38 C37 23 47 14 60 14 C73 14 83 23 83 38 V52 Z',
        },
      },
      { tag: 'rect', attrs: { x: 23, y: 47, width: 74, height: 58, rx: 16 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.3, origin: '60px 66px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M40 52 V38 C40 26 49 18 60 18 C71 18 80 26 80 38 V52',
              fill: 'none',
              stroke: '#141414',
              strokeWidth: 12,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'rect',
            attrs: { x: 23, y: 48, width: 74, height: 57, rx: 16, fill: '$accent' },
          },
          {
            tag: 'rect',
            attrs: { x: 42, y: 59, width: 36, height: 34, rx: 10, fill: '#FFFFFF' },
          },
          { tag: 'circle', attrs: { cx: 60, cy: 71, r: 6, fill: '#141414' } },
          {
            tag: 'path',
            attrs: { d: 'M57 74 L55.5 85 H64.5 L63 74 Z', fill: '#141414' },
          },
          {
            tag: 'rect',
            attrs: {
              x: 30,
              y: 56,
              width: 4.5,
              height: 36,
              rx: 2.25,
              fill: '#FFFFFF',
              fillOpacity: 0.45,
            },
          },
        ],
      },
    ],
  },
];

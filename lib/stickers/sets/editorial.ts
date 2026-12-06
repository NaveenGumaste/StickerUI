import type { StickerDefinition } from '../types';

export const EDITORIAL_STICKERS: StickerDefinition[] = [
  {
    id: 'coffee-cup',
    name: 'Studio Coffee',
    componentName: 'CoffeeCupSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Rising Steam',
    description: 'Vibrant illustrated stoneware mug with bold stripe, dark roast, and curling steam.',
    useCase: 'About pages, maker bios, buy-me-a-coffee widgets',
    tags: ['coffee', 'mug', 'steam', 'maker', 'bio', 'personal'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    featuredInHero: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 20, y: 44, width: 62, height: 59, rx: 16 } },
      {
        tag: 'path',
        attrs: {
          d: 'M80 54 H94 C103 54 108 60 108 70 C108 80 103 86 94 86 H80 Z',
        },
      },
      { tag: 'rect', attrs: { x: 31, y: 12, width: 42, height: 35, rx: 16 } },
    ],
    layers: [
      // Bold handle
      {
        tag: 'path',
        attrs: {
          d: 'M79 56 H92 C99 56 103 62 103 70 C103 78 99 84 92 84 H79',
          fill: 'none',
          stroke: '#141414',
          strokeWidth: 9.5,
          strokeLinecap: 'round',
        },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M79 56 H92 C99 56 103 62 103 70 C103 78 99 84 92 84 H79',
          fill: 'none',
          stroke: '#FFFFFF',
          strokeWidth: 3.5,
          strokeLinecap: 'round',
        },
      },
      // Cream ceramic mug body
      {
        tag: 'rect',
        attrs: { x: 20, y: 45, width: 62, height: 58, rx: 15, fill: '#FFFDF7' },
      },
      // Soft side shading on mug
      {
        tag: 'path',
        attrs: {
          d: 'M64 45 H67 C75.3 45 82 51.7 82 60 V88 C82 96.3 75.3 103 67 103 H64 Z',
          fill: '#F1F5F9',
        },
      },
      // Vibrant coral belly band
      {
        tag: 'rect',
        attrs: { x: 20, y: 63, width: 62, height: 22, fill: '$accent' },
      },
      // Cute sunny dot badge on mug
      { tag: 'circle', attrs: { cx: 51, cy: 74, r: 5.5, fill: '#F7C631' } },
      // Rich dark roast rim oval
      {
        tag: 'ellipse',
        attrs: { cx: 51, cy: 50, rx: 24, ry: 6, fill: '#3E2012' },
      },
      // Ceramic highlight bar
      {
        tag: 'rect',
        attrs: {
          x: 28,
          y: 59,
          width: 4.5,
          height: 30,
          rx: 2.25,
          fill: '#FFFFFF',
          fillOpacity: 0.6,
        },
      },
      // Playful rising steam wisps
      {
        tag: 'path',
        attrs: {
          d: 'M39 38 C36 31 42 26 39 19',
          fill: 'none',
          stroke: '#94A3B8',
          strokeWidth: 4,
          strokeLinecap: 'round',
        },
        anim: { name: 'dc-steam', duration: 2.1, origin: '39px 29px' },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M51 38 C48 30 54 25 51 17',
          fill: 'none',
          stroke: '$accent',
          strokeWidth: 4.5,
          strokeLinecap: 'round',
        },
        anim: { name: 'dc-steam', duration: 2.1, delay: 0.6, origin: '51px 28px' },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M63 38 C60 31 66 26 63 19',
          fill: 'none',
          stroke: '#94A3B8',
          strokeWidth: 4,
          strokeLinecap: 'round',
        },
        anim: { name: 'dc-steam', duration: 2.1, delay: 1.2, origin: '63px 29px' },
      },
    ],
  },
  {
    id: 'vinyl-record',
    name: 'Studio Vinyl',
    componentName: 'VinylRecordSticker',
    category: 'Editorial & Objects',
    motionLabel: '33 RPM Spin',
    description: 'Deep jet 12-inch vinyl record spinning with glossy wedges and coral center label.',
    useCase: 'Now-playing widgets, creative portfolios, podcast links',
    tags: ['vinyl', 'music', 'record', 'spin', 'audio', 'portfolio'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 46 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: {
          name: 'dc-spin-slow',
          duration: 5.8,
          origin: '60px 60px',
          easing: 'linear',
        },
        children: [
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 46, fill: '#141414' } },
          // Specular reflection wedges
          {
            tag: 'path',
            attrs: {
              d: 'M60 60 L25 28 A46 46 0 0 1 48 15 Z',
              fill: '#FFFFFF',
              fillOpacity: 0.14,
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M60 60 L95 92 A46 46 0 0 1 72 105 Z',
              fill: '#FFFFFF',
              fillOpacity: 0.14,
            },
          },
          // Clean groove arcs
          {
            tag: 'circle',
            attrs: {
              cx: 60,
              cy: 60,
              r: 38,
              fill: 'none',
              stroke: '#3F3F46',
              strokeWidth: 1.5,
            },
          },
          {
            tag: 'circle',
            attrs: {
              cx: 60,
              cy: 60,
              r: 30,
              fill: 'none',
              stroke: '#27272A',
              strokeWidth: 1.5,
            },
          },
          // Vibrant center label
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 19, fill: '$accent' } },
          {
            tag: 'path',
            attrs: {
              d: 'M45 55 H75',
              stroke: '#F7C631',
              strokeWidth: 3.5,
              strokeLinecap: 'round',
            },
          },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 5, fill: '#FFFFFF' } },
        ],
      },
    ],
  },
  {
    id: 'airmail-stamp',
    name: 'Airmail Stamp',
    componentName: 'AirmailStampSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Gliding Plane',
    description: 'Illustrated scenic postage stamp with sky clouds, golden sun, and gliding paper plane.',
    useCase: 'Newsletter signups, contact sections, message sent states',
    tags: ['mail', 'stamp', 'newsletter', 'contact', 'plane', 'send'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'rect',
        attrs: {
          x: 15,
          y: 17,
          width: 90,
          height: 86,
          rx: 8,
          transform: 'rotate(-4 60 60)',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        attrs: { transform: 'rotate(-4 60 60)' },
        children: [
          // Postage stamp outer coral-trimmed card
          {
            tag: 'rect',
            attrs: {
              x: 16,
              y: 18,
              width: 88,
              height: 84,
              rx: 7,
              fill: '#FFFFFF',
              stroke: '#FF5A52',
              strokeWidth: 3.5,
              strokeDasharray: '6 4',
            },
          },
          // Bright illustrated azure sky window
          {
            tag: 'rect',
            attrs: { x: 23, y: 25, width: 74, height: 70, rx: 4, fill: '#38BDF8' },
          },
          // Warm sunset horizon glow band
          {
            tag: 'rect',
            attrs: { x: 23, y: 69, width: 74, height: 26, rx: 4, fill: '#FFB4A2' },
          },
          // Distant illustrated pastel hills
          {
            tag: 'path',
            attrs: {
              d: 'M23 95 V79 C36 72 48 73 61 81 C74 88 85 77 97 75 V95 Z',
              fill: '#FF5A52',
            },
          },
          // Sunny golden orb
          { tag: 'circle', attrs: { cx: 38, cy: 40, r: 8, fill: '#F7C631' } },
          // Fluffy pink-white cloud puffs
          {
            tag: 'path',
            attrs: {
              d: 'M59 42 H87 C90 42 92 40 92 37.5 C92 35 90 33 87 33 C86 29 82 27 78 28 C75 27 71 29 70 33 C65 33 59 36 59 42 Z',
              fill: '#FFFFFF',
              fillOpacity: 0.9,
            },
          },
          // Animated gliding crisp paper airplane
          {
            tag: 'g',
            anim: { name: 'dc-plane', duration: 2.3, origin: '60px 60px' },
            children: [
              {
                tag: 'polygon',
                attrs: { points: '31,58 89,37 68,81 55,64', fill: '#FFFFFF' },
              },
              {
                tag: 'polygon',
                attrs: { points: '89,37 55,64 60,76 68,69', fill: '$accent' },
              },
              {
                tag: 'line',
                attrs: {
                  x1: 89,
                  y1: 37,
                  x2: 55,
                  y2: 64,
                  stroke: '$accentLight',
                  strokeWidth: 2.4,
                  strokeLinecap: 'round',
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'hourglass-timer',
    name: 'Focus Hourglass',
    componentName: 'HourglassTimerSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Cycle Flip',
    description: 'Sleek graphic timer with icy sky glass, jet caps, and flowing golden sand.',
    useCase: 'Waitlists, sprint timers, scheduled launches',
    tags: ['time', 'hourglass', 'timer', 'waitlist', 'soon', 'focus'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 25, y: 14, width: 70, height: 92, rx: 14 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-hourglass', duration: 3.8, origin: '60px 60px' },
        children: [
          // Side rails
          { tag: 'rect', attrs: { x: 31, y: 24, width: 5, height: 72, fill: '#94A3B8' } },
          { tag: 'rect', attrs: { x: 84, y: 24, width: 5, height: 72, fill: '#94A3B8' } },
          // Sky glass chamber
          {
            tag: 'path',
            attrs: {
              d: 'M37 25 H83 V37 C83 48 69 55 64 60 C69 65 83 72 83 83 V95 H37 V83 C37 72 51 65 56 60 C51 55 37 48 37 37 Z',
              fill: '#E0F2FE',
            },
          },
          // Upper golden sand cone
          {
            tag: 'path',
            attrs: {
              d: 'M45 38 H75 C73 47 64 52 60 56 C56 52 47 47 45 38 Z',
              fill: '$accent',
            },
          },
          // Falling stream
          {
            tag: 'line',
            attrs: {
              x1: 60,
              y1: 58,
              x2: 60,
              y2: 85,
              stroke: '#FF9F1C',
              strokeWidth: 3.2,
              strokeDasharray: '3 3',
            },
          },
          // Lower sand mound
          {
            tag: 'path',
            attrs: {
              d: 'M43 91 H77 C72 80 65 76 60 73 C55 76 48 80 43 91 Z',
              fill: '$accent',
            },
          },
          // Crisp glass reflection arc
          {
            tag: 'path',
            attrs: {
              d: 'M43 34 C43 41 46 46 50 50',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 3.5,
              strokeLinecap: 'round',
            },
          },
          // Jet top & bottom caps
          { tag: 'rect', attrs: { x: 26, y: 14, width: 68, height: 13, rx: 6.5, fill: '#141414' } },
          { tag: 'rect', attrs: { x: 26, y: 93, width: 68, height: 13, rx: 6.5, fill: '#141414' } },
          {
            tag: 'rect',
            attrs: { x: 38, y: 19, width: 44, height: 3, rx: 1.5, fill: '$accent' },
          },
        ],
      },
    ],
  },
  {
    id: 'paperclip-attach',
    name: 'Studio Clip',
    componentName: 'PaperclipAttachSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Subtle Tilt',
    description: 'Sculptural borderless cobalt paperclip with smooth tubular sheen.',
    useCase: 'Attachments, case study sheets, resume downloads',
    tags: ['paperclip', 'attach', 'file', 'document', 'editorial'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'rect',
        attrs: {
          x: 33,
          y: 12,
          width: 54,
          height: 96,
          rx: 27,
          transform: 'rotate(24 60 60)',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.0, origin: '60px 60px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M76 24 L40 60 C32 68 32 82 40 90 C48 98 62 98 70 90 L95 65 C101 59 101 49 95 43 C89 37 79 37 73 43 L50 66 C47 69 47 74 50 77 C53 80 58 80 61 77 L81 57',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 12.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M74 25 L41 58 M73 44 L51 66',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 3.2,
              strokeLinecap: 'round',
              strokeOpacity: 0.65,
            },
          },
        ],
      },
    ],
  },
  {
    id: 'camera-snap',
    name: 'Instant Camera',
    componentName: 'CameraSnapSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Flash Twinkle',
    description: 'Retro instant camera with rainbow stripe, cobalt shutter, and twinkling flash.',
    useCase: 'Photography galleries, media uploads, visual showcases',
    tags: ['camera', 'photo', 'gallery', 'media', 'snap'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 13, y: 28, width: 94, height: 71, rx: 16 } },
      { tag: 'rect', attrs: { x: 37, y: 18, width: 36, height: 15, rx: 6 } },
    ],
    layers: [
      // Shutter button
      { tag: 'rect', attrs: { x: 22, y: 22, width: 14, height: 9, rx: 4.5, fill: '#FF5A52' } },
      // Prism viewfinder hump
      { tag: 'rect', attrs: { x: 38, y: 19, width: 34, height: 14, rx: 6, fill: '#141414' } },
      // Clean ivory camera body
      { tag: 'rect', attrs: { x: 14, y: 29, width: 92, height: 69, rx: 16, fill: '#FFFDF7' } },
      // Bold charcoal grip band
      { tag: 'rect', attrs: { x: 14, y: 46, width: 92, height: 35, fill: '#141414' } },
      // Retro instant-camera tri-color accent stripes on left
      { tag: 'rect', attrs: { x: 22, y: 46, width: 4, height: 35, fill: '#FF5A52' } },
      { tag: 'rect', attrs: { x: 26, y: 46, width: 4, height: 35, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 30, y: 46, width: 4, height: 35, fill: '#22C55E' } },
      // Multi-ring glass lens
      { tag: 'circle', attrs: { cx: 63, cy: 64, r: 23, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 63, cy: 64, r: 18, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 63, cy: 64, r: 12.5, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 63, cy: 64, r: 6, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 57, cy: 58, r: 3.6, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 68, cy: 69, r: 2, fill: '#38BDF8' } },
      // Twinkling flash bar
      {
        tag: 'rect',
        attrs: { x: 83, y: 34, width: 15, height: 8, rx: 4, fill: '#F7C631' },
        anim: { name: 'dc-twinkle', duration: 2.0, origin: '90.5px 38px' },
      },
    ],
  },
  {
    id: 'handcrafted-badge',
    name: 'Crafted Seal',
    componentName: 'HandcraftedBadgeSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Gentle Float',
    description: 'Vibrant emerald foundry medallion featuring a crisp graphic fountain nib.',
    useCase: 'Portfolio footers, design studio bios, bespoke product cards',
    tags: ['craft', 'pen', 'design', 'studio', 'artisan', 'editorial'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.3, origin: '60px 60px' },
        children: [
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45, fill: '$accent' } },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 36, fill: '#FFFFFF' } },
          // Split-tone fountain pen nib
          {
            tag: 'path',
            attrs: { d: 'M60 25 L42 58 L51 85 H60 Z', fill: '#141414' },
          },
          {
            tag: 'path',
            attrs: { d: 'M60 25 L78 58 L69 85 H60 Z', fill: '#3F3F46' },
          },
          // Golden collar band
          { tag: 'rect', attrs: { x: 48, y: 80, width: 24, height: 9, rx: 4, fill: '#F7C631' } },
          // Slit & breather hole
          { tag: 'line', attrs: { x1: 60, y1: 27, x2: 60, y2: 56, stroke: '#FFFFFF', strokeWidth: 2.8 } },
          { tag: 'circle', attrs: { cx: 60, cy: 58, r: 5, fill: '#FFFFFF' } },
        ],
      },
    ],
  },
];

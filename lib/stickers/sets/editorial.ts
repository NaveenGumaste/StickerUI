import type { StickerDefinition } from '../types';

export const EDITORIAL_STICKERS: StickerDefinition[] = [
  {
    id: 'coffee-cup',
    name: 'Studio Coffee',
    componentName: 'CoffeeCupSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Rising Steam',
    description: 'Glazed stoneware studio mug with espresso meniscus, ceramic highlight, and curling steam wisps.',
    useCase: 'About pages, maker bios, buy-me-a-coffee widgets',
    tags: ['coffee', 'mug', 'steam', 'maker', 'bio', 'personal'],
    defaultAccent: '#EA580C',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    featuredInHero: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 22, y: 44, width: 60, height: 58, rx: 14 } },
      { tag: 'path', attrs: { d: 'M82 54 H95 C103 54 107 60 107 69 C107 78 103 84 95 84 H82 Z' } },
      { tag: 'rect', attrs: { x: 32, y: 15, width: 40, height: 30, rx: 14 } },
    ],
    layers: [
      // Mug handle with ceramic depth
      {
        tag: 'path',
        attrs: {
          d: 'M80 56 H92 C99 56 103 61 103 69 C103 77 99 82 92 82 H80',
          fill: 'none',
          stroke: '$ink',
          strokeWidth: 8,
          strokeLinecap: 'round',
        },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M80 56 H92 C99 56 103 61 103 69 C103 77 99 82 92 82 H80',
          fill: 'none',
          stroke: '$paper',
          strokeWidth: 3.5,
          strokeLinecap: 'round',
        },
      },
      // Ceramic mug body
      {
        tag: 'rect',
        attrs: {
          x: 22,
          y: 46,
          width: 60,
          height: 55,
          rx: 13,
          fill: '$gradPaper',
          stroke: '$ink',
          strokeWidth: 2.8,
        },
      },
      // Espresso top rim opening
      {
        tag: 'ellipse',
        attrs: { cx: 52, cy: 50, rx: 25, ry: 5.5, fill: '#451A03', stroke: '$ink', strokeWidth: 2 },
      },
      // Signature colored stoneware belly band
      {
        tag: 'rect',
        attrs: { x: 23.5, y: 63, width: 57, height: 22, fill: '$gradMain' },
      },
      { tag: 'line', attrs: { x1: 22, y1: 63, x2: 82, y2: 63, stroke: '$ink', strokeWidth: 2.4 } },
      { tag: 'line', attrs: { x1: 22, y1: 85, x2: 82, y2: 85, stroke: '$ink', strokeWidth: 2.4 } },
      // Tiny white studio crest dot on band
      { tag: 'circle', attrs: { cx: 52, cy: 74, r: 5, fill: '$gradPaper', stroke: '$ink', strokeWidth: 1.8 } },
      // Vertical ceramic glaze highlight
      {
        tag: 'line',
        attrs: { x1: 31, y1: 57, x2: 31, y2: 92, stroke: '$paper', strokeWidth: 3.2, strokeLinecap: 'round', strokeOpacity: 0.68 },
      },
      // Rising steam wisps
      {
        tag: 'path',
        attrs: { d: 'M40 38 C37 32 43 27 40 20', fill: 'none', stroke: '$inkMuted', strokeWidth: 3, strokeLinecap: 'round' },
        anim: { name: 'dc-steam', duration: 2.1, origin: '40px 29px' },
      },
      {
        tag: 'path',
        attrs: { d: 'M52 38 C49 31 55 26 52 18', fill: 'none', stroke: '$accent', strokeWidth: 3.2, strokeLinecap: 'round' },
        anim: { name: 'dc-steam', duration: 2.1, delay: 0.6, origin: '52px 28px' },
      },
      {
        tag: 'path',
        attrs: { d: 'M64 38 C61 32 67 27 64 20', fill: 'none', stroke: '$inkMuted', strokeWidth: 3, strokeLinecap: 'round' },
        anim: { name: 'dc-steam', duration: 2.1, delay: 1.2, origin: '64px 29px' },
      },
    ],
  },
  {
    id: 'vinyl-record',
    name: 'Studio Vinyl',
    componentName: 'VinylRecordSticker',
    category: 'Editorial & Objects',
    motionLabel: '33 RPM Spin',
    description: 'Deep-grooved 12-inch studio record with light-catching specular wedges and printed label.',
    useCase: 'Now-playing widgets, creative portfolios, podcast links',
    tags: ['vinyl', 'music', 'record', 'spin', 'audio', 'portfolio'],
    defaultAccent: '#E11D48',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 46 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-spin-slow', duration: 5.8, origin: '60px 60px', easing: 'linear' },
        children: [
          // Deep black vinyl disc
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45, fill: '$gradDark', stroke: '$ink', strokeWidth: 2.8 } },
          // Specular vinyl reflection wedges
          {
            tag: 'path',
            attrs: {
              d: 'M60 60 L26 29 A44 44 0 0 1 48 17 Z',
              fill: '$paper',
              fillOpacity: 0.14,
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M60 60 L94 91 A44 44 0 0 1 72 103 Z',
              fill: '$paper',
              fillOpacity: 0.12,
            },
          },
          // Fine micro-grooves
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 38, fill: 'none', stroke: '#475569', strokeWidth: 1.2 } },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 32, fill: 'none', stroke: '#334155', strokeWidth: 1.2 } },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 26, fill: 'none', stroke: '#475569', strokeWidth: 1.2 } },
          // Printed record center label
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 18, fill: '$gradMain', stroke: '$paper', strokeWidth: 2 } },
          { tag: 'path', attrs: { d: 'M46 54 H74', stroke: '$paper', strokeWidth: 1.8, strokeLinecap: 'round', strokeOpacity: 0.7 } },
          { tag: 'path', attrs: { d: 'M49 67 H71', stroke: '$accentSoft', strokeWidth: 1.5, strokeLinecap: 'round' } },
          // Spindle hole
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 4.5, fill: '$paper', stroke: '$ink', strokeWidth: 1.8 } },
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
    description: 'Classic perforated airmail stamp with diagonal red/cobalt trim and origami paper glider.',
    useCase: 'Newsletter signups, contact sections, message sent states',
    tags: ['mail', 'stamp', 'newsletter', 'contact', 'plane', 'send'],
    defaultAccent: '#2563EB',
    defaultFinish: 'matte',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 14, y: 18, width: 92, height: 84, rx: 8 } },
    ],
    layers: [
      // Perforated stamp card
      {
        tag: 'rect',
        attrs: {
          x: 15,
          y: 19,
          width: 90,
          height: 82,
          rx: 7,
          fill: '$gradPaper',
          stroke: '$ink',
          strokeWidth: 2.8,
          strokeDasharray: '7 3.5',
        },
      },
      // Sky frame window
      {
        tag: 'rect',
        attrs: {
          x: 24,
          y: 28,
          width: 72,
          height: 64,
          rx: 4,
          fill: '$gradSoft',
          stroke: '$ink',
          strokeWidth: 2,
        },
      },
      // Subtle horizon clouds
      { tag: 'path', attrs: { d: 'M28 79 C36 74 44 74 52 79', fill: 'none', stroke: '$paper', strokeWidth: 3.5, strokeLinecap: 'round' } },
      // Tiny cancellation postmark circle
      { tag: 'circle', attrs: { cx: 81, cy: 76, r: 9, fill: 'none', stroke: '$accent', strokeWidth: 1.4, strokeDasharray: '3 2', strokeOpacity: 0.6 } },
      // Gliding origami paper plane with wing crease shading
      {
        tag: 'g',
        anim: { name: 'dc-plane', duration: 2.3, origin: '60px 60px' },
        children: [
          {
            tag: 'polygon',
            attrs: {
              points: '32,57 88,37 68,81 55,64',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.6,
              strokeLinejoin: 'round',
            },
          },
          // Shaded inner fold wing
          {
            tag: 'polygon',
            attrs: {
              points: '88,37 55,64 60,76 68,69',
              fill: '$accentDeep',
            },
          },
          {
            tag: 'line',
            attrs: { x1: 88, y1: 37, x2: 55, y2: 64, stroke: '$paper', strokeWidth: 2.2, strokeLinecap: 'round' },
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
    description: 'Architectural wood-and-glass timer with specular bulb reflections and golden sand stream.',
    useCase: 'Waitlists, sprint timers, scheduled launches',
    tags: ['time', 'hourglass', 'timer', 'waitlist', 'soon', 'focus'],
    defaultAccent: '#D97706',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 25, y: 14, width: 70, height: 92, rx: 14 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-hourglass', duration: 3.8, origin: '60px 60px' },
        children: [
          // Side brass support rods
          { tag: 'line', attrs: { x1: 34, y1: 26, x2: 34, y2: 94, stroke: '$inkMuted', strokeWidth: 3 } },
          { tag: 'line', attrs: { x1: 86, y1: 26, x2: 86, y2: 94, stroke: '$inkMuted', strokeWidth: 3 } },
          // Blown glass chambers
          {
            tag: 'path',
            attrs: {
              d: 'M38 26 H82 V37 C82 48 69 55 64 60 C69 65 82 72 82 83 V94 H38 V83 C38 72 51 65 56 60 C51 55 38 48 38 37 Z',
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Upper golden sand cone
          {
            tag: 'path',
            attrs: {
              d: 'M46 39 H74 C72 47 64 52 60 56 C56 52 48 47 46 39 Z',
              fill: '$gradMain',
            },
          },
          // Fine falling sand stream
          {
            tag: 'line',
            attrs: { x1: 60, y1: 58, x2: 60, y2: 84, stroke: '$accent', strokeWidth: 2.2, strokeDasharray: '2 2.5' },
          },
          // Lower sand mound
          {
            tag: 'path',
            attrs: {
              d: 'M45 89 H75 C71 80 65 76 60 74 C55 76 49 80 45 89 Z',
              fill: '$gradGold',
            },
          },
          // Glass highlight arcs
          { tag: 'path', attrs: { d: 'M44 34 C44 41 47 46 51 50', fill: 'none', stroke: '$paper', strokeWidth: 2.4, strokeLinecap: 'round' } },
          // Top & bottom beveled obsidian caps
          { tag: 'rect', attrs: { x: 27, y: 15, width: 66, height: 12, rx: 5, fill: '$gradDark', stroke: '$ink', strokeWidth: 2.4 } },
          { tag: 'rect', attrs: { x: 27, y: 93, width: 66, height: 12, rx: 5, fill: '$gradDark', stroke: '$ink', strokeWidth: 2.4 } },
          // Brass trim accents on caps
          { tag: 'line', attrs: { x1: 36, y1: 21, x2: 84, y2: 21, stroke: '$accentLight', strokeWidth: 2, strokeLinecap: 'round', strokeOpacity: 0.7 } },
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
    description: 'Sculpted glossy enameled paperclip with tubular specular sheen along every bent curve.',
    useCase: 'Attachments, case study sheets, resume downloads',
    tags: ['paperclip', 'attach', 'file', 'document', 'editorial'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'rect',
        attrs: { x: 33, y: 13, width: 54, height: 94, rx: 27, transform: 'rotate(24 60 60)' },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.0, origin: '60px 60px' },
        children: [
          // Bold dark ink silhouette
          {
            tag: 'path',
            attrs: {
              d: 'M76 25 L41 60 C33 68 33 81 41 89 C49 97 62 97 70 89 L94 65 C100 59 100 49 94 43 C88 37 78 37 72 43 L50 65 C47 68 47 73 50 76 C53 79 58 79 61 76 L80 57',
              fill: 'none',
              stroke: '$ink',
              strokeWidth: 13.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          // Enameled colored wire body
          {
            tag: 'path',
            attrs: {
              d: 'M76 25 L41 60 C33 68 33 81 41 89 C49 97 62 97 70 89 L94 65 C100 59 100 49 94 43 C88 37 78 37 72 43 L50 65 C47 68 47 73 50 76 C53 79 58 79 61 76 L80 57',
              fill: 'none',
              stroke: '$gradMain',
              strokeWidth: 7.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          // Fine cylindrical top specular wire highlight
          {
            tag: 'path',
            attrs: {
              d: 'M74 26 L42 58 M73 44 L51 66',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 2,
              strokeLinecap: 'round',
              strokeOpacity: 0.72,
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
    description: 'Precision studio rangefinder with leatherette grip, multi-element glass lens, and twinkling flash.',
    useCase: 'Photography galleries, media uploads, visual showcases',
    tags: ['camera', 'photo', 'gallery', 'media', 'snap'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 13, y: 29, width: 94, height: 70, rx: 15 } },
      { tag: 'rect', attrs: { x: 38, y: 19, width: 34, height: 14, rx: 5 } },
    ],
    layers: [
      // Shutter button
      { tag: 'rect', attrs: { x: 24, y: 24, width: 12, height: 7, rx: 3, fill: '$gradMain', stroke: '$ink', strokeWidth: 2.2 } },
      // Rangefinder prism hump
      { tag: 'rect', attrs: { x: 40, y: 20, width: 32, height: 14, rx: 5, fill: '$gradDark', stroke: '$ink', strokeWidth: 2.6 } },
      // Main brushed aluminum camera chassis
      {
        tag: 'rect',
        attrs: {
          x: 14,
          y: 30,
          width: 92,
          height: 67,
          rx: 14,
          fill: '$gradPaper',
          stroke: '$ink',
          strokeWidth: 2.8,
        },
      },
      // Dark textured middle leatherette band
      {
        tag: 'rect',
        attrs: { x: 16, y: 45, width: 88, height: 37, fill: '$gradDark' },
      },
      { tag: 'line', attrs: { x1: 14, y1: 45, x2: 106, y2: 45, stroke: '$ink', strokeWidth: 2.2 } },
      { tag: 'line', attrs: { x1: 14, y1: 82, x2: 106, y2: 82, stroke: '$ink', strokeWidth: 2.2 } },
      // Vertical grip ribs
      { tag: 'line', attrs: { x1: 23, y1: 50, x2: 23, y2: 77, stroke: '#475569', strokeWidth: 2, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 28, y1: 50, x2: 28, y2: 77, stroke: '#475569', strokeWidth: 2, strokeLinecap: 'round' } },
      // Multi-ring telephoto lens barrel
      { tag: 'circle', attrs: { cx: 61, cy: 64, r: 23, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.8 } },
      { tag: 'circle', attrs: { cx: 61, cy: 64, r: 17.5, fill: '$gradDark', stroke: '$ink', strokeWidth: 2 } },
      { tag: 'circle', attrs: { cx: 61, cy: 64, r: 12.5, fill: '$gradMain' } },
      { tag: 'circle', attrs: { cx: 61, cy: 64, r: 6.5, fill: '#020617' } },
      // Multi-coated optical reflections
      { tag: 'circle', attrs: { cx: 55.5, cy: 58.5, r: 3.4, fill: '$paper', fillOpacity: 0.9 } },
      { tag: 'circle', attrs: { cx: 66, cy: 69, r: 1.8, fill: '$accentLight', fillOpacity: 0.8 } },
      // Animated flash tube
      {
        tag: 'rect',
        attrs: { x: 83, y: 35, width: 14, height: 7, rx: 3, fill: '$gradGold', stroke: '$ink', strokeWidth: 2 },
        anim: { name: 'dc-twinkle', duration: 2.0, origin: '90px 38.5px' },
      },
    ],
  },
  {
    id: 'handcrafted-badge',
    name: 'Crafted Seal',
    componentName: 'HandcraftedBadgeSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Gentle Float',
    description: 'Artisan foundry medallion with guilloché ring and split-faceted gold-tipped fountain nib.',
    useCase: 'Portfolio footers, design studio bios, bespoke product cards',
    tags: ['craft', 'pen', 'design', 'studio', 'artisan', 'editorial'],
    defaultAccent: '#059669',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.3, origin: '60px 60px' },
        children: [
          // Outer bevel rim
          { tag: 'circle', attrs: { cx: 60, cy: 62, r: 44, fill: '$accentDeep' } },
          // Main circular seal
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.8 } },
          // Recessed colored foundry dial
          {
            tag: 'circle',
            attrs: {
              cx: 60,
              cy: 60,
              r: 36,
              fill: '$gradSoft',
              stroke: '$accent',
              strokeWidth: 1.8,
              strokeDasharray: '4 3.5',
            },
          },
          // Fountain nib left & right split facets
          {
            tag: 'path',
            attrs: {
              d: 'M60 26 L43 58 L52 84 H60 Z',
              fill: '$gradMain',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M60 26 L77 58 L68 84 H60 Z',
              fill: '$accentDark',
            },
          },
          // Nib outer contour
          {
            tag: 'path',
            attrs: {
              d: 'M60 26 L77 58 L68 84 H52 L43 58 Z',
              fill: 'none',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Nib collar band
          {
            tag: 'rect',
            attrs: { x: 49, y: 80, width: 22, height: 8, rx: 3, fill: '$gradGold', stroke: '$ink', strokeWidth: 2.2 },
          },
          // Ink slit & breather hole
          { tag: 'line', attrs: { x1: 60, y1: 27, x2: 60, y2: 55, stroke: '$paper', strokeWidth: 2.4 } },
          { tag: 'circle', attrs: { cx: 60, cy: 57, r: 4.8, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.2 } },
        ],
      },
    ],
  },
];

import type { StickerDefinition } from '../types';

export const CELEBRATION_STICKERS: StickerDefinition[] = [
  {
    id: 'shipped-stamp',
    name: 'Shipped Stamp',
    componentName: 'ShippedStampSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Stamp Press',
    description: 'Authentic ink-bordered postal ticket stamp with corner rivets and a crisp press bounce.',
    useCase: 'Release notes, roadmap items, completed milestones',
    tags: ['shipped', 'stamp', 'launch', 'changelog', 'done', 'release'],
    defaultAccent: '#EA580C',
    defaultFinish: 'matte',
    viewBox: '0 0 120 120',
    featuredInHero: true,
    dieCutShapes: [
      {
        tag: 'rect',
        attrs: { x: 10, y: 31, width: 100, height: 58, rx: 11, transform: 'rotate(-6 60 60)' },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-stamp', duration: 2.8, origin: '60px 60px' },
        children: [
          // Depth edge
          {
            tag: 'rect',
            attrs: { x: 10, y: 35, width: 100, height: 56, rx: 11, fill: '$accentDark' },
          },
          // Matte heavy cardstock
          {
            tag: 'rect',
            attrs: {
              x: 10,
              y: 31,
              width: 100,
              height: 56,
              rx: 11,
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.8,
            },
          },
          // Inner tinted postal frame
          {
            tag: 'rect',
            attrs: {
              x: 16,
              y: 37,
              width: 88,
              height: 44,
              rx: 7,
              fill: '$gradSoft',
              stroke: '$accent',
              strokeWidth: 2.2,
              strokeDasharray: '5 3',
            },
          },
          // Top and bottom micro rules
          { tag: 'line', attrs: { x1: 26, y1: 45, x2: 94, y2: 45, stroke: '$accent', strokeWidth: 1.2, strokeOpacity: 0.55 } },
          { tag: 'line', attrs: { x1: 26, y1: 73, x2: 94, y2: 73, stroke: '$accent', strokeWidth: 1.2, strokeOpacity: 0.55 } },
          // Corner star rivets
          { tag: 'circle', attrs: { cx: 23, cy: 59, r: 2.3, fill: '$accent' } },
          { tag: 'circle', attrs: { cx: 97, cy: 59, r: 2.3, fill: '$accent' } },
          // Bold stamped typography
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 64.5,
              textAnchor: 'middle',
              fill: '$accentDark',
              fontSize: 15.5,
              fontWeight: 900,
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
              letterSpacing: '0.09em',
            },
            text: 'SHIPPED',
          },
        ],
      },
    ],
  },
  {
    id: 'fresh-release',
    name: 'Fresh Release',
    componentName: 'FreshReleaseSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Corner Peel',
    description: 'Vibrant square vinyl decal with a realistic lifting corner flap and cast peel shadow.',
    useCase: 'Feature callouts, navigation highlights, product drops',
    tags: ['new', 'peel', 'corner', 'release', 'feature', 'fresh'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    featuredInHero: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M18 18 H78 L102 42 V102 H18 Z' } },
    ],
    layers: [
      // Main vibrant square vinyl body
      {
        tag: 'path',
        attrs: {
          d: 'M18 24 C18 20.6 20.6 18 24 18 H78 L102 42 V96 C102 99.4 99.4 102 96 102 H24 C20.6 102 18 99.4 18 96 Z',
          fill: '$gradMain',
          stroke: '$ink',
          strokeWidth: 2.8,
          strokeLinejoin: 'round',
        },
      },
      // Inner subtle framing hairline
      {
        tag: 'path',
        attrs: {
          d: 'M25 26 H73 L95 48 V95 H25 Z',
          fill: 'none',
          stroke: '$paper',
          strokeWidth: 1.4,
          strokeOpacity: 0.35,
          strokeLinejoin: 'round',
        },
      },
      // Cast shadow directly beneath folded peel flap
      {
        tag: 'path',
        attrs: {
          d: 'M75 21 L72 44 L99 47 L78 20 Z',
          fill: '$accentDeep',
          fillOpacity: 0.45,
        },
      },
      // Animated peeling corner flap
      {
        tag: 'path',
        attrs: {
          d: 'M78 18 V37 C78 39.8 80.2 42 83 42 H102 Z',
          fill: '$gradPaper',
          stroke: '$ink',
          strokeWidth: 2.8,
          strokeLinejoin: 'round',
        },
        anim: { name: 'dc-peel', duration: 2.2, origin: '86px 34px' },
      },
      // Crisp embossed typography
      {
        tag: 'text',
        attrs: {
          x: 56,
          y: 72,
          textAnchor: 'middle',
          fill: '$ink',
          fillOpacity: 0.25,
          fontSize: 23,
          fontWeight: 900,
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          letterSpacing: '0.06em',
        },
        text: 'NEW',
      },
      {
        tag: 'text',
        attrs: {
          x: 56,
          y: 70,
          textAnchor: 'middle',
          fill: '$paper',
          fontSize: 23,
          fontWeight: 900,
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          letterSpacing: '0.06em',
        },
        text: 'NEW',
      },
      // Accent bar below NEW
      {
        tag: 'rect',
        attrs: { x: 35, y: 79, width: 42, height: 5, rx: 2.5, fill: '$accentSoft' },
      },
    ],
  },
  {
    id: 'gold-starburst',
    name: 'Faceted Starburst',
    componentName: 'GoldStarburstSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Orbital Spin',
    description: 'Precision 12-point foil burst rotating smoothly behind a beveled enamel star medallion.',
    useCase: 'Featured cards, pro highlights, editor picks',
    tags: ['star', 'burst', 'featured', 'spin', 'highlight', 'pro'],
    defaultAccent: '#D97706',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 46 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-spin-slow', duration: 12, origin: '60px 60px', easing: 'linear' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M60 11 L68.5 29 L88 20 L85 40 L106 44 L92 60 L106 76 L85 80 L88 100 L68.5 91 L60 109 L51.5 91 L32 100 L35 80 L14 76 L28 60 L14 44 L35 40 L32 20 L51.5 29 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Subtle alternating metallic rays
          {
            tag: 'circle',
            attrs: {
              cx: 60,
              cy: 60,
              r: 31,
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 1.5,
              strokeDasharray: '4 6',
              strokeOpacity: 0.6,
            },
          },
        ],
      },
      // Center raised medallion
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 62, r: 23, fill: '$accentDark' },
      },
      {
        tag: 'circle',
        attrs: {
          cx: 60,
          cy: 60,
          r: 23,
          fill: '$gradPaper',
          stroke: '$ink',
          strokeWidth: 2.6,
        },
      },
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 18, fill: '$gradSoft' },
      },
      // Faceted center gleam
      {
        tag: 'path',
        attrs: {
          d: 'M60 44 L64.5 55.5 L76 60 L64.5 64.5 L60 76 L55.5 64.5 L44 60 L55.5 55.5 Z',
          fill: '$gradMain',
          stroke: '$ink',
          strokeWidth: 2.2,
          strokeLinejoin: 'round',
        },
        anim: { name: 'dc-twinkle', duration: 2.2, origin: '60px 60px' },
      },
    ],
  },
  {
    id: 'party-popper',
    name: 'Confetti Popper',
    componentName: 'PartyPopperSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Burst Streamers',
    description: 'Diagonally striped celebration cone with metallic rim bursting layered confetti shapes.',
    useCase: 'Success modals, onboarding completion, milestone banners',
    tags: ['party', 'confetti', 'celebrate', 'success', 'win'],
    defaultAccent: '#E11D48',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M20 100 L42 46 L76 80 Z' } },
      { tag: 'circle', attrs: { cx: 74, cy: 38, r: 24 } },
    ],
    layers: [
      // Cone body with gradient
      {
        tag: 'path',
        attrs: {
          d: 'M22 98 L44 45 L75 76 Z',
          fill: '$gradMain',
          stroke: '$ink',
          strokeWidth: 2.8,
          strokeLinejoin: 'round',
        },
      },
      // Diagonal celebration bands
      {
        tag: 'path',
        attrs: {
          d: 'M36 64 L57 85',
          stroke: '$paper',
          strokeWidth: 6,
          strokeLinecap: 'round',
        },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M29 80 L43 94',
          stroke: '$gradGold',
          strokeWidth: 5,
          strokeLinecap: 'round',
        },
      },
      // Cone open mouth rim
      {
        tag: 'ellipse',
        attrs: {
          cx: 59.5,
          cy: 60.5,
          rx: 22,
          ry: 7.5,
          transform: 'rotate(45 59.5 60.5)',
          fill: '$gradDark',
          stroke: '$ink',
          strokeWidth: 2.6,
        },
      },
      // Animated bursting confetti cluster
      {
        tag: 'g',
        anim: { name: 'dc-confetti', duration: 1.8, origin: '72px 46px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M62 47 C64 36 74 30 82 32',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 3.4,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M74 53 C82 47 92 48 99 54',
              fill: 'none',
              stroke: '$ink',
              strokeWidth: 3,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 61, cy: 28, r: 5.5, fill: '$gradGold', stroke: '$ink', strokeWidth: 2.2 },
          },
          {
            tag: 'rect',
            attrs: {
              x: 80,
              y: 22,
              width: 11,
              height: 11,
              rx: 2.5,
              transform: 'rotate(22 85.5 27.5)',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.2,
            },
          },
          {
            tag: 'polygon',
            attrs: {
              points: '92,43 102,52 88,56',
              fill: '$gradSoft',
              stroke: '$ink',
              strokeWidth: 2.2,
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 76, cy: 40, r: 3.5, fill: '$paper', stroke: '$ink', strokeWidth: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'trophy-cup',
    name: 'Studio Trophy',
    componentName: 'TrophyCupSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Float & Gleam',
    description: 'Sculpted championship chalice with metallic specular band, walnut base, and brass nameplate.',
    useCase: 'Leaderboards, top performer cards, achievement unlocks',
    tags: ['trophy', 'award', 'winner', 'rank', 'leaderboard'],
    defaultAccent: '#D97706',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M22 28 H98 V47 C98 59 87 67 77 67 C73 75 68 79 65 81 V90 H80 V102 H40 V90 H55 V81 C52 79 47 75 43 67 C33 67 22 59 22 47 Z',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 2.9, origin: '60px 60px' },
        children: [
          // Side handles
          {
            tag: 'path',
            attrs: {
              d: 'M37 33 H23 V45 C23 55 30 61 40 61',
              fill: 'none',
              stroke: '$ink',
              strokeWidth: 5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M37 33 H23 V45 C23 55 30 61 40 61',
              fill: 'none',
              stroke: '$accentLight',
              strokeWidth: 2,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M83 33 H97 V45 C97 55 90 61 80 61',
              fill: 'none',
              stroke: '$ink',
              strokeWidth: 5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M83 33 H97 V45 C97 55 90 61 80 61',
              fill: 'none',
              stroke: '$accentLight',
              strokeWidth: 2,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          // Stem & collar
          {
            tag: 'path',
            attrs: {
              d: 'M53 74 H67 L69 89 H51 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.6,
              strokeLinejoin: 'round',
            },
          },
          // Dark pedestal base
          {
            tag: 'rect',
            attrs: {
              x: 38,
              y: 88,
              width: 44,
              height: 14,
              rx: 4,
              fill: '$gradDark',
              stroke: '$ink',
              strokeWidth: 2.6,
            },
          },
          // Engraved plaque on base
          {
            tag: 'rect',
            attrs: { x: 48, y: 92.5, width: 24, height: 5, rx: 1.5, fill: '$gradGold' },
          },
          // Main cup bowl
          {
            tag: 'path',
            attrs: {
              d: 'M35 22 H85 V50 C85 66 74 77 60 77 C46 77 35 66 35 50 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Top rim lip
          {
            tag: 'rect',
            attrs: {
              x: 32,
              y: 19,
              width: 56,
              height: 7,
              rx: 3.5,
              fill: '$gradSoft',
              stroke: '$ink',
              strokeWidth: 2.4,
            },
          },
          // Vertical metallic reflection stripe on bowl
          {
            tag: 'path',
            attrs: {
              d: 'M44 30 V51 C44 58 47 64 51 68',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 3.5,
              strokeLinecap: 'round',
              strokeOpacity: 0.6,
            },
          },
          // Center star emblem
          {
            tag: 'path',
            attrs: {
              d: 'M60 36 L63.5 44.5 L72.5 45.2 L65.5 51 L67.6 60 L60 55.2 L52.4 60 L54.5 51 L47.5 45.2 L56.5 44.5 Z',
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.2,
              strokeLinejoin: 'round',
            },
            anim: { name: 'dc-twinkle', duration: 2.4, origin: '60px 49px' },
          },
        ],
      },
    ],
  },
  {
    id: 'kudos-wave',
    name: 'Kudos Clap',
    componentName: 'KudosClapSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Playful Rock',
    description: 'Circular studio badge with a sculpted contoured hand and radiating celebration sparks.',
    useCase: 'Team shoutouts, comment reactions, welcome sections',
    tags: ['wave', 'hello', 'kudos', 'hand', 'welcome', 'reaction'],
    defaultAccent: '#EA580C',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45 } },
    ],
    layers: [
      // Outer ring badge
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 45, fill: '$gradMain', stroke: '$ink', strokeWidth: 2.8 },
      },
      // Inner soft sky disc
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 37, fill: '$gradSoft', stroke: '$ink', strokeWidth: 2.2 },
      },
      {
        tag: 'g',
        anim: { name: 'dc-swing', duration: 1.7, origin: '60px 85px' },
        children: [
          // Motion echo arcs
          {
            tag: 'path',
            attrs: {
              d: 'M30 46 C28 39 31 33 36 29',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 2.8,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M85 33 C90 38 92 44 90 50',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 2.8,
              strokeLinecap: 'round',
            },
          },
          // Sculpted palm silhouette
          {
            tag: 'path',
            attrs: {
              d: 'M43 65 V43 C43 39.5 48.5 39.5 48.5 43 V54 V35 C48.5 31.5 54.5 31.5 54.5 35 V52 V32.5 C54.5 29 60.5 29 60.5 32.5 V52 V36.5 C60.5 33 66.5 33 66.5 36.5 V59 L73 51.5 C76 48.5 81 51.5 79 56.5 L72 75 C69 83 62 87 53 87 C44 87 38 80 38 71 V53 C38 49.5 43 49.5 43 53 Z',
              fill: '$gradWarm',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          // Palm crease line
          {
            tag: 'path',
            attrs: {
              d: 'M48 68 C53 64 60 65 65 69',
              fill: 'none',
              stroke: '$accentDark',
              strokeWidth: 2,
              strokeLinecap: 'round',
              strokeOpacity: 0.45,
            },
          },
        ],
      },
    ],
  },
  {
    id: 'rocket-launch',
    name: 'Launch Capsule',
    componentName: 'RocketLaunchSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Lift Hover',
    description: 'Retro-modern orbital capsule with dual-tone fuselage shading, glazed porthole, and flickering plume.',
    useCase: 'Product launches, startup hero cards, onboarding kickoffs',
    tags: ['rocket', 'launch', 'ship', 'startup', 'space'],
    defaultAccent: '#EA580C',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M60 12 C75 24 83 45 83 72 L95 85 L80 87 H40 L25 85 L37 72 C37 45 45 24 60 12 Z',
        },
      },
      { tag: 'path', attrs: { d: 'M50 86 L60 110 L70 86 Z' } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 2.2, origin: '60px 60px' },
        children: [
          // Dual-core exhaust plume
          {
            tag: 'g',
            anim: { name: 'dc-flicker', duration: 0.85, origin: '60px 85px' },
            children: [
              {
                tag: 'path',
                attrs: {
                  d: 'M49 85 L60 109 L71 85 Z',
                  fill: '$gradMain',
                  stroke: '$ink',
                  strokeWidth: 2.4,
                  strokeLinejoin: 'round',
                },
              },
              {
                tag: 'path',
                attrs: {
                  d: 'M54 85 L60 100 L66 85 Z',
                  fill: '$gradGold',
                },
              },
            ],
          },
          // Thruster nozzle
          {
            tag: 'path',
            attrs: {
              d: 'M48 80 H72 L75 88 H45 Z',
              fill: '$gradDark',
              stroke: '$ink',
              strokeWidth: 2.4,
              strokeLinejoin: 'round',
            },
          },
          // Left & right sculpted booster fins
          {
            tag: 'path',
            attrs: {
              d: 'M39 63 L24 84 L41 82 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M81 63 L96 84 L79 82 Z',
              fill: '$accentDark',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Main fuselage body
          {
            tag: 'path',
            attrs: {
              d: 'M60 13 C74 25 81 45 81 82 H39 C39 45 46 25 60 13 Z',
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Right-side fuselage contour shadow
          {
            tag: 'path',
            attrs: {
              d: 'M64 18 C74 30 79 49 79 80 H69 C70 50 67 31 64 18 Z',
              fill: '#E2E8F0',
            },
          },
          // Colored nose cone
          {
            tag: 'path',
            attrs: {
              d: 'M47 31 H73 C69 23 65 17 60 13 C55 17 51 23 47 31 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.6,
              strokeLinejoin: 'round',
            },
          },
          // Glazed porthole bezel + window
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 53, r: 12.5, fill: '$gradDark', stroke: '$ink', strokeWidth: 2.4 },
          },
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 53, r: 8.5, fill: '$gradSoft' },
          },
          {
            tag: 'path',
            attrs: { d: 'M55 49 A6 6 0 0 1 63 47', fill: 'none', stroke: '$paper', strokeWidth: 2.4, strokeLinecap: 'round' },
          },
        ],
      },
    ],
  },
  {
    id: 'thumbs-up-medal',
    name: 'Approved Pill',
    componentName: 'ApprovedPillSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Stamp Press',
    description: 'Chunky enameled studio capsule with 3D rim bevel, check pip, and crisp OK! stamp.',
    useCase: 'Form confirmations, QA sign-offs, checklist completions',
    tags: ['ok', 'approved', 'confirm', 'success', 'check', 'done'],
    defaultAccent: '#059669',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 11, y: 29, width: 98, height: 62, rx: 31 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-stamp', duration: 2.7, origin: '60px 60px' },
        children: [
          // 3D enamel bottom lip
          {
            tag: 'rect',
            attrs: { x: 12, y: 33, width: 96, height: 58, rx: 29, fill: '$accentDeep' },
          },
          // Outer pill frame
          {
            tag: 'rect',
            attrs: {
              x: 12,
              y: 28,
              width: 96,
              height: 58,
              rx: 29,
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
            },
          },
          // Inner porcelain plate
          {
            tag: 'rect',
            attrs: {
              x: 20,
              y: 36,
              width: 80,
              height: 42,
              rx: 21,
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.3,
            },
          },
          // Checkmark circle pip on left
          {
            tag: 'circle',
            attrs: { cx: 38, cy: 57, r: 10, fill: '$gradMain', stroke: '$ink', strokeWidth: 2 },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M33.5 57 L36.8 60.5 L42.8 53.8',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 2.6,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          // Crisp OK! typography
          {
            tag: 'text',
            attrs: {
              x: 71,
              y: 64.5,
              textAnchor: 'middle',
              fill: '$ink',
              fontSize: 21,
              fontWeight: 900,
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
              letterSpacing: '0.03em',
            },
            text: 'OK!',
          },
        ],
      },
    ],
  },
];

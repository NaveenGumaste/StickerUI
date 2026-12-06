import type { StickerDefinition } from '../types';

export const CELEBRATION_STICKERS: StickerDefinition[] = [
  {
    id: 'shipped-stamp',
    name: 'Shipped Stamp',
    componentName: 'ShippedStampSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Stamp Press',
    description: 'Punchy tilted coral stamp ticket with dashed frame and crisp press bounce.',
    useCase: 'Release notes, roadmap items, completed milestones',
    tags: ['shipped', 'stamp', 'launch', 'changelog', 'done', 'release'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    featuredInHero: true,
    dieCutShapes: [
      {
        tag: 'rect',
        attrs: {
          x: 10,
          y: 31,
          width: 100,
          height: 58,
          rx: 14,
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-stamp', duration: 2.7, origin: '60px 60px' },
        children: [
          {
            tag: 'rect',
            attrs: {
              x: 10,
              y: 31,
              width: 100,
              height: 58,
              rx: 14,
              fill: '$accent',
            },
          },
          {
            tag: 'rect',
            attrs: {
              x: 17,
              y: 38,
              width: 86,
              height: 44,
              rx: 9,
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 2.6,
              strokeDasharray: '6 4',
              strokeOpacity: 0.85,
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 24, cy: 60, r: 3.2, fill: '#F7C631' },
          },
          {
            tag: 'circle',
            attrs: { cx: 96, cy: 60, r: 3.2, fill: '#F7C631' },
          },
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 66,
              textAnchor: 'middle',
              fill: '#FFFFFF',
              fontSize: 16.5,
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
    description: 'Saturated royal cobalt vinyl square with a sunny lifting corner flap.',
    useCase: 'Feature callouts, navigation highlights, product drops',
    tags: ['new', 'peel', 'corner', 'release', 'feature', 'fresh'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    featuredInHero: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M17 17 H77 L103 43 V103 H17 Z' } },
    ],
    layers: [
      {
        tag: 'path',
        attrs: {
          d: 'M17 26 C17 21 21 17 26 17 H77 L103 43 V94 C103 99 99 103 94 103 H26 C21 103 17 99 17 94 Z',
          fill: '$accent',
        },
      },
      // Cast shadow under corner fold
      {
        tag: 'path',
        attrs: {
          d: 'M74 19 L72 47 L100 48 L77 17 Z',
          fill: '$accentDark',
          fillOpacity: 0.65,
        },
      },
      // Animated sunny marigold peeling flap
      {
        tag: 'path',
        attrs: {
          d: 'M77 17 V37 C77 40.3 79.7 43 83 43 H103 Z',
          fill: '#F7C631',
        },
        anim: { name: 'dc-peel', duration: 2.2, origin: '86px 34px' },
      },
      {
        tag: 'text',
        attrs: {
          x: 56,
          y: 72,
          textAnchor: 'middle',
          fill: '#FFFFFF',
          fontSize: 25,
          fontWeight: 900,
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          letterSpacing: '0.06em',
        },
        text: 'NEW',
      },
      {
        tag: 'rect',
        attrs: {
          x: 34,
          y: 81,
          width: 44,
          height: 6,
          rx: 3,
          fill: '#F7C631',
        },
      },
      {
        tag: 'circle',
        attrs: { cx: 31, cy: 33, r: 4, fill: '#FFFFFF', fillOpacity: 0.45 },
      },
    ],
  },
  {
    id: 'gold-starburst',
    name: 'Faceted Starburst',
    componentName: 'GoldStarburstSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Orbital Spin',
    description: 'Radiant golden 12-point sunburst spinning smoothly with a bright core.',
    useCase: 'Featured cards, pro highlights, editor picks',
    tags: ['star', 'burst', 'featured', 'spin', 'highlight', 'pro'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 49 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: {
          name: 'dc-spin-slow',
          duration: 14,
          origin: '60px 60px',
          easing: 'linear',
        },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M60 11 L69 28 L88 20 L86 40 L106 45 L93 60 L106 75 L86 80 L88 100 L69 92 L60 109 L51 92 L32 100 L34 80 L14 75 L27 60 L14 45 L34 40 L32 20 L51 28 Z',
              fill: '$accent',
            },
          },
        ],
      },
      // Warm tangerine inner sun ring
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 28, fill: '#FF9F1C' },
      },
      // Luminous center core
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 21, fill: '#FFF3B0' },
      },
      // Crisp twinkling four-point glint
      {
        tag: 'path',
        attrs: {
          d: 'M60 44 L64.5 55.5 L76 60 L64.5 64.5 L60 76 L55.5 64.5 L44 60 L55.5 55.5 Z',
          fill: '#FFFFFF',
        },
        anim: { name: 'dc-twinkle', duration: 2.3, origin: '60px 60px' },
      },
    ],
  },
  {
    id: 'party-popper',
    name: 'Confetti Popper',
    componentName: 'PartyPopperSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Burst Streamers',
    description: 'Festive striped party cone bursting vivid geometric confetti.',
    useCase: 'Success modals, onboarding completion, milestone banners',
    tags: ['party', 'confetti', 'celebrate', 'success', 'win'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M18 101 L42 44 L78 80 Z' } },
      {
        tag: 'g',
        anim: { name: 'dc-confetti', duration: 1.75, origin: '72px 46px' },
        children: [
          { tag: 'circle', attrs: { cx: 74, cy: 40, r: 17 } },
          {
            tag: 'path',
            attrs: {
              d: 'M61 46 C63 34 73 27 83 30',
              fill: 'none',
              strokeWidth: 5,
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M75 54 C84 48 93 49 101 56',
              fill: 'none',
              strokeWidth: 5,
            },
          },
          { tag: 'circle', attrs: { cx: 59, cy: 25, r: 6.5 } },
          {
            tag: 'rect',
            attrs: {
              x: 82,
              y: 19,
              width: 13,
              height: 13,
              rx: 3.5,
              transform: 'rotate(22 88.5 25.5)',
            },
          },
          { tag: 'polygon', attrs: { points: '94,39 106,49 91,54' } },
        ],
      },
    ],
    layers: [
      {
        tag: 'path',
        attrs: {
          d: 'M20 99 L43 45 L76 78 Z',
          fill: '$accent',
        },
      },
      // Playful diagonal stripes
      {
        tag: 'path',
        attrs: {
          d: 'M36 62 L58 84',
          stroke: '#FFFFFF',
          strokeWidth: 7.5,
          strokeLinecap: 'round',
        },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M28 79 L43 94',
          stroke: '#F7C631',
          strokeWidth: 7,
          strokeLinecap: 'round',
        },
      },
      // Cone open mouth
      {
        tag: 'ellipse',
        attrs: {
          cx: 59.5,
          cy: 61.5,
          rx: 23,
          ry: 8.5,
          transform: 'rotate(45 59.5 61.5)',
          fill: '#141414',
        },
      },
      // Bursting vivid confetti
      {
        tag: 'g',
        anim: { name: 'dc-confetti', duration: 1.75, origin: '72px 46px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M61 46 C63 34 73 27 83 30',
              fill: 'none',
              stroke: '#3B55E6',
              strokeWidth: 5,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M75 54 C84 48 93 49 101 56',
              fill: 'none',
              stroke: '#22C55E',
              strokeWidth: 5,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 59, cy: 25, r: 6.5, fill: '#F7C631' },
          },
          {
            tag: 'rect',
            attrs: {
              x: 82,
              y: 19,
              width: 13,
              height: 13,
              rx: 3.5,
              transform: 'rotate(22 88.5 25.5)',
              fill: '$accent',
            },
          },
          {
            tag: 'polygon',
            attrs: { points: '94,39 106,49 91,54', fill: '#6579F5' },
          },
          {
            tag: 'circle',
            attrs: { cx: 74, cy: 40, r: 4.5, fill: '#FF7A90' },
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
    description: 'Chunky golden chalice with crisp contrast base and sparkling star.',
    useCase: 'Leaderboards, top performer cards, achievement unlocks',
    tags: ['trophy', 'award', 'winner', 'rank', 'leaderboard'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M21 27 H99 V47 C99 60 88 68 77 68 C73 76 68 80 66 82 V90 H82 V103 H38 V90 H54 V82 C52 80 47 76 43 68 C32 68 21 60 21 47 Z',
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
              d: 'M37 32 H23 V45 C23 56 30 62 41 62',
              fill: 'none',
              stroke: '#FF9F1C',
              strokeWidth: 7.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M83 32 H97 V45 C97 56 90 62 79 62',
              fill: 'none',
              stroke: '#FF9F1C',
              strokeWidth: 7.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          // Stem
          {
            tag: 'rect',
            attrs: { x: 52, y: 73, width: 16, height: 18, rx: 4, fill: '#FF9F1C' },
          },
          // Bold dark pedestal
          {
            tag: 'rect',
            attrs: { x: 37, y: 88, width: 46, height: 15, rx: 6, fill: '#141414' },
          },
          {
            tag: 'rect',
            attrs: { x: 48, y: 93, width: 24, height: 5, rx: 2.5, fill: '$accent' },
          },
          // Main golden chalice bowl
          {
            tag: 'path',
            attrs: {
              d: 'M34 22 H86 V50 C86 67 74 78 60 78 C46 78 34 67 34 50 Z',
              fill: '$accent',
            },
          },
          // Flat right-side shade plane
          {
            tag: 'path',
            attrs: {
              d: 'M62 22 H86 V50 C86 66 75 77 62 78 Z',
              fill: '#FF9F1C',
              fillOpacity: 0.42,
            },
          },
          // Top lip bar
          {
            tag: 'rect',
            attrs: { x: 31, y: 18, width: 58, height: 8, rx: 4, fill: '#FFE46B' },
          },
          // Crisp highlight stroke
          {
            tag: 'path',
            attrs: {
              d: 'M43 32 V50 C43 57 46 63 50 67',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 4.5,
              strokeLinecap: 'round',
              strokeOpacity: 0.72,
            },
          },
          // Sparkling center star
          {
            tag: 'path',
            attrs: {
              d: 'M60 36 L63.8 45 L73 45.8 L65.8 51.8 L68 61 L60 56 L52 61 L54.2 51.8 L47 45.8 L56.2 45 Z',
              fill: '#FFFFFF',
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
    description: 'Cheerful waving hand decal framed by vibrant coral and spark ticks.',
    useCase: 'Team shoutouts, comment reactions, welcome sections',
    tags: ['wave', 'hello', 'kudos', 'hand', 'welcome', 'reaction'],
    defaultAccent: '#FF6B4A',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 45 } },
    ],
    layers: [
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 45, fill: '$accent' },
      },
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 37, fill: '#FFF5EB' },
      },
      {
        tag: 'g',
        anim: { name: 'dc-swing', duration: 1.7, origin: '60px 85px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M29 46 C27 38 30 32 36 28',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 4.2,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M85 31 C91 36 93 43 90 50',
              fill: 'none',
              stroke: '#3B55E6',
              strokeWidth: 4.2,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M43 65 V42 C43 38.5 49 38.5 49 42 V54 V34 C49 30.5 55 30.5 55 34 V52 V31.5 C55 28 61 28 61 31.5 V52 V36 C61 32.5 67 32.5 67 36 V59 L73.5 51.5 C76.5 48.5 82 51.5 80 57 L73 75 C70 83 62 88 53 88 C43 88 37 80 37 71 V53 C37 49.5 43 49.5 43 53 Z',
              fill: '#F7C631',
            },
          },
          // Expressive warm cheek/palm crease
          {
            tag: 'path',
            attrs: {
              d: 'M48 68 C53 64 60 65 65 69',
              fill: 'none',
              stroke: '#EA580C',
              strokeWidth: 3.2,
              strokeLinecap: 'round',
              strokeOpacity: 0.55,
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
    description: 'Bold illustrated retro rocket with coral nose cone, sky porthole, and vibrant plume.',
    useCase: 'Product launches, startup hero cards, onboarding kickoffs',
    tags: ['rocket', 'launch', 'ship', 'startup', 'space'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M60 11 C75 23 84 44 84 72 L96 86 L80 88 H40 L24 86 L36 72 C36 44 45 23 60 11 Z',
        },
      },
      {
        tag: 'path',
        attrs: { d: 'M48 84 L60 110 L72 84 Z' },
        anim: { name: 'dc-flicker', duration: 0.85, origin: '60px 85px' },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 2.2, origin: '60px 60px' },
        children: [
          // Flickering bright plume
          {
            tag: 'g',
            anim: { name: 'dc-flicker', duration: 0.85, origin: '60px 85px' },
            children: [
              {
                tag: 'path',
                attrs: { d: 'M48 84 L60 110 L72 84 Z', fill: '$accent' },
              },
              {
                tag: 'path',
                attrs: { d: 'M53 84 L60 101 L67 84 Z', fill: '#F7C631' },
              },
            ],
          },
          // Thruster collar
          {
            tag: 'path',
            attrs: { d: 'M47 79 H73 L76 88 H44 Z', fill: '#141414' },
          },
          // Swept side fins
          {
            tag: 'path',
            attrs: { d: 'M39 62 L23 85 L42 82 Z', fill: '$accent' },
          },
          {
            tag: 'path',
            attrs: { d: 'M81 62 L97 85 L78 82 Z', fill: '$accentDark' },
          },
          // Pure white fuselage
          {
            tag: 'path',
            attrs: {
              d: 'M60 12 C75 24 82 44 82 81 H38 C38 44 45 24 60 12 Z',
              fill: '#FFFFFF',
            },
          },
          // Clean soft sky-blue right fuselage shadow
          {
            tag: 'path',
            attrs: {
              d: 'M64 17 C75 30 81 49 81 81 H69 C70 50 67 31 64 17 Z',
              fill: '#DBEAFE',
            },
          },
          // Bold coral nose cone
          {
            tag: 'path',
            attrs: {
              d: 'M45 33 H75 C70 23 65 16 60 12 C55 16 50 23 45 33 Z',
              fill: '$accent',
            },
          },
          // Porthole window
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 54, r: 13.5, fill: '#141414' },
          },
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 54, r: 9.2, fill: '#38BDF8' },
          },
          {
            tag: 'circle',
            attrs: { cx: 56.8, cy: 50.8, r: 3.2, fill: '#FFFFFF' },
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
    description: 'Saturated emerald studio capsule with crisp check badge and OK! type.',
    useCase: 'Form confirmations, QA sign-offs, checklist completions',
    tags: ['ok', 'approved', 'confirm', 'success', 'check', 'done'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 11, y: 31, width: 98, height: 58, rx: 29 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-stamp', duration: 2.7, origin: '60px 60px' },
        children: [
          {
            tag: 'rect',
            attrs: { x: 11, y: 31, width: 98, height: 58, rx: 29, fill: '$accent' },
          },
          {
            tag: 'circle',
            attrs: { cx: 38, cy: 60, r: 15, fill: '#FFFFFF' },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M31 60.5 L36 65.5 L45.5 55',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 4.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'text',
            attrs: {
              x: 78,
              y: 68,
              textAnchor: 'middle',
              fill: '#FFFFFF',
              fontSize: 23,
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

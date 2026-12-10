import type { StickerDefinition } from '../types';

export const DROP_V16_ANIMATED_STICKERS: StickerDefinition[] = [
  // 1. Celebration & Feedback — Balloon Pop
  {
    id: 'celebration-balloon',
    name: 'Balloon Pop',
    componentName: 'CelebrationBalloonSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Helium Float',
    description:
      'Glossy vinyl celebration balloon with bright curved highlight, tied neck knot, and drifting string.',
    useCase: 'Milestone banners, birthday greetings, product launch celebrations',
    tags: ['balloon', 'party', 'celebrate', 'launch', 'float', 'birthday'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'ellipse', attrs: { cx: 60, cy: 48, rx: 32, ry: 36 } },
      { tag: 'polygon', attrs: { points: '54,82 66,82 63,91 57,91' } },
      {
        tag: 'path',
        attrs: {
          d: 'M60 90 C66 96 54 102 61 108',
          fill: 'none',
          strokeWidth: 4,
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 2.8, origin: '60px 60px' },
        children: [
          // Curled ribbon tail
          {
            tag: 'path',
            attrs: {
              d: 'M60 89 C67 95 53 101 61 108',
              fill: 'none',
              stroke: '#141414',
              strokeWidth: 3.6,
              strokeLinecap: 'round',
            },
          },
          // Tied balloon knot
          {
            tag: 'polygon',
            attrs: {
              points: '55,81 65,81 68,89 52,89',
              fill: '$accentDark',
            },
          },
          // Balloon body
          {
            tag: 'ellipse',
            attrs: { cx: 60, cy: 48, rx: 32, ry: 36, fill: '$accent' },
          },
          // Lower subtle depth crescent
          {
            tag: 'path',
            attrs: {
              d: 'M34 62 C41 77 79 77 86 62 C82 76 72 84 60 84 C48 84 38 76 34 62 Z',
              fill: '$accentDark',
              fillOpacity: 0.45,
            },
          },
          // Specular glossy highlight arc
          {
            tag: 'path',
            attrs: {
              d: 'M42 36 C43 26 50 21 57 20',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 5.5,
              strokeLinecap: 'round',
              strokeOpacity: 0.85,
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 40, cy: 46, r: 3, fill: '#FFFFFF', fillOpacity: 0.8 },
          },
          // Tiny festive sparkle beside balloon
          {
            tag: 'path',
            attrs: {
              d: 'M95 24 L97.5 30 L103.5 32.5 L97.5 35 L95 41 L92.5 35 L86.5 32.5 L92.5 30 Z',
              fill: '#F7C631',
            },
            anim: { name: 'dc-twinkle', duration: 2.1, origin: '95px 32.5px' },
          },
        ],
      },
    ],
  },

  // 2. Celebration & Feedback — Disco Mirror Ball
  {
    id: 'disco-ball',
    name: 'Disco Mirror Ball',
    componentName: 'DiscoBallSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Prism Twinkle',
    description:
      'Faceted mirror ball hanging from a chrome loop with mosaic reflections and twinkling stars.',
    useCase: 'Event invites, music apps, weekend launches, community parties',
    tags: ['disco', 'party', 'music', 'mirror', 'sparkle', 'foil', 'club'],
    defaultAccent: '#6579F5',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 54, y: 12, width: 12, height: 14, rx: 4 } },
      { tag: 'circle', attrs: { cx: 60, cy: 64, r: 38 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.2, origin: '60px 60px' },
        children: [
          // Hanging stem & collar
          {
            tag: 'rect',
            attrs: { x: 57.5, y: 12, width: 5, height: 12, rx: 2.5, fill: '#141414' },
          },
          {
            tag: 'rect',
            attrs: { x: 51, y: 22, width: 18, height: 7, rx: 3.5, fill: '#141414' },
          },
          // Outer sphere base
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 64, r: 38, fill: '#141414' },
          },
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 64, r: 34, fill: '$accentSoft' },
          },
          // Facet tile mosaic blocks
          { tag: 'rect', attrs: { x: 35, y: 39, width: 12, height: 11, rx: 2, fill: '$accent' } },
          { tag: 'rect', attrs: { x: 50, y: 36, width: 13, height: 12, rx: 2, fill: '#FFFFFF' } },
          { tag: 'rect', attrs: { x: 66, y: 39, width: 13, height: 11, rx: 2, fill: '$accentLight' } },
          { tag: 'rect', attrs: { x: 29, y: 53, width: 13, height: 12, rx: 2, fill: '#FFFFFF' } },
          { tag: 'rect', attrs: { x: 45, y: 52, width: 14, height: 13, rx: 2, fill: '$accentLight' } },
          { tag: 'rect', attrs: { x: 62, y: 52, width: 14, height: 13, rx: 2, fill: '$accent' } },
          { tag: 'rect', attrs: { x: 79, y: 53, width: 12, height: 12, rx: 2, fill: '#F7C631' } },
          { tag: 'rect', attrs: { x: 32, y: 68, width: 13, height: 12, rx: 2, fill: '$accentDark' } },
          { tag: 'rect', attrs: { x: 48, y: 68, width: 14, height: 12, rx: 2, fill: '$accent' } },
          { tag: 'rect', attrs: { x: 65, y: 68, width: 14, height: 12, rx: 2, fill: '#FFFFFF' } },
          { tag: 'rect', attrs: { x: 43, y: 83, width: 15, height: 10, rx: 2, fill: '$accentLight' } },
          { tag: 'rect', attrs: { x: 61, y: 83, width: 15, height: 10, rx: 2, fill: '$accentDark' } },
          // Crisp meridian & latitude grid overlay
          {
            tag: 'circle',
            attrs: {
              cx: 60,
              cy: 64,
              r: 34,
              fill: 'none',
              stroke: '#141414',
              strokeWidth: 3.5,
            },
          },
          {
            tag: 'ellipse',
            attrs: {
              cx: 60,
              cy: 64,
              rx: 18,
              ry: 34,
              fill: 'none',
              stroke: '#141414',
              strokeWidth: 2.2,
            },
          },
          {
            tag: 'line',
            attrs: { x1: 27, y1: 64, x2: 93, y2: 64, stroke: '#141414', strokeWidth: 2.2 },
          },
          {
            tag: 'line',
            attrs: { x1: 31, y1: 50, x2: 89, y2: 50, stroke: '#141414', strokeWidth: 2 },
          },
          {
            tag: 'line',
            attrs: { x1: 31, y1: 78, x2: 89, y2: 78, stroke: '#141414', strokeWidth: 2 },
          },
          // Twinkling mirror glints
          {
            tag: 'path',
            attrs: {
              d: 'M26 30 L29 37 L36 40 L29 43 L26 50 L23 43 L16 40 L23 37 Z',
              fill: '#F7C631',
            },
            anim: { name: 'dc-twinkle', duration: 1.9, origin: '26px 40px' },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M95 76 L97.5 82 L103.5 84.5 L97.5 87 L95 93 L92.5 87 L86.5 84.5 L92.5 82 Z',
              fill: '#FFFFFF',
            },
            anim: { name: 'dc-twinkle', duration: 2.3, delay: 0.6, origin: '95px 84.5px' },
          },
        ],
      },
    ],
  },

  // 3. Celebration & Feedback — Golden Ticket
  {
    id: 'golden-ticket',
    name: 'Golden Ticket',
    componentName: 'GoldenTicketSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'VIP Stamp',
    description:
      'Notched prism-foil admission ticket with perforated stub, star seal, and bold VIP lettering.',
    useCase: 'Early-access invites, waitlist passes, premium membership unlocks',
    tags: ['ticket', 'vip', 'invite', 'pass', 'gold', 'reward', 'foil'],
    defaultAccent: '#F7C631',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M18 36 H102 V50 A9 9 0 0 0 102 68 V84 H18 V68 A9 9 0 0 0 18 50 Z',
          transform: 'rotate(-8 60 60)',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-stamp', duration: 2.9, origin: '60px 60px' },
        children: [
          {
            tag: 'g',
            attrs: { transform: 'rotate(-8 60 60)' },
            children: [
              // Notched ticket base
              {
                tag: 'path',
                attrs: {
                  d: 'M18 35 H102 V50 A10 10 0 0 0 102 70 V85 H18 V70 A10 10 0 0 0 18 50 Z',
                  fill: '$accent',
                },
              },
              // Inner framing border
              {
                tag: 'rect',
                attrs: {
                  x: 25,
                  y: 41,
                  width: 70,
                  height: 38,
                  rx: 5,
                  fill: 'none',
                  stroke: '#141414',
                  strokeWidth: 2.6,
                },
              },
              // Perforation tear line
              {
                tag: 'line',
                attrs: {
                  x1: 74,
                  y1: 42,
                  x2: 74,
                  y2: 78,
                  stroke: '#141414',
                  strokeWidth: 2.2,
                  strokeDasharray: '4 4',
                },
              },
              // Left star badge
              {
                tag: 'polygon',
                attrs: {
                  points: '84.5,51 87,56.5 93,57 88.5,61 89.8,67 84.5,63.8 79.2,67 80.5,61 76,57 82,56.5',
                  fill: '#141414',
                },
              },
              // VIP typography
              {
                tag: 'text',
                attrs: {
                  x: 49,
                  y: 65,
                  textAnchor: 'middle',
                  fill: '#141414',
                  fontSize: 21,
                  fontWeight: 900,
                  fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                  letterSpacing: '0.08em',
                },
                text: 'VIP',
              },
              // Crisp white top sheen stripe
              {
                tag: 'rect',
                attrs: {
                  x: 31,
                  y: 45,
                  width: 36,
                  height: 3.5,
                  rx: 1.75,
                  fill: '#FFFFFF',
                  fillOpacity: 0.65,
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // 4. UI & Navigation — Toggle Switch
  {
    id: 'toggle-switch',
    name: 'Toggle Switch',
    componentName: 'ToggleSwitchSticker',
    category: 'UI & Navigation',
    motionLabel: 'Active Gleam',
    description:
      'Tactile pill switch locked in the active ON state with crisp check indicator and glowing thumb.',
    useCase: 'Feature flags, preference cards, onboarding checklists, dark-mode callouts',
    tags: ['toggle', 'switch', 'on', 'settings', 'control', 'ui', 'active'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 14, y: 34, width: 92, height: 52, rx: 26 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.4, origin: '60px 60px' },
        children: [
          // Dark outer housing
          {
            tag: 'rect',
            attrs: { x: 14, y: 34, width: 92, height: 52, rx: 26, fill: '#141414' },
          },
          // Active accent track
          {
            tag: 'rect',
            attrs: { x: 19, y: 39, width: 82, height: 42, rx: 21, fill: '$accent' },
          },
          // ON indicator line on left
          {
            tag: 'rect',
            attrs: {
              x: 35,
              y: 51,
              width: 5,
              height: 18,
              rx: 2.5,
              fill: '#FFFFFF',
            },
          },
          // Sliding tactile thumb with subtle gleam motion
          {
            tag: 'g',
            anim: { name: 'dc-gleam', duration: 2.6, origin: '78px 60px' },
            children: [
              { tag: 'circle', attrs: { cx: 79, cy: 60, r: 16, fill: '#FFFFFF' } },
              {
                tag: 'path',
                attrs: {
                  d: 'M72 60 L77 65 L86 55',
                  fill: 'none',
                  stroke: '#141414',
                  strokeWidth: 3.6,
                  strokeLinecap: 'round',
                  strokeLinejoin: 'round',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // 5. UI & Navigation — Magic Wand
  {
    id: 'magic-wand',
    name: 'Magic Wand',
    componentName: 'MagicWandSticker',
    category: 'UI & Navigation',
    motionLabel: 'Sparkle Cast',
    description:
      'Sleek jet-and-ivory studio wand radiating three faceted prism sparkles for smart actions.',
    useCase: 'Auto-generate buttons, AI workflows, quick-fix actions, creative tools',
    tags: ['magic', 'wand', 'ai', 'sparkle', 'auto', 'smart', 'create'],
    defaultAccent: '#6579F5',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'rect',
        attrs: {
          x: 20,
          y: 54,
          width: 78,
          height: 16,
          rx: 8,
          transform: 'rotate(-45 58 62)',
        },
      },
      { tag: 'circle', attrs: { cx: 82, cy: 36, r: 22 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.0, origin: '58px 62px' },
        children: [
          // Wand shaft
          {
            tag: 'rect',
            attrs: {
              x: 20,
              y: 55,
              width: 74,
              height: 14,
              rx: 7,
              transform: 'rotate(-45 58 62)',
              fill: '#141414',
            },
          },
          // White tipped wand head
          {
            tag: 'rect',
            attrs: {
              x: 68,
              y: 55,
              width: 26,
              height: 14,
              rx: 6,
              transform: 'rotate(-45 58 62)',
              fill: '#FFFFFF',
            },
          },
          // Accent collar ring
          {
            tag: 'rect',
            attrs: {
              x: 63,
              y: 54,
              width: 7,
              height: 16,
              rx: 2,
              transform: 'rotate(-45 58 62)',
              fill: '$accent',
            },
          },
          // Large main sparkle star
          {
            tag: 'path',
            attrs: {
              d: 'M86 15 L90.5 27.5 L103 32 L90.5 36.5 L86 49 L81.5 36.5 L69 32 L81.5 27.5 Z',
              fill: '#F7C631',
            },
            anim: { name: 'dc-twinkle', duration: 1.9, origin: '86px 32px' },
          },
          // Secondary accent sparkle
          {
            tag: 'path',
            attrs: {
              d: 'M55 18 L57.5 24.5 L64 27 L57.5 29.5 L55 36 L52.5 29.5 L46 27 L52.5 24.5 Z',
              fill: '$accent',
            },
            anim: { name: 'dc-twinkle', duration: 2.3, delay: 0.5, origin: '55px 27px' },
          },
          // Small rose sparkle dot
          {
            tag: 'circle',
            attrs: { cx: 94, cy: 56, r: 4.5, fill: '#FF6B8A' },
            anim: { name: 'dc-twinkle', duration: 2.1, delay: 0.9, origin: '94px 56px' },
          },
        ],
      },
    ],
  },

  // 6. UI & Navigation — Megaphone Shout
  {
    id: 'megaphone-shout',
    name: 'Megaphone Shout',
    componentName: 'MegaphoneShoutSticker',
    category: 'UI & Navigation',
    motionLabel: 'Broadcast Wave',
    description:
      'Tilted studio bullhorn broadcasting crisp announcement rays for changelogs and promos.',
    useCase: 'Announcement banners, changelog headers, marketing callouts, alerts',
    tags: ['megaphone', 'announce', 'news', 'shout', 'changelog', 'broadcast'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '22,52 78,24 84,84 26,74' } },
      { tag: 'rect', attrs: { x: 26, y: 66, width: 16, height: 32, rx: 6, transform: 'rotate(-10 34 82)' } },
      { tag: 'circle', attrs: { cx: 94, cy: 52, r: 14 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-swing', duration: 2.5, origin: '42px 70px' },
        children: [
          // Handle grip
          {
            tag: 'rect',
            attrs: {
              x: 28,
              y: 64,
              width: 14,
              height: 33,
              rx: 6,
              transform: 'rotate(-12 35 80)',
              fill: '#141414',
            },
          },
          // Rear cap
          {
            tag: 'rect',
            attrs: {
              x: 18,
              y: 49,
              width: 18,
              height: 24,
              rx: 8,
              transform: 'rotate(-10 27 61)',
              fill: '#141414',
            },
          },
          // Main horn cone
          {
            tag: 'path',
            attrs: {
              d: 'M30 50 L74 26 C77 24.5 80 26.5 80.5 30 L85 78 C85.5 81.5 82 84 78.5 82.8 L32 71 Z',
              fill: '$accent',
            },
          },
          // Horn rim ring
          {
            tag: 'ellipse',
            attrs: {
              cx: 80,
              cy: 54,
              rx: 8,
              ry: 28,
              transform: 'rotate(-8 80 54)',
              fill: '#FFFFFF',
              stroke: '#141414',
              strokeWidth: 4,
            },
          },
          // Center speaker cone
          {
            tag: 'ellipse',
            attrs: {
              cx: 79,
              cy: 54,
              rx: 3.5,
              ry: 11,
              transform: 'rotate(-8 79 54)',
              fill: '#141414',
            },
          },
          // Animated broadcast rays
          {
            tag: 'g',
            anim: { name: 'dc-flicker', duration: 1.5, origin: '95px 52px' },
            children: [
              {
                tag: 'line',
                attrs: {
                  x1: 93,
                  y1: 38,
                  x2: 104,
                  y2: 31,
                  stroke: '#F7C631',
                  strokeWidth: 5,
                  strokeLinecap: 'round',
                },
              },
              {
                tag: 'line',
                attrs: {
                  x1: 95,
                  y1: 52,
                  x2: 108,
                  y2: 50,
                  stroke: '#141414',
                  strokeWidth: 5,
                  strokeLinecap: 'round',
                },
              },
              {
                tag: 'line',
                attrs: {
                  x1: 94,
                  y1: 66,
                  x2: 105,
                  y2: 71,
                  stroke: '#F7C631',
                  strokeWidth: 5,
                  strokeLinecap: 'round',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // 7. Dashboard & Status — Radar Ping
  {
    id: 'radar-ping',
    name: 'Radar Ping',
    componentName: 'RadarPingSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Sonar Sweep',
    description:
      'Dark circular radar display with concentric range rings, sweeping sonar beam, and pulsing target dot.',
    useCase: 'Monitoring dashboards, uptime status pages, network discovery, security tools',
    tags: ['radar', 'scan', 'live', 'monitor', 'telemetry', 'sonar', 'status'],
    defaultAccent: '#22C55E',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44 } },
    ],
    layers: [
      // Dark radar bezel & glass
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 37, fill: '#0B1318' } },
      // Concentric range rings
      {
        tag: 'circle',
        attrs: {
          cx: 60,
          cy: 60,
          r: 28,
          fill: 'none',
          stroke: '$accent',
          strokeWidth: 1.8,
          strokeOpacity: 0.35,
        },
      },
      {
        tag: 'circle',
        attrs: {
          cx: 60,
          cy: 60,
          r: 15,
          fill: 'none',
          stroke: '$accent',
          strokeWidth: 1.8,
          strokeOpacity: 0.45,
        },
      },
      // Crosshair axes
      {
        tag: 'line',
        attrs: {
          x1: 24,
          y1: 60,
          x2: 96,
          y2: 60,
          stroke: '$accent',
          strokeWidth: 1.4,
          strokeOpacity: 0.28,
        },
      },
      {
        tag: 'line',
        attrs: {
          x1: 60,
          y1: 24,
          x2: 60,
          y2: 96,
          stroke: '$accent',
          strokeWidth: 1.4,
          strokeOpacity: 0.28,
        },
      },
      // Rotating sonar wedge beam
      {
        tag: 'g',
        anim: {
          name: 'dc-spin-slow',
          duration: 4.5,
          origin: '60px 60px',
          easing: 'linear',
        },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M60 60 L60 23 A37 37 0 0 1 92 42 Z',
              fill: '$accent',
              fillOpacity: 0.32,
            },
          },
          {
            tag: 'line',
            attrs: {
              x1: 60,
              y1: 60,
              x2: 60,
              y2: 24,
              stroke: '$accentLight',
              strokeWidth: 3,
              strokeLinecap: 'round',
            },
          },
        ],
      },
      // Pulsing target ping
      {
        tag: 'circle',
        attrs: {
          cx: 76,
          cy: 45,
          r: 7,
          fill: 'none',
          stroke: '$accent',
          strokeWidth: 2.5,
        },
        anim: { name: 'dc-ring-pulse', duration: 2.1, origin: '76px 45px' },
      },
      { tag: 'circle', attrs: { cx: 76, cy: 45, r: 4, fill: '#FFFFFF' } },
      // Center hub
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 4.5, fill: '$accent' } },
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 2, fill: '#FFFFFF' } },
    ],
  },

  // 8. Dashboard & Status — Health Pulse
  {
    id: 'health-pulse',
    name: 'Health Pulse',
    componentName: 'HealthPulseSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Vital Beat',
    description:
      'High-contrast rounded monitor badge featuring a rhythmic heartbeat pulse wave.',
    useCase: 'System health checks, fitness apps, server vitality status, analytics',
    tags: ['health', 'pulse', 'ecg', 'heartbeat', 'vitals', 'uptime', 'status'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 16, y: 24, width: 88, height: 72, rx: 20 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-heartbeat', duration: 2.1, origin: '60px 60px' },
        children: [
          {
            tag: 'rect',
            attrs: { x: 16, y: 24, width: 88, height: 72, rx: 20, fill: '#141414' },
          },
          {
            tag: 'rect',
            attrs: { x: 23, y: 31, width: 74, height: 58, rx: 14, fill: '$accent' },
          },
          // Inner monitor grid hint
          {
            tag: 'line',
            attrs: {
              x1: 28,
              y1: 62,
              x2: 92,
              y2: 62,
              stroke: '#FFFFFF',
              strokeWidth: 1.5,
              strokeOpacity: 0.28,
            },
          },
          // Crisp ECG waveform
          {
            tag: 'polyline',
            attrs: {
              points: '29,62 43,62 50,43 59,78 68,51 74,62 91,62',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 5.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          // Live indicator dot top right
          {
            tag: 'circle',
            attrs: { cx: 85, cy: 42, r: 4, fill: '#F7C631' },
          },
        ],
      },
    ],
  },

  // 9. Dashboard & Status — Milestone Flag
  {
    id: 'milestone-flag',
    name: 'Milestone Flag',
    componentName: 'MilestoneFlagSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Summit Wave',
    description:
      'Bold cobalt pennant flag planted atop a sunny crest mound for roadmap goals and checkpoints.',
    useCase: 'Roadmaps, OKR trackers, project milestones, onboarding completion',
    tags: ['flag', 'milestone', 'goal', 'roadmap', 'checkpoint', 'summit'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 34, y: 18, width: 10, height: 76, rx: 5 } },
      { tag: 'polygon', attrs: { points: '38,20 96,36 38,58' } },
      { tag: 'path', attrs: { d: 'M18 100 C24 80 56 80 62 100 Z' } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.1, origin: '42px 86px' },
        children: [
          // Fluttering pennant flag
          {
            tag: 'path',
            attrs: {
              d: 'M41 21 L95 36 C98 37 98 41 95 42 L41 59 Z',
              fill: '$accent',
            },
            anim: { name: 'dc-flicker', duration: 2.2, origin: '41px 40px' },
          },
          // White stripe detail on pennant
          {
            tag: 'path',
            attrs: {
              d: 'M48 33 L73 40 L48 47 Z',
              fill: '#FFFFFF',
              fillOpacity: 0.9,
            },
            anim: { name: 'dc-flicker', duration: 2.2, origin: '41px 40px' },
          },
          // Flagpole
          {
            tag: 'rect',
            attrs: { x: 35, y: 18, width: 8, height: 74, rx: 4, fill: '#141414' },
          },
          // Finial ball
          { tag: 'circle', attrs: { cx: 39, cy: 18, r: 5.5, fill: '#F7C631' } },
          // Summit mound base
          {
            tag: 'path',
            attrs: {
              d: 'M18 100 C22 81 58 81 64 100 Z',
              fill: '#22C55E',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M24 100 C28 89 49 89 54 100 Z',
              fill: '#141414',
              fillOpacity: 0.14,
            },
          },
        ],
      },
    ],
  },

  // 10. Characters & Mascots — Octo Buddy
  {
    id: 'octo-buddy',
    name: 'Octo Buddy',
    componentName: 'OctoBuddySticker',
    category: 'Characters & Mascots',
    motionLabel: 'Ocean Bob',
    description:
      'Cheerful glossy vinyl octopus with curled tentacles, bright eyes, and rosy cheek blushes.',
    useCase: 'Friendly 404 pages, developer profiles, playful onboarding, empty states',
    tags: ['octopus', 'mascot', 'cute', 'sea', 'character', 'buddy', 'pet'],
    defaultAccent: '#FF6B8A',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 50, r: 33 } },
      { tag: 'rect', attrs: { x: 20, y: 66, width: 80, height: 32, rx: 16 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 2.9, origin: '60px 60px' },
        children: [
          // Curled tentacles
          {
            tag: 'path',
            attrs: {
              d: 'M34 72 C24 76 19 86 26 93 C31 97 39 92 38 85',
              fill: 'none',
              stroke: '$accentDark',
              strokeWidth: 11,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M86 72 C96 76 101 86 94 93 C89 97 81 92 82 85',
              fill: 'none',
              stroke: '$accentDark',
              strokeWidth: 11,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M48 76 C46 88 42 96 48 98',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 11,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M72 76 C74 88 78 96 72 98',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 11,
              strokeLinecap: 'round',
            },
          },
          // Plump dome head
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 51, r: 33, fill: '$accent' },
          },
          // Head glossy highlight spots
          {
            tag: 'ellipse',
            attrs: {
              cx: 45,
              cy: 32,
              rx: 7,
              ry: 4,
              transform: 'rotate(-28 45 32)',
              fill: '#FFFFFF',
              fillOpacity: 0.55,
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 74, cy: 33, r: 3, fill: '$accentLight', fillOpacity: 0.8 },
          },
          // Expressive eyes
          { tag: 'circle', attrs: { cx: 47, cy: 54, r: 5.5, fill: '#141414' } },
          { tag: 'circle', attrs: { cx: 73, cy: 54, r: 5.5, fill: '#141414' } },
          { tag: 'circle', attrs: { cx: 45.2, cy: 52, r: 2, fill: '#FFFFFF' } },
          { tag: 'circle', attrs: { cx: 71.2, cy: 52, r: 2, fill: '#FFFFFF' } },
          // Rosy cheeks
          {
            tag: 'ellipse',
            attrs: { cx: 36, cy: 61, rx: 5, ry: 3.2, fill: '#F7C631', fillOpacity: 0.72 },
          },
          {
            tag: 'ellipse',
            attrs: { cx: 84, cy: 61, rx: 5, ry: 3.2, fill: '#F7C631', fillOpacity: 0.72 },
          },
          // Happy tiny mouth
          {
            tag: 'path',
            attrs: {
              d: 'M55 62 Q60 68 65 62',
              fill: 'none',
              stroke: '#141414',
              strokeWidth: 3.2,
              strokeLinecap: 'round',
            },
          },
        ],
      },
    ],
  },

  // 11. Characters & Mascots — Cozy Owl
  {
    id: 'cozy-owl',
    name: 'Cozy Owl',
    componentName: 'CozyOwlSticker',
    category: 'Characters & Mascots',
    motionLabel: 'Curious Tilt',
    description:
      'Night-shift studio owl wearing oversized round specs with feathered cream belly and sunny beak.',
    useCase: 'Documentation guides, learning hubs, night-owl badges, reading clubs',
    tags: ['owl', 'bird', 'mascot', 'wise', 'glasses', 'study', 'night'],
    defaultAccent: '#6579F5',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '30,36 28,18 46,28' } },
      { tag: 'polygon', attrs: { points: '90,36 92,18 74,28' } },
      { tag: 'rect', attrs: { x: 24, y: 24, width: 72, height: 76, rx: 34 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.3, origin: '60px 64px' },
        children: [
          // Ear tufts
          { tag: 'polygon', attrs: { points: '29,39 27,18 48,28', fill: '$accentDark' } },
          { tag: 'polygon', attrs: { points: '91,39 93,18 72,28', fill: '$accentDark' } },
          // Little golden feet
          { tag: 'rect', attrs: { x: 42, y: 92, width: 12, height: 9, rx: 4.5, fill: '#F7C631' } },
          { tag: 'rect', attrs: { x: 66, y: 92, width: 12, height: 9, rx: 4.5, fill: '#F7C631' } },
          // Plump body
          { tag: 'rect', attrs: { x: 24, y: 24, width: 72, height: 73, rx: 34, fill: '$accent' } },
          // Tucked side wings
          {
            tag: 'ellipse',
            attrs: { cx: 27, cy: 66, rx: 8, ry: 18, transform: 'rotate(8 27 66)', fill: '$accentDark' },
          },
          {
            tag: 'ellipse',
            attrs: { cx: 93, cy: 66, rx: 8, ry: 18, transform: 'rotate(-8 93 66)', fill: '$accentDark' },
          },
          // Cream belly patch
          { tag: 'ellipse', attrs: { cx: 60, cy: 77, rx: 21, ry: 17, fill: '#FFFDF7' } },
          // Scallop belly feathers
          {
            tag: 'path',
            attrs: {
              d: 'M49 74 Q53 78 57 74 M63 74 Q67 78 71 74 M56 82 Q60 86 64 82',
              fill: 'none',
              stroke: '$accentMid',
              strokeWidth: 2.6,
              strokeLinecap: 'round',
            },
          },
          // Large round eye discs & dark glasses frames
          {
            tag: 'circle',
            attrs: {
              cx: 46,
              cy: 49,
              r: 13.5,
              fill: '#FFFFFF',
              stroke: '#141414',
              strokeWidth: 3.6,
            },
          },
          {
            tag: 'circle',
            attrs: {
              cx: 74,
              cy: 49,
              r: 13.5,
              fill: '#FFFFFF',
              stroke: '#141414',
              strokeWidth: 3.6,
            },
          },
          {
            tag: 'line',
            attrs: { x1: 59, y1: 49, x2: 61, y2: 49, stroke: '#141414', strokeWidth: 3.6 },
          },
          // Pupils with sparkle
          { tag: 'circle', attrs: { cx: 47, cy: 49, r: 5.5, fill: '#141414' } },
          { tag: 'circle', attrs: { cx: 73, cy: 49, r: 5.5, fill: '#141414' } },
          { tag: 'circle', attrs: { cx: 45, cy: 47, r: 2, fill: '#FFFFFF' } },
          { tag: 'circle', attrs: { cx: 71, cy: 47, r: 2, fill: '#FFFFFF' } },
          // Diamond sunny beak
          {
            tag: 'polygon',
            attrs: { points: '60,54 66,61 60,67 54,61', fill: '#F7C631' },
          },
        ],
      },
    ],
  },

  // 12. Food & Lifestyle — Moka Pot
  {
    id: 'moka-pot',
    name: 'Moka Pot',
    componentName: 'MokaPotSticker',
    category: 'Food & Lifestyle',
    motionLabel: 'Fresh Brew Steam',
    description:
      'Iconic faceted Italian stovetop espresso maker with glossy enamel finish and rising steam wisps.',
    useCase: 'Morning newsletters, cafe sites, maker bios, coffee-break sections',
    tags: ['moka', 'espresso', 'coffee', 'italian', 'brew', 'cafe', 'kitchen'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '35,34 81,34 74,64 42,64' } },
      { tag: 'polygon', attrs: { points: '42,64 74,64 81,102 35,102' } },
      { tag: 'path', attrs: { d: 'M74 40 H94 C98 40 99 66 83 70 H74 Z' } },
      { tag: 'polygon', attrs: { points: '24,38 38,34 38,52' } },
    ],
    layers: [
      // Rising aromatic steam curls
      {
        tag: 'path',
        attrs: {
          d: 'M48 24 C45 19 51 15 48 10',
          fill: 'none',
          stroke: '#94A3B8',
          strokeWidth: 3.2,
          strokeLinecap: 'round',
        },
        anim: { name: 'dc-steam', duration: 2.2, origin: '48px 17px' },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M62 22 C59 17 65 13 62 8',
          fill: 'none',
          stroke: '#94A3B8',
          strokeWidth: 3.2,
          strokeLinecap: 'round',
        },
        anim: { name: 'dc-steam', duration: 2.2, delay: 0.75, origin: '62px 15px' },
      },
      // Dark curved handle
      {
        tag: 'path',
        attrs: {
          d: 'M73 41 H88 C94 41 96 47 94 55 L90 68 C89 72 85 74 80 74 H74',
          fill: 'none',
          stroke: '#141414',
          strokeWidth: 8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      },
      // Left pouring spout
      {
        tag: 'polygon',
        attrs: { points: '23,37 39,35 39,51', fill: '$accentDark' },
      },
      // Lid knob
      {
        tag: 'rect',
        attrs: { x: 52, y: 24, width: 12, height: 8, rx: 3.5, fill: '#141414' },
      },
      // Tapered lid
      {
        tag: 'polygon',
        attrs: { points: '37,35 58,28 79,35', fill: '$accentLight' },
      },
      // Upper chamber
      {
        tag: 'polygon',
        attrs: { points: '35,35 81,35 73,65 43,65', fill: '$accent' },
      },
      // Center facet highlight on upper chamber
      {
        tag: 'polygon',
        attrs: { points: '48,35 61,35 59,65 51,65', fill: '$accentLight', fillOpacity: 0.65 },
      },
      // Chrome waist band
      {
        tag: 'rect',
        attrs: { x: 40, y: 63, width: 36, height: 6, rx: 2, fill: '#141414' },
      },
      // Lower boiler chamber
      {
        tag: 'polygon',
        attrs: { points: '42,69 74,69 81,102 35,102', fill: '#E2E8F0' },
      },
      // Lower metallic center facet & shadow
      {
        tag: 'polygon',
        attrs: { points: '50,69 62,69 64,102 48,102', fill: '#FFFFFF' },
      },
      {
        tag: 'polygon',
        attrs: { points: '66,69 74,69 81,102 71,102', fill: '#CBD5E1' },
      },
      // Safety valve brass dot
      { tag: 'circle', attrs: { cx: 67, cy: 82, r: 3.2, fill: '#F7C631' } },
      // Base line
      { tag: 'rect', attrs: { x: 34, y: 99, width: 48, height: 4, rx: 2, fill: '#141414' } },
    ],
  },

  // 13. Developer & Code — AI Chip Core
  {
    id: 'ai-chip-core',
    name: 'AI Chip Core',
    componentName: 'AiChipCoreSticker',
    category: 'Developer & Code',
    motionLabel: 'Neural Pulse',
    description:
      'Precision square silicon processor with golden edge pins and a pulsing neural core.',
    useCase: 'AI feature cards, model specs, local-compute badges, developer docs',
    tags: ['ai', 'chip', 'cpu', 'gpu', 'silicon', 'neural', 'compute', 'hardware'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 18, y: 18, width: 84, height: 84, rx: 14 } },
    ],
    layers: [
      // Metallic top/bottom/side edge pins
      { tag: 'rect', attrs: { x: 37, y: 15, width: 6, height: 14, rx: 3, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 57, y: 15, width: 6, height: 14, rx: 3, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 77, y: 15, width: 6, height: 14, rx: 3, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 37, y: 91, width: 6, height: 14, rx: 3, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 57, y: 91, width: 6, height: 14, rx: 3, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 77, y: 91, width: 6, height: 14, rx: 3, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 15, y: 37, width: 14, height: 6, rx: 3, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 15, y: 57, width: 14, height: 6, rx: 3, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 15, y: 77, width: 14, height: 6, rx: 3, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 91, y: 37, width: 14, height: 6, rx: 3, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 91, y: 57, width: 14, height: 6, rx: 3, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 91, y: 77, width: 14, height: 6, rx: 3, fill: '#F7C631' } },
      // Outer silicon substrate
      {
        tag: 'rect',
        attrs: { x: 25, y: 25, width: 70, height: 70, rx: 14, fill: '#141414' },
      },
      // Inner die frame
      {
        tag: 'rect',
        attrs: { x: 34, y: 34, width: 52, height: 52, rx: 9, fill: '$accent' },
      },
      // Pulsing core energy ring
      {
        tag: 'circle',
        attrs: {
          cx: 60,
          cy: 60,
          r: 16,
          fill: 'none',
          stroke: '#FFFFFF',
          strokeWidth: 2.6,
        },
        anim: { name: 'dc-ring-pulse', duration: 2.2, origin: '60px 60px' },
      },
      // Central 4-point neural spark
      {
        tag: 'path',
        attrs: {
          d: 'M60 44 L64.5 55.5 L76 60 L64.5 64.5 L60 76 L55.5 64.5 L44 60 L55.5 55.5 Z',
          fill: '#FFFFFF',
        },
        anim: { name: 'dc-twinkle', duration: 2.2, origin: '60px 60px' },
      },
      // Orientation corner dot
      { tag: 'circle', attrs: { cx: 33, cy: 33, r: 2.5, fill: '#F7C631' } },
    ],
  },

  // 14. Developer & Code — Webhook Orbit
  {
    id: 'webhook-orbit',
    name: 'Webhook Orbit',
    componentName: 'WebhookOrbitSticker',
    category: 'Developer & Code',
    motionLabel: 'Event Orbit',
    description:
      'Connected orbital nodes symbolizing real-time API webhooks, event streams, and sync pipelines.',
    useCase: 'Integrations pages, API docs, automation workflows, webhook status',
    tags: ['webhook', 'api', 'sync', 'orbit', 'nodes', 'pipeline', 'events'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44 } },
    ],
    layers: [
      // Outer badge disc
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 37, fill: '#FFFFFF' } },
      // Orbit track ring
      {
        tag: 'circle',
        attrs: {
          cx: 60,
          cy: 60,
          r: 25,
          fill: 'none',
          stroke: '#CBD5E1',
          strokeWidth: 4,
          strokeDasharray: '10 6',
        },
      },
      // Rotating tri-node orbital cluster
      {
        tag: 'g',
        anim: {
          name: 'dc-spin-slow',
          duration: 6.5,
          origin: '60px 60px',
          easing: 'linear',
        },
        children: [
          {
            tag: 'line',
            attrs: { x1: 60, y1: 35, x2: 60, y2: 60, stroke: '#141414', strokeWidth: 3.5 },
          },
          {
            tag: 'line',
            attrs: { x1: 82, y1: 72, x2: 60, y2: 60, stroke: '#141414', strokeWidth: 3.5 },
          },
          {
            tag: 'line',
            attrs: { x1: 38, y1: 72, x2: 60, y2: 60, stroke: '#141414', strokeWidth: 3.5 },
          },
          { tag: 'circle', attrs: { cx: 60, cy: 35, r: 8.5, fill: '$accent', stroke: '#141414', strokeWidth: 3 } },
          { tag: 'circle', attrs: { cx: 82, cy: 72, r: 8.5, fill: '#3B55E6', stroke: '#141414', strokeWidth: 3 } },
          { tag: 'circle', attrs: { cx: 38, cy: 72, r: 8.5, fill: '#F7C631', stroke: '#141414', strokeWidth: 3 } },
        ],
      },
      // Center hub
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 10, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 4.5, fill: '$accent' } },
    ],
  },

  // 15. Editorial & Objects — Lava Lamp
  {
    id: 'lava-lamp',
    name: 'Lava Lamp',
    componentName: 'LavaLampSticker',
    category: 'Editorial & Objects',
    motionLabel: 'Wax Drift',
    description:
      'Mid-century studio lava lamp with jet cap, golden tapered base, and floating glossy wax blobs.',
    useCase: 'Creative portfolios, studio about pages, playlists, ambient desk themes',
    tags: ['lava', 'lamp', 'retro', 'desk', 'studio', 'chill', 'midcentury'],
    defaultAccent: '#FF6B8A',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '49,15 71,15 76,30 44,30' } },
      { tag: 'polygon', attrs: { points: '44,30 76,30 85,78 35,78' } },
      { tag: 'polygon', attrs: { points: '35,78 85,78 75,93 45,93' } },
      { tag: 'polygon', attrs: { points: '45,93 75,93 82,106 38,106' } },
    ],
    layers: [
      // Lamp metal cap
      {
        tag: 'polygon',
        attrs: { points: '50,15 70,15 75,30 45,30', fill: '#141414' },
      },
      // Tapered glass vessel
      {
        tag: 'polygon',
        attrs: { points: '45,30 75,30 84,78 36,78', fill: '$accentSoft' },
      },
      // Floating wax blobs
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.4, origin: '60px 54px' },
        children: [
          { tag: 'circle', attrs: { cx: 56, cy: 46, r: 9.5, fill: '$accent' } },
          { tag: 'circle', attrs: { cx: 68, cy: 61, r: 7.5, fill: '#F7C631' } },
        ],
      },
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 2.9, delay: 0.9, origin: '56px 70px' },
        children: [
          { tag: 'ellipse', attrs: { cx: 54, cy: 70, rx: 12, ry: 7.5, fill: '$accentDark' } },
        ],
      },
      // Glass crisp vertical rim & specular highlight
      {
        tag: 'polygon',
        attrs: {
          points: '45,30 75,30 84,78 36,78',
          fill: 'none',
          stroke: '#141414',
          strokeWidth: 4,
          strokeLinejoin: 'round',
        },
      },
      {
        tag: 'line',
        attrs: {
          x1: 48,
          y1: 37,
          x2: 43,
          y2: 67,
          stroke: '#FFFFFF',
          strokeWidth: 4,
          strokeLinecap: 'round',
          strokeOpacity: 0.8,
        },
      },
      // Mid-century tapered gold collar & jet foot
      {
        tag: 'polygon',
        attrs: { points: '36,78 84,78 74,93 46,93', fill: '#F7C631' },
      },
      {
        tag: 'polygon',
        attrs: { points: '46,93 74,93 81,105 39,105', fill: '#141414' },
      },
      // Base highlight band
      {
        tag: 'rect',
        attrs: { x: 48, y: 82, width: 16, height: 3.5, rx: 1.75, fill: '#FFFFFF', fillOpacity: 0.6 },
      },
    ],
  },
];

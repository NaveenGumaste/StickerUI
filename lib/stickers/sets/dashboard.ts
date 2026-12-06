import type { StickerDefinition } from '../types';

export const DASHBOARD_STICKERS: StickerDefinition[] = [
  {
    id: 'verified-seal',
    name: 'Verified Seal',
    componentName: 'VerifiedSealSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Draw Check',
    description: 'Vibrant scalloped vinyl rosette with an animated checkmark.',
    useCase: 'Account headers, audit logs, verified plans',
    tags: ['verified', 'check', 'seal', 'trust', 'badge', 'dashboard'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    featuredInHero: true,
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M60 12 C65 12 68 18 73 19 C78 20 84 16 88 20 C92 24 89 30 92 35 C95 40 102 41 103 46 C104 51 99 55 100 60 C101 65 106 69 103 74 C100 79 94 79 91 84 C88 89 91 96 86 99 C81 102 76 98 71 100 C66 102 65 108 60 108 C55 108 54 102 49 100 C44 98 39 102 34 99 C29 96 32 89 29 84 C26 79 20 79 17 74 C14 69 19 65 20 60 C21 55 16 51 17 46 C18 41 25 40 28 35 C31 30 28 24 32 20 C36 16 42 20 47 19 C52 18 55 12 60 12 Z',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.4, origin: '60px 60px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M60 12 C65 12 68 18 73 19 C78 20 84 16 88 20 C92 24 89 30 92 35 C95 40 102 41 103 46 C104 51 99 55 100 60 C101 65 106 69 103 74 C100 79 94 79 91 84 C88 89 91 96 86 99 C81 102 76 98 71 100 C66 102 65 108 60 108 C55 108 54 102 49 100 C44 98 39 102 34 99 C29 96 32 89 29 84 C26 79 20 79 17 74 C14 69 19 65 20 60 C21 55 16 51 17 46 C18 41 25 40 28 35 C31 30 28 24 32 20 C36 16 42 20 47 19 C52 18 55 12 60 12 Z',
              fill: '$accent',
            },
          },
          {
            tag: 'circle',
            attrs: {
              cx: 60,
              cy: 60,
              r: 34,
              fill: '$accentLight',
              fillOpacity: 0.35,
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 60, r: 28, fill: '#FFFFFF' },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M46 61 L55.5 70.5 L75 50',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 7.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              strokeDasharray: 48,
            },
            anim: { name: 'dc-draw-check', duration: 2.5, origin: '60px 60px' },
          },
          {
            tag: 'circle',
            attrs: { cx: 88, cy: 29, r: 4.5, fill: '#F7C631' },
          },
        ],
      },
    ],
  },
  {
    id: 'live-signal',
    name: 'Live Signal',
    componentName: 'LiveSignalSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Radar Pulse',
    description: 'High-contrast jet capsule with a vibrant pulsing broadcast dot.',
    useCase: 'Real-time dashboards, deployment monitors, live streams',
    tags: ['live', 'signal', 'pulse', 'radar', 'status', 'active'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    featuredInHero: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 11, y: 31, width: 98, height: 58, rx: 29 } },
    ],
    layers: [
      {
        tag: 'rect',
        attrs: { x: 11, y: 31, width: 98, height: 58, rx: 29, fill: '#141414' },
      },
      {
        tag: 'circle',
        attrs: {
          cx: 38,
          cy: 60,
          r: 13.5,
          fill: '$accent',
          fillOpacity: 0.32,
        },
        anim: { name: 'dc-ring-pulse', duration: 1.9, origin: '38px 60px' },
      },
      {
        tag: 'circle',
        attrs: { cx: 38, cy: 60, r: 9.5, fill: '$accent' },
      },
      {
        tag: 'circle',
        attrs: { cx: 35, cy: 57, r: 2.6, fill: '#FFFFFF', fillOpacity: 0.85 },
      },
      {
        tag: 'text',
        attrs: {
          x: 56,
          y: 66.5,
          fill: '#FFFFFF',
          fontSize: 18,
          fontWeight: 900,
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          letterSpacing: '0.07em',
        },
        text: 'LIVE',
      },
    ],
  },
  {
    id: 'trending-climb',
    name: 'Trending Climb',
    componentName: 'TrendingClimbSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Kinetic Climb',
    description: 'Color-blocked rising bars with a sweeping upward growth arrow.',
    useCase: 'Revenue milestones, growth cards, analytics summaries',
    tags: ['chart', 'growth', 'trending', 'up', 'kpi', 'analytics'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 16, y: 62, width: 20, height: 40, rx: 8 } },
      { tag: 'rect', attrs: { x: 42, y: 48, width: 20, height: 54, rx: 8 } },
      { tag: 'rect', attrs: { x: 68, y: 32, width: 20, height: 70, rx: 8 } },
      {
        tag: 'g',
        anim: { name: 'dc-bounce-climb', duration: 1.85, origin: '66px 34px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M21 50 L49 34 L63 40 L94 20',
              fill: 'none',
              strokeWidth: 7.5,
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M81 18 L96.5 18.5 L94.5 34',
              fill: 'none',
              strokeWidth: 7.5,
            },
          },
          { tag: 'circle', attrs: { cx: 49, cy: 34, r: 5.5 } },
        ],
      },
    ],
    layers: [
      {
        tag: 'rect',
        attrs: { x: 16, y: 62, width: 20, height: 40, rx: 8, fill: '$accentMid' },
      },
      {
        tag: 'rect',
        attrs: {
          x: 42,
          y: 48,
          width: 20,
          height: 54,
          rx: 8,
          fill: '$accentLight',
        },
      },
      {
        tag: 'rect',
        attrs: { x: 68, y: 32, width: 20, height: 70, rx: 8, fill: '$accent' },
      },
      {
        tag: 'rect',
        attrs: {
          x: 73,
          y: 38,
          width: 4.5,
          height: 22,
          rx: 2.25,
          fill: '#FFFFFF',
          fillOpacity: 0.45,
        },
      },
      {
        tag: 'g',
        anim: { name: 'dc-bounce-climb', duration: 1.85, origin: '66px 34px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M21 50 L49 34 L63 40 L94 20',
              fill: 'none',
              stroke: '#141414',
              strokeWidth: 7.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M81 18 L96.5 18.5 L94.5 34',
              fill: 'none',
              stroke: '#FF5A52',
              strokeWidth: 7.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 49, cy: 34, r: 5.5, fill: '#F7C631' },
          },
        ],
      },
    ],
  },
  {
    id: 'uptime-ribbon',
    name: 'Uptime Ribbon',
    componentName: 'UptimeRibbonSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Gentle Float',
    description: 'Bold graphic championship ribbon celebrating 99.9% uptime.',
    useCase: 'SLA pages, status dashboards, trust footers',
    tags: ['uptime', 'ribbon', 'award', 'sla', 'reliability'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M40 62 L27 107 L47 97 L58 107 L60 76 L62 107 L73 97 L93 107 L80 62 Z',
        },
      },
      { tag: 'circle', attrs: { cx: 60, cy: 46, r: 34 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.1, origin: '60px 60px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M42 62 L27 107 L47 97 L58 107 L61 68 Z',
              fill: '$accent',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M78 62 L93 107 L73 97 L62 107 L59 68 Z',
              fill: '$accentDark',
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 46, r: 34, fill: '#F7C631' },
          },
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 46, r: 27, fill: '$accent' },
          },
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 46, r: 22, fill: '#FFFFFF' },
          },
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 49,
              textAnchor: 'middle',
              fill: '#141414',
              fontSize: 15,
              fontWeight: 900,
              fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            },
            text: '99.9',
          },
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 60,
              textAnchor: 'middle',
              fill: '$accent',
              fontSize: 7.5,
              fontWeight: 900,
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
              letterSpacing: '0.14em',
            },
            text: 'UPTIME',
          },
        ],
      },
    ],
  },
  {
    id: 'shield-guard',
    name: 'Zero-Bug Shield',
    componentName: 'ShieldGuardSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Crest Tilt',
    description: 'Split-tone geometric crest with a bold luminous checkmark.',
    useCase: 'Security compliance panels, auth cards, privacy notices',
    tags: ['shield', 'security', 'safe', 'guard', 'compliance'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M60 12 L98 25 V57 C98 83 80 99 60 108 C40 99 22 83 22 57 V25 Z',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.2, origin: '60px 60px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M60 12 L22 25 V57 C22 83 40 99 60 108 V12 Z',
              fill: '$accent',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M60 12 L98 25 V57 C98 83 80 99 60 108 V12 Z',
              fill: '$accentDark',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M32 33 V55 C32 71 42 84 54 92',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 4.5,
              strokeLinecap: 'round',
              strokeOpacity: 0.35,
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M43 59 L55 71 L78 46',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 9.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 24, r: 3.8, fill: '#F7C631' },
          },
        ],
      },
    ],
  },
  {
    id: 'synced-cloud',
    name: 'Synced Cloud',
    componentName: 'SyncedCloudSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Orbital Sync',
    description: 'Plush flat-illustrated sky cloud with vivid orbiting sync arrows.',
    useCase: 'Backup states, cloud sync widgets, autosave confirmations',
    tags: ['cloud', 'sync', 'backup', 'save', 'network'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M32 90 H89 C101 90 109 81 109 70 C109 59 101 50 90 49 C87 33 74 22 58 22 C43 22 30 33 28 48 C18 50 11 59 11 70 C11 81 20 90 32 90 Z',
        },
      },
    ],
    layers: [
      // Soft sky underside
      {
        tag: 'path',
        attrs: {
          d: 'M32 90 H89 C101 90 109 81 109 70 C109 59 101 50 90 49 C87 33 74 22 58 22 C43 22 30 33 28 48 C18 50 11 59 11 70 C11 81 20 90 32 90 Z',
          fill: '#DBEAFE',
        },
      },
      // Crisp bright sunlit upper cloud puff
      {
        tag: 'path',
        attrs: {
          d: 'M33 82 H87 C97 82 104 75 104 66 C104 57 97 50 88 49 C85 35 73 24 58 24 C44 24 32 34 30 48 C21 50 15 57 15 66 C15 75 23 82 33 82 Z',
          fill: '#F8FBFF',
        },
      },
      // Bright sky-blue cloud highlight crescent
      {
        tag: 'path',
        attrs: {
          d: 'M41 41 C45 32 54 28 64 30',
          fill: 'none',
          stroke: '#FFFFFF',
          strokeWidth: 4.5,
          strokeLinecap: 'round',
        },
      },
      // Vivid circular sync badge inside cloud
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 61, r: 20, fill: '$accent' },
      },
      {
        tag: 'g',
        anim: {
          name: 'dc-spin-slow',
          duration: 4.2,
          origin: '60px 61px',
          easing: 'linear',
        },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M49 58 A11.5 11.5 0 0 1 69 52',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 4,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'polyline',
            attrs: {
              points: '65,48 71,52.5 66,57.5',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 3.4,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M71 64 A11.5 11.5 0 0 1 51 70',
              fill: 'none',
              stroke: '#F7C631',
              strokeWidth: 4,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'polyline',
            attrs: {
              points: '55,74 49,69.5 54,64.5',
              fill: 'none',
              stroke: '#F7C631',
              strokeWidth: 3.4,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'calendar-today',
    name: 'Today Desk Flip',
    componentName: 'CalendarTodaySticker',
    category: 'Dashboard & Status',
    motionLabel: 'Gentle Float',
    description: 'Vibrant flat desk calendar with bold header, rings, and corner curl.',
    useCase: 'Schedule panels, daily summaries, event headers',
    tags: ['calendar', 'date', 'schedule', 'today', 'event'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 17, y: 20, width: 86, height: 84, rx: 18 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.4, origin: '60px 60px' },
        children: [
          // Warm cream calendar page
          {
            tag: 'rect',
            attrs: {
              x: 17,
              y: 22,
              width: 86,
              height: 82,
              rx: 18,
              fill: '#F1F5F9',
            },
          },
          {
            tag: 'rect',
            attrs: {
              x: 17,
              y: 22,
              width: 86,
              height: 76,
              rx: 18,
              fill: '#FFFFFF',
            },
          },
          // Bold coral header block
          {
            tag: 'path',
            attrs: {
              d: 'M17 39 C17 29.6 24.6 22 34 22 H86 C95.4 22 103 29.6 103 39 V49 H17 Z',
              fill: '$accent',
            },
          },
          // Binder rings
          {
            tag: 'rect',
            attrs: { x: 33, y: 13, width: 9, height: 18, rx: 4.5, fill: '#141414' },
          },
          {
            tag: 'rect',
            attrs: { x: 78, y: 13, width: 9, height: 18, rx: 4.5, fill: '#141414' },
          },
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 41.5,
              textAnchor: 'middle',
              fill: '#FFFFFF',
              fontSize: 10,
              fontWeight: 900,
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
              letterSpacing: '0.16em',
            },
            text: 'TODAY',
          },
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 84,
              textAnchor: 'middle',
              fill: '#141414',
              fontSize: 34,
              fontWeight: 900,
              fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            },
            text: '05',
          },
          // Sunny folded corner accent
          {
            tag: 'path',
            attrs: {
              d: 'M85 98 L103 80 V84 C103 91.7 96.7 98 89 98 Z',
              fill: '#F7C631',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'globe-atlas',
    name: 'Global Edge',
    componentName: 'GlobeAtlasSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Orbital Spin',
    description: 'Vibrant illustrated planet with emerald continents and orbiting satellite.',
    useCase: 'CDN status panels, international teams, global reach metrics',
    tags: ['globe', 'world', 'global', 'edge', 'cdn', 'network'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44 } },
    ],
    layers: [
      // Ocean sphere
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 40, fill: '$accent' },
      },
      // Playful organic flat continents
      {
        tag: 'path',
        attrs: {
          d: 'M32 45 C36 33 50 28 57 35 C63 41 55 51 50 56 C46 60 54 68 48 75 C42 82 31 74 28 63 C26 56 29 51 32 45 Z',
          fill: '#22C55E',
        },
      },
      {
        tag: 'path',
        attrs: {
          d: 'M68 32 C79 34 90 44 91 56 C92 67 82 77 73 74 C66 71 68 62 63 56 C59 50 61 31 68 32 Z',
          fill: '#22C55E',
        },
      },
      {
        tag: 'circle',
        attrs: { cx: 74, cy: 84, r: 7, fill: '#22C55E' },
      },
      // Crisp specular dome crescent
      {
        tag: 'path',
        attrs: {
          d: 'M34 40 A32 32 0 0 1 56 26',
          fill: 'none',
          stroke: '#FFFFFF',
          strokeWidth: 4.5,
          strokeLinecap: 'round',
          strokeOpacity: 0.65,
        },
      },
      // Subtle orbital ring
      {
        tag: 'ellipse',
        attrs: {
          cx: 60,
          cy: 60,
          rx: 44,
          ry: 14,
          transform: 'rotate(-24 60 60)',
          fill: 'none',
          stroke: '#FFFFFF',
          strokeWidth: 3.5,
          strokeOpacity: 0.85,
        },
      },
      // Orbiting golden satellite
      {
        tag: 'g',
        anim: {
          name: 'dc-spin-slow',
          duration: 7.2,
          origin: '60px 60px',
          easing: 'linear',
        },
        children: [
          {
            tag: 'circle',
            attrs: { cx: 99, cy: 48, r: 8.5, fill: '#F7C631' },
          },
          {
            tag: 'circle',
            attrs: { cx: 96.5, cy: 45.5, r: 2.5, fill: '#FFFFFF' },
          },
        ],
      },
    ],
  },
];

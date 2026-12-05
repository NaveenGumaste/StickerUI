import type { StickerDefinition } from '../types';

export const DASHBOARD_STICKERS: StickerDefinition[] = [
  {
    id: 'verified-seal',
    name: 'Verified Seal',
    componentName: 'VerifiedSealSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Draw Check',
    description: 'Embossed 12-lobe notary seal with bevel shading and an animated ink checkmark.',
    useCase: 'Account headers, audit logs, verified SaaS plans',
    tags: ['verified', 'check', 'seal', 'trust', 'badge', 'dashboard'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    featuredInHero: true,
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M60 11 L70 18 L83 17 L89 29 L101 35 L100 48 L108 60 L100 72 L101 85 L89 91 L83 103 L70 102 L60 109 L50 102 L37 103 L31 91 L19 85 L20 72 L12 60 L20 48 L19 35 L31 29 L37 17 L50 18 Z',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.4, origin: '60px 60px' },
        children: [
          // Deep bevel offset rim
          {
            tag: 'path',
            attrs: {
              d: 'M60 14 L70 21 L83 20 L89 32 L101 38 L100 51 L108 62 L100 74 L101 86 L89 92 L83 104 L70 103 L60 110 L50 103 L37 104 L31 92 L19 86 L20 74 L12 62 L20 51 L19 38 L31 32 L37 20 L50 21 Z',
              fill: '$accentDark',
            },
          },
          // Main scalloped studio seal body
          {
            tag: 'path',
            attrs: {
              d: 'M60 11 L70 18 L83 17 L89 29 L101 35 L100 48 L108 60 L100 72 L101 85 L89 91 L83 103 L70 102 L60 109 L50 102 L37 103 L31 91 L19 85 L20 72 L12 60 L20 48 L19 35 L31 29 L37 17 L50 18 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Top specular rim arc
          {
            tag: 'path',
            attrs: {
              d: 'M32 32 A38 38 0 0 1 86 30',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 2,
              strokeLinecap: 'round',
              strokeOpacity: 0.45,
            },
          },
          // Outer embossed white ring
          {
            tag: 'circle',
            attrs: {
              cx: 60,
              cy: 60,
              r: 31,
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.5,
            },
          },
          // Inner guilloche dashed recess
          {
            tag: 'circle',
            attrs: {
              cx: 60,
              cy: 60,
              r: 25,
              fill: '$gradSoft',
              stroke: '$accent',
              strokeWidth: 1.5,
              strokeDasharray: '3.5 3',
            },
          },
          // Subtle recessed shadow under checkmark
          {
            tag: 'path',
            attrs: {
              d: 'M46 62.5 L55.5 72 L75 51.5',
              fill: 'none',
              stroke: '$accentMid',
              strokeWidth: 6,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              strokeOpacity: 0.55,
            },
          },
          // Animated crisp checkmark
          {
            tag: 'path',
            attrs: {
              d: 'M46 60.5 L55.5 70 L75 49.5',
              fill: 'none',
              stroke: '$ink',
              strokeWidth: 5.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              strokeDasharray: 48,
            },
            anim: { name: 'dc-draw-check', duration: 2.6, origin: '60px 60px' },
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
    description: 'Beveled hardware telemetry capsule with a glass LED lens and expanding broadcast rings.',
    useCase: 'Real-time dashboards, deployment monitors, live streams',
    tags: ['live', 'signal', 'pulse', 'radar', 'status', 'active'],
    defaultAccent: '#059669',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    featuredInHero: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 12, y: 27, width: 96, height: 66, rx: 33 } },
    ],
    layers: [
      // Bottom 3D thickness lip
      {
        tag: 'rect',
        attrs: {
          x: 12,
          y: 31,
          width: 96,
          height: 64,
          rx: 32,
          fill: '$ink',
        },
      },
      // Outer metallic capsule
      {
        tag: 'rect',
        attrs: {
          x: 12,
          y: 26,
          width: 96,
          height: 64,
          rx: 32,
          fill: '$gradPaper',
          stroke: '$ink',
          strokeWidth: 2.8,
        },
      },
      // Recessed soft screen well
      {
        tag: 'rect',
        attrs: {
          x: 19,
          y: 33,
          width: 82,
          height: 50,
          rx: 25,
          fill: '$gradSoft',
          stroke: '$accentMid',
          strokeWidth: 1.5,
        },
      },
      // Outer expanding radar wave
      {
        tag: 'circle',
        attrs: {
          cx: 41,
          cy: 58,
          r: 12.5,
          fill: 'none',
          stroke: '$accent',
          strokeWidth: 2.8,
        },
        anim: { name: 'dc-ring-pulse', duration: 2.0, origin: '41px 58px' },
      },
      // LED bezel ring
      {
        tag: 'circle',
        attrs: {
          cx: 41,
          cy: 58,
          r: 10,
          fill: '$paper',
          stroke: '$ink',
          strokeWidth: 2,
        },
      },
      // Glowing LED core
      {
        tag: 'circle',
        attrs: {
          cx: 41,
          cy: 58,
          r: 7,
          fill: '$gradMain',
        },
      },
      // Tiny glass catchlight on LED
      {
        tag: 'circle',
        attrs: { cx: 38.8, cy: 55.5, r: 2.1, fill: '$paper', fillOpacity: 0.9 },
      },
      // Bold crisp label
      {
        tag: 'text',
        attrs: {
          x: 57,
          y: 64,
          fill: '$ink',
          fontSize: 16.5,
          fontWeight: 900,
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          letterSpacing: '0.06em',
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
    description: 'Studio metric tile with beveled chart bars, subtle gridlines, and a climbing vector arrow.',
    useCase: 'Revenue milestones, growth cards, analytics summaries',
    tags: ['chart', 'growth', 'trending', 'up', 'kpi', 'analytics'],
    defaultAccent: '#059669',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 15, y: 16, width: 90, height: 88, rx: 20 } },
    ],
    layers: [
      // Base bevel shadow
      {
        tag: 'rect',
        attrs: { x: 15, y: 20, width: 90, height: 86, rx: 20, fill: '$ink' },
      },
      // Tile shell
      {
        tag: 'rect',
        attrs: {
          x: 15,
          y: 16,
          width: 90,
          height: 84,
          rx: 20,
          fill: '$gradPaper',
          stroke: '$ink',
          strokeWidth: 2.8,
        },
      },
      // Inner chart field
      {
        tag: 'rect',
        attrs: {
          x: 23,
          y: 24,
          width: 74,
          height: 68,
          rx: 12,
          fill: '$gradSoft',
          stroke: '$accentMid',
          strokeWidth: 1.4,
        },
      },
      // Subtle horizontal chart guides
      { tag: 'line', attrs: { x1: 29, y1: 44, x2: 91, y2: 44, stroke: '$accentMid', strokeWidth: 1, strokeDasharray: '3 3', strokeOpacity: 0.7 } },
      { tag: 'line', attrs: { x1: 29, y1: 62, x2: 91, y2: 62, stroke: '$accentMid', strokeWidth: 1, strokeDasharray: '3 3', strokeOpacity: 0.7 } },
      // Bar 1
      { tag: 'rect', attrs: { x: 32, y: 66, width: 11, height: 17, rx: 3, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.2 } },
      // Bar 2
      { tag: 'rect', attrs: { x: 48, y: 56, width: 11, height: 27, rx: 3, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.2 } },
      // Bar 3 (accent highlight bar)
      { tag: 'rect', attrs: { x: 64, y: 45, width: 11, height: 38, rx: 3, fill: '$gradMain', stroke: '$ink', strokeWidth: 2.2 } },
      { tag: 'line', attrs: { x1: 67.5, y1: 49, x2: 67.5, y2: 78, stroke: '$paper', strokeWidth: 1.6, strokeLinecap: 'round', strokeOpacity: 0.55 } },
      // Baseline axis
      { tag: 'line', attrs: { x1: 29, y1: 83, x2: 91, y2: 83, stroke: '$ink', strokeWidth: 2.6, strokeLinecap: 'round' } },
      // Animated climbing trendline
      {
        tag: 'g',
        anim: { name: 'dc-bounce-climb', duration: 1.9, origin: '64px 42px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M32 54 L51 43 L62 48 L84 30',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 7,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M32 54 L51 43 L62 48 L84 30',
              fill: 'none',
              stroke: '$ink',
              strokeWidth: 4,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M73 30 L85 29.5 L84.5 41.5',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 4,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          { tag: 'circle', attrs: { cx: 51, cy: 43, r: 3.2, fill: '$paper', stroke: '$ink', strokeWidth: 2 } },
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
    description: 'Sculpted championship rosette with shaded twin silk tails and precision 99.9% medallion.',
    useCase: 'SLA pages, status dashboards, trust footers',
    tags: ['uptime', 'ribbon', 'award', 'sla', 'reliability'],
    defaultAccent: '#2563EB',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M38 66 L28 106 L48 97 L58 107 L60 76 L62 107 L72 97 L92 106 L82 66 Z' } },
      { tag: 'circle', attrs: { cx: 60, cy: 46, r: 33 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.1, origin: '60px 60px' },
        children: [
          // Left silk ribbon tail with fold shading
          {
            tag: 'path',
            attrs: {
              d: 'M43 64 L29 105 L47 96.5 L57 106 L61 70 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M44 74 L37 97',
              stroke: '$paper',
              strokeWidth: 2,
              strokeLinecap: 'round',
              strokeOpacity: 0.4,
            },
          },
          // Right silk ribbon tail
          {
            tag: 'path',
            attrs: {
              d: 'M77 64 L91 105 L73 96.5 L63 106 L59 70 Z',
              fill: '$gradSoft',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Medallion drop bevel
          {
            tag: 'circle',
            attrs: { cx: 60, cy: 49, r: 31, fill: '$accentDark' },
          },
          // Medallion rim
          {
            tag: 'circle',
            attrs: {
              cx: 60,
              cy: 46,
              r: 31,
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
            },
          },
          // Engraved outer bezel dots
          {
            tag: 'circle',
            attrs: {
              cx: 60,
              cy: 46,
              r: 26.5,
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 1.5,
              strokeDasharray: '2 4.5',
              strokeOpacity: 0.7,
            },
          },
          // White enamel face
          {
            tag: 'circle',
            attrs: {
              cx: 60,
              cy: 46,
              r: 22.5,
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.3,
            },
          },
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 49,
              textAnchor: 'middle',
              fill: '$ink',
              fontSize: 14.5,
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
              fill: '$accentDark',
              fontSize: 7.5,
              fontWeight: 800,
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
              letterSpacing: '0.12em',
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
    description: 'Split-facet metallic security crest with beveled silver trim and crisp embossed check.',
    useCase: 'Security compliance panels, auth cards, privacy notices',
    tags: ['shield', 'security', 'safe', 'guard', 'compliance'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: { d: 'M60 12 L97 26 V57 C97 82 79 98 60 107 C41 98 23 82 23 57 V26 Z' },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.3, origin: '60px 60px' },
        children: [
          // Outer metallic frame
          {
            tag: 'path',
            attrs: {
              d: 'M60 12 L97 26 V57 C97 82 79 98 60 107 C41 98 23 82 23 57 V26 Z',
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Left lighter facet
          {
            tag: 'path',
            attrs: {
              d: 'M60 20 L31 31 V56 C31 76 46 89 60 98 V20 Z',
              fill: '$gradMain',
            },
          },
          // Right shaded facet for 3D crease
          {
            tag: 'path',
            attrs: {
              d: 'M60 20 L89 31 V56 C89 76 74 89 60 98 V20 Z',
              fill: '$accentDark',
            },
          },
          // Center ridge highlight
          {
            tag: 'line',
            attrs: { x1: 60, y1: 21, x2: 60, y2: 97, stroke: '$paper', strokeWidth: 1.5, strokeOpacity: 0.35 },
          },
          // Inner frame border
          {
            tag: 'path',
            attrs: {
              d: 'M60 20 L89 31 V56 C89 76 74 89 60 98 C46 89 31 76 31 56 V31 Z',
              fill: 'none',
              stroke: '$ink',
              strokeWidth: 2.4,
              strokeLinejoin: 'round',
            },
          },
          // Check shadow
          {
            tag: 'path',
            attrs: {
              d: 'M46 60 L55.5 69.5 L75 49',
              fill: 'none',
              stroke: '$ink',
              strokeWidth: 8,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          // Luminous white check
          {
            tag: 'path',
            attrs: {
              d: 'M46 58.5 L55.5 68 L75 47.5',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 4.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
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
    description: 'Volumetric puffy studio cloud decal with inner rim shading and smooth dual-arrow sync core.',
    useCase: 'Backup states, cloud sync widgets, autosave confirmations',
    tags: ['cloud', 'sync', 'backup', 'save', 'network'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M33 88 H89 C100 88 107 79 107 69 C107 59 100 51 90 50 C87 35 74 25 59 25 C44 25 32 35 30 49 C20 51 13 59 13 69 C13 80 22 88 33 88 Z',
        },
      },
    ],
    layers: [
      // Bottom depth shadow edge
      {
        tag: 'path',
        attrs: {
          d: 'M33 90 H89 C100 90 107 81 107 71 C107 61 100 53 90 52 C87 37 74 27 59 27 C44 27 32 37 30 51 C20 53 13 61 13 71 C13 82 22 90 33 90 Z',
          fill: '$accentMid',
        },
      },
      // Cloud silhouette
      {
        tag: 'path',
        attrs: {
          d: 'M33 87 H89 C100 87 107 78 107 68 C107 58 100 50 90 49 C87 34 74 24 59 24 C44 24 32 34 30 48 C20 50 13 58 13 68 C13 79 22 87 33 87 Z',
          fill: '$gradSoft',
          stroke: '$ink',
          strokeWidth: 2.8,
          strokeLinejoin: 'round',
        },
      },
      // Upper puff specular highlight
      {
        tag: 'path',
        attrs: {
          d: 'M42 42 C46 33 56 30 66 32',
          fill: 'none',
          stroke: '$paper',
          strokeWidth: 3.5,
          strokeLinecap: 'round',
        },
      },
      // Center glossy medallion well
      {
        tag: 'circle',
        attrs: {
          cx: 60,
          cy: 62,
          r: 20,
          fill: '$gradPaper',
          stroke: '$ink',
          strokeWidth: 2.2,
        },
      },
      // Rotating dual arrows
      {
        tag: 'g',
        anim: { name: 'dc-spin-slow', duration: 4.5, origin: '60px 62px', easing: 'linear' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M49 59 A11.5 11.5 0 0 1 69 53',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 3.6,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'polyline',
            attrs: {
              points: '65,49 71,53 66,58',
              fill: 'none',
              stroke: '$ink',
              strokeWidth: 2.6,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M71 65 A11.5 11.5 0 0 1 51 71',
              fill: 'none',
              stroke: '$ink',
              strokeWidth: 3.6,
              strokeLinecap: 'round',
            },
          },
          {
            tag: 'polyline',
            attrs: {
              points: '55,75 49,71 54,66',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 2.6,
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
    description: 'Tactile ring-bound desk calendar tile with metallic binder loops, stacked pages, and curled corner.',
    useCase: 'Schedule panels, daily summaries, event headers',
    tags: ['calendar', 'date', 'schedule', 'today', 'event'],
    defaultAccent: '#E11D48',
    defaultFinish: 'matte',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 17, y: 20, width: 86, height: 84, rx: 15 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.4, origin: '60px 60px' },
        children: [
          // Stacked bottom pages depth
          {
            tag: 'rect',
            attrs: {
              x: 18,
              y: 29,
              width: 84,
              height: 75,
              rx: 14,
              fill: '#CBD5E1',
              stroke: '$ink',
              strokeWidth: 2.6,
            },
          },
          // Main front page
          {
            tag: 'rect',
            attrs: {
              x: 18,
              y: 24,
              width: 84,
              height: 74,
              rx: 14,
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.8,
            },
          },
          // Header color strip
          {
            tag: 'path',
            attrs: {
              d: 'M18 38 C18 30 24 24 32 24 H88 C96 24 102 30 102 38 V47 H18 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
            },
          },
          // Month text
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 40,
              textAnchor: 'middle',
              fill: '$paper',
              fontSize: 9.5,
              fontWeight: 800,
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
              letterSpacing: '0.16em',
            },
            text: 'TODAY',
          },
          // Metallic binder rings + holes
          { tag: 'circle', attrs: { cx: 38, cy: 30, r: 4, fill: '$accentDeep' } },
          { tag: 'circle', attrs: { cx: 82, cy: 30, r: 4, fill: '$accentDeep' } },
          { tag: 'rect', attrs: { x: 34, y: 14, width: 8, height: 18, rx: 4, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.4 } },
          { tag: 'rect', attrs: { x: 78, y: 14, width: 8, height: 18, rx: 4, fill: '$gradPaper', stroke: '$ink', strokeWidth: 2.4 } },
          // Crisp day numeral
          {
            tag: 'text',
            attrs: {
              x: 60,
              y: 83,
              textAnchor: 'middle',
              fill: '$ink',
              fontSize: 32,
              fontWeight: 900,
              fontFamily: 'ui-monospace, SFMono-Regular, monospace',
            },
            text: '05',
          },
          // Tiny page curl at bottom right
          {
            tag: 'path',
            attrs: {
              d: 'M86 98 L102 82 V90 C102 94.4 98.4 98 94 98 Z',
              fill: '$accentSoft',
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
    id: 'globe-atlas',
    name: 'Global Edge',
    componentName: 'GlobeAtlasSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Orbital Spin',
    description: 'Layered cartographic sphere with shaded atmosphere, precision meridian arcs, and orbiting beacon.',
    useCase: 'CDN status panels, international teams, global reach metrics',
    tags: ['globe', 'world', 'global', 'edge', 'cdn', 'network'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44 } },
    ],
    layers: [
      // Outer subtle atmosphere ring
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 43, fill: '$gradSoft', stroke: '$ink', strokeWidth: 2.6 },
      },
      // Inner ocean sphere
      {
        tag: 'circle',
        attrs: { cx: 60, cy: 60, r: 35, fill: '$gradMain', stroke: '$ink', strokeWidth: 2.6 },
      },
      // Meridian & latitude lines
      {
        tag: 'ellipse',
        attrs: { cx: 60, cy: 60, rx: 17, ry: 35, fill: 'none', stroke: '$paper', strokeWidth: 2, strokeOpacity: 0.72 },
      },
      {
        tag: 'line',
        attrs: { x1: 25, y1: 60, x2: 95, y2: 60, stroke: '$paper', strokeWidth: 2, strokeOpacity: 0.72 },
      },
      {
        tag: 'path',
        attrs: { d: 'M30 44 C44 49 76 49 90 44 M30 76 C44 71 76 71 90 76', fill: 'none', stroke: '$paper', strokeWidth: 1.8, strokeOpacity: 0.58 },
      },
      // Specular highlight crescent
      {
        tag: 'path',
        attrs: { d: 'M36 44 A28 28 0 0 1 56 30', fill: 'none', stroke: '$paper', strokeWidth: 3.5, strokeLinecap: 'round', strokeOpacity: 0.65 },
      },
      // Orbiting edge beacon
      {
        tag: 'g',
        anim: { name: 'dc-spin-slow', duration: 7.2, origin: '60px 60px', easing: 'linear' },
        children: [
          {
            tag: 'circle',
            attrs: { cx: 99, cy: 48, r: 8.5, fill: '$gradGold', stroke: '$ink', strokeWidth: 2.4 },
          },
          {
            tag: 'circle',
            attrs: { cx: 97, cy: 46, r: 2.2, fill: '$paper' },
          },
        ],
      },
    ],
  },
];

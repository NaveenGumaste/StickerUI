import type { StickerDefinition } from '../types';

export const DEVELOPER_STICKERS: StickerDefinition[] = [
  {
    id: 'terminal-prompt',
    name: 'Terminal Prompt',
    componentName: 'TerminalPromptSticker',
    category: 'Developer & Code',
    motionLabel: 'Cursor Blink',
    description: 'Beveled obsidian CLI window with brushed titlebar, syntax accent lines, and glowing cursor.',
    useCase: 'Developer docs, CLI install sections, engineering portfolios',
    tags: ['terminal', 'cli', 'code', 'shell', 'dev', 'cursor'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    featuredInHero: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 12, y: 20, width: 96, height: 80, rx: 15 } },
    ],
    layers: [
      // Bottom 3D casing lip
      {
        tag: 'rect',
        attrs: { x: 12, y: 24, width: 96, height: 78, rx: 15, fill: '#020617' },
      },
      // Dark obsidian window body
      {
        tag: 'rect',
        attrs: {
          x: 12,
          y: 20,
          width: 96,
          height: 78,
          rx: 15,
          fill: '$gradDark',
          stroke: '$ink',
          strokeWidth: 2.8,
        },
      },
      // Brushed light titlebar
      {
        tag: 'path',
        attrs: {
          d: 'M12 34 C12 26.2 18.2 20 26 20 H94 C101.8 20 108 26.2 108 34 V41 H12 Z',
          fill: '$gradPaper',
          stroke: '$ink',
          strokeWidth: 2.6,
        },
      },
      // Window traffic dots with crisp rims
      { tag: 'circle', attrs: { cx: 26, cy: 30.5, r: 3.6, fill: '#EF4444', stroke: '$ink', strokeWidth: 1.2 } },
      { tag: 'circle', attrs: { cx: 37, cy: 30.5, r: 3.6, fill: '#F59E0B', stroke: '$ink', strokeWidth: 1.2 } },
      { tag: 'circle', attrs: { cx: 48, cy: 30.5, r: 3.6, fill: '#10B981', stroke: '$ink', strokeWidth: 1.2 } },
      // Mini title pill line
      { tag: 'rect', attrs: { x: 64, y: 28, width: 32, height: 5, rx: 2.5, fill: '#CBD5E1' } },
      // Subtle top terminal code line
      { tag: 'line', attrs: { x1: 26, y1: 54, x2: 44, y2: 54, stroke: '#64748B', strokeWidth: 3.2, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 50, y1: 54, x2: 84, y2: 54, stroke: '$accentLight', strokeWidth: 3.2, strokeLinecap: 'round', strokeOpacity: 0.75 } },
      // Active chevron prompt
      {
        tag: 'polyline',
        attrs: {
          points: '26,65 38,73.5 26,82',
          fill: 'none',
          stroke: '$accentLight',
          strokeWidth: 4.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      },
      // Glowing animated block cursor
      {
        tag: 'rect',
        attrs: {
          x: 46,
          y: 66,
          width: 15,
          height: 16,
          rx: 3,
          fill: '$gradMain',
          stroke: '$paper',
          strokeWidth: 1.4,
        },
        anim: { name: 'dc-blink', duration: 1.0, origin: '53px 74px', easing: 'steps(2, start)' },
      },
      // Trailing syntax token bar
      { tag: 'line', attrs: { x1: 68, y1: 74, x2: 91, y2: 74, stroke: '#475569', strokeWidth: 3.2, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'git-merge-ticket',
    name: 'Merge Ticket',
    componentName: 'GitMergeTicketSticker',
    category: 'Developer & Code',
    motionLabel: 'Gentle Float',
    description: 'Perforated transit-style commit stub with metallic punch notches and shaded merge graph.',
    useCase: 'PR dashboards, open-source READMEs, engineering changelogs',
    tags: ['git', 'merge', 'branch', 'ticket', 'pr', 'code'],
    defaultAccent: '#059669',
    defaultFinish: 'matte',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M14 28 H106 V49 A9 9 0 0 0 106 71 V92 H14 V71 A9 9 0 0 0 14 49 Z',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.2, origin: '60px 60px' },
        children: [
          // Ticket drop rim
          {
            tag: 'path',
            attrs: {
              d: 'M14 31 H106 V52 A9 9 0 0 0 106 74 V95 H14 V74 A9 9 0 0 0 14 52 Z',
              fill: '$accentDark',
            },
          },
          // Cardstock ticket body
          {
            tag: 'path',
            attrs: {
              d: 'M14 28 H106 V49 A9 9 0 0 0 106 71 V92 H14 V71 A9 9 0 0 0 14 49 Z',
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Left colored stub section
          {
            tag: 'path',
            attrs: {
              d: 'M14 28 H34 V92 H14 V71 A9 9 0 0 0 14 49 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.6,
              strokeLinejoin: 'round',
            },
          },
          // Perforation dashed seam
          {
            tag: 'line',
            attrs: { x1: 34, y1: 34, x2: 34, y2: 86, stroke: '$paper', strokeWidth: 2, strokeDasharray: '3 4' },
          },
          // Main trunk rail
          {
            tag: 'line',
            attrs: { x1: 52, y1: 43, x2: 52, y2: 77, stroke: '$ink', strokeWidth: 4.2, strokeLinecap: 'round' },
          },
          // Curved branch path
          {
            tag: 'path',
            attrs: {
              d: 'M52 44 C69 44 74 56 83 71',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 4.2,
              strokeLinecap: 'round',
            },
          },
          // Commit nodes with inner shine
          { tag: 'circle', attrs: { cx: 52, cy: 43, r: 7.5, fill: '$gradMain', stroke: '$ink', strokeWidth: 2.4 } },
          { tag: 'circle', attrs: { cx: 52, cy: 43, r: 2.4, fill: '$paper' } },
          { tag: 'circle', attrs: { cx: 52, cy: 77, r: 7.5, fill: '$gradSoft', stroke: '$ink', strokeWidth: 2.4 } },
          { tag: 'circle', attrs: { cx: 83, cy: 73, r: 7.5, fill: '$gradMain', stroke: '$ink', strokeWidth: 2.4 } },
          { tag: 'circle', attrs: { cx: 83, cy: 73, r: 2.4, fill: '$paper' } },
        ],
      },
    ],
  },
  {
    id: 'fast-build-bolt',
    name: 'Fast Build Bolt',
    componentName: 'FastBuildBoltSticker',
    category: 'Developer & Code',
    motionLabel: 'Charge Pulse',
    description: 'Beveled hexagonal speed badge framing a faceted golden-edge lightning crystal.',
    useCase: 'Performance benchmarks, instant deploy highlights, speed stats',
    tags: ['bolt', 'fast', 'speed', 'performance', 'lightning', 'build'],
    defaultAccent: '#D97706',
    defaultFinish: 'foil',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '60,11 103,35 103,85 60,109 17,85 17,35' } },
    ],
    layers: [
      // Hex outer bevel
      {
        tag: 'polygon',
        attrs: { points: '60,14 103,38 103,88 60,112 17,88 17,38', fill: '$ink' },
      },
      // Main hex casing
      {
        tag: 'polygon',
        attrs: {
          points: '60,11 103,35 103,85 60,109 17,85 17,35',
          fill: '$gradDark',
          stroke: '$ink',
          strokeWidth: 2.8,
          strokeLinejoin: 'round',
        },
      },
      // Inner recessed chamber
      {
        tag: 'polygon',
        attrs: {
          points: '60,19 95,39 95,81 60,101 25,81 25,39',
          fill: '$gradSoft',
          stroke: '$accentMid',
          strokeWidth: 1.8,
          strokeLinejoin: 'round',
        },
      },
      // Sculpted lightning bolt
      {
        tag: 'g',
        anim: { name: 'dc-heartbeat', duration: 1.9, origin: '60px 60px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M66 28 L39 65 H58 L53 94 L83 54 H63 Z',
              fill: '$accentDark',
              fillOpacity: 0.35,
            },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M65 25 L38 62 H57 L52 92 L82 52 H62 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Specular left facet highlight
          {
            tag: 'path',
            attrs: {
              d: 'M61 32 L45 58 H55',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 2.4,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              strokeOpacity: 0.72,
            },
          },
        ],
      },
    ],
  },
  {
    id: 'api-key-tag',
    name: 'API Key Tag',
    componentName: 'ApiKeyTagSticker',
    category: 'Developer & Code',
    motionLabel: 'Pendulum Swing',
    description: 'Boutique studio key fob with brass grommet eyelet, engraved plaque, and metallic bit key.',
    useCase: 'Developer portals, token settings, SDK quickstarts',
    tags: ['api', 'key', 'token', 'auth', 'tag', 'security'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M60 12 L94 39 V97 C94 102 90 106 85 106 H35 C30 106 26 102 26 97 V39 Z' } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-swing', duration: 2.9, origin: '60px 26px' },
        children: [
          // Fob body
          {
            tag: 'path',
            attrs: {
              d: 'M60 12 L94 39 V97 C94 102 90 106 85 106 H35 C30 106 26 102 26 97 V39 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Stitched inner border
          {
            tag: 'path',
            attrs: {
              d: 'M60 18 L88 41 V95 C88 97.5 86.5 99 84 99 H36 C33.5 99 32 97.5 32 95 V41 Z',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 1.2,
              strokeDasharray: '3 3',
              strokeOpacity: 0.5,
            },
          },
          // Brass grommet ring
          { tag: 'circle', attrs: { cx: 60, cy: 29, r: 8, fill: '$gradGold', stroke: '$ink', strokeWidth: 2 } },
          { tag: 'circle', attrs: { cx: 60, cy: 29, r: 4, fill: '$paper', stroke: '$ink', strokeWidth: 1.8 } },
          // Recessed ivory nameplate
          {
            tag: 'rect',
            attrs: {
              x: 37,
              y: 45,
              width: 46,
              height: 49,
              rx: 8,
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.4,
            },
          },
          // Sculpted brass key emblem
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 9, fill: '$gradGold', stroke: '$ink', strokeWidth: 2.3 } },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 3.2, fill: '$paper', stroke: '$ink', strokeWidth: 1.6 } },
          {
            tag: 'path',
            attrs: {
              d: 'M60 69 V86 M60 79 H68 M60 85 H66',
              stroke: '$ink',
              strokeWidth: 3.4,
              strokeLinecap: 'round',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'pixel-cursor',
    name: 'Click Cursor',
    componentName: 'PixelCursorSticker',
    category: 'Developer & Code',
    motionLabel: 'Click Ripple',
    description: 'Sculpted faceted studio pointer emitting concentric interactive click ripples from its tip.',
    useCase: 'Interactive tutorials, CTA accents, design system docs',
    tags: ['cursor', 'pointer', 'click', 'interactive', 'ui'],
    defaultAccent: '#2563EB',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M28 20 L94 59 L64 68 L79 97 L65 104 L50 75 L28 93 Z' } },
    ],
    layers: [
      // Animated click ripple rings
      {
        tag: 'circle',
        attrs: { cx: 31, cy: 24, r: 15, fill: 'none', stroke: '$accent', strokeWidth: 3.2 },
        anim: { name: 'dc-click-ripple', duration: 1.8, origin: '31px 24px' },
      },
      {
        tag: 'circle',
        attrs: { cx: 31, cy: 24, r: 9, fill: 'none', stroke: '$accentLight', strokeWidth: 2.2 },
        anim: { name: 'dc-click-ripple', duration: 1.8, delay: 0.45, origin: '31px 24px' },
      },
      // Outer crisp white arrow frame
      {
        tag: 'path',
        attrs: {
          d: 'M30 22 L92 59 L63 68 L78 96 L65 103 L50 75 L30 92 Z',
          fill: '$gradPaper',
          stroke: '$ink',
          strokeWidth: 3,
          strokeLinejoin: 'round',
        },
      },
      // Left lit bevel facet
      {
        tag: 'path',
        attrs: {
          d: 'M36 33 L80 59 L56 66 L36 81 Z',
          fill: '$gradMain',
        },
      },
      // Right darker bevel facet on stem
      {
        tag: 'path',
        attrs: {
          d: 'M56 66 L61 65 L73 93 L67 96 Z',
          fill: '$accentDark',
        },
      },
      // Subtle specular edge highlight
      {
        tag: 'line',
        attrs: { x1: 37, y1: 35, x2: 37, y2: 76, stroke: '$paper', strokeWidth: 2, strokeLinecap: 'round', strokeOpacity: 0.55 },
      },
    ],
  },
  {
    id: 'open-source-heart',
    name: 'Open Source Heart',
    componentName: 'OpenSourceHeartSticker',
    category: 'Developer & Code',
    motionLabel: 'Double Beat',
    description: 'Glossy sculpted heart decal with curved specular dome highlight and crisp code chevrons.',
    useCase: 'Sponsor panels, thank-you notes, community footers',
    tags: ['heart', 'love', 'open-source', 'sponsor', 'community'],
    defaultAccent: '#E11D48',
    defaultFinish: 'glossy',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M60 102 C60 102 16 74 16 43 C16 26 29 16 44 16 C52 16 57 20 60 27 C63 20 68 16 76 16 C91 16 104 26 104 43 C104 74 60 102 60 102 Z',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-heartbeat', duration: 1.75, origin: '60px 60px' },
        children: [
          // Depth offset bottom rim
          {
            tag: 'path',
            attrs: {
              d: 'M60 104 C60 104 17 77 17 46 C17 29 30 19 44 19 C52 19 57 23 60 30 C63 23 68 19 76 19 C90 19 103 29 103 46 C103 77 60 104 60 104 Z',
              fill: '$accentDeep',
            },
          },
          // Main glossy heart body
          {
            tag: 'path',
            attrs: {
              d: 'M60 101 C60 101 17 74 17 43 C17 26 30 16 44 16 C52 16 57 20 60 27 C63 20 68 16 76 16 C90 16 103 26 103 43 C103 74 60 101 60 101 Z',
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
              strokeLinejoin: 'round',
            },
          },
          // Curved lobe specular highlights
          {
            tag: 'path',
            attrs: {
              d: 'M29 37 C31 28 39 24 46 26',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 4,
              strokeLinecap: 'round',
              strokeOpacity: 0.72,
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 30, cy: 46, r: 2.3, fill: '$paper', fillOpacity: 0.72 },
          },
          // Crisp code emblem </>
          {
            tag: 'polyline',
            attrs: {
              points: '46,52 37,60 46,68',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 4,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'polyline',
            attrs: {
              points: '74,52 83,60 74,68',
              fill: 'none',
              stroke: '$paper',
              strokeWidth: 4,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'line',
            attrs: { x1: 64, y1: 48, x2: 56, y2: 72, stroke: '$accentSoft', strokeWidth: 3.8, strokeLinecap: 'round' },
          },
        ],
      },
    ],
  },
  {
    id: 'beta-tag',
    name: 'Beta Ticket',
    componentName: 'BetaTagSticker',
    category: 'Developer & Code',
    motionLabel: 'Subtle Tilt',
    description: 'Industrial baggage-claim BETA tag with metallic eyelet, serial stripes, and crisp plate.',
    useCase: 'Experimental lab features, preview dashboards, early access',
    tags: ['beta', 'tag', 'preview', 'lab', 'early-access'],
    defaultAccent: '#2563EB',
    defaultFinish: 'matte',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 11, y: 31, width: 98, height: 58, rx: 14 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.1, origin: '60px 60px' },
        children: [
          {
            tag: 'rect',
            attrs: { x: 12, y: 35, width: 96, height: 55, rx: 14, fill: '$accentDeep' },
          },
          {
            tag: 'rect',
            attrs: {
              x: 12,
              y: 31,
              width: 96,
              height: 55,
              rx: 14,
              fill: '$gradMain',
              stroke: '$ink',
              strokeWidth: 2.8,
            },
          },
          // Metallic grommet eyelet
          { tag: 'circle', attrs: { cx: 26, cy: 58.5, r: 7.5, fill: '$gradGold', stroke: '$ink', strokeWidth: 2 } },
          { tag: 'circle', attrs: { cx: 26, cy: 58.5, r: 3.5, fill: '$paper', stroke: '$ink', strokeWidth: 1.6 } },
          // Crisp porcelain badge face
          {
            tag: 'rect',
            attrs: {
              x: 39,
              y: 39,
              width: 61,
              height: 39,
              rx: 9,
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.3,
            },
          },
          // Micro barcode ticks along bottom
          { tag: 'line', attrs: { x1: 47, y1: 72, x2: 92, y2: 72, stroke: '$accentMid', strokeWidth: 2, strokeDasharray: '4 3' } },
          {
            tag: 'text',
            attrs: {
              x: 69.5,
              y: 63,
              textAnchor: 'middle',
              fill: '$ink',
              fontSize: 16,
              fontWeight: 900,
              fontFamily: 'ui-monospace, SFMono-Regular, monospace',
              letterSpacing: '0.07em',
            },
            text: 'BETA',
          },
        ],
      },
    ],
  },
  {
    id: 'command-key',
    name: 'Shortcut Keycap',
    componentName: 'CommandKeySticker',
    category: 'Developer & Code',
    motionLabel: 'Key Press',
    description: 'Sculpted PBT mechanical keycap with beveled lower skirt, concave dish, and tactile press.',
    useCase: 'Command palette hints, productivity shortcuts, docs callouts',
    tags: ['keyboard', 'shortcut', 'keycap', 'cmd', 'command', 'tool'],
    defaultAccent: '#2563EB',
    defaultFinish: 'matte',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 16, y: 15, width: 88, height: 90, rx: 19 } },
    ],
    layers: [
      // Lower 3D skirt housing
      {
        tag: 'rect',
        attrs: {
          x: 16,
          y: 23,
          width: 88,
          height: 82,
          rx: 18,
          fill: '$gradDark',
          stroke: '$ink',
          strokeWidth: 2.8,
        },
      },
      // Animated keycap crown pressing down
      {
        tag: 'g',
        anim: { name: 'dc-tuck', duration: 1.9, origin: '60px 58px' },
        children: [
          {
            tag: 'rect',
            attrs: {
              x: 17,
              y: 15,
              width: 86,
              height: 76,
              rx: 16,
              fill: '$gradPaper',
              stroke: '$ink',
              strokeWidth: 2.8,
            },
          },
          // Concave sculpted top dish
          {
            tag: 'rect',
            attrs: {
              x: 26,
              y: 22,
              width: 68,
              height: 60,
              rx: 11,
              fill: '$gradSoft',
              stroke: '#CBD5E1',
              strokeWidth: 1.5,
            },
          },
          // Top edge rim specular
          {
            tag: 'line',
            attrs: { x1: 34, y1: 25, x2: 86, y2: 25, stroke: '$paper', strokeWidth: 2.2, strokeLinecap: 'round' },
          },
          // Crisp command symbol
          {
            tag: 'path',
            attrs: {
              d: 'M48 44 A6 6 0 1 1 54 38 V66 A6 6 0 1 1 48 60 H72 A6 6 0 1 1 66 66 V38 A6 6 0 1 1 72 44 Z',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 4.2,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
        ],
      },
    ],
  },
];

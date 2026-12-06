import type { StickerDefinition } from '../types';

export const DEVELOPER_STICKERS: StickerDefinition[] = [
  {
    id: 'terminal-prompt',
    name: 'Terminal Prompt',
    componentName: 'TerminalPromptSticker',
    category: 'Developer & Code',
    motionLabel: 'Cursor Blink',
    description: 'Sleek jet-black CLI sticker with bright traffic dots and blinking cursor.',
    useCase: 'Developer docs, CLI install sections, engineering portfolios',
    tags: ['terminal', 'cli', 'code', 'shell', 'dev', 'cursor'],
    defaultAccent: '#6579F5',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    featuredInHero: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 12, y: 21, width: 96, height: 78, rx: 18 } },
    ],
    layers: [
      {
        tag: 'rect',
        attrs: { x: 12, y: 21, width: 96, height: 78, rx: 18, fill: '#141414' },
      },
      // Clean subtle top header band
      {
        tag: 'path',
        attrs: {
          d: 'M12 39 C12 29 20 21 30 21 H90 C100 21 108 29 108 39 V43 H12 Z',
          fill: '#262626',
        },
      },
      // Crisp vivid window dots
      { tag: 'circle', attrs: { cx: 26, cy: 32, r: 4, fill: '#FF5A52' } },
      { tag: 'circle', attrs: { cx: 38, cy: 32, r: 4, fill: '#F7C631' } },
      { tag: 'circle', attrs: { cx: 50, cy: 32, r: 4, fill: '#22C55E' } },
      // Minimal code lines
      {
        tag: 'rect',
        attrs: { x: 26, y: 53, width: 22, height: 5.5, rx: 2.75, fill: '#52525B' },
      },
      {
        tag: 'rect',
        attrs: { x: 54, y: 53, width: 38, height: 5.5, rx: 2.75, fill: '$accentLight' },
      },
      // Bold prompt chevron
      {
        tag: 'polyline',
        attrs: {
          points: '27,67 39,75.5 27,84',
          fill: 'none',
          stroke: '$accent',
          strokeWidth: 5.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
      },
      // Blinking emerald block cursor
      {
        tag: 'rect',
        attrs: { x: 48, y: 67, width: 14, height: 17, rx: 3.5, fill: '#22C55E' },
        anim: {
          name: 'dc-blink',
          duration: 1.0,
          origin: '55px 75px',
          easing: 'steps(2, start)',
        },
      },
      {
        tag: 'rect',
        attrs: { x: 69, y: 73, width: 24, height: 5.5, rx: 2.75, fill: '#3F3F46' },
      },
    ],
  },
  {
    id: 'git-merge-ticket',
    name: 'Merge Ticket',
    componentName: 'GitMergeTicketSticker',
    category: 'Developer & Code',
    motionLabel: 'Gentle Float',
    description: 'Color-blocked notched commit stub with crisp merge branch graph.',
    useCase: 'PR dashboards, open-source READMEs, engineering changelogs',
    tags: ['git', 'merge', 'branch', 'ticket', 'pr', 'code'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M14 27 H106 V49 A9 9 0 0 0 106 71 V93 H14 V71 A9 9 0 0 0 14 49 Z',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-float', duration: 3.2, origin: '60px 60px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M14 27 H106 V49 A9 9 0 0 0 106 71 V93 H14 V71 A9 9 0 0 0 14 49 Z',
              fill: '#FFFFFF',
            },
          },
          // Bold emerald left stub
          {
            tag: 'path',
            attrs: {
              d: 'M14 27 H36 V93 H14 V71 A9 9 0 0 0 14 49 Z',
              fill: '$accent',
            },
          },
          // Subtle perforation line
          {
            tag: 'line',
            attrs: {
              x1: 36,
              y1: 33,
              x2: 36,
              y2: 87,
              stroke: '#FFFFFF',
              strokeWidth: 2.5,
              strokeDasharray: '4 4',
            },
          },
          // Trunk rail
          {
            tag: 'line',
            attrs: {
              x1: 55,
              y1: 42,
              x2: 55,
              y2: 78,
              stroke: '#141414',
              strokeWidth: 5.5,
              strokeLinecap: 'round',
            },
          },
          // Curved merge branch
          {
            tag: 'path',
            attrs: {
              d: 'M55 43 C72 43 76 56 84 72',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 5.5,
              strokeLinecap: 'round',
            },
          },
          // Commit nodes
          { tag: 'circle', attrs: { cx: 55, cy: 42, r: 8, fill: '$accent' } },
          { tag: 'circle', attrs: { cx: 55, cy: 42, r: 3, fill: '#FFFFFF' } },
          { tag: 'circle', attrs: { cx: 55, cy: 78, r: 8, fill: '#141414' } },
          { tag: 'circle', attrs: { cx: 55, cy: 78, r: 3, fill: '#FFFFFF' } },
          { tag: 'circle', attrs: { cx: 84, cy: 74, r: 8, fill: '#F7C631' } },
          { tag: 'circle', attrs: { cx: 84, cy: 74, r: 3, fill: '#141414' } },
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
    description: 'Pure sculptural golden lightning bolt with crisp two-tone facets and electric sparks.',
    useCase: 'Performance benchmarks, instant deploy highlights, speed stats',
    tags: ['bolt', 'fast', 'speed', 'performance', 'lightning', 'build'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: { d: 'M68 12 L27 65 H54 L46 108 L93 52 H65 Z' },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-heartbeat', duration: 1.85, origin: '60px 60px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M68 12 L27 65 H54 L46 108 L93 52 H65 Z',
              fill: '$accent',
            },
          },
          // Lower right warm amber facet
          {
            tag: 'path',
            attrs: {
              d: 'M65 52 H93 L46 108 L54 65 Z',
              fill: '#FF9F1C',
              fillOpacity: 0.45,
            },
          },
          // Crisp highlight slash
          {
            tag: 'path',
            attrs: {
              d: 'M61 25 L39 58 H52',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 4.5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              strokeOpacity: 0.85,
            },
          },
          // Electric accent sparks
          {
            tag: 'circle',
            attrs: { cx: 88, cy: 28, r: 4.5, fill: '#3B55E6' },
          },
          {
            tag: 'circle',
            attrs: { cx: 29, cy: 90, r: 4, fill: '#FF5A52' },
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
    description: 'Vibrant cobalt key fob with sunny grommet eyelet and minimal key emblem.',
    useCase: 'Developer portals, token settings, SDK quickstarts',
    tags: ['api', 'key', 'token', 'auth', 'tag', 'security'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M60 12 L94 38 V96 C94 102 89 107 83 107 H37 C31 107 26 102 26 96 V38 Z',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-swing', duration: 2.9, origin: '60px 26px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M60 12 L94 38 V96 C94 102 89 107 83 107 H37 C31 107 26 102 26 96 V38 Z',
              fill: '$accent',
            },
          },
          // Brass eyelet
          { tag: 'circle', attrs: { cx: 60, cy: 29, r: 8, fill: '#F7C631' } },
          { tag: 'circle', attrs: { cx: 60, cy: 29, r: 4, fill: '#FFFFFF' } },
          // Crisp white center plate
          {
            tag: 'rect',
            attrs: { x: 36, y: 45, width: 48, height: 50, rx: 10, fill: '#FFFFFF' },
          },
          // Minimalist bold key glyph
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 9.5, fill: '#F7C631' } },
          { tag: 'circle', attrs: { cx: 60, cy: 60, r: 3.6, fill: '#FFFFFF' } },
          {
            tag: 'path',
            attrs: {
              d: 'M60 69 V86 M60 79 H69 M60 85 H66',
              stroke: '#141414',
              strokeWidth: 4.5,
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
    description: 'Bold faceted cobalt pointer emitting vibrant concentric click ripples.',
    useCase: 'Interactive tutorials, CTA accents, design system docs',
    tags: ['cursor', 'pointer', 'click', 'interactive', 'ui'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 30, cy: 23, r: 16 } },
      {
        tag: 'path',
        attrs: { d: 'M27 19 L95 59 L64 68 L80 98 L65 105 L49 75 L27 94 Z' },
      },
    ],
    layers: [
      {
        tag: 'circle',
        attrs: {
          cx: 30,
          cy: 23,
          r: 13,
          fill: 'none',
          stroke: '#F7C631',
          strokeWidth: 4,
        },
        anim: { name: 'dc-click-ripple', duration: 1.8, origin: '30px 23px' },
      },
      {
        tag: 'circle',
        attrs: {
          cx: 30,
          cy: 23,
          r: 9,
          fill: 'none',
          stroke: '$accentLight',
          strokeWidth: 3,
        },
        anim: {
          name: 'dc-click-ripple',
          duration: 1.8,
          delay: 0.45,
          origin: '30px 23px',
        },
      },
      // Main bold cursor silhouette
      {
        tag: 'path',
        attrs: {
          d: 'M29 21 L93 59 L63 68 L79 97 L65 104 L49 75 L29 93 Z',
          fill: '$accent',
        },
      },
      // Shaded right bevel
      {
        tag: 'path',
        attrs: {
          d: 'M29 21 L93 59 L63 68 L79 97 L65 104 L53 71 Z',
          fill: '$accentDark',
          fillOpacity: 0.42,
        },
      },
      // Crisp white specular slash
      {
        tag: 'line',
        attrs: {
          x1: 36,
          y1: 35,
          x2: 36,
          y2: 76,
          stroke: '#FFFFFF',
          strokeWidth: 4,
          strokeLinecap: 'round',
          strokeOpacity: 0.72,
        },
      },
    ],
  },
  {
    id: 'open-source-heart',
    name: 'Open Source Heart',
    componentName: 'OpenSourceHeartSticker',
    category: 'Developer & Code',
    motionLabel: 'Double Beat',
    description: 'Plump flat-illustrated coral heart with glossy berry highlight and code brackets.',
    useCase: 'Sponsor panels, thank-you notes, community footers',
    tags: ['heart', 'love', 'open-source', 'sponsor', 'community'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      {
        tag: 'path',
        attrs: {
          d: 'M60 103 C60 103 15 74 15 43 C15 26 28 15 44 15 C52 15 57 19 60 27 C63 19 68 15 76 15 C92 15 105 26 105 43 C105 74 60 103 60 103 Z',
        },
      },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-heartbeat', duration: 1.75, origin: '60px 60px' },
        children: [
          {
            tag: 'path',
            attrs: {
              d: 'M60 103 C60 103 15 74 15 43 C15 26 28 15 44 15 C52 15 57 19 60 27 C63 19 68 15 76 15 C92 15 105 26 105 43 C105 74 60 103 60 103 Z',
              fill: '$accent',
            },
          },
          // Playful flat-berry specular highlight
          {
            tag: 'path',
            attrs: {
              d: 'M27 37 C29 27 38 23 46 25',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 5.5,
              strokeLinecap: 'round',
              strokeOpacity: 0.68,
            },
          },
          {
            tag: 'circle',
            attrs: { cx: 28, cy: 48, r: 3, fill: '#FFFFFF', fillOpacity: 0.68 },
          },
          // Crisp code emblem </>
          {
            tag: 'polyline',
            attrs: {
              points: '45,51 35,60 45,69',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'polyline',
            attrs: {
              points: '75,51 85,60 75,69',
              fill: 'none',
              stroke: '#FFFFFF',
              strokeWidth: 5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
          {
            tag: 'line',
            attrs: {
              x1: 64,
              y1: 47,
              x2: 56,
              y2: 73,
              stroke: '#FFE46B',
              strokeWidth: 4.8,
              strokeLinecap: 'round',
            },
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
    description: 'High-contrast jet and periwinkle studio BETA tag with bold punch hole.',
    useCase: 'Experimental lab features, preview dashboards, early access',
    tags: ['beta', 'tag', 'preview', 'lab', 'early-access'],
    defaultAccent: '#6579F5',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 11, y: 31, width: 98, height: 58, rx: 16 } },
    ],
    layers: [
      {
        tag: 'g',
        anim: { name: 'dc-tilt', duration: 3.1, origin: '60px 60px' },
        children: [
          {
            tag: 'rect',
            attrs: { x: 11, y: 31, width: 98, height: 58, rx: 16, fill: '#141414' },
          },
          // Left colored punch tab
          {
            tag: 'path',
            attrs: {
              d: 'M27 31 H39 V89 H27 C18.2 89 11 81.8 11 73 V47 C11 38.2 18.2 31 27 31 Z',
              fill: '$accent',
            },
          },
          { tag: 'circle', attrs: { cx: 25, cy: 60, r: 5.5, fill: '#FFFFFF' } },
          {
            tag: 'text',
            attrs: {
              x: 73,
              y: 63,
              textAnchor: 'middle',
              fill: '#FFFFFF',
              fontSize: 18,
              fontWeight: 900,
              fontFamily: 'ui-monospace, SFMono-Regular, monospace',
              letterSpacing: '0.08em',
            },
            text: 'BETA',
          },
          {
            tag: 'rect',
            attrs: { x: 51, y: 71, width: 44, height: 4.5, rx: 2.25, fill: '#F7C631' },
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
    description: 'Chunky two-tone mechanical keycap with crisp cobalt command glyph.',
    useCase: 'Command palette hints, productivity shortcuts, docs callouts',
    tags: ['keyboard', 'shortcut', 'keycap', 'cmd', 'command', 'tool'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 15, y: 15, width: 90, height: 90, rx: 22 } },
    ],
    layers: [
      // Deep keycap lower skirt
      {
        tag: 'rect',
        attrs: { x: 15, y: 24, width: 90, height: 81, rx: 21, fill: '#141414' },
      },
      // Animated top keycap pressing down
      {
        tag: 'g',
        anim: { name: 'dc-tuck', duration: 1.9, origin: '60px 58px' },
        children: [
          {
            tag: 'rect',
            attrs: { x: 15, y: 15, width: 90, height: 78, rx: 21, fill: '$accent' },
          },
          {
            tag: 'rect',
            attrs: { x: 23, y: 22, width: 74, height: 63, rx: 15, fill: '#FFFFFF' },
          },
          {
            tag: 'path',
            attrs: {
              d: 'M48 45 A6.5 6.5 0 1 1 54.5 38.5 V68.5 A6.5 6.5 0 1 1 48 62 H72 A6.5 6.5 0 1 1 65.5 68.5 V38.5 A6.5 6.5 0 1 1 72 45 Z',
              fill: 'none',
              stroke: '$accent',
              strokeWidth: 5,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            },
          },
        ],
      },
    ],
  },
];

import type { StickerDefinition } from '../types';

export const STATIC_DEV_UI_STICKERS: StickerDefinition[] = [
  {
    id: 'floppy-save',
    name: 'Floppy Disk',
    componentName: 'FloppyDiskSticker',
    category: 'Developer & Code',
    motionLabel: 'Static',
    description: 'Retro 3.5-inch cobalt floppy disk with brushed metal shutter and ruled label.',
    useCase: 'Save state dialogs, developer blogs, retro UI themes',
    tags: ['floppy', 'save', 'retro', 'disk', 'developer', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M20 20 H88 L100 32 V94 C100 97.3 97.3 100 94 100 H26 C22.7 100 20 97.3 20 94 Z' } },
    ],
    layers: [
      { tag: 'path', attrs: { d: 'M20 20 H88 L100 32 V94 C100 97.3 97.3 100 94 100 H26 C22.7 100 20 97.3 20 94 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3, strokeLinejoin: 'round' } },
      // Top metal shutter
      { tag: 'rect', attrs: { x: 36, y: 20, width: 42, height: 28, rx: 3, fill: '#E2E8F0', stroke: '#141414', strokeWidth: 2.5 } },
      { tag: 'rect', attrs: { x: 61, y: 25, width: 10, height: 18, rx: 2, fill: '#141414' } },
      // Ruled cream label
      { tag: 'rect', attrs: { x: 30, y: 58, width: 60, height: 40, rx: 4, fill: '#FFFDF7', stroke: '#141414', strokeWidth: 2.5 } },
      { tag: 'rect', attrs: { x: 30, y: 58, width: 60, height: 9, rx: 2, fill: '#FF5A52' } },
      { tag: 'line', attrs: { x1: 38, y1: 77, x2: 82, y2: 77, stroke: '#CBD5E1', strokeWidth: 2.8, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 38, y1: 87, x2: 70, y2: 87, stroke: '#CBD5E1', strokeWidth: 2.8, strokeLinecap: 'round' } },
    ],
  },
  {
    id: 'retro-crt',
    name: 'Retro CRT',
    componentName: 'RetroCrtSticker',
    category: 'Developer & Code',
    motionLabel: 'Static',
    description: 'Classic ivory desktop CRT computer showing a smiling cyan screen.',
    useCase: 'Portfolio headers, nostalgia projects, developer profiles',
    tags: ['computer', 'mac', 'crt', 'retro', 'developer', 'static'],
    defaultAccent: '#38BDF8',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 20, y: 16, width: 80, height: 88, rx: 12 } },
    ],
    layers: [
      // Outer ivory casing
      { tag: 'rect', attrs: { x: 20, y: 16, width: 80, height: 88, rx: 12, fill: '#FFFDF7', stroke: '#141414', strokeWidth: 3.2 } },
      // Bottom vent & base seam
      { tag: 'rect', attrs: { x: 20, y: 86, width: 80, height: 18, rx: 8, fill: '#E2E8F0', stroke: '#141414', strokeWidth: 3 } },
      // Recessed screen bezel
      { tag: 'rect', attrs: { x: 30, y: 26, width: 60, height: 44, rx: 8, fill: '#141414' } },
      { tag: 'rect', attrs: { x: 35, y: 31, width: 50, height: 34, rx: 5, fill: '$accent' } },
      // Happy computer screen face
      { tag: 'circle', attrs: { cx: 51, cy: 45, r: 3, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 69, cy: 45, r: 3, fill: '#141414' } },
      { tag: 'path', attrs: { d: 'M53 54 Q60 60 67 54', fill: 'none', stroke: '#141414', strokeWidth: 2.8, strokeLinecap: 'round' } },
      // Floppy slot & power LED
      { tag: 'rect', attrs: { x: 56, y: 76, width: 32, height: 4.5, rx: 2, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 35, cy: 78, r: 3.5, fill: '#22C55E' } },
    ],
  },
  {
    id: 'handheld-console',
    name: 'Pocket Console',
    componentName: 'PocketConsoleSticker',
    category: 'Developer & Code',
    motionLabel: 'Static',
    description: 'Compact retro handheld gaming console with D-pad and coral action buttons.',
    useCase: 'Game dev showcases, indie studios, playful empty states',
    tags: ['game', 'console', 'retro', 'pixel', 'play', 'static'],
    defaultAccent: '#6579F5',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M28 16 H92 C96 16 98 19 98 22 V84 C98 96 89 104 77 104 H28 C24 104 22 101 22 98 V22 C22 19 24 16 28 16 Z' } },
    ],
    layers: [
      { tag: 'path', attrs: { d: 'M28 16 H92 C96 16 98 19 98 22 V84 C98 96 89 104 77 104 H28 C24 104 22 101 22 98 V22 C22 19 24 16 28 16 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3.2 } },
      // Screen frame & LCD
      { tag: 'rect', attrs: { x: 31, y: 24, width: 58, height: 38, rx: 6, fill: '#141414' } },
      { tag: 'rect', attrs: { x: 38, y: 30, width: 44, height: 26, rx: 3, fill: '#A3E635' } },
      // Tiny pixel heart on screen
      { tag: 'rect', attrs: { x: 54, y: 38, width: 12, height: 10, rx: 2, fill: '#15803D' } },
      // D-pad
      { tag: 'rect', attrs: { x: 34, y: 74, width: 20, height: 7, rx: 2, fill: '#141414' } },
      { tag: 'rect', attrs: { x: 40.5, y: 67.5, width: 7, height: 20, rx: 2, fill: '#141414' } },
      // A / B buttons
      { tag: 'circle', attrs: { cx: 83, cy: 73, r: 6, fill: '#FF5A52', stroke: '#141414', strokeWidth: 2 } },
      { tag: 'circle', attrs: { cx: 69, cy: 83, r: 6, fill: '#F7C631', stroke: '#141414', strokeWidth: 2 } },
    ],
  },
  {
    id: 'git-branch-pill',
    name: 'Branch Pill',
    componentName: 'BranchPillSticker',
    category: 'Developer & Code',
    motionLabel: 'Static',
    description: 'High-contrast git feature branch badge with clean node graph.',
    useCase: 'Pull request cards, engineering docs, release notes',
    tags: ['git', 'branch', 'code', 'developer', 'pr', 'static'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 14, y: 33, width: 92, height: 54, rx: 27 } },
    ],
    layers: [
      { tag: 'rect', attrs: { x: 14, y: 33, width: 92, height: 54, rx: 27, fill: '#141414' } },
      // Branch lines
      { tag: 'line', attrs: { x1: 42, y1: 49, x2: 42, y2: 71, stroke: '#FFFFFF', strokeWidth: 4, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M42 71 C42 60 58 62 58 51', fill: 'none', stroke: '$accent', strokeWidth: 4, strokeLinecap: 'round' } },
      // Commit dots
      { tag: 'circle', attrs: { cx: 42, cy: 48, r: 5.5, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 42, cy: 72, r: 5.5, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 58, cy: 50, r: 5.5, fill: '$accent' } },
      // Branch label bars
      { tag: 'rect', attrs: { x: 70, y: 52, width: 22, height: 6, rx: 3, fill: '$accent' } },
      { tag: 'rect', attrs: { x: 70, y: 63, width: 15, height: 5, rx: 2.5, fill: '#71717A' } },
    ],
  },
  {
    id: 'bug-squash',
    name: 'Ladybug Fix',
    componentName: 'LadybugFixSticker',
    category: 'Developer & Code',
    motionLabel: 'Static',
    description: 'Vibrant crimson ladybug badge representing clean bug fixes and QA wins.',
    useCase: 'Bugfix changelog items, QA dashboards, issue trackers',
    tags: ['bug', 'fix', 'qa', 'ladybug', 'developer', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 64, r: 35 } },
      { tag: 'circle', attrs: { cx: 60, cy: 31, r: 17 } },
    ],
    layers: [
      // Legs
      { tag: 'line', attrs: { x1: 24, y1: 50, x2: 34, y2: 55, stroke: '#141414', strokeWidth: 4.5, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 22, y1: 68, x2: 32, y2: 68, stroke: '#141414', strokeWidth: 4.5, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 26, y1: 85, x2: 36, y2: 79, stroke: '#141414', strokeWidth: 4.5, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 96, y1: 50, x2: 86, y2: 55, stroke: '#141414', strokeWidth: 4.5, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 98, y1: 68, x2: 88, y2: 68, stroke: '#141414', strokeWidth: 4.5, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 94, y1: 85, x2: 84, y2: 79, stroke: '#141414', strokeWidth: 4.5, strokeLinecap: 'round' } },
      // Head
      { tag: 'circle', attrs: { cx: 60, cy: 33, r: 17, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 53, cy: 29, r: 2.5, fill: '#FFFFFF' } },
      { tag: 'circle', attrs: { cx: 67, cy: 29, r: 2.5, fill: '#FFFFFF' } },
      // Shell
      { tag: 'circle', attrs: { cx: 60, cy: 66, r: 33, fill: '$accent', stroke: '#141414', strokeWidth: 3.2 } },
      { tag: 'line', attrs: { x1: 60, y1: 35, x2: 60, y2: 99, stroke: '#141414', strokeWidth: 3.2 } },
      // Dots
      { tag: 'circle', attrs: { cx: 45, cy: 56, r: 5.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 75, cy: 56, r: 5.5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 47, cy: 78, r: 5, fill: '#141414' } },
      { tag: 'circle', attrs: { cx: 73, cy: 78, r: 5, fill: '#141414' } },
    ],
  },
  {
    id: 'plug-connect',
    name: 'API Plug',
    componentName: 'ApiPlugSticker',
    category: 'Developer & Code',
    motionLabel: 'Static',
    description: 'Clean cobalt electric plug symbol for integrations and webhook docs.',
    useCase: 'Integrations pages, webhook status, plugin marketplaces',
    tags: ['plug', 'api', 'integration', 'webhook', 'developer', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44 } },
    ],
    layers: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44, fill: '$accent' } },
      // Prongs
      { tag: 'rect', attrs: { x: 45, y: 27, width: 7, height: 18, rx: 3.5, fill: '#F7C631' } },
      { tag: 'rect', attrs: { x: 68, y: 27, width: 7, height: 18, rx: 3.5, fill: '#F7C631' } },
      // Plug body
      { tag: 'path', attrs: { d: 'M36 43 H84 V58 C84 71 73 81 60 81 C47 81 36 71 36 58 Z', fill: '#FFFFFF' } },
      // Cord neck
      { tag: 'rect', attrs: { x: 54, y: 80, width: 12, height: 15, rx: 4, fill: '#141414' } },
      // Lightning indicator
      { tag: 'polygon', attrs: { points: '62,49 53,61 60,61 58,72 67,59 60,59', fill: '$accent' } },
    ],
  },
  {
    id: 'folder-stack',
    name: 'Project Folder',
    componentName: 'ProjectFolderSticker',
    category: 'Developer & Code',
    motionLabel: 'Static',
    description: 'Vibrant marigold desktop folder peeking with crisp white asset sheets.',
    useCase: 'File managers, asset kits, starter template cards',
    tags: ['folder', 'files', 'assets', 'project', 'developer', 'static'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M16 34 C16 28 21 24 27 24 H48 L56 33 H93 C99 33 104 38 104 44 V88 C104 94 99 99 93 99 H27 C21 99 16 94 16 88 Z' } },
    ],
    layers: [
      // Back folder tab
      { tag: 'path', attrs: { d: 'M18 35 C18 29 22 25 28 25 H48 L55 34 H92 C98 34 102 38 102 44 V88 C102 94 98 98 92 98 H28 C22 98 18 94 18 88 Z', fill: '$accentDark', stroke: '#141414', strokeWidth: 3 } },
      // Peeking crisp white file sheet
      { tag: 'rect', attrs: { x: 27, y: 39, width: 66, height: 42, rx: 5, fill: '#FFFFFF', stroke: '#141414', strokeWidth: 2.4 } },
      { tag: 'line', attrs: { x1: 37, y1: 48, x2: 72, y2: 48, stroke: '#CBD5E1', strokeWidth: 3, strokeLinecap: 'round' } },
      // Front folder flap
      { tag: 'rect', attrs: { x: 18, y: 50, width: 84, height: 48, rx: 10, fill: '$accent', stroke: '#141414', strokeWidth: 3 } },
      // Clean label bar
      { tag: 'rect', attrs: { x: 30, y: 78, width: 32, height: 7, rx: 3.5, fill: '#FFFFFF', fillOpacity: 0.7 } },
    ],
  },
  {
    id: 'code-brackets',
    name: 'Code Pill',
    componentName: 'CodePillSticker',
    category: 'Developer & Code',
    motionLabel: 'Static',
    description: 'Bold syntax-highlighted angle brackets on a jet-black code capsule.',
    useCase: 'API docs, open-source READMEs, dev tool landing pages',
    tags: ['code', 'html', 'jsx', 'syntax', 'developer', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 14, y: 31, width: 92, height: 58, rx: 18 } },
    ],
    layers: [
      { tag: 'rect', attrs: { x: 14, y: 31, width: 92, height: 58, rx: 18, fill: '#141414' } },
      { tag: 'rect', attrs: { x: 19, y: 36, width: 82, height: 48, rx: 14, fill: 'none', stroke: '$accent', strokeWidth: 3 } },
      // < / >
      { tag: 'polyline', attrs: { points: '44,49 31,60 44,71', fill: 'none', stroke: '#FFFFFF', strokeWidth: 5.5, strokeLinecap: 'round', strokeLinejoin: 'round' } },
      { tag: 'line', attrs: { x1: 65, y1: 46, x2: 55, y2: 74, stroke: '#F7C631', strokeWidth: 5, strokeLinecap: 'round' } },
      { tag: 'polyline', attrs: { points: '76,49 89,60 76,71', fill: 'none', stroke: '#38BDF8', strokeWidth: 5.5, strokeLinecap: 'round', strokeLinejoin: 'round' } },
    ],
  },
  {
    id: 'wifi-bars',
    name: 'Signal Full',
    componentName: 'SignalFullSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Static',
    description: 'Crisp emerald connectivity medallion with three radiating Wi-Fi arcs.',
    useCase: 'Online indicators, edge status cards, network tools',
    tags: ['wifi', 'online', 'signal', 'status', 'network', 'static'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44 } },
    ],
    layers: [
      { tag: 'circle', attrs: { cx: 60, cy: 60, r: 44, fill: '$accent' } },
      { tag: 'path', attrs: { d: 'M32 51 C48 37 72 37 88 51', fill: 'none', stroke: '#FFFFFF', strokeWidth: 6.5, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M41 62 C52 53 68 53 79 62', fill: 'none', stroke: '#FFFFFF', strokeWidth: 6.5, strokeLinecap: 'round' } },
      { tag: 'path', attrs: { d: 'M50 73 C56 68 64 68 70 73', fill: 'none', stroke: '#FFFFFF', strokeWidth: 6.5, strokeLinecap: 'round' } },
      { tag: 'circle', attrs: { cx: 60, cy: 84, r: 5.5, fill: '#FFFFFF' } },
    ],
  },
  {
    id: 'battery-charged',
    name: '100% Charged',
    componentName: 'BatteryChargedSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Static',
    description: 'Full-charge battery badge glowing with bright emerald cells and bolt.',
    useCase: 'Performance metrics, energy dashboards, status headers',
    tags: ['battery', 'power', 'full', 'energy', 'status', 'static'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 14, y: 34, width: 84, height: 52, rx: 14 } },
      { tag: 'rect', attrs: { x: 96, y: 48, width: 10, height: 24, rx: 4 } },
    ],
    layers: [
      { tag: 'rect', attrs: { x: 96, y: 48, width: 10, height: 24, rx: 4, fill: '#141414' } },
      { tag: 'rect', attrs: { x: 14, y: 34, width: 84, height: 52, rx: 14, fill: '#141414' } },
      { tag: 'rect', attrs: { x: 22, y: 42, width: 20, height: 36, rx: 5, fill: '$accent' } },
      { tag: 'rect', attrs: { x: 46, y: 42, width: 20, height: 36, rx: 5, fill: '$accent' } },
      { tag: 'rect', attrs: { x: 70, y: 42, width: 20, height: 36, rx: 5, fill: '$accent' } },
      // Bright yellow bolt across center
      { tag: 'polygon', attrs: { points: '61,44 48,62 57,62 54,76 68,57 59,57', fill: '#F7C631', stroke: '#141414', strokeWidth: 2, strokeLinejoin: 'round' } },
    ],
  },
  {
    id: 'status-check-stamp',
    name: 'Approved Seal',
    componentName: 'ApprovedSealSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Static',
    description: 'Crisp tilted rectangular ink stamp with bold checkmark and verified bar.',
    useCase: 'Completed workflows, audit logs, invoice paid states',
    tags: ['approved', 'check', 'stamp', 'verified', 'status', 'static'],
    defaultAccent: '#22C55E',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 16, y: 31, width: 88, height: 58, rx: 14, transform: 'rotate(-7 60 60)' } },
    ],
    layers: [
      {
        tag: 'g',
        attrs: { transform: 'rotate(-7 60 60)' },
        children: [
          { tag: 'rect', attrs: { x: 16, y: 31, width: 88, height: 58, rx: 14, fill: '$accent' } },
          { tag: 'rect', attrs: { x: 22, y: 37, width: 76, height: 46, rx: 9, fill: 'none', stroke: '#FFFFFF', strokeWidth: 3, strokeDasharray: '6 4' } },
          { tag: 'circle', attrs: { cx: 40, cy: 60, r: 12, fill: '#FFFFFF' } },
          { tag: 'polyline', attrs: { points: '34,60 38.5,64.5 46.5,55.5', fill: 'none', stroke: '$accent', strokeWidth: 3.6, strokeLinecap: 'round', strokeLinejoin: 'round' } },
          { tag: 'text', attrs: { x: 56, y: 65, fill: '#FFFFFF', fontSize: 15, fontWeight: 800, fontFamily: 'system-ui, sans-serif' }, text: 'OK!' },
        ],
      },
    ],
  },
  {
    id: 'pro-crown-badge',
    name: 'Pro Crown',
    componentName: 'ProCrownSticker',
    category: 'Dashboard & Status',
    motionLabel: 'Static',
    description: 'Royal golden three-point crown studded with cobalt gems on dark slate.',
    useCase: 'Pro plan tiers, VIP badges, leaderboard leaders',
    tags: ['crown', 'pro', 'vip', 'premium', 'plan', 'static'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M18 42 L38 56 L60 28 L82 56 L102 42 L94 90 H26 Z' } },
    ],
    layers: [
      { tag: 'path', attrs: { d: 'M19 44 L39 58 L60 29 L81 58 L101 44 L93 88 H27 Z', fill: '$accent', stroke: '#141414', strokeWidth: 3.2, strokeLinejoin: 'round' } },
      // Crown base band
      { tag: 'rect', attrs: { x: 26, y: 78, width: 68, height: 13, rx: 5, fill: '#141414' } },
      // Jewels
      { tag: 'circle', attrs: { cx: 60, cy: 63, r: 6.5, fill: '#3B55E6' } },
      { tag: 'circle', attrs: { cx: 40, cy: 67, r: 4.5, fill: '#FF5A52' } },
      { tag: 'circle', attrs: { cx: 80, cy: 67, r: 4.5, fill: '#FF5A52' } },
      // Crown tip pearls
      { tag: 'circle', attrs: { cx: 60, cy: 28, r: 5.5, fill: '#FFFDF7', stroke: '#141414', strokeWidth: 2.2 } },
      { tag: 'circle', attrs: { cx: 19, cy: 43, r: 5, fill: '#FFFDF7', stroke: '#141414', strokeWidth: 2.2 } },
      { tag: 'circle', attrs: { cx: 101, cy: 43, r: 5, fill: '#FFFDF7', stroke: '#141414', strokeWidth: 2.2 } },
    ],
  },
  {
    id: 'new-burst-tag',
    name: 'New Tag',
    componentName: 'NewTagSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Static',
    description: 'Punchy tilted coral retail starburst shouting NEW for feature launches.',
    useCase: 'Feature announcements, pricing callouts, product drops',
    tags: ['new', 'launch', 'badge', 'promo', 'tag', 'static'],
    defaultAccent: '#FF5A52',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '60,13 71,28 90,22 89,41 106,50 94,65 103,83 84,86 79,104 60,95 41,104 36,86 17,83 26,65 14,50 31,41 30,22 49,28' } },
    ],
    layers: [
      { tag: 'polygon', attrs: { points: '60,13 71,28 90,22 89,41 106,50 94,65 103,83 84,86 79,104 60,95 41,104 36,86 17,83 26,65 14,50 31,41 30,22 49,28', fill: '$accent', stroke: '#141414', strokeWidth: 3, strokeLinejoin: 'round' } },
      { tag: 'text', attrs: { x: 60, y: 66, textAnchor: 'middle', fill: '#FFFFFF', fontSize: 22, fontWeight: 900, letterSpacing: '0.04em', transform: 'rotate(-8 60 60)', fontFamily: 'system-ui, sans-serif' }, text: 'NEW' },
    ],
  },
  {
    id: 'five-star-pill',
    name: '5-Star Badge',
    componentName: 'FiveStarBadgeSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Static',
    description: 'Clean golden rating capsule celebrating five-star reviews and praise.',
    useCase: 'Testimonials, app store ratings, social proof banners',
    tags: ['stars', 'rating', 'review', 'feedback', 'gold', 'static'],
    defaultAccent: '#F7C631',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'rect', attrs: { x: 14, y: 34, width: 92, height: 52, rx: 26 } },
    ],
    layers: [
      { tag: 'rect', attrs: { x: 14, y: 34, width: 92, height: 52, rx: 26, fill: '#141414' } },
      // Three crisp stars across the pill
      { tag: 'polygon', attrs: { points: '36,48 39,55 46,56 41,61 42,68 36,64.5 30,68 31,61 26,56 33,55', fill: '$accent' } },
      { tag: 'polygon', attrs: { points: '60,44 64,53 73,54 66,60.5 68,70 60,65.5 52,70 54,60.5 47,54 56,53', fill: '$accent' } },
      { tag: 'polygon', attrs: { points: '84,48 87,55 94,56 89,61 90,68 84,64.5 78,68 79,61 74,56 81,55', fill: '$accent' } },
    ],
  },
  {
    id: 'medal-ribbon',
    name: 'Gold Medal',
    componentName: 'GoldMedalSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Static',
    description: 'First-place golden medallion hanging from a vivid cobalt award ribbon.',
    useCase: 'Achievements, milestone unlocks, hackathon winners',
    tags: ['medal', 'award', 'winner', 'achievement', 'celebration', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'polygon', attrs: { points: '34,16 54,16 62,56 42,56' } },
      { tag: 'polygon', attrs: { points: '86,16 66,16 58,56 78,56' } },
      { tag: 'circle', attrs: { cx: 60, cy: 73, r: 30 } },
    ],
    layers: [
      // V-shaped award ribbons
      { tag: 'polygon', attrs: { points: '34,16 53,16 62,56 44,56', fill: '$accent', stroke: '#141414', strokeWidth: 2.8, strokeLinejoin: 'round' } },
      { tag: 'polygon', attrs: { points: '86,16 67,16 58,56 76,56', fill: '$accentDark', stroke: '#141414', strokeWidth: 2.8, strokeLinejoin: 'round' } },
      // Gold medal coin
      { tag: 'circle', attrs: { cx: 60, cy: 73, r: 30, fill: '#F7C631', stroke: '#141414', strokeWidth: 3.2 } },
      { tag: 'circle', attrs: { cx: 60, cy: 73, r: 22, fill: '#FDE047', stroke: '#D97706', strokeWidth: 2 } },
      // Crisp center star
      { tag: 'polygon', attrs: { points: '60,57 64.5,67 75,68 67,75 69.5,85 60,79.5 50.5,85 53,75 45,68 55.5,67', fill: '#FFFFFF' } },
    ],
  },
  {
    id: 'thumbs-up-hand',
    name: 'Nice One',
    componentName: 'NiceOneSticker',
    category: 'Celebration & Feedback',
    motionLabel: 'Static',
    description: 'Punchy comic-style thumbs-up hand with vibrant cobalt cuff sleeve.',
    useCase: 'Feedback confirmations, community upvotes, friendly reactions',
    tags: ['thumbs-up', 'like', 'approve', 'feedback', 'hand', 'static'],
    defaultAccent: '#3B55E6',
    defaultFinish: 'flat',
    viewBox: '0 0 120 120',
    isStatic: true,
    dieCutShapes: [
      { tag: 'path', attrs: { d: 'M18 54 H42 L54 22 C58 18 67 20 67 30 L64 46 H89 C97 46 102 52 100 60 L94 86 C92 93 86 98 78 98 H42 V100 H18 Z' } },
    ],
    layers: [
      // Hand palm & thumb
      { tag: 'path', attrs: { d: 'M38 54 L53 23 C56 18 66 20 66 30 L63 47 H88 C95 47 100 53 98 60 L92 85 C90 92 85 96 77 96 H38 Z', fill: '#F7C631', stroke: '#141414', strokeWidth: 3.2, strokeLinejoin: 'round' } },
      // Finger crease lines
      { tag: 'line', attrs: { x1: 79, y1: 60, x2: 96, y2: 60, stroke: '#141414', strokeWidth: 2.6, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 77, y1: 72, x2: 93, y2: 72, stroke: '#141414', strokeWidth: 2.6, strokeLinecap: 'round' } },
      { tag: 'line', attrs: { x1: 75, y1: 84, x2: 90, y2: 84, stroke: '#141414', strokeWidth: 2.6, strokeLinecap: 'round' } },
      // Accent sleeve cuff
      { tag: 'rect', attrs: { x: 18, y: 51, width: 24, height: 48, rx: 6, fill: '$accent', stroke: '#141414', strokeWidth: 3.2 } },
      { tag: 'circle', attrs: { cx: 30, cy: 86, r: 4, fill: '#FFFFFF' } },
    ],
  },
];

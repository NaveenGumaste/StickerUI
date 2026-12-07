export type AvatarVibe = 'All' | 'Studio' | 'Creative' | 'Playful' | 'Classic';

export interface AvatarPreset {
  id: string;
  name: string;
  archetype: string;
  vibe: Exclude<AvatarVibe, 'All'>;
  src: string;
  backdrop: string;
  alt: string;
}

export const AVATAR_VIBES: readonly AvatarVibe[] = [
  'All',
  'Studio',
  'Creative',
  'Playful',
  'Classic',
] as const;

export const AVATAR_PRESETS: readonly AvatarPreset[] = [
  {
    id: 'milo',
    name: 'Milo',
    archetype: 'Product Designer',
    vibe: 'Studio',
    src: '/avatars/milo.jpg',
    backdrop: '#C6E2FA',
    alt: '3D animated portrait of Milo wearing tortoiseshell glasses and a mustard sweater',
  },
  {
    id: 'clara',
    name: 'Clara',
    archetype: 'Editorial Illustrator',
    vibe: 'Creative',
    src: '/avatars/clara.jpg',
    backdrop: '#B7D0B5',
    alt: '3D animated portrait of Clara in a red knit beret and cream turtleneck',
  },
  {
    id: 'leo',
    name: 'Leo',
    archetype: 'Visual Storyteller',
    vibe: 'Playful',
    src: '/avatars/leo.jpg',
    backdrop: '#FAD8B5',
    alt: '3D animated portrait of Leo with curly hair, freckles, and a denim jacket',
  },
  {
    id: 'priya',
    name: 'Priya',
    archetype: 'Frontend Engineer',
    vibe: 'Studio',
    src: '/avatars/priya.jpg',
    backdrop: '#D5B8EE',
    alt: '3D animated portrait of Priya in an emerald hoodie and gold hoop earrings',
  },
  {
    id: 'soren',
    name: 'Soren',
    archetype: 'Motion Animator',
    vibe: 'Classic',
    src: '/avatars/soren.jpg',
    backdrop: '#CBEAD8',
    alt: '3D animated portrait of Soren with blonde hair, short beard, and knit cardigan',
  },
  {
    id: 'amara',
    name: 'Amara',
    archetype: 'Sound & UI Artist',
    vibe: 'Playful',
    src: '/avatars/amara.jpg',
    backdrop: '#FCE9A8',
    alt: '3D animated portrait of Amara with natural afro puffs and teal headphones',
  },
  {
    id: 'kenji',
    name: 'Kenji',
    archetype: 'Systems Architect',
    vibe: 'Classic',
    src: '/avatars/kenji.jpg',
    backdrop: '#C7DFF8',
    alt: '3D animated portrait of Kenji wearing wire-frame glasses and a navy mock-neck',
  },
  {
    id: 'sofia',
    name: 'Sofia',
    archetype: 'Design Writer',
    vibe: 'Creative',
    src: '/avatars/sofia.jpg',
    backdrop: '#F5CEA8',
    alt: '3D animated portrait of Sofia with chestnut waves and an amber scarf',
  },
  {
    id: 'theo',
    name: 'Theo',
    archetype: 'Indie Game Maker',
    vibe: 'Playful',
    src: '/avatars/theo.jpg',
    backdrop: '#F3DC9C',
    alt: '3D animated portrait of Theo in an olive beanie and striped shirt',
  },
  {
    id: 'zara',
    name: 'Zara',
    archetype: 'Art Director',
    vibe: 'Studio',
    src: '/avatars/zara.jpg',
    backdrop: '#E5B8BC',
    alt: '3D animated portrait of Zara in a cobalt blazer and pearl earrings',
  },
  {
    id: 'mateo',
    name: 'Mateo',
    archetype: 'Brand Creative',
    vibe: 'Playful',
    src: '/avatars/mateo.jpg',
    backdrop: '#A6B7F2',
    alt: '3D animated portrait of Mateo in a backwards cap and teal varsity jacket',
  },
  {
    id: 'hana',
    name: 'Hana',
    archetype: 'Botanical Sketcher',
    vibe: 'Creative',
    src: '/avatars/hana.jpg',
    backdrop: '#C4E4CB',
    alt: '3D animated portrait of Hana with braided hair, silver glasses, and sage overalls',
  },
  {
    id: 'arthur',
    name: 'Arthur',
    archetype: 'Design Mentor',
    vibe: 'Classic',
    src: '/avatars/arthur.jpg',
    backdrop: '#BCC4D2',
    alt: '3D animated portrait of Arthur with silver hair, glasses, and a burgundy sweater',
  },
  {
    id: 'nadia',
    name: 'Nadia',
    archetype: 'Concept Artist',
    vibe: 'Creative',
    src: '/avatars/nadia.jpg',
    backdrop: '#F89A8E',
    alt: '3D animated portrait of Nadia with pastel-violet pixie hair and a black turtleneck',
  },
  {
    id: 'devon',
    name: 'Devon',
    archetype: 'Interface Craft',
    vibe: 'Studio',
    src: '/avatars/devon.jpg',
    backdrop: '#E5CB96',
    alt: '3D animated portrait of Devon with neat locs and a forest-green overshirt',
  },
  {
    id: 'elena',
    name: 'Elena',
    archetype: 'Creative Director',
    vibe: 'Creative',
    src: '/avatars/elena.jpg',
    backdrop: '#D5B8E6',
    alt: '3D animated portrait of Elena with a high bun and indigo denim shirt',
  },
  {
    id: 'rohan',
    name: 'Rohan',
    archetype: 'Motion Engineer',
    vibe: 'Studio',
    src: '/avatars/rohan.jpg',
    backdrop: '#FAEBCE',
    alt: '3D animated portrait of Rohan with headphones and a bright cobalt crewneck',
  },
  {
    id: 'chloe',
    name: 'Chloe',
    archetype: 'Sticker Maker',
    vibe: 'Playful',
    src: '/avatars/chloe.jpg',
    backdrop: '#B3E5E3',
    alt: '3D animated portrait of Chloe with curly auburn hair and a sunny yellow collar',
  },
  {
    id: 'sam',
    name: 'Sam',
    archetype: 'Design Technologist',
    vibe: 'Studio',
    src: '/avatars/sam.jpg',
    backdrop: '#DFCEF4',
    alt: '3D animated portrait of Sam with dark undercut hair and a minimalist slate hoodie',
  },
  {
    id: 'mei',
    name: 'Mei',
    archetype: 'Ceramicist & Maker',
    vibe: 'Classic',
    src: '/avatars/mei.jpg',
    backdrop: '#F5C7AC',
    alt: '3D animated portrait of Mei with a silver-streaked bun, glasses, and indigo linen shirt',
  },
] as const;

const AVATAR_MAP = new Map<string, AvatarPreset>(
  AVATAR_PRESETS.map((preset) => [preset.id, preset])
);

export const DEFAULT_AVATAR_ID = AVATAR_PRESETS[0].id;

export function isValidAvatarId(id: string | null | undefined): boolean {
  return Boolean(id && AVATAR_MAP.has(id));
}

export function getAvatarPreset(id?: string | null): AvatarPreset {
  if (id && AVATAR_MAP.has(id)) {
    return AVATAR_MAP.get(id)!;
  }
  return AVATAR_PRESETS[0];
}

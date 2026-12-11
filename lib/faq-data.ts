export type FaqTopic = 'All' | 'Licensing' | 'Customization' | 'Integration';

export interface FaqItem {
  id: string;
  topic: Exclude<FaqTopic, 'All'>;
  question: string;
  answer: string;
}

export const FAQ_TOPICS: FaqTopic[] = [
  'All',
  'Licensing',
  'Customization',
  'Integration',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'mit-license',
    topic: 'Licensing',
    question: 'Can I use StickerUI in commercial projects?',
    answer:
      'Yes. All stickers are MIT-licensed and free for personal, client, and commercial projects with no attribution required.',
  },
  {
    id: 'no-account-privacy',
    topic: 'Licensing',
    question: 'Do I need an account or API key?',
    answer:
      'No. Browsing, searching, customizing, and copying stickers works with zero login. Creating an optional email and password account unlocks publishing shareable Sticker Kits and saving Interactive Studio canvases.',
  },
  {
    id: 'customization-controls',
    topic: 'Customization',
    question: 'What can I customize before copying?',
    answer:
      'Size, accent color, peel effect, speed, trigger mode (Hover, Loop, Paused), kiss-cut border, and finish (Flat Vinyl, Glossy, Prism Foil).',
  },
  {
    id: 'saved-pack-export',
    topic: 'Customization',
    question: 'Can I export or share multiple stickers together?',
    answer:
      'Yes. Export your Saved Pack as one React TSX bundle, publish it as a permanent shareable kit link for the community, or arrange stickers visually in Sticker Studio.',
  },
  {
    id: 'integration-formats',
    topic: 'Integration',
    question: 'Which frameworks are supported?',
    answer:
      'Any stack. Export as React TSX, Pure SVG, or HTML + CSS with zero packages.',
  },
  {
    id: 'svg-id-collisions',
    topic: 'Integration',
    question: 'Can I render multiple stickers on one page?',
    answer:
      'Yes. React exports use useId(), and SVG/HTML exports use unique prefixes to prevent ID collisions.',
  },
  {
    id: 'performance-reduced-motion',
    topic: 'Integration',
    question: 'Are the animations lightweight and accessible?',
    answer:
      'Yes. Motion runs on GPU transforms and opacity at 60 fps, with prefers-reduced-motion built in.',
  },
];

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
      'Yes. All stickers are MIT-licensed—free for personal, client, and commercial projects with no attribution required.',
  },
  {
    id: 'no-account-privacy',
    topic: 'Licensing',
    question: 'Do I need an account or API key?',
    answer:
      'No. StickerUI runs in your browser with no sign-up, tracking, or CDN requests.',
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
    question: 'Can I export multiple stickers together?',
    answer:
      'Yes. Save stickers to your Saved Pack to export them as one React TSX file.',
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

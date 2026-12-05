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
      'Yes. Everything in StickerUI is open source under the MIT License—free for personal sites, client work, and commercial apps with no attribution required.',
  },
  {
    id: 'no-account-privacy',
    topic: 'Licensing',
    question: 'Do I need an account or API key?',
    answer:
      'No. StickerUI runs entirely in your browser with no sign-up, tracking, or external CDN calls.',
  },
  {
    id: 'customization-controls',
    topic: 'Customization',
    question: 'What can I customize before copying?',
    answer:
      'Adjust size, accent color, animation speed, trigger mode (Loop, Hover, or Paused), die-cut border, and finish (Matte, Glossy Vinyl, or Prism Foil).',
  },
  {
    id: 'saved-pack-export',
    topic: 'Customization',
    question: 'Can I export multiple stickers together?',
    answer:
      'Yes. Bookmark stickers into your Saved Pack to export all your customized selections as a single React TSX file.',
  },
  {
    id: 'integration-formats',
    topic: 'Integration',
    question: 'Which frameworks are supported?',
    answer:
      'Copy any sticker as React TSX, Pure SVG, or HTML + CSS. Every snippet is self-contained and requires zero packages.',
  },
  {
    id: 'svg-id-collisions',
    topic: 'Integration',
    question: 'Can I render multiple stickers on the same page?',
    answer:
      'Yes. React exports scope gradient and clip IDs with useId(), and SVG/HTML exports use unique prefixes so stickers never conflict.',
  },
  {
    id: 'performance-reduced-motion',
    topic: 'Integration',
    question: 'Are the animations lightweight and accessible?',
    answer:
      'All motion uses GPU transforms and opacity for smooth 60 fps playback, with prefers-reduced-motion support included automatically.',
  },
];

import { absoluteUrl, ROOT_DESCRIPTION, SITE_NAME } from '@/lib/site-url';

export function GET() {
  const body = [
    `# ${SITE_NAME}`,
    '',
    `> ${ROOT_DESCRIPTION}`,
    '',
    `${SITE_NAME} provides animated and static die-cut vector stickers across seven collections (Dashboard & Status, Celebration & Feedback, Developer & Code, UI & Navigation, Editorial & Objects, Characters & Mascots, and Food & Lifestyle). Every sticker supports customizable Flat Vinyl, Glossy, and Prism Foil finishes and exports as self-contained React TSX, Pure SVG, or HTML/CSS code with zero runtime dependencies. The application runs 100% client-side with no tracking cookies or analytics.`,
    '',
    '## Key pages',
    '',
    `- [Home](${absoluteUrl('/')}): Product overview, finish comparison, and live code export guide.`,
    `- [Stickerbook](${absoluteUrl('/stickerbook')}): Searchable catalog of animated and static die-cut vector stickers with live customization and code export.`,
    '',
    '## Optional',
    '',
    `- [About](${absoluteUrl('/about')}): Design philosophy, workflow, and creator Naveen Gumaste.`,
    `- [Changelog](${absoluteUrl('/changelog')}): Release history for stickers, finishes, and code compilers.`,
    `- [Privacy Policy](${absoluteUrl('/privacy')}): Client-side privacy details and local browser storage controls.`,
    '',
  ].join('\n');

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

import { absoluteUrl, ROOT_DESCRIPTION, SITE_NAME } from '@/lib/site-url';

export const dynamic = 'force-static';

export function GET() {
  const body = [
    `# ${SITE_NAME}`,
    '',
    `> ${ROOT_DESCRIPTION}`,
    '',
    'StickerUI collections include Dashboard & Status, Celebration & Feedback, Developer & Code, UI & Navigation, Editorial & Objects, Characters & Mascots, and Food & Lifestyle.',
    '',
    'Browse, customize, and copy stickers without an account. Choose Flat Vinyl, Glossy, or Prism Foil and export code with no runtime dependencies. An optional account enables publishing kits and saving Studio canvases.',
    '',
    '## Key pages',
    '',
    `- [Home](${absoluteUrl('/')}): Product overview, finish comparison, and live code export guide.`,
    `- [Stickerbook](${absoluteUrl('/stickerbook')}): Searchable catalog of animated and static die-cut vector stickers with live customization and code export.`,
    `- [Sticker Studio](${absoluteUrl('/studio')}): Arrange stickers on a canvas and export PNG, React, or HTML and CSS.`,
    `- [Community Kits](${absoluteUrl('/community')}): Browse and remix sticker kits published by creators.`,
    `- [Common questions](${absoluteUrl('/')}/#faq): Licensing, customization, accessibility, and integration.`,
    '',
    '## Optional',
    '',
    `- [About](${absoluteUrl('/about')}): Design philosophy, workflow, and creator Naveen Gumaste.`,
    `- [Changelog](${absoluteUrl('/changelog')}): Release history for stickers, finishes, and code compilers.`,
    `- [Privacy Policy](${absoluteUrl('/privacy')}): Local storage controls, optional accounts, and public creations.`,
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

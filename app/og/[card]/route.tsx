import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { renderOgCard, type OgCardKey } from '@/lib/og-card';

const VALID_CARDS: Record<string, OgCardKey> = {
  'home.png': 'home',
  'stickerbook.png': 'stickerbook',
  'changelog.png': 'changelog',
  'privacy.png': 'privacy',
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ card: string }> }
) {
  const { card } = await context.params;
  const key = VALID_CARDS[card];
  if (!key) {
    return new Response('Not found', { status: 404 });
  }

  // Serve the bright-day scenic hero OG image directly for /og/home.png
  if (key === 'home') {
    try {
      const file = await readFile(
        path.join(process.cwd(), 'public', 'og-image.png')
      );
      return new Response(file, {
        headers: {
          'Content-Type': 'image/png',
          'Cache-Control': 'public, max-age=3600, s-maxage=86400',
        },
      });
    } catch {
      // Fallback to generated card if static file is unavailable
    }
  }

  return renderOgCard(key);
}

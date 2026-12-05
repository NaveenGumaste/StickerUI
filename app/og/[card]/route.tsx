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
  return renderOgCard(key);
}

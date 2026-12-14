import { readFile } from 'node:fs/promises';
import path from 'node:path';

// Preserve the original home alias. All other cards are served from public/og.
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ card: 'home.png' }];
}

export async function GET() {
  const file = await readFile(path.join(process.cwd(), 'public', 'og-image.png'));
  return new Response(file, { headers: { 'Content-Type': 'image/png' } });
}

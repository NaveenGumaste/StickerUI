// Run from the project root with Bun, playwright-core and its Chromium installed.
// Only the exported files in public/ are needed at build time or at runtime.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { generatePureSvg } from '../lib/stickers/code-generator.ts';
import { pickStickersByIds } from '../lib/stickers/subset.ts';
import { getDefaultConfig } from '../lib/stickers/types.ts';

const logo = await readFile('public/icon.svg', 'utf8');
const cards = {
  home: ['Stickers for', 'modern UI.', 'React, SVG, or HTML + CSS', 'octo-buddy sunny-face cherry-pair fast-build-bolt midnight-cat paper-plane-send'],
  stickerbook: ['The', 'Stickerbook', 'Browse, customize, and copy', 'cobalt-pup fresh-strawberry saturn-rings terminal-prompt happy-frog coffee-cup'],
  studio: ['Sticker', 'Studio', 'Compose, share, and export', 'pixel-palette pixel-cursor magic-wand fast-build-bolt polaroid-frame golden-ticket'],
  community: ['Community', 'Kits', 'Discover and remix sticker packs', 'chill-capybara chat-bubble-hi moka-pot sakura-petal red-panda rainbow-arc'],
  kit: ['Sticker', 'Kit', 'Customize and remix this collection', 'shiba-smile glazed-donut bookmark-ribbon cherry-pair midnight-cat happy-frog'],
  canvas: ['Shared', 'Canvas', 'Explore a design from Sticker Studio', 'polaroid-frame sparkle-cluster cherry-pair pixel-cursor cobalt-pup paper-plane-send'],
  profile: ['Creator', 'Profile', 'StickerUI creators and their work', 'marigold-cat verified-seal chat-bubble-hi sparkle-cluster bunny-ears camera-snap'],
  about: ['About', 'StickerUI', 'Behind the sticker library', 'open-source-heart happy-frog handcrafted-badge sunny-face moka-pot cherry-pair'],
  changelog: ['The', 'Changelog', 'New stickers, features, and fixes', 'rocket-launch fresh-release party-popper fast-build-bolt shipped-stamp disco-ball'],
  privacy: ['Privacy', 'Policy', 'Accounts, sharing, and storage', 'privacy-lock night-mode-moon floppy-save eye-preview shield-guard verified-seal'],
};

async function renderFavicon() {
  const favicon = await readFile('public/favicon.svg');
  const frames = [];
  for (const size of [16, 32, 48]) {
    const png = await sharp(favicon, { density: 720 }).resize(size).png().toBuffer();
    await writeFile(`public/icons/icon-${size}.png`, png);
    frames.push({ size, png });
  }

  // ICO directory followed by a PNG payload for each browser tab size.
  const header = Buffer.alloc(6 + 16 * frames.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(frames.length, 4);
  let offset = header.length;
  frames.forEach(({ size, png }, i) => {
    const pos = 6 + 16 * i;
    header[pos] = header[pos + 1] = size;
    header.writeUInt16LE(1, pos + 4);
    header.writeUInt16LE(32, pos + 6);
    header.writeUInt32LE(png.length, pos + 8);
    header.writeUInt32LE(offset, pos + 12);
    offset += png.length;
  });
  await writeFile('public/favicon.ico', Buffer.concat([header, ...frames.map(f => f.png)]));
}

async function renderAppIcons() {
  for (const size of [192, 512]) {
    await sharp(Buffer.from(logo), { density: 1200 }).resize(size).png()
      .toFile(`public/icons/icon-${size}.png`);
  }

  for (const [size, padding, name] of [[180, 12, 'apple-touch-icon'], [512, 52, 'icon-512-maskable']]) {
    await sharp(Buffer.from(logo), { density: 1200 }).resize(size - padding * 2)
      .extend({ top: padding, left: padding, bottom: padding, right: padding, background: '#faf9f4' })
      .flatten({ background: '#faf9f4' }).png().toFile(`public/icons/${name}.png`);
  }
}

const positions = [
  [20, 124, 226, -14], [224, 18, 155, 12], [111, 401, 192, 13],
  [860, 10, 155, -12], [938, 164, 247, 14], [924, 434, 178, -9],
];

async function font(name, file) {
  const bytes = await readFile(`app/fonts/${file}-latin.woff2`);
  return `@font-face{font-family:${name};font-weight:200 800;src:url(data:font/woff2;base64,${bytes.toString('base64')})}`;
}

async function renderCards(page) {
  const fonts = await font('Display', 'bricolage-grotesque') + await font('Sans', 'plus-jakarta-sans');
  await mkdir('public/og', { recursive: true });
  for (const [name, [top, bottom, caption, ids]] of Object.entries(cards)) {
    const stickers = pickStickersByIds(ids.split(' '));
    if (stickers.length !== positions.length) throw new Error(`Missing artwork for ${name}`);
    const art = stickers.map((sticker, i) => {
      const [x, y, size, rotate] = positions[i];
      const svg = generatePureSvg(sticker, {
        ...getDefaultConfig(sticker), size, finish: 'flat', trigger: 'paused', peel: false, shadowStyle: 'flat',
      });
      return `<aside style="left:${x}px;top:${y}px;transform:rotate(${rotate}deg)">${svg}</aside>`;
    }).join('');
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>
      ${fonts}
      body { margin:0; height:630px; display:grid; place-content:center; text-align:center;
        background:radial-gradient(circle,#29272020 1.4px,transparent 1.6px) center/25px 25px,#faf9f4;
        color:#171716; font:800 38px Display; letter-spacing:-.05em; }
      main { position:relative; }
      header { display:flex; align-items:center; justify-content:center; gap:7px }
      header svg { width:54px }
      h1 { margin:42px 0 0; font:800 ${Math.min(130, name === 'community' ? 112 : 1100 / Math.max(top.length,bottom.length))}px/.93 Display;
        letter-spacing:-.05em; word-spacing:.035em; }
      span { color:#3455ee; position:relative }
      span svg { position:absolute; width:88%; height:31px; left:6%; bottom:-10px; }
      p { margin:63px 0 0; font:650 29px Sans; color:#444440; letter-spacing:-.032em }
      aside { position:absolute; filter:drop-shadow(0 3px 2px #16142b1c) drop-shadow(0 10px 10px #16142b19) }
      aside svg { overflow:visible; }
      * { animation:none!important }
    </style><main><header>${logo}StickerUI</header>
    <h1>${top}<br><span>${bottom}<svg viewBox="0 0 194 23" preserveAspectRatio="none">
      <path d="M4 18Q73 -1 189 7Q111 6 46 20" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
    </svg></span></h1><p>${caption}</p></main>${art}`);
    await page.evaluate(() => document.fonts.ready);
    const file = name === 'home' ? 'public/og-image.png' : `public/og/${name}.png`;
    await page.screenshot({ path: file });
  }
}

await renderFavicon();
if (process.argv.includes('--favicon-only')) process.exit(0);
await renderAppIcons();
const browser = await chromium.launch();
try {
  await renderCards(await browser.newPage({ viewport: { width: 1200, height: 630 } }));
} finally {
  await browser.close();
}

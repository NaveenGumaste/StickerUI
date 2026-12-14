// Inspect server HTML with scripts disabled, like a link preview crawler.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const server = new URL(process.argv[2] || 'http://localhost:3000');
const agent = 'Twitterbot/1.0';
async function request(path) {
  const response = await fetch(new URL(path, server), {
    redirect: 'manual',
    headers: { 'User-Agent': agent },
  });
  assert.equal(response.status, 200, `${path} returned HTTP ${response.status}`);
  return response;
}

async function checkPng(path, width, height) {
  const image = await request(path);
  assert.match(image.headers.get('content-type'), /^image\/png/);
  const info = await sharp(Buffer.from(await image.arrayBuffer())).metadata();
  assert.deepEqual([info.width, info.height], [width, height], path);
}

const sitemap = await (await request('/sitemap.xml')).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.ok(urls.length > 0);
const origin = new URL(urls[0]).origin;
assert.equal(origin, new URL(process.argv[3] || 'https://stickerui.ngxlabs.tech').origin);
const paths = new Set(urls.map(url => new URL(url).pathname));
assert.equal(paths.size, urls.length);
const robots = await (await request('/robots.txt')).text();
assert.ok(robots.includes('Allow: /\n') && robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
const llms = await (await request('/llms.txt')).text();
for (const [, link] of llms.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
  const url = new URL(link);
  assert.equal(url.origin, origin);
  assert.ok(paths.has(url.pathname), link);
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ javaScriptEnabled: false, userAgent: agent });
  const titles = new Set();
  const descriptions = new Set();
  const images = new Set();
  const sharedPages = new Map([
    ['/u/maya-lin', '/og/profile.png'],
    ['/kit/studio-makers-v16-drop-x9k4', '/og/kit.png'],
    ['/studio/saas-release-hero-c1m8', '/og/canvas.png'],
  ]);
  for (const url of [...urls, ...Array.from(sharedPages.keys(), path => origin + path)]) {
    const path = new URL(url).pathname;
    const response = await page.goto(new URL(path, server).href);
    assert.equal(response.status(), 200, path);
    const data = await page.evaluate(() => {
      function one(selector) {
        const tags = document.querySelectorAll(selector);
        if (tags.length !== 1) throw Error(selector + ' matched ' + tags.length);
        return tags[0];
      }
      const meta = key => one(`head meta[name="${key}"],head meta[property="${key}"]`).content;
      return {
        title: one('head title').textContent,
        lang: document.documentElement.lang,
        favicon: one('head link[rel="icon"][type="image/svg+xml"]').getAttribute('href'),
        canonical: one('head link[rel="canonical"]').getAttribute('href'),
        headings: document.querySelectorAll('main h1').length,
        schema: [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(tag => {
          const data = JSON.parse(tag.textContent);
          return data['@graph'] || [data];
        }),
        ...Object.fromEntries(['description', 'thumbnail', 'og:title', 'og:description', 'og:url',
          'og:image', 'og:image:alt', 'twitter:title', 'twitter:description', 'twitter:card',
          'twitter:image', 'twitter:image:alt'].map(key => [key, meta(key)])),
      };
    });
    assert.equal(data.lang, 'en');
    assert.equal(data.favicon, '/favicon.svg');
    assert.equal(data.canonical, url);
    assert.equal(data['og:url'], url);
    assert.equal(data['twitter:card'], 'summary_large_image');
    assert.ok(data.title && data.description && data['og:image:alt']);
    for (const prefix of ['og', 'twitter']) {
      assert.equal(data[prefix + ':title'], data.title);
      assert.equal(data[prefix + ':description'], data.description);
      assert.equal(data[prefix + ':image'], data.thumbnail);
    }
    assert.equal(data['twitter:image:alt'], data['og:image:alt']);
    const image = new URL(data.thumbnail);
    assert.equal(image.origin, origin);
    await checkPng(image.pathname, 1200, 630);
    if (paths.has(path)) {
      assert.equal(data.headings, 1, path);
      assert.ok(data.schema.some(item => item.url === url), path);
      assert.ok(!images.has(image.pathname), path);
      images.add(image.pathname);
    } else {
      assert.equal(image.pathname, sharedPages.get(path), path);
    }
    assert.ok(!titles.has(data.title) && !descriptions.has(data.description), path);
    titles.add(data.title);
    descriptions.add(data.description);
    console.log(path, data.title, image.pathname);
  }
} finally {
  await browser.close();
}

const manifest = await (await request('/manifest.webmanifest')).json();
for (const icon of manifest.icons) {
  if (icon.type === 'image/png') await checkPng(icon.src, ...icon.sizes.split('x').map(Number));
  else await request(icon.src);
}
for (const size of [16, 32, 48]) await checkPng(`/icons/icon-${size}.png`, size, size);
await checkPng('/icons/apple-touch-icon.png', 180, 180);
assert.match((await request('/favicon.svg')).headers.get('content-type'), /^image\/svg\+xml/);
await request('/favicon.ico?v=2');
await checkPng('/og/home.png', 1200, 630);
console.log('Passed metadata, structured data, crawl files, previews and icons for', origin);

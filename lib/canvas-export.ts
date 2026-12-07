import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import {
  generatePureSvg,
  generateReactTsx,
} from '@/lib/stickers/code-generator';
import {
  mergeWithDefaults,
  type AnimationTrigger,
  type StickerFinish,
} from '@/lib/stickers/types';

export type CanvasTemplateId = 'portfolio' | 'changelog' | 'readme' | 'blank';

export interface CanvasStickerPlacement {
  id: string;
  stickerId: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  scale: number; // 0.5..2.0
  rotation: number; // -45..45 degrees
  color: string;
  finish: StickerFinish;
  peel: boolean;
  motion: AnimationTrigger;
  zIndex: number;
}

export interface CanvasTemplatePreset {
  id: CanvasTemplateId;
  name: string;
  subtitle: string;
  defaultBackground: string;
  eyebrow: string;
  headline: string;
  body: string;
  badgeText: string;
}

export const CANVAS_TEMPLATES: CanvasTemplatePreset[] = [
  {
    id: 'portfolio',
    name: 'Portfolio Hero Card',
    subtitle: 'Personal bio & maker intro',
    defaultBackground: '#FFFFFF',
    eyebrow: 'Independent Design Engineer',
    headline: 'Crafting tactile tools for the modern web.',
    body: 'Currently building open-source UI kits, motion experiments, and fast developer workflows.',
    badgeText: 'Available for Q3',
  },
  {
    id: 'changelog',
    name: 'Changelog Release Card',
    subtitle: 'Product launch & ship note',
    defaultBackground: '#111111',
    eyebrow: 'Release v2.4 · Shipped',
    headline: 'Faster builds, shareable kits, zero lock-in.',
    body: 'Publish custom sticker sets with permanent links, remix community packs, and export clean TSX.',
    badgeText: 'Zero dependencies',
  },
  {
    id: 'readme',
    name: 'GitHub README Header',
    subtitle: 'Open-source repository banner',
    defaultBackground: '#F8F9FA',
    eyebrow: 'MIT Open Source',
    headline: 'stickerui / vector-vinyl',
    body: 'Drop-in animated and static SVG stickers with die-cut borders, peel physics, and live customization.',
    badgeText: '100+ SVG Stickers',
  },
  {
    id: 'blank',
    name: 'Blank Card',
    subtitle: 'Pure sticker composition stage',
    defaultBackground: '#FFFFFF',
    eyebrow: '',
    headline: '',
    body: '',
    badgeText: '',
  },
];

export const CANVAS_BG_SWATCHES = [
  { name: 'Pure White', hex: '#FFFFFF' },
  { name: 'Soft Paper', hex: '#F8F9FA' },
  { name: 'Obsidian', hex: '#111111' },
  { name: 'Matte Carbon', hex: '#181818' },
  { name: 'Ice Sky', hex: '#EFF6FF' },
  { name: 'Warm Sand', hex: '#FEF3C7' },
  { name: 'Mint Frost', hex: '#ECFDF5' },
] as const;

export function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.45;
}

export function getTemplatePreset(id: CanvasTemplateId): CanvasTemplatePreset {
  return CANVAS_TEMPLATES.find((t) => t.id === id) ?? CANVAS_TEMPLATES[0];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function generateCanvasReactTsx(params: {
  title: string;
  template: CanvasTemplateId;
  background: string;
  items: CanvasStickerPlacement[];
}): string {
  const preset = getTemplatePreset(params.template);
  const dark = isDarkHex(params.background);
  const stickerMap = new Map(STICKER_CATALOG.map((s) => [s.id, s]));

  const sorted = [...params.items].sort((a, b) => a.zIndex - b.zIndex);
  const usedDefs = new Map<string, { componentName: string; code: string }>();

  const stickerNodes = sorted
    .map((item, idx) => {
      const def = stickerMap.get(item.stickerId);
      if (!def) return '';
      const cfg = mergeWithDefaults(def, {
        accentColor: item.color,
        finish: item.finish,
        peel: item.peel,
        trigger: item.motion,
        size: Math.round(92 * item.scale),
      });
      if (!usedDefs.has(def.id)) {
        const rawCode = generateReactTsx(def, cfg)
          .replace(/^import React[^\n]*\n\n?/, '')
          .replace(/export interface /g, 'interface ')
          .replace(/export function /g, 'function ');
        usedDefs.set(def.id, {
          componentName: `${def.componentName}Sticker`,
          code: rawCode,
        });
      }
      const compName = `${def.componentName}Sticker`;
      return `      <div
        key="${item.id || idx}"
        style={{
          position: 'absolute',
          left: '${item.x.toFixed(1)}%',
          top: '${item.y.toFixed(1)}%',
          transform: 'translate(-50%, -50%) rotate(${Math.round(item.rotation)}deg)',
          zIndex: ${item.zIndex},
        }}
      >
        <${compName} size={${Math.round(92 * item.scale)}} color="${item.color}" peel={${item.peel}} />
      </div>`;
    })
    .filter(Boolean)
    .join('\n');

  const cardInner =
    params.template === 'blank'
      ? ''
      : `      <div className="relative z-10 max-w-lg">
        <p className="font-mono text-xs uppercase tracking-widest ${dark ? 'text-neutral-400' : 'text-slate-500'}">
          ${preset.eyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}">
          ${preset.headline}
        </h2>
        <p className="mt-3 text-sm leading-relaxed ${dark ? 'text-neutral-400' : 'text-slate-600'}">
          ${preset.body}
        </p>
      </div>`;

  const componentDefs = Array.from(usedDefs.values())
    .map((entry) => entry.code)
    .join('\n\n');

  return `import React, { useId } from 'react';

// Generated by StickerUI Studio — ${params.title || 'Sticker Canvas'}
export function StickerCanvasCard() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border p-8 sm:p-12"
      style={{
        aspectRatio: '16 / 9',
        backgroundColor: '${params.background}',
        borderColor: '${dark ? '#262626' : '#E2E8F0'}',
      }}
    >
${cardInner}
${stickerNodes}
    </div>
  );
}

${componentDefs}
`;
}

export function generateCanvasHtmlCss(params: {
  title: string;
  template: CanvasTemplateId;
  background: string;
  items: CanvasStickerPlacement[];
}): string {
  const preset = getTemplatePreset(params.template);
  const dark = isDarkHex(params.background);
  const stickerMap = new Map(STICKER_CATALOG.map((s) => [s.id, s]));
  const sorted = [...params.items].sort((a, b) => a.zIndex - b.zIndex);

  const stickersHtml = sorted
    .map((item) => {
      const def = stickerMap.get(item.stickerId);
      if (!def) return '';
      const cfg = mergeWithDefaults(def, {
        accentColor: item.color,
        finish: item.finish,
        peel: item.peel,
        trigger: item.motion,
        size: Math.round(92 * item.scale),
      });
      const svg = generatePureSvg(def, cfg);
      return `  <div class="sui-placed" style="left:${item.x.toFixed(1)}%;top:${item.y.toFixed(1)}%;transform:translate(-50%,-50%) rotate(${Math.round(item.rotation)}deg);z-index:${item.zIndex};">
    ${svg}
  </div>`;
    })
    .filter(Boolean)
    .join('\n');

  const contentHtml =
    params.template === 'blank'
      ? ''
      : `  <div class="sui-copy">
    <p class="sui-eyebrow">${escapeHtml(preset.eyebrow)}</p>
    <h2 class="sui-title">${escapeHtml(preset.headline)}</h2>
    <p class="sui-body">${escapeHtml(preset.body)}</p>
  </div>`;

  return `<!-- Generated by StickerUI Studio — ${escapeHtml(params.title || 'Sticker Canvas')} -->
<style>
  .sui-canvas {
    position: relative;
    width: 100%;
    max-width: 840px;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-radius: 20px;
    border: 1px solid ${dark ? '#262626' : '#E2E8F0'};
    background: ${params.background};
    padding: 44px;
    box-sizing: border-box;
    font-family: system-ui, -apple-system, sans-serif;
  }
  .sui-copy { position: relative; z-index: 1; max-width: 480px; }
  .sui-eyebrow { margin: 0; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: ${dark ? '#A3A3A3' : '#64748B'}; }
  .sui-title { margin: 12px 0 0; font-size: 32px; line-height: 1.1; font-weight: 700; color: ${dark ? '#FFFFFF' : '#0F172A'}; }
  .sui-body { margin: 12px 0 0; font-size: 14px; line-height: 1.6; color: ${dark ? '#A3A3A3' : '#475569'}; }
  .sui-placed { position: absolute; pointer-events: auto; }
</style>

<div class="sui-canvas">
${contentHtml}
${stickersHtml}
</div>`;
}

function loadSvgImage(svgMarkup: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgMarkup], {
      type: 'image/svg+xml;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

/**
 * Renders the Studio canvas at crisp 2x resolution (1600x900) and downloads a PNG.
 */
export async function exportCanvasToPng(params: {
  title: string;
  template: CanvasTemplateId;
  background: string;
  items: CanvasStickerPlacement[];
}): Promise<void> {
  const width = 1600;
  const height = 900;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  const dark = isDarkHex(params.background);
  const preset = getTemplatePreset(params.template);

  // Card background
  drawRoundedRect(ctx, 0, 0, width, height, 40);
  ctx.fillStyle = params.background;
  ctx.fill();

  // Subtle dot grid
  ctx.fillStyle = dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.055)';
  for (let gx = 40; gx < width; gx += 40) {
    for (let gy = 40; gy < height; gy += 40) {
      ctx.beginPath();
      ctx.arc(gx, gy, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Template copy
  if (params.template !== 'blank') {
    ctx.textBaseline = 'top';
    const leftPad = 110;
    let cursorY = 170;

    if (preset.eyebrow) {
      ctx.font = '600 24px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = dark ? '#60A5FA' : '#2563EB';
      ctx.fillText(preset.eyebrow.toUpperCase(), leftPad, cursorY);
      cursorY += 56;
    }

    if (preset.headline) {
      ctx.font = '700 66px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = dark ? '#FFFFFF' : '#0F172A';
      cursorY = drawWrappedText(ctx, preset.headline, leftPad, cursorY, 940, 78);
      cursorY += 22;
    }

    if (preset.body) {
      ctx.font = '400 28px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = dark ? '#A3A3A3' : '#475569';
      cursorY = drawWrappedText(ctx, preset.body, leftPad, cursorY, 860, 44);
      cursorY += 36;
    }

    if (preset.badgeText) {
      ctx.font = '500 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      const tw = ctx.measureText(preset.badgeText).width;
      drawRoundedRect(ctx, leftPad, cursorY, tw + 40, 50, 14);
      ctx.fillStyle = dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)';
      ctx.fill();
      ctx.fillStyle = dark ? '#E5E5E5' : '#334155';
      ctx.fillText(preset.badgeText, leftPad + 20, cursorY + 13);
    }
  }

  // Draw each sticker in zIndex order
  const stickerMap = new Map(STICKER_CATALOG.map((s) => [s.id, s]));
  const sorted = [...params.items].sort((a, b) => a.zIndex - b.zIndex);

  for (const item of sorted) {
    const def = stickerMap.get(item.stickerId);
    if (!def) continue;
    const renderSize = Math.round(184 * item.scale);
    const cfg = mergeWithDefaults(def, {
      accentColor: item.color,
      finish: item.finish,
      peel: false,
      trigger: 'paused',
      size: renderSize,
    });
    const svg = generatePureSvg(def, cfg);
    try {
      const img = await loadSvgImage(svg);
      const px = (item.x / 100) * width;
      const py = (item.y / 100) * height;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate((item.rotation * Math.PI) / 180);
      ctx.drawImage(img, -renderSize / 2, -renderSize / 2, renderSize, renderSize);
      ctx.restore();
    } catch {
      // Skip sticker if SVG failed rasterization
    }
  }

  // Subtle card border
  drawRoundedRect(ctx, 1, 1, width - 2, height - 2, 40);
  ctx.strokeStyle = dark ? '#262626' : '#E2E8F0';
  ctx.lineWidth = 2;
  ctx.stroke();

  const safeFile =
    (params.title || 'stickerui-canvas')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'stickerui-canvas';

  await new Promise<void>((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve();
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${safeFile}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      resolve();
    }, 'image/png');
  });
}

'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy, SlidersHorizontal } from 'lucide-react';
import { getDefaultConfig, type StickerDefinition } from '@/lib/stickers/types';
import { generateHtmlCss, generatePureSvg, generateReactTsx, getByteSizeLabel } from '@/lib/stickers/code-generator';
import { StickerRenderer } from './StickerRenderer';
import { useStudio } from './StudioProvider';

const formats = [
  { id: 'tsx', label: 'React TSX', generate: generateReactTsx },
  { id: 'svg', label: 'SVG', generate: generatePureSvg },
  { id: 'html', label: 'HTML + CSS', generate: generateHtmlCss },
] as const;

const samples = ['rocket-launch', 'coffee-cup', 'verified-seal', 'night-mode-moon'];

export function UsageGuideSection({ stickers, onSelectSticker }: {
  stickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
}) {
  const { trackStickerCopy } = useStudio();
  const [format, setFormat] = useState<(typeof formats)[number]>(formats[0]);
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState<'Copy code' | 'Copied' | 'Copy failed'>('Copy code');
  const timer = useRef<number | undefined>(undefined);
  const demos = samples.map(id => stickers.find(s => s.id === id)).filter(s => s !== undefined);
  const active = demos[index];
  const code = format.generate(active, getDefaultConfig(active));

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Older browsers and local HTTP previews can lack the Clipboard API.
      const field = document.createElement('textarea');
      field.value = code;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      try {
        field.select();
        if (!document.execCommand('copy')) throw new Error('Copy unavailable');
      } catch {
        setStatus('Copy failed');
        return;
      } finally {
        field.remove();
      }
    }
    setStatus('Copied');
    trackStickerCopy(active.id, format.id);
    timer.current = window.setTimeout(() => setStatus('Copy code'), 2000);
  }

  return (
    <section id="formats" className="su-section su-formats">
      <div className="wrap">
        <div className="su-heading" id="guide">
          <div>
            <h2>Copy the code<span>.</span></h2>
            <p>Pick a format and paste the code into your project. No packages required.</p>
          </div>
          <Link href="/stickerbook" className="su-btn">Open Stickerbook <ArrowUpRight size={18} /></Link>
        </div>
        <div className="su-editor app-frame">
          <div className="su-preview">
            <button className="su-edit" onClick={() => onSelectSticker(active)}>
              <SlidersHorizontal size={16}/> Customize
            </button>
            <StickerRenderer key={active.id} sticker={active} instanceId="code-demo"
              config={{ ...getDefaultConfig(active), size: 200 }} />
            <div className="su-picker" role="group" aria-label="Preview sticker">
              {demos.map((sticker,i) => (
                <button key={sticker.id} aria-pressed={i === index} aria-label={`Preview code for ${sticker.name}`}
                  onClick={() => { setIndex(i); setStatus('Copy code'); }}>
                  <StickerRenderer sticker={sticker} instanceId="code-choice"
                    config={{ ...getDefaultConfig(sticker), size: 42, shadowStyle: 'flat' }} />
                </button>
              ))}
            </div>
          </div>
          <div className="su-source">
            <div role="group" aria-label="Code format">
              {formats.map(item => (
                <button key={item.id} aria-pressed={item.id === format.id}
                  onClick={() => { setFormat(item); setStatus('Copy code'); }}>{item.label}</button>
              ))}
            </div>
            <pre key={format.id + active.id} className="studio-scrollbar" tabIndex={0}><code>{code}</code></pre>
            <div>
              <span>{active.name} · {getByteSizeLabel(code)}</span>
              <button className="su-btn su-primary" onClick={copy} aria-live="polite">
                {status === 'Copied' ? <Check size={16} /> : <Copy size={16} />}{status}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

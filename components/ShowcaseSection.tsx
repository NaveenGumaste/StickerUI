'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Eye, EyeOff } from 'lucide-react';
import { getDefaultConfig, type StickerDefinition } from '@/lib/stickers/types';
import { playClickPop, playRemovePoof } from '@/lib/sound-effects';
import { StickerRenderer } from './StickerRenderer';

export function ShowcaseSection({ stickers, onSelectSticker, children }: {
  stickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
  children: ReactNode;
}) {
  const [visible, setVisible] = useState(true);

  function decal(id: string) {
    const sticker = stickers.find(item => item.id === id);
    if (!sticker || !visible) return null;
    return (
      <button className="su-decal" data-id={id} onClick={() => onSelectSticker(sticker)}
        aria-label={`Customize ${sticker.name}`}>
        <StickerRenderer sticker={sticker} instanceId="example"
          config={{ ...getDefaultConfig(sticker), size: 110, shadowStyle: 'subtle' }} />
      </button>
    );
  }

  return (
    <section id="in-context" className="su-section su-examples">
      {children}
      <div className="wrap">
        <div className="su-heading">
          <div>
            <h2>Stickers in action<span>.</span></h2>
            <p>Switch the stickers off to compare. Pick one to change its look.</p>
          </div>
          <div className="su-actions">
            <button className="su-btn" onClick={() => {
              if (visible) playRemovePoof();
              else playClickPop(.85);
              setVisible(!visible);
            }}>
              {visible ? <EyeOff size={17} /> : <Eye size={17} />}
              {visible ? 'Hide stickers' : 'Show stickers'}
            </button>
            <Link href="/studio" className="su-btn su-primary">Open Studio <ArrowUpRight size={18} /></Link>
          </div>
        </div>
        <div className="su-scenes">
          <div className="su-scene su-scene-goal">
            <div className="su-example">
              <div className="su-check"><Check size={26} strokeWidth={3} /></div>
              <h3>Weekly goal reached!</h3>
              <p>5 days of practice in a row</p>
              <div className="su-week">
                {['M','T','W','T','F','S','S'].map((day,i) => (
                  <div key={i}>{day}<i>{i < 5 && <Check size={16} strokeWidth={3} />}</i></div>
                ))}
              </div>
              {decal('trophy-cup')}
              {decal('party-popper')}
            </div>
          </div>
          <div className="su-scene su-scene-post">
            <div className="su-example">
              <span className="su-issue">Release notes &nbsp; / &nbsp; v1.6</span>
              <h3>Fresh from<br/>the studio.</h3>
              <p>Meet Octo Buddy and 24 more additions to the Stickerbook.</p>
              <Link href="/changelog">Read the changelog <ArrowUpRight size={16} /></Link>
              {decal('shipped-stamp')}
              {decal('octo-buddy')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

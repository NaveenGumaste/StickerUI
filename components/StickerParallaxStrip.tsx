'use client';

import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { getDefaultConfig, type StickerDefinition } from '@/lib/stickers/types';
import { useInViewport } from '@/lib/viewport-observer';
import { StickerRenderer } from './StickerRenderer';

const picks = ['cobalt-pup', 'disco-ball', 'fresh-strawberry', 'rocket-launch', 'happy-frog', 'moka-pot', 'tokyo-stamp', 'rainbow-arc'];

export function StickerParallaxStrip({ stickers, onSelectSticker }: {
  stickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const inView = useInViewport(rail, { rootMargin: '80px 0px', initialInView: true });
  const [paused, setPaused] = useState(false);
  const items = picks.map(id => stickers.find(s => s.id === id)).filter(s => s !== undefined);

  return (
    <div ref={rail} className="su-strip" data-moment="marquee-row" data-paused={paused || !inView}>
      <div className="su-window" onFocus={event => {
        const item = event.target;
        if (item.matches(':focus-visible')) {
          item.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' });
        }
      }}>
        <div className="su-track dc-marquee-track-left">
          {[false, true].map(clone => (
            <div key={String(clone)} aria-hidden={clone}>
              {items.map(sticker => (
                <button key={sticker.id} tabIndex={clone ? -1 : 0} onClick={() => onSelectSticker(sticker)}
                  aria-label={`Customize ${sticker.name}`}>
                  <StickerRenderer sticker={sticker} instanceId={`rail-${clone}`} isOffscreen={!inView}
                    config={{ ...getDefaultConfig(sticker), size: 68, shadowStyle: 'flat' }} />
                  {sticker.name}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button className="su-round" aria-label={paused ? 'Play sticker row' : 'Pause sticker row'}
        onClick={() => setPaused(!paused)}>
        {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
      </button>
    </div>
  );
}

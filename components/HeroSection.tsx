'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import localFont from 'next/font/local';
import { ArrowDown, ArrowRight, ArrowUpRight, Pause, Play, RotateCcw } from 'lucide-react';
import { FINISH_LABELS, type StickerDefinition, type StickerFinish } from '@/lib/stickers/types';
import { playFinishTick, playResetCascade } from '@/lib/sound-effects';
import { useHydratedReducedMotion } from './MotionPrimitives';
import { HeroSceneBackdrop } from './HeroSceneBackdrop';

const pen = localFont({ src: '../app/fonts/caveat-latin-600-normal.woff2', weight: '600' });

interface HeroSectionProps {
  count: number;
  allStickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
}

export function HeroSection({ count, allStickers, onSelectSticker }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useHydratedReducedMotion();
  const [paused, setPaused] = useState(false);
  const [finish, setFinish] = useState<StickerFinish>('flat');
  const [moved, setMoved] = useState(false);
  const [reset, setReset] = useState(0);

  return (
    <section id="top" ref={sectionRef} className="su-section su-hero hero" data-enter="" tabIndex={-1}>
      <HeroSceneBackdrop
        stickers={allStickers}
        activeFinish={finish}
        resetVersion={reset}
        sectionRef={sectionRef}
        onSelectSticker={onSelectSticker}
        onStickerMoved={() => setMoved(true)}
        still={paused || reduced}
      />

      {!moved && (
        <div className={`su-note ${pen.className}`} aria-hidden="true">
          Drag me!
          <svg viewBox="0 0 80 52" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M76 4Q63 48 6 37m13-9L5 37l12 12" />
          </svg>
        </div>
      )}

      <div className="wrap su-intro">
        <Link href="/changelog" className="su-news">
          <span>New</span> 25 stickers added <ArrowRight size={15} aria-hidden />
        </Link>
        <h1>
          <span>Stickers for</span>{' '}
          <span>modern <em>UI.
            <svg aria-hidden="true" viewBox="0 0 194 23" preserveAspectRatio="none">
              <path d="M4 18Q73 -1 189 7Q111 6 46 20" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
            </svg>
          </em></span>
        </h1>
        <p>{count} animated and static stickers you can customize<br className="su-wide-break" /> and copy as React, SVG, or HTML + CSS.</p>
        <div className="su-actions">
          <Link className="su-btn su-primary" href="/stickerbook" prefetch>
            Open Stickerbook <ArrowUpRight size={20} aria-hidden />
          </Link>
          <a className="su-btn" href="#in-context">
            See examples <ArrowDown size={18} aria-hidden />
          </a>
        </div>
      </div>

      <div className="su-tools">
        <div role="group" aria-label="Preview sticker finish" className="su-finishes">
          {(['flat', 'glossy', 'foil'] as const).map((option) => (
            <button key={option} aria-pressed={option === finish} onClick={() => {
              if (finish !== option) playFinishTick(option);
              setFinish(option);
            }}>
              <i aria-hidden="true" data-finish={option} />{FINISH_LABELS[option]}
            </button>
          ))}
        </div>
        {moved && (
          <button className="su-round" aria-label="Reset sticker positions" title="Reset sticker positions"
            onClick={() => {
              playResetCascade();
              setReset(value => value + 1);
              setMoved(false);
            }}>
            <RotateCcw size={18} />
          </button>
        )}
      </div>
      {!reduced && (
        <button className="su-round su-pause" onClick={() => setPaused(!paused)}
          title={paused ? 'Play sticker animations' : 'Pause sticker animations'}
          aria-label={paused ? 'Play sticker animations' : 'Pause sticker animations'}>
          {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
        </button>
      )}
    </section>
  );
}

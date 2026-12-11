'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useScroll, useTransform, type MotionValue } from 'motion/react';
import { getDefaultConfig, type StickerDefinition, type StickerFinish } from '@/lib/stickers/types';
import { playPeelSwish, playStickerStick } from '@/lib/sound-effects';
import { useInViewport } from '@/lib/viewport-observer';
import { StickerRenderer } from './StickerRenderer';

interface SceneProps {
  stickers: StickerDefinition[];
  activeFinish: StickerFinish;
  resetVersion: number;
  sectionRef: React.RefObject<HTMLElement | null>;
  onSelectSticker: (sticker: StickerDefinition) => void;
  onStickerMoved: () => void;
  still: boolean;
}

const pieces = [
  { id: 'sunny-face', angle: -15, depth: 120 },
  { id: 'open-source-heart', angle: 12, depth: -88 },
  { id: 'midnight-cat', angle: -14, depth: 28 },
  { id: 'cherry-pair', angle: 12, depth: -60 },
  { id: 'paper-plane-send', angle: 9, depth: 110 },
  { id: 'octo-buddy', angle: 14, depth: 20 },
  { id: 'saturn-rings', angle: -10, depth: 100 },
  { id: 'fast-build-bolt', angle: 12, depth: -65 },
];

type PieceProps = Omit<SceneProps, 'stickers'> & {
  sticker: StickerDefinition;
  spec: typeof pieces[number];
  progress: MotionValue<number>;
  offscreen: boolean;
  index: number;
  zIndex: number;
  bringForward: () => void;
};

function Piece({
  sticker, spec, progress, offscreen, index, zIndex, bringForward,
  activeFinish, resetVersion, onSelectSticker, onStickerMoved, still,
}: PieceProps) {
  const slot = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState({ left: 0, top: 0, bottom: 0, right: 0 });
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const offset = useTransform(progress, [0, 1], [0, spec.depth]);
  const dragged = useRef(false);
  const lastReset = useRef(resetVersion);

  // Use the sheet's layout coordinates. Ref constraints rescale the drag
  // offset on resize, even for pieces that were never moved.
  useEffect(() => {
    const piece = slot.current;
    const sheet = piece?.offsetParent;
    if (!piece || !sheet) return;
    const observer = new ResizeObserver(() => {
      const radius = piece.offsetWidth / 2;
      const left = radius - piece.offsetLeft;
      const top = radius - piece.offsetTop;
      const right = sheet.clientWidth - piece.offsetLeft - radius;
      const bottom = sheet.clientHeight - piece.offsetTop - radius;
      setBounds({ left, right, top, bottom });
      x.jump(Math.min(right, Math.max(left, x.get())));
      y.jump(Math.min(bottom, Math.max(top, y.get())));
    });
    observer.observe(sheet);
    return () => observer.disconnect();
  }, [x, y]);

  useEffect(() => {
    if (lastReset.current === resetVersion) return;
    lastReset.current = resetVersion;
    const spring = { type: 'spring', stiffness: 265, damping: 23 } as const;
    for (const axis of [x, y]) {
      if (still) axis.jump(0);
      else animate(axis, 0, spring);
    }
  }, [resetVersion, still, x, y]);

  return (
    <motion.div ref={slot} className="su-piece" data-piece={spec.id} style={{ y: still ? 0 : offset, zIndex }}>
      <motion.button
        type="button"
        drag
        dragConstraints={bounds}
        dragElastic={0.07}
        dragMomentum={false}
        style={{ x, y, rotate: spec.angle, touchAction: 'none' }}
        whileHover={still ? undefined : { scale: 1.09 }}
        whileDrag={still ? undefined : { scale: 1.16, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        onPointerDown={() => { dragged.current = false; bringForward(); }}
        onDragStart={() => {
          dragged.current = true;
          onStickerMoved();
          playPeelSwish(0.92);
        }}
        onDragEnd={() => playStickerStick()}
        onClick={event => {
          if (!dragged.current || event.detail === 0) onSelectSticker(sticker);
        }}
        aria-label={`Customize ${sticker.name} sticker`}
        title={`Drag or click to customize ${sticker.name}`}
      >
        <span style={{ animationDelay: `${100 + index * 48}ms` }}>
          <StickerRenderer
            sticker={sticker}
            instanceId={`sheet-${spec.id}`}
            isOffscreen={offscreen}
            config={{
              ...getDefaultConfig(sticker), size: 180, finish: activeFinish,
              trigger: still ? 'paused' : 'loop', shadowStyle: 'flat',
            }}
          />
        </span>
      </motion.button>
    </motion.div>
  );
}

export function HeroSceneBackdrop({ stickers, ...props }: SceneProps) {
  const [order, setOrder] = useState<string[]>([]);
  const visible = useInViewport(props.sectionRef, { rootMargin: '120px 0px', initialInView: true });
  const { scrollYProgress } = useScroll({ target: props.sectionRef, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, 110]);

  return (
    <div className="su-sheet" data-still={props.still}>
      <motion.div className="su-doodles" aria-hidden="true" style={{ y: props.still ? 0 : drift }}>
        <svg className="su-flight" viewBox="0 0 230 114" fill="none">
          <path d="M4 89C59 141 144 75 111 43C83 16 56 99 140 76Q181 65 220 5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeDasharray="7 8" />
        </svg>
        <svg className="su-rays" viewBox="0 0 60 56" fill="none">
          <path d="m4 32 23 8M24 8l14 20M54 3l-2 21" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
        {[1, 2, 3, 4].map(i => (
          <svg key={i} className={`su-spark su-spark-${i}`} viewBox="0 0 48 48">
            <path d="M24 1C27 18 29 21 47 24C29 27 27 30 24 47C21 30 19 27 1 24C19 21 21 18 24 1Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="3" />
          </svg>
        ))}
      </motion.div>
      {pieces.map((spec, index) => {
        const sticker = stickers.find(s => s.id === spec.id);
        if (!sticker) return null;
        return (
          <Piece
            {...props}
            key={spec.id}
            sticker={sticker}
            spec={spec}
            progress={scrollYProgress}
            offscreen={!visible}
            index={index}
            zIndex={order.indexOf(spec.id) + 2}
            bringForward={() => setOrder(prev => [...prev.filter(id => id !== spec.id), spec.id])}
          />
        );
      })}
    </div>
  );
}

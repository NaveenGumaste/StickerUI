'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import {
  animate,
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import heroBrightDayScenery from '@/src/assets/images/hero_bright_day_scenery_1796502546094.jpg';
import {
  getDefaultConfig,
  type StickerDefinition,
  type StickerFinish,
} from '@/lib/stickers/types';
import {
  playPeelSwish,
  playStickerStick,
} from '@/lib/sound-effects';
import { useInViewport } from '@/lib/viewport-observer';
import { StickerRenderer } from './StickerRenderer';
import { useHydratedReducedMotion } from './MotionPrimitives';

interface HeroSceneBackdropProps {
  stickers: StickerDefinition[];
  activeFinish: StickerFinish;
  resetVersion: number;
  sectionRef: React.RefObject<HTMLElement | null>;
  onSelectSticker: (sticker: StickerDefinition) => void;
  onStickerMoved: () => void;
}

interface AlpineActorSpec {
  key: string;
  id: string;
  size: number;
  baseRotate: number;
  hoverRotate: number;
  depthOffset: number;
  delay: number;
  className: string;
  shadowClass?: string;
}

/**
 * All 11 original sky, ridge, and meadow StickerUI stickers restored across
 * the grand alpine panorama—every meadow sticker sits cleanly above the tucked
 * bottom marquee zone while remaining freely draggable and clickable.
 */
const ALPINE_ACTORS: AlpineActorSpec[] = [
  // 1. Sun anchored in the upper-right sky
  {
    key: 'sky-sun',
    id: 'gold-starburst',
    size: 86,
    baseRotate: 0,
    hoverRotate: 12,
    depthOffset: -42,
    delay: 0.06,
    className: 'top-[11%] right-[5%] sm:right-[9%] lg:right-[11%]',
    shadowClass: 'drop-shadow-[0_0_32px_rgba(254,240,138,0.68)]',
  },
  // 2. Large fluffy cloud drifting high in the left sky
  {
    key: 'sky-cloud-left',
    id: 'synced-cloud',
    size: 86,
    baseRotate: -4,
    hoverRotate: 2,
    depthOffset: -26,
    delay: 0.08,
    className: 'top-[12%] left-[4%] sm:left-[8%] lg:left-[10%]',
  },
  // 3. Twinkling sparkles hovering high above the left ridge
  {
    key: 'sky-sparkles',
    id: 'sparkle-cluster',
    size: 56,
    baseRotate: -8,
    hoverRotate: 8,
    depthOffset: -20,
    delay: 0.14,
    className: 'hidden md:block top-[12%] left-[21%] lg:left-[23%]',
  },
  // 4. Secondary smaller cloud gliding above the distant left mountain ridge
  {
    key: 'sky-cloud-mid',
    id: 'synced-cloud',
    size: 58,
    baseRotate: 3,
    hoverRotate: -3,
    depthOffset: -16,
    delay: 0.16,
    className: 'hidden lg:block top-[31%] left-[17%]',
  },
  // 5. Airmail gliding across the mid-left valley breeze
  {
    key: 'valley-airmail',
    id: 'airmail-stamp',
    size: 62,
    baseRotate: -10,
    hoverRotate: -2,
    depthOffset: -18,
    delay: 0.18,
    className: 'hidden sm:block top-[39%] left-[5%] lg:left-[7%]',
  },
  // 6. Rocket arcing upward across the right sky
  {
    key: 'sky-rocket',
    id: 'rocket-launch',
    size: 74,
    baseRotate: 14,
    hoverRotate: 22,
    depthOffset: -36,
    delay: 0.12,
    className: 'hidden md:block top-[30%] right-[6%] lg:right-[10%]',
  },
  // 7. Studio coffee resting on the sunlit left meadow hill
  {
    key: 'meadow-coffee',
    id: 'coffee-cup',
    size: 64,
    baseRotate: -6,
    hoverRotate: 2,
    depthOffset: 14,
    delay: 0.22,
    className: 'hidden sm:block top-[58%] left-[16%] lg:left-[18%]',
  },
  // 8. Compass dial perched gently in the sunlit meadow window above the marquee
  {
    key: 'meadow-compass',
    id: 'compass-dial',
    size: 60,
    baseRotate: 5,
    hoverRotate: -4,
    depthOffset: 10,
    delay: 0.24,
    className: 'hidden md:block top-[67%] left-[calc(50%-30px)]',
  },
  // 9. Instant camera perched on the right green hillside
  {
    key: 'meadow-camera',
    id: 'camera-snap',
    size: 68,
    baseRotate: 7,
    hoverRotate: -2,
    depthOffset: 16,
    delay: 0.26,
    className: 'hidden sm:block top-[58%] right-[16%] lg:right-[18%]',
  },
  // 10. Pixel palette nestled in the far-left sunlit grass
  {
    key: 'meadow-palette',
    id: 'pixel-palette',
    size: 62,
    baseRotate: -11,
    hoverRotate: -3,
    depthOffset: 20,
    delay: 0.28,
    className: 'hidden lg:block top-[65%] left-[4%] lg:left-[6%]',
  },
  // 11. Open-source heart nestled in the far-right meadow slope
  {
    key: 'meadow-heart',
    id: 'open-source-heart',
    size: 64,
    baseRotate: 8,
    hoverRotate: 0,
    depthOffset: 20,
    delay: 0.3,
    className: 'hidden lg:block top-[64%] right-[4%] lg:right-[6%]',
  },
];

function DraggableAlpineSticker({
  sticker,
  spec,
  activeFinish,
  resetVersion,
  zIndex,
  scrollYProgress,
  sectionRef,
  prefersReduced,
  isOffscreen,
  onBringToFront,
  onMoved,
  onSelect,
}: {
  sticker: StickerDefinition;
  spec: AlpineActorSpec;
  activeFinish: StickerFinish;
  resetVersion: number;
  zIndex: number;
  scrollYProgress: MotionValue<number>;
  sectionRef: React.RefObject<HTMLElement | null>;
  prefersReduced: boolean;
  isOffscreen: boolean;
  onBringToFront: (key: string) => void;
  onMoved: () => void;
  onSelect: (sticker: StickerDefinition) => void;
}) {
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const didDragRef = useRef(false);
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null);
  const clearDragTimerRef = useRef<number | null>(null);

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReduced ? 0 : spec.depthOffset]
  );

  // Smooth spring glide back to scenic coordinates when Reset is clicked
  useEffect(() => {
    if (resetVersion === 0) return;
    if (prefersReduced) {
      dragX.set(0);
      dragY.set(0);
      return;
    }
    const ctrlX = animate(dragX, 0, {
      type: 'spring',
      stiffness: 290,
      damping: 24,
    });
    const ctrlY = animate(dragY, 0, {
      type: 'spring',
      stiffness: 290,
      damping: 24,
    });
    return () => {
      ctrlX.stop();
      ctrlY.stop();
    };
  }, [resetVersion, prefersReduced, dragX, dragY]);

  useEffect(() => {
    return () => {
      if (clearDragTimerRef.current !== null) {
        window.clearTimeout(clearDragTimerRef.current);
      }
    };
  }, []);

  const handlePointerDown = (event: React.PointerEvent) => {
    didDragRef.current = false;
    pointerDownRef.current = { x: event.clientX, y: event.clientY };
    onBringToFront(spec.key);
  };

  const handlePointerUp = (event: React.PointerEvent) => {
    if (!pointerDownRef.current) return;
    const dx = event.clientX - pointerDownRef.current.x;
    const dy = event.clientY - pointerDownRef.current.y;
    if (Math.hypot(dx, dy) >= 6) {
      didDragRef.current = true;
    }
    pointerDownRef.current = null;
  };

  const handleDragStart = () => {
    didDragRef.current = true;
    onBringToFront(spec.key);
    onMoved();
    playPeelSwish(0.92);
  };

  const handleDragEnd = () => {
    playStickerStick();
    if (clearDragTimerRef.current !== null) {
      window.clearTimeout(clearDragTimerRef.current);
    }
    clearDragTimerRef.current = window.setTimeout(() => {
      didDragRef.current = false;
      clearDragTimerRef.current = null;
    }, 90);
  };

  const handleClick = () => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    onSelect(sticker);
  };

  return (
    <motion.div
      style={{ y: parallaxY, zIndex }}
      className={`pointer-events-auto absolute ${spec.className}`}
    >
      <motion.div
        drag
        dragConstraints={sectionRef}
        dragElastic={0.12}
        dragMomentum={!prefersReduced}
        dragTransition={{
          bounceStiffness: 320,
          bounceDamping: 26,
          power: 0.2,
          timeConstant: 180,
        }}
        style={{ x: dragX, y: dragY }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        initial={
          prefersReduced
            ? false
            : { opacity: 0, scale: 0.74, y: 14, rotate: spec.baseRotate }
        }
        animate={{ opacity: 1, scale: 1, y: 0, rotate: spec.baseRotate }}
        transition={{
          duration: 0.56,
          delay: spec.delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        whileHover={
          prefersReduced
            ? undefined
            : { scale: 1.14, y: -5, rotate: spec.hoverRotate }
        }
        whileDrag={{
          scale: 1.18,
          rotate: 0,
          filter: 'drop-shadow(0px 22px 28px rgba(10, 32, 68, 0.38))',
        }}
        className="cursor-grab active:cursor-grabbing touch-none select-none"
      >
        <button
          type="button"
          onClick={handleClick}
          title={`Drag or click to customize ${sticker.name}`}
          aria-label={`Inspect ${sticker.name} sticker in scene`}
          className={`block cursor-grab active:cursor-grabbing rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            spec.shadowClass ??
            'drop-shadow-[0_12px_20px_rgba(15,23,42,0.24)] dark:drop-shadow-[0_14px_26px_rgba(0,0,0,0.68)]'
          }`}
        >
          <StickerRenderer
            sticker={sticker}
            instanceId={`hero-alpine-${spec.key}`}
            isOffscreen={isOffscreen}
            config={{
              ...getDefaultConfig(sticker),
              size: spec.size,
              finish: activeFinish,
              trigger: 'loop',
              peel: true,
              shadowStyle: 'crisp',
            }}
          />
        </button>
      </motion.div>
    </motion.div>
  );
}

export function HeroSceneBackdrop({
  stickers,
  activeFinish,
  resetVersion,
  sectionRef,
  onSelectSticker,
  onStickerMoved,
}: HeroSceneBackdropProps) {
  const prefersReduced = useHydratedReducedMotion();
  const [dragOrder, setDragOrder] = useState<string[]>([]);
  const heroInView = useInViewport(sectionRef, {
    rootMargin: '120px 0px',
    initialInView: true,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const sceneY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReduced ? 0 : 64]
  );

  const stickerMap = useMemo(() => {
    const map = new Map<string, StickerDefinition>();
    for (const s of stickers) {
      map.set(s.id, s);
    }
    return map;
  }, [stickers]);

  const handleBringToFront = (key: string) => {
    setDragOrder((prev) => {
      if (prev[prev.length - 1] === key) return prev;
      return [...prev.filter((item) => item !== key), key];
    });
  };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Fallback sky canvas */}
      <div className="absolute inset-0 bg-[#38AEFF] dark:bg-[#090909]" />

      {/* Full-height grand sunlit alpine meadow illustration */}
      <motion.div
        aria-hidden="true"
        style={{ y: sceneY }}
        className="absolute -inset-x-3 -top-10 -bottom-16 will-change-transform"
      >
        <Image
          src={heroBrightDayScenery}
          alt="Sunny meadow hills, winding stream, and distant alpine mountains under a clear blue sky"
          fill
          priority
          fetchPriority="high"
          placeholder="blur"
          quality={82}
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-[50%_52%] transition-[filter] duration-500 ease-out dark:brightness-[0.84] dark:contrast-[1.04]"
        />
      </motion.div>

      {/* Measured sky scrim keeping lowered centered typography and frosted controls crisp */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[68%] bg-[radial-gradient(ellipse_62%_64%_at_50%_46%,rgba(11,64,132,0.34)_0%,rgba(14,78,154,0.14)_54%,transparent_84%)] dark:bg-[radial-gradient(ellipse_62%_64%_at_50%_46%,rgba(9,16,32,0.46)_0%,rgba(9,16,32,0.2)_54%,transparent_84%)]"
      />

      {/* All 11 Restored Scenic Stickers (Draggable + Clickable + Finish-Synced) */}
      {ALPINE_ACTORS.map((spec) => {
        const sticker = stickerMap.get(spec.id);
        if (!sticker) return null;
        const orderIdx = dragOrder.indexOf(spec.key);
        const computedZ = orderIdx >= 0 ? 22 + orderIdx : 20;
        return (
          <DraggableAlpineSticker
            key={spec.key}
            sticker={sticker}
            spec={spec}
            activeFinish={activeFinish}
            resetVersion={resetVersion}
            zIndex={computedZ}
            scrollYProgress={scrollYProgress}
            sectionRef={sectionRef}
            prefersReduced={prefersReduced}
            isOffscreen={!heroInView}
            onBringToFront={handleBringToFront}
            onMoved={onStickerMoved}
            onSelect={onSelectSticker}
          />
        );
      })}

      {/* Soft Top Blend into Floating Navbar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#F8F9FA]/80 via-[#F8F9FA]/22 to-transparent dark:from-[#090909]/88 dark:via-[#090909]/32 to-transparent"
      />

      {/* Feathered Bottom Fade Cradling the Tucked Two-Row Marquee */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-48 sm:h-54 lg:h-60 bg-gradient-to-t from-[#F8F9FA] via-[#F8F9FA]/85 via-36% to-transparent dark:from-[#090909] dark:via-[#090909]/88 dark:via-38% to-transparent"
      />
    </div>
  );
}

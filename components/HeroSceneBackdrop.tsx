'use client';

import React, { useMemo } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import heroBrightDayScenery from '@/src/assets/images/hero_bright_day_scenery_1796502546094.jpg';
import {
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { StickerRenderer } from './StickerRenderer';
import { useHydratedReducedMotion } from './MotionPrimitives';

interface HeroSceneBackdropProps {
  stickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
  sectionRef: React.RefObject<HTMLElement | null>;
}

interface SceneActorSpec {
  key: string;
  id: string;
  size: number;
  baseRotate: number;
  hoverRotate: number;
  depthOffset: number;
  delay: number;
  className: string;
}

/**
 * Curated StickerUI stickers placed directly inside the landscape as living scenic elements:
 * sun, clouds, rocket, sparkles, and airmail populate the sky while coffee, compass,
 * camera, palette, and heart rest along the meadow hills.
 */
const SCENE_ACTORS: SceneActorSpec[] = [
  // Fluffy cloud drifting high in the left sky
  {
    key: 'sky-cloud-left',
    id: 'synced-cloud',
    size: 86,
    baseRotate: -4,
    hoverRotate: 2,
    depthOffset: -30,
    delay: 0.08,
    className: 'top-[13%] left-[4%] sm:left-[8%] lg:left-[10%]',
  },
  // Secondary smaller cloud gliding closer to the distant left mountain ridge
  {
    key: 'sky-cloud-mid',
    id: 'synced-cloud',
    size: 62,
    baseRotate: 3,
    hoverRotate: -3,
    depthOffset: -18,
    delay: 0.16,
    className: 'hidden lg:block top-[34%] left-[19%]',
  },
  // Rocket arcing upward across the right sky
  {
    key: 'sky-rocket',
    id: 'rocket-launch',
    size: 74,
    baseRotate: 14,
    hoverRotate: 22,
    depthOffset: -52,
    delay: 0.14,
    className: 'hidden md:block top-[31%] right-[6%] lg:right-[11%]',
  },
  // Twinkling sparkles hovering high above the distant ridge
  {
    key: 'sky-sparkles',
    id: 'sparkle-cluster',
    size: 56,
    baseRotate: -8,
    hoverRotate: 8,
    depthOffset: -24,
    delay: 0.2,
    className: 'hidden md:block top-[13%] left-[21%] lg:left-[23%]',
  },
  // Airmail gliding across the mid-left valley breeze
  {
    key: 'valley-airmail',
    id: 'airmail-stamp',
    size: 62,
    baseRotate: -10,
    hoverRotate: -2,
    depthOffset: -20,
    delay: 0.24,
    className: 'hidden sm:block top-[42%] left-[5%] lg:left-[8%]',
  },
  // Steaming coffee cup resting on the left meadow hill
  {
    key: 'meadow-coffee',
    id: 'coffee-cup',
    size: 70,
    baseRotate: -6,
    hoverRotate: 3,
    depthOffset: 24,
    delay: 0.22,
    className: 'bottom-[24%] left-[10%] sm:left-[17%] lg:left-[21%]',
  },
  // Explorer compass nestled beside the valley stream
  {
    key: 'valley-compass',
    id: 'compass-dial',
    size: 68,
    baseRotate: 7,
    hoverRotate: -5,
    depthOffset: 18,
    delay: 0.26,
    className: 'bottom-[27%] left-[44%] sm:left-[47%]',
  },
  // Vintage camera perched on the right hillside overlooking the peaks
  {
    key: 'hillside-camera',
    id: 'camera-snap',
    size: 68,
    baseRotate: 6,
    hoverRotate: -4,
    depthOffset: 26,
    delay: 0.28,
    className: 'bottom-[25%] right-[9%] sm:right-[16%] lg:right-[20%]',
  },
  // Artist palette tucked among the far-left wildflower foreground
  {
    key: 'meadow-palette',
    id: 'pixel-palette',
    size: 62,
    baseRotate: -9,
    hoverRotate: 4,
    depthOffset: 34,
    delay: 0.32,
    className: 'hidden xl:block bottom-[16%] left-[5%]',
  },
  // Open-source heart blooming among the far-right wildflowers
  {
    key: 'meadow-heart',
    id: 'open-source-heart',
    size: 62,
    baseRotate: 8,
    hoverRotate: -4,
    depthOffset: 34,
    delay: 0.34,
    className: 'hidden xl:block bottom-[16%] right-[5%]',
  },
];

function SceneStickerActor({
  sticker,
  spec,
  scrollYProgress,
  prefersReduced,
  onSelect,
}: {
  sticker: StickerDefinition;
  spec: SceneActorSpec;
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
  prefersReduced: boolean;
  onSelect: (sticker: StickerDefinition) => void;
}) {
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReduced ? 0 : spec.depthOffset]
  );

  return (
    <motion.div
      style={{ y }}
      className={`pointer-events-auto absolute z-20 ${spec.className}`}
    >
      <motion.button
        type="button"
        onClick={() => onSelect(sticker)}
        title={`Customize ${sticker.name}`}
        aria-label={`Inspect ${sticker.name} sticker in scene`}
        initial={
          prefersReduced
            ? false
            : { opacity: 0, scale: 0.72, y: 12, rotate: spec.baseRotate }
        }
        animate={{ opacity: 1, scale: 1, y: 0, rotate: spec.baseRotate }}
        transition={{
          duration: 0.55,
          delay: spec.delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        whileHover={
          prefersReduced
            ? undefined
            : { scale: 1.15, y: -6, rotate: spec.hoverRotate }
        }
        whileTap={prefersReduced ? undefined : { scale: 0.93 }}
        className="cursor-pointer rounded-full drop-shadow-[0_12px_20px_rgba(15,23,42,0.22)] dark:drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <StickerRenderer
          sticker={sticker}
          config={{
            ...getDefaultConfig(sticker),
            size: spec.size,
            trigger: 'loop',
            peel: true,
          }}
        />
      </motion.button>
    </motion.div>
  );
}

export function HeroSceneBackdrop({
  stickers,
  onSelectSticker,
  sectionRef,
}: HeroSceneBackdropProps) {
  const prefersReduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const sceneY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReduced ? 0 : 44]
  );
  const sunY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReduced ? 0 : -38]
  );

  const stickerMap = useMemo(() => {
    const map = new Map<string, StickerDefinition>();
    for (const s of stickers) {
      map.set(s.id, s);
    }
    return map;
  }, [stickers]);

  const sunSticker = stickerMap.get('gold-starburst');

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Fallback sky canvas */}
      <div className="absolute inset-0 bg-[#38AEFF] dark:bg-[#090909]" />

      {/* Unified daytime landscape across both light and dark modes */}
      <motion.div
        aria-hidden="true"
        style={{ y: sceneY }}
        className="absolute -inset-x-3 -top-8 -bottom-16 will-change-transform"
      >
        <Image
          src={heroBrightDayScenery}
          alt="Sunny meadow hills, winding stream, and distant alpine mountains under a clear blue sky"
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center transition-[filter] duration-500 ease-out dark:brightness-[0.84] dark:contrast-[1.04]"
        />
      </motion.div>

      {/* Subtle centered sky scrim so white hero typography remains crisp */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[62%] bg-[radial-gradient(ellipse_62%_56%_at_50%_38%,rgba(11,64,132,0.34)_0%,rgba(14,78,154,0.14)_54%,transparent_84%)] dark:bg-[radial-gradient(ellipse_62%_56%_at_50%_38%,rgba(9,16,32,0.44)_0%,rgba(9,16,32,0.18)_54%,transparent_84%)]"
      />

      {/* Sun Sticker Anchored in Upper-Right Sky */}
      {sunSticker && (
        <motion.div
          style={{ y: sunY }}
          className="pointer-events-auto absolute top-[12%] right-[5%] sm:right-[9%] lg:right-[11%] z-20"
        >
          <motion.button
            type="button"
            onClick={() => onSelectSticker(sunSticker)}
            title={`Customize ${sunSticker.name}`}
            aria-label={`Inspect ${sunSticker.name} sky sticker`}
            initial={prefersReduced ? false : { opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            whileHover={
              prefersReduced ? undefined : { scale: 1.15, rotate: 12, y: -5 }
            }
            whileTap={prefersReduced ? undefined : { scale: 0.93 }}
            className="cursor-pointer rounded-full drop-shadow-[0_0_32px_rgba(254,240,138,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <StickerRenderer
              sticker={sunSticker}
              config={{
                ...getDefaultConfig(sunSticker),
                size: 84,
                trigger: 'loop',
                peel: true,
              }}
            />
          </motion.button>
        </motion.div>
      )}

      {/* Living Sticker Elements Across the Sky, Valley, and Meadow */}
      {SCENE_ACTORS.map((spec) => {
        const sticker = stickerMap.get(spec.id);
        if (!sticker) return null;
        return (
          <SceneStickerActor
            key={spec.key}
            sticker={sticker}
            spec={spec}
            scrollYProgress={scrollYProgress}
            prefersReduced={prefersReduced}
            onSelect={onSelectSticker}
          />
        );
      })}

      {/* Soft Top Blend into Floating Navbar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#F8F9FA]/85 via-[#F8F9FA]/25 to-transparent dark:from-[#090909]/88 dark:via-[#090909]/32 to-transparent"
      />

      {/* Deep Feathered Bottom Blend into Continuous Page Canvas */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-44 sm:h-52 bg-gradient-to-t from-[#F8F9FA] via-[#F8F9FA]/78 via-42% to-transparent dark:from-[#090909] dark:via-[#090909]/82 dark:via-42% to-transparent"
      />
    </div>
  );
}

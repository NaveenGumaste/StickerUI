'use client';

import React, { useRef, useSyncExternalStore } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { StickerRenderer } from './StickerRenderer';

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {};
  }
  const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Hydration-safe reduced-motion hook using useSyncExternalStore.
 * Always evaluates to false on SSR and during initial client hydration, then
 * seamlessly syncs to the user's OS preference without hydration mismatches.
 */
export function useHydratedReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
}

/**
 * Precision 2px scroll-linked progress hairline anchored beneath the sticky header.
 */
export function ScrollProgressBar() {
  const prefersReduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#2563EB] dark:bg-[#60A5FA]/90"
    />
  );
}

interface RevealMomentProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function RevealMoment({
  children,
  delay = 0,
  y = 20,
  className = '',
}: RevealMomentProps) {
  const prefersReduced = useHydratedReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxLayerProps {
  children: React.ReactNode;
  offsetY?: number;
  className?: string;
}

/**
 * Smooth spring-dampened vertical scroll-parallax wrapper for layered cards & planes.
 * Strictly animates compositor transform only.
 */
export function ParallaxLayer({
  children,
  offsetY = 24,
  className = '',
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [-offsetY, offsetY]);
  const smoothY = useSpring(rawY, { stiffness: 160, damping: 28, mass: 0.4 });

  return (
    <motion.div
      ref={ref}
      style={{ y: prefersReduced ? 0 : smoothY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PointerSpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightTone?: 'adaptive' | 'dark-surface';
}

/**
 * Linear / Supermemory-inspired zero-re-render cursor spotlight container.
 * Illuminates surfaces gently under the pointer using MotionValues + radial templates.
 */
export function PointerSpotlightCard({
  children,
  className = '',
  spotlightTone = 'adaptive',
}: PointerSpotlightCardProps) {
  const prefersReduced = useHydratedReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const opacity = useMotionValue(0);
  const smoothOpacity = useSpring(opacity, { stiffness: 260, damping: 30 });

  const lightGlow = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(37, 99, 235, 0.085), transparent 72%)`;
  const darkGlow = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(96, 165, 250, 0.14), transparent 72%)`;
  const darkSurfaceGlow = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.08), transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    opacity.set(1);
  };

  const handlePointerLeave = () => {
    opacity.set(0);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Subtle 1px specular top-edge sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/15 to-transparent"
      />

      {!prefersReduced && (
        <>
          {spotlightTone === 'dark-surface' ? (
            <motion.div
              aria-hidden="true"
              style={{ background: darkSurfaceGlow, opacity: smoothOpacity }}
              className="pointer-events-none absolute inset-0 z-0"
            />
          ) : (
            <>
              <motion.div
                aria-hidden="true"
                style={{ background: lightGlow, opacity: smoothOpacity }}
                className="pointer-events-none absolute inset-0 z-0 dark:hidden"
              />
              <motion.div
                aria-hidden="true"
                style={{ background: darkGlow, opacity: smoothOpacity }}
                className="pointer-events-none absolute inset-0 z-0 hidden dark:block"
              />
            </>
          )}
        </>
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface ParallaxStickerProps {
  sticker: StickerDefinition;
  size?: number;
  offsetY?: number;
  baseRotate?: number;
  rotateRange?: number;
  className?: string;
  onSelect: (sticker: StickerDefinition) => void;
}

/**
 * Scroll-linked floating die-cut sticker that drifts smoothly with viewport scroll
 * and opens the live customizer on click. Uses spring-smoothed compositor transforms.
 */
export function ParallaxSticker({
  sticker,
  size = 76,
  offsetY = 34,
  baseRotate = 0,
  rotateRange = 9,
  className = '',
  onSelect,
}: ParallaxStickerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [-offsetY, offsetY]);
  const rawRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [baseRotate - rotateRange, baseRotate + rotateRange]
  );

  const y = useSpring(rawY, { stiffness: 150, damping: 24, mass: 0.5 });
  const rotate = useSpring(rawRotate, { stiffness: 150, damping: 24, mass: 0.5 });

  return (
    <motion.div
      ref={ref}
      style={{
        y: prefersReduced ? 0 : y,
        rotate: prefersReduced ? baseRotate : rotate,
      }}
      className={className}
    >
      <motion.button
        type="button"
        onClick={() => onSelect(sticker)}
        title={`Click to customize & copy ${sticker.name}`}
        aria-label={`Customize ${sticker.name} sticker`}
        whileHover={{ scale: 1.14, y: -5 }}
        whileTap={{ scale: 0.93 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        className="cursor-pointer rounded-full drop-shadow-[0_10px_18px_rgba(15,23,42,0.14)] dark:drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6]"
      >
        <StickerRenderer
          sticker={sticker}
          instanceId={`parallax-${sticker.id}-${offsetY}-${baseRotate}-${size}`}
          config={{ ...getDefaultConfig(sticker), size }}
        />
      </motion.button>
    </motion.div>
  );
}

interface FloatingStickerSlot {
  sticker: StickerDefinition;
  onSelect: (sticker: StickerDefinition) => void;
}

interface PointerTiltStageProps {
  children: React.ReactNode;
  className?: string;
  floatingTopLeft?: FloatingStickerSlot;
  floatingTopRight?: FloatingStickerSlot;
  floatingBottomLeft?: FloatingStickerSlot;
  floatingBottomRight?: FloatingStickerSlot;
}

/**
 * Zero-re-render 3D pointer-tracking stage using MotionValues + Springs.
 * Tilts the specimen card smoothly toward the cursor with a specular light sheen
 * while popped-out floating stickers drift in opposite depth planes.
 */
export function PointerTiltStage({
  children,
  className = '',
  floatingTopLeft,
  floatingTopRight,
  floatingBottomLeft,
  floatingBottomRight,
}: PointerTiltStageProps) {
  const prefersReduced = useHydratedReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const sheenOpacity = useMotionValue(0);

  const springConfig = { stiffness: 170, damping: 22, mass: 0.65 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);
  const smoothSheenOpacity = useSpring(sheenOpacity, {
    stiffness: 220,
    damping: 28,
  });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6.5, 6.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const sheenBg = useMotionTemplate`radial-gradient(420px circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.14), transparent 65%)`;

  // Multi-plane opposite-depth magnetic drift for popped-out corner stickers
  const floatAx = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const floatAy = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  const floatBx = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const floatBy = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  const floatCx = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const floatCy = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  const floatDx = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const floatDy = useTransform(smoothY, [-0.5, 0.5], [16, -16]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    pointerX.set(relX - 0.5);
    pointerY.set(relY - 0.5);
    sheenX.set(relX * 100);
    sheenY.set(relY * 100);
    sheenOpacity.set(1);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    sheenOpacity.set(0);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1200 }}
      className={`relative ${className}`}
    >
      <motion.div
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative"
      >
        {children}

        {/* Specular pointer sheen over the 3D card */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBg, opacity: smoothSheenOpacity }}
            className="pointer-events-none absolute inset-0 rounded-2xl z-10"
          />
        )}
      </motion.div>

      {floatingTopLeft && (
        <motion.div
          style={{
            x: prefersReduced ? 0 : floatAx,
            y: prefersReduced ? 0 : floatAy,
          }}
          className="hidden sm:block absolute -left-7 -top-7 z-20"
        >
          <motion.button
            type="button"
            onClick={() => floatingTopLeft.onSelect(floatingTopLeft.sticker)}
            title={`Inspect ${floatingTopLeft.sticker.name}`}
            aria-label={`Customize ${floatingTopLeft.sticker.name} sticker`}
            whileHover={{ scale: 1.15, rotate: -15, y: -3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{ rotate: -10 }}
            className="cursor-pointer rounded-full drop-shadow-[0_12px_20px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_14px_24px_rgba(0,0,0,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <StickerRenderer
              sticker={floatingTopLeft.sticker}
              instanceId="tilt-top-left"
              config={{ ...getDefaultConfig(floatingTopLeft.sticker), size: 68 }}
            />
          </motion.button>
        </motion.div>
      )}

      {floatingTopRight && (
        <motion.div
          style={{
            x: prefersReduced ? 0 : floatCx,
            y: prefersReduced ? 0 : floatCy,
          }}
          className="hidden sm:block absolute -right-6 -top-8 z-20"
        >
          <motion.button
            type="button"
            onClick={() => floatingTopRight.onSelect(floatingTopRight.sticker)}
            title={`Inspect ${floatingTopRight.sticker.name}`}
            aria-label={`Customize ${floatingTopRight.sticker.name} sticker`}
            whileHover={{ scale: 1.15, rotate: 15, y: -3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{ rotate: 10 }}
            className="cursor-pointer rounded-full drop-shadow-[0_12px_20px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_14px_24px_rgba(0,0,0,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <StickerRenderer
              sticker={floatingTopRight.sticker}
              instanceId="tilt-top-right"
              config={{ ...getDefaultConfig(floatingTopRight.sticker), size: 64 }}
            />
          </motion.button>
        </motion.div>
      )}

      {floatingBottomLeft && (
        <motion.div
          style={{
            x: prefersReduced ? 0 : floatDx,
            y: prefersReduced ? 0 : floatDy,
          }}
          className="hidden sm:block absolute -bottom-7 -left-6 z-20"
        >
          <motion.button
            type="button"
            onClick={() =>
              floatingBottomLeft.onSelect(floatingBottomLeft.sticker)
            }
            title={`Inspect ${floatingBottomLeft.sticker.name}`}
            aria-label={`Customize ${floatingBottomLeft.sticker.name} sticker`}
            whileHover={{ scale: 1.15, rotate: 12, y: -3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{ rotate: 8 }}
            className="cursor-pointer rounded-full drop-shadow-[0_12px_20px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_14px_24px_rgba(0,0,0,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <StickerRenderer
              sticker={floatingBottomLeft.sticker}
              instanceId="tilt-bottom-left"
              config={{
                ...getDefaultConfig(floatingBottomLeft.sticker),
                size: 64,
              }}
            />
          </motion.button>
        </motion.div>
      )}

      {floatingBottomRight && (
        <motion.div
          style={{
            x: prefersReduced ? 0 : floatBx,
            y: prefersReduced ? 0 : floatBy,
          }}
          className="hidden sm:block absolute -bottom-7 -right-6 z-20"
        >
          <motion.button
            type="button"
            onClick={() =>
              floatingBottomRight.onSelect(floatingBottomRight.sticker)
            }
            title={`Inspect ${floatingBottomRight.sticker.name}`}
            aria-label={`Customize ${floatingBottomRight.sticker.name} sticker`}
            whileHover={{ scale: 1.15, rotate: -12, y: -3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{ rotate: -6 }}
            className="cursor-pointer rounded-full drop-shadow-[0_12px_20px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_14px_24px_rgba(0,0,0,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <StickerRenderer
              sticker={floatingBottomRight.sticker}
              instanceId="tilt-bottom-right"
              config={{
                ...getDefaultConfig(floatingBottomRight.sticker),
                size: 70,
              }}
            />
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}

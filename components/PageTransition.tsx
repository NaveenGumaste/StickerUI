'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { useHydratedReducedMotion } from './MotionPrimitives';

const MIN_BLUR_HOLD_MS = 120;
const FAILSAFE_TIMEOUT_MS = 1500;

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useHydratedReducedMotion();

  const [blurActive, setBlurActive] = useState(false);

  const prevPathnameRef = useRef(pathname);
  const blurStartedAtRef = useRef<number | null>(null);
  const clearTimerRef = useRef<number | null>(null);
  const failsafeTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const cancelTimers = () => {
    if (clearTimerRef.current !== null) {
      window.clearTimeout(clearTimerRef.current);
      clearTimerRef.current = null;
    }
    if (failsafeTimerRef.current !== null) {
      window.clearTimeout(failsafeTimerRef.current);
      failsafeTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  useEffect(() => cancelTimers, []);

  // Observe cross-route link clicks WITHOUT blocking Next.js navigation so the page swaps
  // immediately in real time underneath the upper-layer Gaussian blur veil.
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (
        prefersReduced ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href');
      if (
        !rawHref ||
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:')
      ) {
        return;
      }

      let nextUrl: URL;
      try {
        nextUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (nextUrl.origin !== window.location.origin) return;
      if (nextUrl.pathname === window.location.pathname) return;

      cancelTimers();
      blurStartedAtRef.current = performance.now();
      setBlurActive(true);

      failsafeTimerRef.current = window.setTimeout(() => {
        failsafeTimerRef.current = null;
        blurStartedAtRef.current = null;
        setBlurActive(false);
      }, FAILSAFE_TIMEOUT_MS);
    };

    document.addEventListener('click', handleDocumentClick, true);
    return () => {
      document.removeEventListener('click', handleDocumentClick, true);
    };
  }, [prefersReduced]);

  // As soon as the new route renders underneath, smoothly dissolve the upper Gaussian blur veil
  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (prefersReduced) {
      cancelTimers();
      blurStartedAtRef.current = null;
      return;
    }

    const startedAt = blurStartedAtRef.current;

    if (startedAt !== null) {
      // Navigation triggered by click: keep veil briefly so blur-in registers, then blur-out cleanly
      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, MIN_BLUR_HOLD_MS - elapsed);

      if (failsafeTimerRef.current !== null) {
        window.clearTimeout(failsafeTimerRef.current);
        failsafeTimerRef.current = null;
      }

      clearTimerRef.current = window.setTimeout(() => {
        clearTimerRef.current = null;
        blurStartedAtRef.current = null;
        setBlurActive(false);
      }, remaining);
    } else {
      // Back/forward browser navigation: trigger a quick upper-layer Gaussian focus dissolve
      cancelTimers();
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        setBlurActive(true);
        clearTimerRef.current = window.setTimeout(() => {
          clearTimerRef.current = null;
          setBlurActive(false);
        }, MIN_BLUR_HOLD_MS);
      });
    }
  }, [pathname, prefersReduced]);

  return (
    <>
      {/* Live page content swaps in real time underneath without ever fading to black */}
      <div className="relative z-0 flex flex-1 flex-col">{children}</div>

      {/* Upper-layer 65% Gaussian blur optical veil (sits above page content, below sticky navbar z-30) */}
      <AnimatePresence>
        {blurActive && !prefersReduced && (
          <motion.div
            key="route-blur-veil"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.11, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              opacity: 0,
              transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] },
            }}
            style={{
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
            }}
            className="pointer-events-none fixed inset-0 z-20 bg-white/[0.03] dark:bg-black/[0.04]"
          />
        )}
      </AnimatePresence>
    </>
  );
}

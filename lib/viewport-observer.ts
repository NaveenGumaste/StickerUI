'use client';

import { useEffect, useState, type RefObject } from 'react';

type ViewportCallback = (isIntersecting: boolean) => void;

interface ObserverPool {
  observer: IntersectionObserver;
  listeners: Map<Element, Set<ViewportCallback>>;
}

const DEFAULT_ROOT_POOLS = new Map<string, ObserverPool>();
const ELEMENT_ROOT_POOLS = new WeakMap<Element, Map<string, ObserverPool>>();

function getRootPoolMap(root: Element | null): Map<string, ObserverPool> {
  if (!root) return DEFAULT_ROOT_POOLS;
  let map = ELEMENT_ROOT_POOLS.get(root);
  if (!map) {
    map = new Map<string, ObserverPool>();
    ELEMENT_ROOT_POOLS.set(root, map);
  }
  return map;
}

function getOrCreatePool(
  root: Element | null,
  rootMargin: string
): ObserverPool | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }

  const poolMap = getRootPoolMap(root);
  const existing = poolMap.get(rootMargin);
  if (existing) return existing;

  const listeners = new Map<Element, Set<ViewportCallback>>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const callbacks = listeners.get(entry.target);
        if (!callbacks) continue;
        const visible = entry.isIntersecting;
        for (const cb of callbacks) {
          cb(visible);
        }
      }
    },
    {
      root,
      rootMargin,
      threshold: 0,
    }
  );

  const pool: ObserverPool = { observer, listeners };
  poolMap.set(rootMargin, pool);
  return pool;
}

/**
 * Subscribe an element to a shared, pooled IntersectionObserver keyed by
 * (root, rootMargin) so hundreds of sticker tiles reuse a single native observer.
 */
export function observeViewport(
  element: Element,
  callback: ViewportCallback,
  options?: { root?: Element | null; rootMargin?: string }
): () => void {
  const root = options?.root ?? null;
  const rootMargin = options?.rootMargin ?? '280px 0px';
  const pool = getOrCreatePool(root, rootMargin);

  if (!pool) {
    callback(true);
    return () => {};
  }

  let callbacks = pool.listeners.get(element);
  if (!callbacks) {
    callbacks = new Set<ViewportCallback>();
    pool.listeners.set(element, callbacks);
    pool.observer.observe(element);
  }
  callbacks.add(callback);

  return () => {
    const activeSet = pool.listeners.get(element);
    if (!activeSet) return;
    activeSet.delete(callback);
    if (activeSet.size === 0) {
      pool.listeners.delete(element);
      pool.observer.unobserve(element);
    }
    if (pool.listeners.size === 0) {
      pool.observer.disconnect();
      getRootPoolMap(root).delete(rootMargin);
    }
  };
}

/**
 * Tracks whether an element is within the viewport (plus pre-warm rootMargin)
 * using the shared IntersectionObserver pool.
 */
export function useInViewport<T extends Element>(
  ref: RefObject<T | null>,
  options?: {
    rootRef?: RefObject<Element | null>;
    rootMargin?: string;
    initialInView?: boolean;
    disabled?: boolean;
  }
): boolean {
  const rootMargin = options?.rootMargin ?? '280px 0px';
  const initialInView = options?.initialInView ?? true;
  const disabled = options?.disabled ?? false;
  const rootRef = options?.rootRef;
  const [inView, setInView] = useState<boolean>(initialInView);

  useEffect(() => {
    if (disabled) return;
    const target = ref.current;
    if (!target) return;
    const root = rootRef?.current ?? null;
    return observeViewport(target, setInView, { root, rootMargin });
  }, [ref, rootRef, rootMargin, disabled]);

  return disabled ? true : inView;
}

/**
 * Schedules non-critical work (such as computing SVG byte-size labels or
 * warming catalog chunks) during browser idle periods with a safe fallback.
 */
export function scheduleIdleTask(
  task: () => void,
  timeoutMs = 300
): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const win = window as Window & {
    requestIdleCallback?: (
      cb: () => void,
      opts?: { timeout: number }
    ) => number;
    cancelIdleCallback?: (id: number) => void;
  };

  if (typeof win.requestIdleCallback === 'function') {
    const id = win.requestIdleCallback(task, { timeout: timeoutMs });
    return () => {
      win.cancelIdleCallback?.(id);
    };
  }

  const timerId = window.setTimeout(task, Math.min(timeoutMs, 48));
  return () => {
    window.clearTimeout(timerId);
  };
}

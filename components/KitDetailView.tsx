'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Bookmark,
  BookmarkPlus,
  Check,
  Copy,
  GitFork,
  Loader2,
  SlidersHorizontal,
} from 'lucide-react';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import { FINISH_LABELS, mergeWithDefaults } from '@/lib/stickers/types';
import {
  getKitBySlug,
  remixKit,
  type StickerKit,
} from '@/lib/data-service';
import { StickerRenderer } from './StickerRenderer';
import { useStudio } from './StudioProvider';

const STICKER_MAP = new Map(STICKER_CATALOG.map((s) => [s.id, s]));

interface KitDetailViewProps {
  slug: string;
}

export function KitDetailView({ slug }: KitDetailViewProps) {
  const { selectSticker, loadKitIntoPack, openSavedPack } = useStudio();
  const [kit, setKit] = useState<StickerKit | null>(null);
  const [loading, setLoading] = useState(true);
  const [waking, setWaking] = useState(false);
  const [remixed, setRemixed] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      setLoading(true);
      setWaking(false);
      try {
        const fetched = await getKitBySlug(slug, {
          onWaking: () => {
            if (!cancelled) setWaking(true);
          },
        });
        if (!cancelled) setKit(fetched);
      } finally {
        if (!cancelled) {
          setLoading(false);
          setWaking(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const handleRemix = async () => {
    if (!kit) return;
    loadKitIntoPack(kit.items);
    setRemixed(true);
    const nextCount = await remixKit(kit.slug);
    if (nextCount !== null) {
      setKit((prev) => (prev ? { ...prev, remixCount: nextCount } : prev));
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // Ignored
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {waking && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#BFDBFE] dark:border-[#3B82F6]/30 bg-[#EFF6FF] dark:bg-[#3B82F6]/10 px-4 py-3 text-xs text-[#1D4ED8] dark:text-[#93C5FD]">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Waking backend... loading sticker kit.</span>
          </div>
        )}
        <div className="h-28 animate-pulse rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212]" />
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-56 animate-pulse rounded-xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212]"
            />
          ))}
        </div>
      </div>
    );
  }

  if (!kit) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#64748B] dark:text-neutral-500">
          404 · Kit Not Found
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0F172A] dark:text-white">
          This sticker kit could not be found
        </h1>
        <p className="mt-3 text-sm text-[#475569] dark:text-neutral-400">
          The link may have been deleted or mistyped. Explore other public kits
          from the community gallery.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link
            href="/community"
            prefetch={true}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Browse Community Kits</span>
          </Link>
          <Link
            href="/stickerbook"
            prefetch={true}
            className="inline-flex items-center rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#141414] px-4 py-2.5 text-sm font-medium text-[#0F172A] dark:text-neutral-200"
          >
            Open Stickerbook
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 lg:px-8 lg:pt-12">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-3 text-xs font-medium text-[#64748B] dark:text-neutral-400">
        <Link
          href="/community"
          prefetch={true}
          className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Community Kits</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-mono text-[#0F172A] dark:text-neutral-300 truncate">
          {kit.slug}
        </span>
      </div>

      {/* Kit Header Card */}
      <div className="rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              {kit.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#1A1A1A] px-2.5 py-0.5 text-xs font-medium text-[#334155] dark:text-neutral-300"
                >
                  {tag}
                </span>
              ))}
              <span className="inline-flex items-center gap-1 font-mono text-xs text-[#64748B] dark:text-neutral-400 tabular-nums">
                <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {kit.remixCount} {kit.remixCount === 1 ? 'remix' : 'remixes'}
                </span>
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-4xl">
              {kit.title}
            </h1>

            {kit.description && (
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-neutral-400">
                {kit.description}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#64748B] dark:text-neutral-400">
              <span>
                Curated by{' '}
                <strong className="font-semibold text-[#0F172A] dark:text-neutral-200">
                  {kit.creatorName}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {kit.items.length} stickers
              </span>
              {kit.palette.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <div className="flex items-center gap-1.5">
                    {kit.palette.map((hex) => (
                      <span
                        key={hex}
                        title={hex}
                        className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#1A1A1A] px-1.5 py-0.5 font-mono text-[10px]"
                      >
                        <span
                          style={{ backgroundColor: hex }}
                          className="h-2.5 w-2.5 rounded-full border border-black/15"
                        />
                        <span>{hex}</span>
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] px-3.5 py-2.5 text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F8FAFC] dark:hover:bg-[#242424] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              {copiedUrl ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Copied URL</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => void handleRemix()}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold shadow-xs active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap ${
                remixed
                  ? 'bg-[#059669] hover:bg-[#047857] text-white'
                  : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200'
              }`}
            >
              {remixed ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Loaded into My Pack</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
                  <span>Remix into My Pack</span>
                </>
              )}
            </button>

            {remixed && (
              <button
                type="button"
                onClick={() => openSavedPack('pack')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#181818] px-3.5 py-2.5 text-sm font-medium text-[#0F172A] dark:text-white cursor-pointer whitespace-nowrap"
              >
                <Bookmark className="h-4 w-4" aria-hidden="true" />
                <span>Open Pack</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Stickers Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {kit.items.map((item, idx) => {
          const def = STICKER_MAP.get(item.stickerId);
          if (!def) return null;
          const cfg = mergeWithDefaults(def, {
            accentColor: item.color,
            finish: item.finish,
            peel: item.peel,
            trigger: def.isStatic ? 'paused' : item.motion,
            size: item.size,
          });
          return (
            <article
              key={`${item.stickerId}-${idx}`}
              onClick={() => selectSticker(def, cfg)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  selectSticker(def, cfg);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${def.name} with kit settings`}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] hover:border-[#CBD5E1] dark:hover:border-neutral-700 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex h-44 items-center justify-center border-b border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#1B1B1B]">
                <div className="transition-transform duration-200 group-hover:-translate-y-1.5 group-hover:scale-105">
                  <StickerRenderer
                    sticker={def}
                    config={{ ...cfg, size: 92 }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <h2 className="font-display text-base font-semibold text-[#0F172A] dark:text-white truncate">
                    {def.name}
                  </h2>
                  <p className="mt-0.5 font-mono text-xs text-[#64748B] dark:text-neutral-400 tabular-nums">
                    {FINISH_LABELS[cfg.finish]} · {cfg.accentColor}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA] shrink-0">
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Inspect</span>
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

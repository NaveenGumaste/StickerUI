'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  Code2,
  Copy,
  Download,
  GitFork,
  Loader2,
  X,
} from 'lucide-react';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import { mergeWithDefaults } from '@/lib/stickers/types';
import {
  exportCanvasToPng,
  generateCanvasHtmlCss,
  generateCanvasReactTsx,
  getTemplatePreset,
  isDarkHex,
} from '@/lib/canvas-export';
import { getCanvasBySlug, type StickerCanvas } from '@/lib/data-service';
import { StickerRenderer } from './StickerRenderer';
import { useStudio } from './StudioProvider';

const STICKER_MAP = new Map(STICKER_CATALOG.map((s) => [s.id, s]));

interface SharedCanvasViewProps {
  slug: string;
}

export function SharedCanvasView({ slug }: SharedCanvasViewProps) {
  const { selectSticker } = useStudio();
  const [canvas, setCanvas] = useState<StickerCanvas | null>(null);
  const [loading, setLoading] = useState(true);
  const [waking, setWaking] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [exportingPng, setExportingPng] = useState(false);
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [codeTab, setCodeTab] = useState<'tsx' | 'html'>('tsx');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      setLoading(true);
      setWaking(false);
      try {
        const fetched = await getCanvasBySlug(slug, {
          onWaking: () => {
            if (!cancelled) setWaking(true);
          },
        });
        if (!cancelled) setCanvas(fetched);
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

  const exportCode = useMemo(() => {
    if (!canvas || !codeModalOpen) return '';
    return codeTab === 'tsx'
      ? generateCanvasReactTsx(canvas)
      : generateCanvasHtmlCss(canvas);
  }, [canvas, codeModalOpen, codeTab]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // Ignored
    }
  };

  const handleDownloadPng = async () => {
    if (!canvas) return;
    setExportingPng(true);
    try {
      await exportCanvasToPng(canvas);
    } finally {
      setExportingPng(false);
    }
  };

  const handleCopyCode = async () => {
    if (!exportCode) return;
    try {
      await navigator.clipboard.writeText(exportCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignored
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        {waking && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#BFDBFE] dark:border-[#3B82F6]/30 bg-[#EFF6FF] dark:bg-[#3B82F6]/10 px-4 py-3 text-xs text-[#1D4ED8] dark:text-[#93C5FD]">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Waking backend... loading shared canvas.</span>
          </div>
        )}
        <div className="aspect-[16/9] w-full animate-pulse rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212]" />
      </div>
    );
  }

  if (!canvas) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#64748B] dark:text-neutral-500">
          404 · Canvas Not Found
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0F172A] dark:text-white">
          This shared canvas could not be found
        </h1>
        <p className="mt-3 text-sm text-[#475569] dark:text-neutral-400">
          The canvas may have been removed or the link may be incorrect. Start a
          fresh layout in Sticker Studio.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link
            href="/studio"
            prefetch={true}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Open Sticker Studio</span>
          </Link>
        </div>
      </div>
    );
  }

  const preset = getTemplatePreset(canvas.template);
  const darkBg = isDarkHex(canvas.background);

  return (
    <div className="mx-auto max-w-5xl px-4 pt-8 pb-20 sm:px-6 lg:px-8 lg:pt-10">
      {/* Breadcrumb */}
      <div className="mb-5 flex items-center gap-3 text-xs font-medium text-[#64748B] dark:text-neutral-400">
        <Link
          href="/studio"
          prefetch={true}
          className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sticker Studio</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-mono text-[#0F172A] dark:text-neutral-300 truncate">
          {canvas.slug}
        </span>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-3xl">
            {canvas.title}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#64748B] dark:text-neutral-400">
            Created by{' '}
            <strong className="font-semibold text-[#0F172A] dark:text-neutral-200">
              {canvas.creatorName}
            </strong>{' '}
            · {canvas.items.length} interactive stickers · Click any sticker to
            inspect
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void handleCopyUrl()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] px-3 py-2 text-xs font-medium text-[#0F172A] dark:text-neutral-100 cursor-pointer whitespace-nowrap"
          >
            {copiedUrl ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCodeModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] px-3 py-2 text-xs font-medium text-[#0F172A] dark:text-neutral-100 cursor-pointer whitespace-nowrap"
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export Code</span>
          </button>

          <button
            type="button"
            disabled={exportingPng}
            onClick={() => void handleDownloadPng()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#161616] px-3 py-2 text-xs font-medium text-[#0F172A] dark:text-neutral-100 disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            {exportingPng ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>Download PNG</span>
          </button>

          <Link
            href={`/studio?remix=${encodeURIComponent(canvas.slug)}`}
            prefetch={true}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 whitespace-nowrap"
          >
            <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Remix in Studio</span>
          </Link>
        </div>
      </div>

      {/* Interactive Showcase Canvas */}
      <div className="mt-6 rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F1F5F9]/70 dark:bg-[#0D0D0D] p-3 sm:p-6">
        <div
          style={{ backgroundColor: canvas.background }}
          className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 shadow-xl"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage: darkBg
                ? 'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)'
                : 'radial-gradient(rgba(15,23,42,0.12) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          {canvas.template !== 'blank' && (
            <div className="pointer-events-none relative z-0 flex h-full flex-col justify-center p-6 sm:p-10 md:p-14 max-w-[65%]">
              <p
                className={`font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] ${
                  darkBg ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                }`}
              >
                {preset.eyebrow}
              </p>
              <h2
                className={`mt-2 sm:mt-3 font-display text-xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-[1.08] ${
                  darkBg ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                {preset.headline}
              </h2>
              <p
                className={`mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed ${
                  darkBg ? 'text-neutral-400' : 'text-[#475569]'
                }`}
              >
                {preset.body}
              </p>
              {preset.badgeText && (
                <span
                  className={`mt-4 inline-flex w-fit items-center rounded-md px-2.5 py-1 font-mono text-[10px] sm:text-xs font-medium ${
                    darkBg
                      ? 'bg-white/10 text-neutral-200'
                      : 'bg-[#0F172A]/[0.06] text-[#334155]'
                  }`}
                >
                  {preset.badgeText}
                </span>
              )}
            </div>
          )}

          {canvas.items.map((item) => {
            const def = STICKER_MAP.get(item.stickerId);
            if (!def) return null;
            const cfg = mergeWithDefaults(def, {
              accentColor: item.color,
              finish: item.finish,
              peel: item.peel,
              trigger: def.isStatic ? 'paused' : item.motion,
              size: Math.round(92 * item.scale),
            });
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectSticker(def, cfg)}
                title={`Inspect ${def.name}`}
                style={{
                  left: `${item.x}%`,
                  top: `${item.y}%`,
                  zIndex: item.zIndex + 10,
                  transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
                }}
                className="absolute cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-xl"
              >
                <StickerRenderer
                  sticker={def}
                  instanceId={`shared-canvas-${item.id}`}
                  config={cfg}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Export Code Modal */}
      <AnimatePresence>
        {codeModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="shared-export-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCodeModalOpen(false)}
              className="fixed inset-0 bg-black/55 dark:bg-black/75 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              className="relative z-10 flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#E4E7EC] dark:border-neutral-800 px-6 py-4">
                <h2
                  id="shared-export-title"
                  className="font-display text-lg font-bold text-[#0F172A] dark:text-white"
                >
                  Export Shared Canvas
                </h2>
                <button
                  type="button"
                  onClick={() => setCodeModalOpen(false)}
                  aria-label="Close export modal"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-neutral-800 text-[#475569] dark:text-neutral-300 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 px-6 pt-4">
                <div className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] p-1">
                  <button
                    type="button"
                    onClick={() => setCodeTab('tsx')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      codeTab === 'tsx'
                        ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-2xs'
                        : 'text-[#64748B] dark:text-neutral-400'
                    }`}
                  >
                    React TSX
                  </button>
                  <button
                    type="button"
                    onClick={() => setCodeTab('html')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      codeTab === 'html'
                        ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-2xs'
                        : 'text-[#64748B] dark:text-neutral-400'
                    }`}
                  >
                    HTML + CSS
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopyCode()}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                    copiedCode
                      ? 'bg-[#059669] text-white'
                      : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950'
                  }`}
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex-1 overflow-auto p-6">
                <div className="overflow-hidden rounded-xl border border-neutral-800 bg-[#111111] dark:bg-[#0A0A0A]">
                  <pre className="max-h-[46vh] overflow-auto p-4 font-mono text-xs leading-relaxed text-neutral-200">
                    <code>{exportCode}</code>
                  </pre>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

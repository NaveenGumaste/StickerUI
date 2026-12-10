'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bookmark,
  Check,
  Copy,
  Download,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  CURATED_SWATCHES,
  FINISH_LABELS,
  getDefaultConfig,
  isValidHex,
  type ExportFormat,
  type PreviewSurface,
  type ShadowStyle,
  type StickerConfig,
  type StickerDefinition,
  type StickerFinish,
} from '@/lib/stickers/types';
import {
  generateHtmlCss,
  generatePureSvg,
  generateReactTsx,
  getByteSizeLabel,
} from '@/lib/stickers/code-generator';
import type { CopyFormat, StickerStat } from '@/lib/data-service';
import {
  playClickPop,
  playFinishTick,
  playHoverPeel,
  playPeelSwish,
  playResetCascade,
  playSuccessPop,
} from '@/lib/sound-effects';
import { StickerRenderer } from './StickerRenderer';

interface InspectorDrawerProps {
  sticker: StickerDefinition | null;
  config: StickerConfig | null;
  isSaved: boolean;
  stat?: StickerStat;
  onClose: () => void;
  onChangeConfig: (next: StickerConfig) => void;
  onToggleSave: (id: string) => void;
  onTrackCopy?: (stickerId: string, format: CopyFormat) => void;
}

const SIZE_PRESETS = [48, 96, 128, 168] as const;

const BACKGROUND_SWATCHES: {
  id: Extract<PreviewSurface, 'white' | 'dark' | 'yellow' | 'sky'>;
  label: string;
  hex: string;
  borderClass: string;
}[] = [
  {
    id: 'white',
    label: 'Pure White',
    hex: '#FFFFFF',
    borderClass: 'border-[#CBD5E1] dark:border-neutral-600',
  },
  {
    id: 'dark',
    label: 'Obsidian',
    hex: '#111111',
    borderClass: 'border-[#111111] dark:border-neutral-600',
  },
  {
    id: 'yellow',
    label: 'Sunny Yellow',
    hex: '#FEF08A',
    borderClass: 'border-[#EAB308]/50',
  },
  {
    id: 'sky',
    label: 'Sky Blue',
    hex: '#DBEAFE',
    borderClass: 'border-[#60A5FA]/50',
  },
];

export function InspectorDrawer({
  sticker,
  config,
  isSaved,
  stat,
  onClose,
  onChangeConfig,
  onToggleSave,
  onTrackCopy,
}: InspectorDrawerProps) {
  const [surface, setSurface] = useState<PreviewSurface>('white');
  const [format, setFormat] = useState<ExportFormat>('react');
  const [hexDraft, setHexDraft] = useState<{
    stickerId: string;
    value: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const stickerId = sticker?.id ?? null;
  const accentFromConfig = config?.accentColor ?? '#3B55E6';
  const activeCopyKey = `${stickerId ?? ''}:${format}:${accentFromConfig}:${config?.finish ?? ''}:${config?.size ?? ''}:${config?.speed ?? ''}:${config?.trigger ?? ''}:${config?.showDieCut ?? ''}:${config?.shadowStyle ?? ''}:${config?.peel ?? true}`;
  const copied = copiedKey === activeCopyKey;

  const hexInput =
    hexDraft && hexDraft.stickerId === stickerId
      ? hexDraft.value
      : accentFromConfig.toUpperCase();
  const hexError =
    hexDraft && hexDraft.stickerId === stickerId && !isValidHex(hexDraft.value)
      ? 'Enter a 6-digit hex color (e.g. #3B55E6)'
      : null;

  useEffect(() => {
    if (!stickerId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stickerId, onClose]);

  const generatedCode = useMemo(() => {
    if (!sticker || !config) return '';
    if (format === 'react') return generateReactTsx(sticker, config);
    if (format === 'svg') return generatePureSvg(sticker, config);
    return generateHtmlCss(sticker, config);
  }, [sticker, config, format]);

  const byteSize = useMemo(
    () => (generatedCode ? getByteSizeLabel(generatedCode) : '0 B'),
    [generatedCode]
  );

  const handleCopyCode = async () => {
    if (!generatedCode || !sticker) return;
    const keySnapshot = activeCopyKey;
    const telemetryFormat: CopyFormat =
      format === 'react' ? 'tsx' : format === 'svg' ? 'svg' : 'html';
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopiedKey(keySnapshot);
      playSuccessPop();
      onTrackCopy?.(sticker.id, telemetryFormat);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === keySnapshot ? null : prev));
      }, 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = generatedCode;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(keySnapshot);
      playSuccessPop();
      onTrackCopy?.(sticker.id, telemetryFormat);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === keySnapshot ? null : prev));
      }, 1800);
    }
  };

  const topCopiedFormatLabel = useMemo(() => {
    if (!stat || stat.totalCopies <= 0) return null;
    if (stat.tsxCopies >= stat.svgCopies && stat.tsxCopies >= stat.htmlCopies) {
      return 'React TSX';
    }
    if (stat.svgCopies >= stat.htmlCopies) return 'Pure SVG';
    return 'HTML + CSS';
  }, [stat]);

  const handleDownloadSvg = () => {
    if (!sticker || !config) return;
    const svgCode = generatePureSvg(sticker, config);
    const blob = new Blob([svgCode], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${sticker.id}.svg`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    playSuccessPop();
  };

  const handleHexChange = (raw: string) => {
    if (!stickerId) return;
    const normalized = (raw.startsWith('#') ? raw : `#${raw}`).toUpperCase();
    if (isValidHex(normalized)) {
      setHexDraft(null);
      if (config) {
        onChangeConfig({ ...config, accentColor: normalized });
      }
    } else {
      setHexDraft({ stickerId, value: normalized });
    }
  };

  const stageBgClass =
    surface === 'dark'
      ? 'bg-[#111111] border-neutral-800'
      : surface === 'yellow'
        ? 'bg-[#FEF08A] border-[#FDE047]'
        : surface === 'sky'
          ? 'bg-[#DBEAFE] border-[#BFDBFE]'
          : surface === 'grid'
            ? 'bg-architectural-grid-adaptive border-[#E4E7EC] dark:border-neutral-800'
            : 'bg-white border-[#E4E7EC] dark:border-neutral-800';

  const isLightCustomSurface =
    surface === 'white' || surface === 'yellow' || surface === 'sky';

  const segGroupClass =
    'grid gap-1 rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] p-1';
  const segBtnClass = (active: boolean) =>
    `rounded-md py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
      active
        ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-2xs'
        : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
    }`;

  return (
    <AnimatePresence>
      {sticker && config && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspector-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 dark:bg-black/75 backdrop-blur-[2px]"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white dark:bg-[#121212] shadow-2xl border-l border-[#E4E7EC] dark:border-neutral-800"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E7EC] dark:border-neutral-800 px-6 py-4">
              <div className="min-w-0">
                <h2
                  id="inspector-title"
                  className="font-display text-xl font-bold text-[#0F172A] dark:text-white truncate"
                >
                  {sticker.name}
                </h2>
                <p className="mt-0.5 text-xs text-[#64748B] dark:text-neutral-400">
                  <span>{sticker.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{FINISH_LABELS[config.finish]}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{sticker.motionLabel}</span>
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleSave(sticker.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSaved
                      ? 'border-[#2563EB] dark:border-[#3B82F6] bg-[#2563EB] dark:bg-[#3B82F6] text-white'
                      : 'border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] text-[#0F172A] dark:text-neutral-100 hover:bg-[#F8FAFC] dark:hover:bg-[#242424]'
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? 'Saved' : 'Save to Pack'}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close inspector"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-neutral-800 text-[#475569] dark:text-neutral-300 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {/* Live Stage & Instant Background Swatches + Peel Toggle */}
              <div>
                <div
                  className={`relative flex min-h-[248px] items-center justify-center rounded-2xl border p-6 transition-colors ${stageBgClass}`}
                >
                  {surface === 'context' ? (
                    <div className="w-full max-w-md rounded-xl border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#1B1B1B] p-5 shadow-xs">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium text-[#64748B] dark:text-neutral-400">
                            Production Release · v2.4
                          </p>
                          <p className="mt-1 font-display text-lg font-bold text-[#0F172A] dark:text-white">
                            Workspace Analytics Synced
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-neutral-400">
                            {sticker.useCase}
                          </p>
                        </div>
                        <div className="shrink-0">
                          <StickerRenderer
                            sticker={sticker}
                            instanceId="inspector-context"
                            config={{
                              ...config,
                              size: Math.min(config.size, 84),
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      onMouseEnter={() => {
                        if (config.peel) {
                          playHoverPeel();
                        }
                      }}
                    >
                      <StickerRenderer
                        sticker={sticker}
                        instanceId="inspector-stage"
                        config={config}
                      />
                    </div>
                  )}

                  {/* Quick Hover Hint */}
                  {(sticker.isStatic
                    ? config.peel
                    : config.trigger === 'hover' || config.peel) && (
                    <span
                      className={`absolute bottom-3 left-3.5 text-[11px] font-medium ${
                        surface === 'dark'
                          ? 'text-neutral-400'
                          : isLightCustomSurface
                            ? 'text-[#475569]'
                            : 'text-[#64748B] dark:text-neutral-400'
                      }`}
                    >
                      {sticker.isStatic
                        ? 'Hover sticker to preview peel'
                        : config.trigger === 'hover' && config.peel
                          ? 'Hover sticker to peel & animate'
                          : config.peel
                            ? 'Hover sticker to preview peel'
                            : 'Hover sticker to preview motion'}
                    </span>
                  )}

                  {/* Play / Pause Stage Control (Animated Stickers Only) */}
                  {!sticker.isStatic && (
                    <button
                      type="button"
                      onClick={() =>
                        onChangeConfig({
                          ...config,
                          trigger: config.trigger === 'loop' ? 'hover' : 'loop',
                        })
                      }
                      className={`absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        surface === 'dark'
                          ? 'border-neutral-700 bg-[#1B1B1B]/95 text-neutral-200 hover:bg-[#262626]'
                          : 'border-[#E2E8F0] bg-white/95 text-[#0F172A] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      {config.trigger === 'loop' ? (
                        <>
                          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Hover Mode</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Auto Loop</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Quick Controls Row: Background Swatches + Peel Effect Toggle */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-medium text-[#475569] dark:text-neutral-400">
                      Background
                    </span>
                    <div
                      role="group"
                      aria-label="Preview background swatches"
                      className="flex items-center gap-2"
                    >
                      {BACKGROUND_SWATCHES.map((swatch) => {
                        const active = surface === swatch.id;
                        return (
                          <button
                            key={swatch.id}
                            type="button"
                            title={swatch.label}
                            aria-label={`Preview on ${swatch.label}`}
                            aria-pressed={active}
                            onClick={() => {
                              playFinishTick('neutral');
                              setSurface(swatch.id);
                            }}
                            style={{ backgroundColor: swatch.hex }}
                            className={`h-7 w-7 rounded-full border transition-all cursor-pointer ${swatch.borderClass} ${
                              active
                                ? 'ring-2 ring-offset-2 ring-[#0F172A] dark:ring-white dark:ring-offset-[#121212] scale-105'
                                : 'hover:scale-105'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <div className="h-4 w-px bg-[#E2E8F0] dark:bg-neutral-800" />

                    <div className="inline-flex items-center gap-1">
                      {(
                        [
                          { id: 'grid', label: 'Grid' },
                          { id: 'context', label: 'UI Card' },
                        ] as const
                      ).map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => {
                            playFinishTick('neutral');
                            setSurface(mode.id);
                          }}
                          className={`rounded-md px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                            surface === mode.id
                              ? 'bg-[#111111] dark:bg-white text-white dark:text-neutral-950'
                              : 'text-[#64748B] dark:text-neutral-400 hover:bg-[#F1F5F9] dark:hover:bg-[#1E1E1E] hover:text-[#0F172A] dark:hover:text-white'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Peel Effect Switch */}
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-medium text-[#475569] dark:text-neutral-400">
                      Peel effect
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={config.peel}
                      aria-label="Toggle interactive peel effect"
                      onClick={() => {
                        const nextPeel = !config.peel;
                        if (nextPeel) {
                          playPeelSwish(0.78);
                        } else {
                          playClickPop(0.65);
                        }
                        onChangeConfig({ ...config, peel: nextPeel });
                      }}
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                        config.peel
                          ? 'bg-[#111111] dark:bg-white'
                          : 'bg-[#CBD5E1] dark:bg-neutral-700'
                      }`}
                    >
                      <span
                        className={`inline-block h-4.5 w-4.5 transform rounded-full transition-transform ${
                          config.peel
                            ? 'translate-x-5.5 bg-white dark:bg-neutral-950'
                            : 'translate-x-1 bg-white dark:bg-neutral-200'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#475569] dark:text-neutral-400">
                  {sticker.description}
                </p>
              </div>

              {/* Live Customization Controls */}
              <div className="space-y-5 border-t border-[#E4E7EC] dark:border-neutral-800 pt-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#0F172A] dark:text-white">
                    {sticker.isStatic
                      ? 'Customize Appearance'
                      : 'Customize Appearance & Motion'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      playResetCascade();
                      setHexDraft(null);
                      onChangeConfig(getDefaultConfig(sticker));
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Size & Accent Color */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="sticker-size-range"
                        className="text-xs font-medium text-[#334155] dark:text-neutral-300"
                      >
                        Size
                      </label>
                      <span className="font-mono text-xs tabular-nums text-[#0F172A] dark:text-neutral-100">
                        {config.size}px
                      </span>
                    </div>
                    <input
                      id="sticker-size-range"
                      type="range"
                      min={32}
                      max={180}
                      step={4}
                      value={config.size}
                      onChange={(e) =>
                        onChangeConfig({
                          ...config,
                          size: Number(e.target.value),
                        })
                      }
                      className="mt-2 w-full accent-[#0F172A] dark:accent-white cursor-pointer"
                    />
                    <div className="mt-2 flex items-center gap-1.5">
                      {SIZE_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            playFinishTick('neutral');
                            onChangeConfig({ ...config, size: preset });
                          }}
                          className={`rounded-md border px-2 py-1 font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                            config.size === preset
                              ? 'border-[#2563EB] dark:border-[#3B82F6] bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 text-[#1D4ED8] dark:text-[#60A5FA] font-medium'
                              : 'border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] text-[#475569] dark:text-neutral-300 hover:bg-[#F8FAFC] dark:hover:bg-[#242424]'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="sticker-hex-input"
                      className="block text-xs font-medium text-[#334155] dark:text-neutral-300"
                    >
                      Accent Color
                    </label>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {CURATED_SWATCHES.map((swatch) => {
                        const selected =
                          config.accentColor.toLowerCase() ===
                          swatch.hex.toLowerCase();
                        return (
                          <button
                            key={swatch.hex}
                            type="button"
                            title={swatch.name}
                            aria-label={`Set accent color to ${swatch.name}`}
                            onClick={() => {
                              playFinishTick('neutral');
                              setHexDraft(null);
                              onChangeConfig({
                                ...config,
                                accentColor: swatch.hex,
                              });
                            }}
                            style={{ backgroundColor: swatch.hex }}
                            className={`h-6.5 w-6.5 rounded-full border-2 transition-transform cursor-pointer ${
                              selected
                                ? 'scale-110 border-[#0F172A] dark:border-white ring-2 ring-[#2563EB]/40 dark:ring-[#3B82F6]/50'
                                : 'border-white dark:border-neutral-800 shadow-xs hover:scale-105'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <div className="mt-2.5 flex items-center gap-2">
                      <input
                        type="color"
                        aria-label="Pick custom accent color"
                        value={config.accentColor}
                        onChange={(e) => handleHexChange(e.target.value)}
                        className="h-8 w-9 shrink-0 rounded border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] p-0.5 cursor-pointer"
                      />
                      <input
                        id="sticker-hex-input"
                        type="text"
                        value={hexInput}
                        onChange={(e) => handleHexChange(e.target.value)}
                        maxLength={7}
                        className="w-28 rounded-md border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] px-2.5 py-1.5 font-mono text-xs text-[#0F172A] dark:text-neutral-100 focus:border-[#2563EB] dark:focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:focus:ring-[#3B82F6]/25"
                      />
                    </div>
                    {hexError && (
                      <p className="mt-1 text-xs text-[#DC2626] dark:text-red-400">
                        {hexError}
                      </p>
                    )}
                  </div>
                </div>

                {/* Physical Finish Selector */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#334155] dark:text-neutral-300">
                      Vinyl Finish
                    </span>
                    <span className="text-[11px] text-[#64748B] dark:text-neutral-400">
                      Default: {FINISH_LABELS[sticker.defaultFinish]}
                    </span>
                  </div>
                  <div className={`mt-2 grid-cols-3 ${segGroupClass}`}>
                    {(
                      [
                        { id: 'flat', label: 'Flat Vinyl' },
                        { id: 'glossy', label: 'Glossy Sheen' },
                        { id: 'foil', label: 'Prism Foil' },
                      ] as { id: StickerFinish; label: string }[]
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          playFinishTick(opt.id);
                          onChangeConfig({ ...config, finish: opt.id });
                        }}
                        className={segBtnClass(config.finish === opt.id)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Speed, Trigger, Die-Cut & Shadow */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {!sticker.isStatic && (
                    <>
                      <div>
                        <span className="block text-xs font-medium text-[#334155] dark:text-neutral-300">
                          Animation Speed
                        </span>
                        <div className={`mt-2 grid-cols-3 ${segGroupClass}`}>
                          {(
                            [
                              { val: 0.5, label: 'Slow' },
                              { val: 1, label: 'Normal' },
                              { val: 1.6, label: 'Snappy' },
                            ] as const
                          ).map((opt) => (
                            <button
                              key={opt.val}
                              type="button"
                              onClick={() =>
                                onChangeConfig({ ...config, speed: opt.val })
                              }
                              className={segBtnClass(config.speed === opt.val)}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="block text-xs font-medium text-[#334155] dark:text-neutral-300">
                          Motion Trigger
                        </span>
                        <div className={`mt-2 grid-cols-3 ${segGroupClass}`}>
                          <button
                            type="button"
                            onClick={() =>
                              onChangeConfig({ ...config, trigger: 'hover' })
                            }
                            className={segBtnClass(config.trigger === 'hover')}
                          >
                            Hover
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onChangeConfig({ ...config, trigger: 'loop' })
                            }
                            className={segBtnClass(config.trigger === 'loop')}
                          >
                            Loop
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onChangeConfig({ ...config, trigger: 'paused' })
                            }
                            className={segBtnClass(config.trigger === 'paused')}
                          >
                            Paused
                          </button>
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <span className="block text-xs font-medium text-[#334155] dark:text-neutral-300">
                      Kiss-Cut Border
                    </span>
                    <div className={`mt-2 grid-cols-2 ${segGroupClass}`}>
                      <button
                        type="button"
                        onClick={() =>
                          onChangeConfig({ ...config, showDieCut: true })
                        }
                        className={segBtnClass(config.showDieCut)}
                      >
                        White Vinyl
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onChangeConfig({ ...config, showDieCut: false })
                        }
                        className={segBtnClass(!config.showDieCut)}
                      >
                        Borderless
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#334155] dark:text-neutral-300">
                      Drop Shadow
                    </span>
                    <div className={`mt-2 grid-cols-3 ${segGroupClass}`}>
                      {(
                        [
                          { id: 'crisp', label: 'Crisp' },
                          { id: 'subtle', label: 'Subtle' },
                          { id: 'flat', label: 'None' },
                        ] as { id: ShadowStyle; label: string }[]
                      ).map((sh) => (
                        <button
                          key={sh.id}
                          type="button"
                          onClick={() =>
                            onChangeConfig({ ...config, shadowStyle: sh.id })
                          }
                          className={segBtnClass(config.shadowStyle === sh.id)}
                        >
                          {sh.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Multi-Format Code Output */}
              <div className="border-t border-[#E4E7EC] dark:border-neutral-800 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="Code export format"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] p-1"
                  >
                    {(
                      [
                        { id: 'react', label: 'React TSX' },
                        { id: 'svg', label: 'Pure SVG' },
                        { id: 'html-css', label: 'HTML + CSS' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={format === tab.id}
                        type="button"
                        onClick={() => {
                          playFinishTick('neutral');
                          setFormat(tab.id);
                          setCopiedKey(null);
                        }}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          format === tab.id
                            ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-2xs'
                            : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-[#64748B] dark:text-neutral-400">
                    <span>{byteSize} · Zero deps</span>
                    {stat && stat.totalCopies > 0 && topCopiedFormatLabel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#2563EB] dark:text-[#60A5FA]">
                          Top: {topCopiedFormatLabel} ({stat.totalCopies})
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Code Block */}
                <div className="mt-3 overflow-hidden rounded-xl border border-neutral-800 bg-[#111111] dark:bg-[#0A0A0A]">
                  <pre className="max-h-72 overflow-auto p-4 font-mono text-xs leading-relaxed text-neutral-200">
                    <code>{generatedCode}</code>
                  </pre>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] px-6 py-4">
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#1A1A1A] px-4 py-2.5 text-sm font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F1F5F9] dark:hover:bg-[#242424] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download
                  className="h-4 w-4 text-[#475569] dark:text-neutral-400"
                  aria-hidden="true"
                />
                <span>Download .svg</span>
              </button>

              <button
                type="button"
                onClick={handleCopyCode}
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold shadow-xs active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  copied
                    ? 'bg-[#059669] hover:bg-[#047857] text-white'
                    : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>
                      Copy{' '}
                      {format === 'react'
                        ? 'React TSX'
                        : format === 'svg'
                          ? 'Pure SVG'
                          : 'HTML + CSS'}
                    </span>
                  </>
                )}
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

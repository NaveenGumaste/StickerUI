'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FolderOpen,
  Layers,
  Loader2,
  Plus,
  RotateCcw,
  Search,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { STICKER_CATALOG } from '@/lib/stickers/catalog';
import { primeCatalogCache } from '@/lib/stickers/catalog-loader';
import {
  CURATED_SWATCHES,
  FINISH_LABELS,
  mergeWithDefaults,
  type StickerConfig,
  type StickerDefinition,
  type StickerFinish,
} from '@/lib/stickers/types';
import {
  CANVAS_BG_SWATCHES,
  CANVAS_TEMPLATES,
  exportCanvasToPng,
  generateCanvasHtmlCss,
  generateCanvasReactTsx,
  getTemplatePreset,
  isDarkHex,
  type CanvasStickerPlacement,
  type CanvasTemplateId,
} from '@/lib/canvas-export';
import {
  deleteCanvas,
  getCachedMyCanvasesSnapshot,
  getCanvasBySlug,
  listMyCanvases,
  publishCanvas,
  type AuthUser,
  type StickerCanvas,
} from '@/lib/data-service';
import { observeViewport, useInViewport } from '@/lib/viewport-observer';
import {
  playClickPop,
  playFinishTick,
  playPeelSwish,
  playRemovePoof,
  playStickerStick,
  playSuccessPop,
} from '@/lib/sound-effects';
import { StickerRenderer } from './StickerRenderer';
import { useStudio } from './StudioProvider';

primeCatalogCache(STICKER_CATALOG);

const STICKER_MAP = new Map(STICKER_CATALOG.map((s) => [s.id, s]));
const INITIAL_PICKER_BATCH = 24;
const PICKER_BATCH_STEP = 24;

interface StudioPickerTileProps {
  sticker: StickerDefinition;
  index: number;
  scrollRootRef: React.RefObject<HTMLDivElement | null>;
  onAdd: (sticker: StickerDefinition) => void;
}

const StudioPickerTile = React.memo(function StudioPickerTile({
  sticker,
  index,
  scrollRootRef,
  onAdd,
}: StudioPickerTileProps) {
  const tileRef = useRef<HTMLButtonElement>(null);
  const inView = useInViewport(tileRef, {
    rootRef: scrollRootRef,
    rootMargin: '120px 0px',
    initialInView: index < 12,
  });

  const pickerConfig = useMemo<StickerConfig>(
    () =>
      mergeWithDefaults(sticker, {
        size: 46,
        peel: false,
        trigger: 'paused',
      }),
    [sticker]
  );

  return (
    <button
      ref={tileRef}
      type="button"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', sticker.id);
        e.dataTransfer.effectAllowed = 'copy';
        playPeelSwish(0.75);
      }}
      onClick={() => onAdd(sticker)}
      title={`Add ${sticker.name}`}
      className="group flex flex-col items-center justify-center gap-1 rounded-xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#181818] p-2 hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/60 hover:bg-white dark:hover:bg-[#202020] transition-colors cursor-grab active:cursor-grabbing"
    >
      <StickerRenderer
        sticker={sticker}
        instanceId={`studio-picker-${sticker.id}`}
        config={pickerConfig}
        isOffscreen={!inView}
      />
      <span className="w-full truncate text-center text-[10px] font-medium text-[#475569] dark:text-neutral-400">
        {sticker.name}
      </span>
    </button>
  );
});

const DEFAULT_STUDIO_ITEMS: CanvasStickerPlacement[] = [
  {
    id: 'init-1',
    stickerId: 'coffee-cup',
    x: 80,
    y: 28,
    scale: 1.05,
    rotation: 7,
    color: '#D97706',
    finish: 'flat',
    peel: true,
    motion: 'hover',
    zIndex: 1,
  },
  {
    id: 'init-2',
    stickerId: 'handcrafted-badge',
    x: 84,
    y: 72,
    scale: 1.0,
    rotation: -8,
    color: '#2563EB',
    finish: 'glossy',
    peel: true,
    motion: 'hover',
    zIndex: 2,
  },
  {
    id: 'init-3',
    stickerId: 'rocket-launch',
    x: 63,
    y: 76,
    scale: 0.95,
    rotation: -5,
    color: '#2563EB',
    finish: 'foil',
    peel: true,
    motion: 'hover',
    zIndex: 3,
  },
];

function makePlacementId(): string {
  return `st-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function StudioCanvasView() {
  const { user, openAuthModal } = useStudio();
  const stageRef = useRef<HTMLDivElement>(null);

  const [title, setTitle] = useState('Portfolio Hero Card');
  const [template, setTemplate] = useState<CanvasTemplateId>('portfolio');
  const [background, setBackground] = useState('#FFFFFF');
  const [items, setItems] = useState<CanvasStickerPlacement[]>(
    DEFAULT_STUDIO_ITEMS
  );
  const [selectedId, setSelectedId] = useState<string | null>(
    DEFAULT_STUDIO_ITEMS[0].id
  );

  // Left picker state
  const [pickerQuery, setPickerQuery] = useState('');

  // Export & Share states
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [exportTab, setExportTab] = useState<'tsx' | 'html'>('tsx');
  const [copiedCode, setCopiedCode] = useState(false);
  const [exportingPng, setExportingPng] = useState(false);

  const [sharing, setSharing] = useState(false);
  const [waking, setWaking] = useState(false);
  const [shareError, setShareError] = useState<string | null>(null);
  const [sharedCanvas, setSharedCanvas] = useState<StickerCanvas | null>(null);
  const [copiedShareLink, setCopiedShareLink] = useState(false);

  // My Canvases popover
  const [myCanvasesOpen, setMyCanvasesOpen] = useState(false);
  const [myCanvases, setMyCanvases] = useState<StickerCanvas[]>([]);
  const [loadingCanvases, setLoadingCanvases] = useState(false);

  // Drag state ref (pointer move without recreating listeners)
  const dragRef = useRef<{
    id: string;
    mode: 'move' | 'resize';
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origScale: number;
    moved: boolean;
  } | null>(null);

  // Load remix from ?remix=[slug] query parameter
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const remixSlug = params.get('remix');
    if (!remixSlug) return;

    let cancelled = false;
    void (async () => {
      const fetched = await getCanvasBySlug(remixSlug);
      if (cancelled || !fetched) return;
      setTitle(`${fetched.title} (Remix)`);
      setTemplate(fetched.template);
      setBackground(fetched.background);
      const cloned = fetched.items.map((item) => ({
        ...item,
        id: makePlacementId(),
      }));
      setItems(cloned);
      setSelectedId(cloned[0]?.id ?? null);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const refreshMyCanvases = useCallback(async (ownerId: string) => {
    const cached = getCachedMyCanvasesSnapshot(ownerId);
    if (cached.hasCache) {
      setMyCanvases(cached.canvases);
      setLoadingCanvases(false);
    } else {
      setLoadingCanvases(true);
    }
    try {
      const list = await listMyCanvases(ownerId, { forceRefresh: true });
      setMyCanvases(list);
    } finally {
      setLoadingCanvases(false);
    }
  }, []);

  useEffect(() => {
    if (!myCanvasesOpen || !user) return;
    let cancelled = false;
    void (async () => {
      const cached = getCachedMyCanvasesSnapshot(user.id);
      if (cached.hasCache && !cancelled) {
        setMyCanvases(cached.canvases);
        setLoadingCanvases(false);
        if (cached.isFresh) {
          return;
        }
      }
      const list = await listMyCanvases(user.id);
      if (!cancelled) {
        setMyCanvases(list);
        setLoadingCanvases(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [myCanvasesOpen, user]);

  const filteredPickerStickers = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    if (!q) return STICKER_CATALOG;
    return STICKER_CATALOG.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [pickerQuery]);

  const pickerScrollRef = useRef<HTMLDivElement>(null);
  const pickerSentinelRef = useRef<HTMLDivElement>(null);
  const normalizedPickerQuery = pickerQuery.trim().toLowerCase();
  const [pickerBatchState, setPickerBatchState] = useState<{
    query: string;
    count: number;
  }>(() => ({ query: '', count: INITIAL_PICKER_BATCH }));

  const visiblePickerCount =
    pickerBatchState.query === normalizedPickerQuery
      ? pickerBatchState.count
      : INITIAL_PICKER_BATCH;
  const hasMorePickerStickers =
    visiblePickerCount < filteredPickerStickers.length;
  const visiblePickerStickers = useMemo(
    () => filteredPickerStickers.slice(0, visiblePickerCount),
    [filteredPickerStickers, visiblePickerCount]
  );

  useEffect(() => {
    if (!hasMorePickerStickers) return;
    const sentinel = pickerSentinelRef.current;
    const scrollRoot = pickerScrollRef.current;
    if (!sentinel || !scrollRoot) return;
    return observeViewport(
      sentinel,
      (isIntersecting) => {
        if (!isIntersecting) return;
        setPickerBatchState((prev) => {
          const base =
            prev.query === normalizedPickerQuery
              ? prev.count
              : INITIAL_PICKER_BATCH;
          return {
            query: normalizedPickerQuery,
            count: Math.min(
              base + PICKER_BATCH_STEP,
              filteredPickerStickers.length
            ),
          };
        });
      },
      { root: scrollRoot, rootMargin: '140px 0px' }
    );
  }, [
    hasMorePickerStickers,
    normalizedPickerQuery,
    filteredPickerStickers.length,
  ]);

  const selectedItem = useMemo(
    () => items.find((i) => i.id === selectedId) ?? null,
    [items, selectedId]
  );

  const selectedDef = selectedItem
    ? STICKER_MAP.get(selectedItem.stickerId) ?? null
    : null;

  const preset = getTemplatePreset(template);
  const darkBg = isDarkHex(background);

  const addStickerToCanvas = useCallback(
    (sticker: StickerDefinition, coords?: { x: number; y: number }) => {
      setItems((prev) => {
        if (prev.length >= 40) return prev;
        const maxZ = prev.reduce((m, item) => Math.max(m, item.zIndex), 0);
        const offset = (prev.length % 5) * 4;
        const nextItem: CanvasStickerPlacement = {
          id: makePlacementId(),
          stickerId: sticker.id,
          x: coords ? Math.min(Math.max(coords.x, 8), 92) : 64 + offset,
          y: coords ? Math.min(Math.max(coords.y, 12), 88) : 34 + offset,
          scale: 1,
          rotation: ((prev.length % 3) - 1) * 6,
          color: sticker.defaultAccent,
          finish: sticker.defaultFinish,
          peel: true,
          motion: sticker.isStatic ? 'paused' : 'hover',
          zIndex: maxZ + 1,
        };
        setSelectedId(nextItem.id);
        return [...prev, nextItem];
      });
      setSharedCanvas(null);
      playStickerStick();
    },
    []
  );

  const updateSelected = useCallback(
    (patch: Partial<CanvasStickerPlacement>) => {
      if (!selectedId) return;
      setItems((prev) =>
        prev.map((item) =>
          item.id === selectedId ? { ...item, ...patch } : item
        )
      );
      setSharedCanvas(null);
    },
    [selectedId]
  );

  const bringSelectedForward = () => {
    if (!selectedId) return;
    playFinishTick('neutral');
    setItems((prev) => {
      const maxZ = prev.reduce((m, i) => Math.max(m, i.zIndex), 1);
      return prev.map((i) =>
        i.id === selectedId ? { ...i, zIndex: maxZ + 1 } : i
      );
    });
  };

  const sendSelectedBack = () => {
    if (!selectedId) return;
    playFinishTick('neutral');
    setItems((prev) => {
      const minZ = prev.reduce((m, i) => Math.min(m, i.zIndex), 1);
      return prev.map((i) =>
        i.id === selectedId ? { ...i, zIndex: Math.max(1, minZ - 1) } : i
      );
    });
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    playRemovePoof();
    setItems((prev) => prev.filter((i) => i.id !== selectedId));
    setSelectedId(null);
    setSharedCanvas(null);
  };

  const handleStageDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const stickerId = e.dataTransfer.getData('text/plain');
    const def = STICKER_MAP.get(stickerId);
    if (!def || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    addStickerToCanvas(def, { x, y });
  };

  const handleStickerPointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    item: CanvasStickerPlacement,
    mode: 'move' | 'resize'
  ) => {
    e.stopPropagation();
    const wasSelected = selectedId === item.id;
    setSelectedId(item.id);
    if (mode === 'resize') {
      playFinishTick('neutral');
    } else if (!wasSelected) {
      playClickPop(0.75);
    }
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      id: item.id,
      mode,
      startX: e.clientX,
      startY: e.clientY,
      origX: item.x,
      origY: item.y,
      origScale: item.scale,
      moved: false,
    };
  };

  const handleStickerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();

    if (
      !drag.moved &&
      Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) >= 5
    ) {
      drag.moved = true;
      if (drag.mode === 'move') {
        playPeelSwish(0.85);
      }
    }

    if (drag.mode === 'move') {
      const dxPct = ((e.clientX - drag.startX) / rect.width) * 100;
      const dyPct = ((e.clientY - drag.startY) / rect.height) * 100;
      const nx = Math.min(Math.max(drag.origX + dxPct, 4), 96);
      const ny = Math.min(Math.max(drag.origY + dyPct, 6), 94);
      setItems((prev) =>
        prev.map((item) =>
          item.id === drag.id ? { ...item, x: nx, y: ny } : item
        )
      );
    } else {
      const delta = (e.clientX - drag.startX + (e.clientY - drag.startY)) / 180;
      const nextScale = Math.min(Math.max(drag.origScale + delta, 0.5), 1.9);
      setItems((prev) =>
        prev.map((item) =>
          item.id === drag.id
            ? { ...item, scale: Number(nextScale.toFixed(2)) }
            : item
        )
      );
    }
  };

  const handleStickerPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (drag.moved && drag.mode === 'move') {
      playStickerStick();
    }
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore release errors
    }
    dragRef.current = null;
  };

  const exportCode = useMemo(() => {
    if (!exportModalOpen) return '';
    const payload = { title, template, background, items };
    return exportTab === 'tsx'
      ? generateCanvasReactTsx(payload)
      : generateCanvasHtmlCss(payload);
  }, [exportModalOpen, exportTab, title, template, background, items]);

  const handleCopyExportCode = async () => {
    if (!exportCode) return;
    try {
      await navigator.clipboard.writeText(exportCode);
      setCopiedCode(true);
      playSuccessPop();
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignored
    }
  };

  const handleDownloadPng = async () => {
    setExportingPng(true);
    try {
      await exportCanvasToPng({ title, template, background, items });
      playSuccessPop();
    } finally {
      setExportingPng(false);
    }
  };

  const executeShareCanvas = async (authedUser: AuthUser) => {
    setSharing(true);
    setShareError(null);
    setWaking(false);
    try {
      const res = await publishCanvas(
        {
          title,
          template,
          background,
          items,
          creatorName: authedUser.name,
        },
        { onWaking: () => setWaking(true) }
      );
      if (res.error || !res.canvas) {
        setShareError(res.error || 'Could not share canvas.');
        return;
      }
      setSharedCanvas(res.canvas);
      void refreshMyCanvases(authedUser.id);
    } finally {
      setSharing(false);
      setWaking(false);
    }
  };

  const handleShareClick = () => {
    if (!user) {
      openAuthModal({
        mode: 'signin',
        reason: 'Sign in to save your Studio canvas and get a shareable link.',
        onSuccess: (authedUser) => {
          void executeShareCanvas(authedUser);
        },
      });
      return;
    }
    void executeShareCanvas(user);
  };

  const handleCopyShareUrl = async (slug: string) => {
    const url = `${window.location.origin}/studio/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedShareLink(true);
      playSuccessPop();
      window.setTimeout(() => setCopiedShareLink(false), 1800);
    } catch {
      // Ignored
    }
  };

  const handleDeleteSavedCanvas = async (id: string) => {
    if (!user) return;
    const { error } = await deleteCanvas(id, user.id);
    if (!error) {
      setMyCanvases((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-20 sm:px-6 lg:px-8">
      {/* Top Studio Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#F1F5F9] dark:bg-[#1D1D1D] px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] dark:text-white shrink-0">
            <Layers className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
              <h1>Sticker Studio</h1>
          </div>

          <input
            type="text"
            aria-label="Canvas title"
            value={title}
            maxLength={100}
            onChange={(e) => {
              setTitle(e.target.value);
              setSharedCanvas(null);
            }}
            placeholder="Untitled Canvas"
            className="min-w-[180px] flex-1 rounded-lg border border-transparent hover:border-[#E2E8F0] dark:hover:border-neutral-800 focus:border-[#2563EB] bg-transparent px-2.5 py-1.5 font-display text-sm font-bold text-[#0F172A] dark:text-white focus:bg-[#F8FAFC] dark:focus:bg-[#181818] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (!user) {
                openAuthModal({
                  mode: 'signin',
                  reason: 'Sign in to view your saved Studio canvases.',
                  onSuccess: () => setMyCanvasesOpen(true),
                });
                return;
              }
              setMyCanvasesOpen((prev) => {
                const next = !prev;
                if (next) setLoadingCanvases(true);
                return next;
              });
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#181818] px-3 py-2 text-xs font-medium text-[#334155] dark:text-neutral-200 hover:bg-[#F8FAFC] dark:hover:bg-[#222222] transition-colors cursor-pointer whitespace-nowrap"
          >
            <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>My Canvases</span>
          </button>

          <button
            type="button"
            onClick={() => setExportModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#181818] px-3 py-2 text-xs font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F8FAFC] dark:hover:bg-[#222222] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export Code</span>
          </button>

          <button
            type="button"
            disabled={exportingPng}
            onClick={() => void handleDownloadPng()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#181818] px-3 py-2 text-xs font-medium text-[#0F172A] dark:text-neutral-100 hover:bg-[#F8FAFC] dark:hover:bg-[#222222] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
          >
            {exportingPng ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>Export PNG</span>
          </button>

          <button
            type="button"
            disabled={sharing}
            onClick={handleShareClick}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 active:scale-[0.98] disabled:opacity-60 transition-all cursor-pointer whitespace-nowrap"
          >
            {sharing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {sharing
                ? waking
                  ? 'Waking backend...'
                  : 'Sharing...'
                : 'Share Canvas'}
            </span>
          </button>
        </div>
      </div>

      {/* Share Success Banner */}
      {sharedCanvas && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs">
          <div className="min-w-0">
            <p className="font-semibold text-emerald-800 dark:text-emerald-300">
              Canvas saved &amp; shareable link ready
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-emerald-900 dark:text-emerald-200 truncate">
              /studio/{sharedCanvas.slug}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void handleCopyShareUrl(sharedCanvas.slug)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700 cursor-pointer"
            >
              {copiedShareLink ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
            <Link
              href={`/studio/${sharedCanvas.slug}`}
              prefetch={true}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-600/40 bg-white dark:bg-[#141414] px-3 py-1.5 font-medium text-emerald-800 dark:text-emerald-300"
            >
              <span>Open Shared Page</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      {shareError && (
        <p role="alert" className="mt-3 text-xs text-[#DC2626] dark:text-red-400">
          {shareError}
        </p>
      )}

      {/* Collapsible My Canvases Strip */}
      {myCanvasesOpen && user && (
        <div className="mt-4 rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-[#0F172A] dark:text-white">
              My Saved Canvases
            </h2>
            <button
              type="button"
              onClick={() => setMyCanvasesOpen(false)}
              className="text-xs text-[#64748B] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
            >
              Close
            </button>
          </div>
          {loadingCanvases ? (
            <p className="mt-3 text-xs text-[#64748B] dark:text-neutral-400">
              Loading your canvases...
            </p>
          ) : myCanvases.length === 0 ? (
            <p className="mt-3 text-xs text-[#64748B] dark:text-neutral-400">
              No saved canvases yet. Click &ldquo;Share Canvas&rdquo; to publish
              your current layout.
            </p>
          ) : (
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {myCanvases.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#171717] px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F172A] dark:text-white truncate">
                      {c.title}
                    </p>
                    <p className="font-mono text-[10px] text-[#64748B] dark:text-neutral-400">
                      {c.items.length} stickers · {c.template}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Link
                      href={`/studio/${c.slug}`}
                      prefetch={true}
                      className="rounded-md border border-[#CBD5E1] dark:border-neutral-700 bg-white dark:bg-[#222222] px-2 py-1 text-[11px] font-medium text-[#0F172A] dark:text-neutral-200"
                    >
                      Open
                    </Link>
                    <button
                      type="button"
                      onClick={() => void handleDeleteSavedCanvas(c.id)}
                      aria-label={`Delete ${c.title}`}
                      className="flex h-6 w-6 items-center justify-center rounded-md text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Main Studio Workspace: Left Picker + Center Stage */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 items-start">
        {/* Left Panel: Templates, Background, Searchable Sticker Picker */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Template Presets & Background */}
          <div className="rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] p-4 space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#0F172A] dark:text-white">
                Canvas Template
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {CANVAS_TEMPLATES.map((tpl) => {
                  const active = template === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => {
                        setTemplate(tpl.id);
                        setBackground(tpl.defaultBackground);
                        setTitle(tpl.name);
                        setSharedCanvas(null);
                      }}
                      className={`rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#2563EB] dark:border-[#3B82F6] bg-[#2563EB]/[0.06] dark:bg-[#3B82F6]/15'
                          : 'border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#171717] hover:border-[#CBD5E1] dark:hover:border-neutral-700'
                      }`}
                    >
                      <p className="text-xs font-semibold text-[#0F172A] dark:text-white truncate">
                        {tpl.name.replace(' Card', '').replace(' Header', '')}
                      </p>
                      <p className="text-[10px] text-[#475569] dark:text-neutral-400 truncate">
                        {tpl.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-[#F1F5F9] dark:border-neutral-800 pt-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0F172A] dark:text-white">
                  Card Surface
                </span>
                <span className="font-mono text-[11px] text-[#64748B] dark:text-neutral-400">
                  {background}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {CANVAS_BG_SWATCHES.map((swatch) => {
                  const active =
                    background.toUpperCase() === swatch.hex.toUpperCase();
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      title={swatch.name}
                      aria-label={`Set canvas background to ${swatch.name}`}
                      onClick={() => {
                        playFinishTick('neutral');
                        setBackground(swatch.hex);
                        setSharedCanvas(null);
                      }}
                      style={{ backgroundColor: swatch.hex }}
                      className={`h-6.5 w-6.5 rounded-full border border-black/15 dark:border-white/25 transition-transform cursor-pointer ${
                        active
                          ? 'ring-2 ring-offset-2 ring-[#0F172A] dark:ring-white dark:ring-offset-[#121212] scale-105'
                          : 'hover:scale-105'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Searchable Sticker Picker */}
          <div className="rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#0F172A] dark:text-white">
                Add Stickers
              </p>
              <span className="font-mono text-[11px] text-[#64748B] dark:text-neutral-500 tabular-nums">
                Click or drag ({filteredPickerStickers.length})
              </span>
            </div>

            <div className="relative mt-2.5">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Search stickers to place on canvas"
                value={pickerQuery}
                onChange={(e) => setPickerQuery(e.target.value)}
                placeholder="Search all stickers..."
                className="w-full rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#181818] py-2 pl-8.5 pr-3 text-xs text-[#0F172A] dark:text-neutral-100 placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            <div
              ref={pickerScrollRef}
              className="studio-scrollbar mt-3 grid max-h-[340px] grid-cols-3 gap-2 overflow-y-auto pr-1"
            >
              {visiblePickerStickers.map((sticker, idx) => (
                <StudioPickerTile
                  key={sticker.id}
                  sticker={sticker}
                  index={idx}
                  scrollRootRef={pickerScrollRef}
                  onAdd={addStickerToCanvas}
                />
              ))}
              {hasMorePickerStickers && (
                <div
                  ref={pickerSentinelRef}
                  aria-hidden="true"
                  className="col-span-3 h-2 w-full"
                />
              )}
            </div>
          </div>
        </aside>

        {/* Center Stage + Docked Selected Sticker Inspector */}
        <div className="lg:col-span-8 space-y-4">
          {/* Interactive 16:9 Canvas Stage */}
          <div className="rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-[#F1F5F9]/70 dark:bg-[#0D0D0D] p-3 sm:p-5">
            <div
              ref={stageRef}
              onClick={() => setSelectedId(null)}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'copy';
              }}
              onDrop={handleStageDrop}
              style={{ backgroundColor: background }}
              className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 shadow-lg select-none touch-none"
            >
              {/* Subtle dot grid */}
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

              {/* Template Content */}
              {template !== 'blank' && (
                <div className="pointer-events-none relative z-0 flex h-full flex-col justify-center p-6 sm:p-10 md:p-12 max-w-[65%]">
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

              {/* Empty Stage Hint */}
              {items.length === 0 && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <p
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                      darkBg
                        ? 'bg-white/10 text-neutral-300'
                        : 'bg-black/5 text-[#64748B]'
                    }`}
                  >
                    Click or drag stickers from the left panel onto this canvas
                  </p>
                </div>
              )}

              {/* Placed Draggable Stickers */}
              {items.map((item) => {
                const def = STICKER_MAP.get(item.stickerId);
                if (!def) return null;
                const isSelected = item.id === selectedId;
                const cfg = mergeWithDefaults(def, {
                  accentColor: item.color,
                  finish: item.finish,
                  peel: item.peel,
                  trigger: def.isStatic ? 'paused' : item.motion,
                  size: Math.round(92 * item.scale),
                });

                return (
                  <div
                    key={item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(item.id);
                    }}
                    onPointerDown={(e) =>
                      handleStickerPointerDown(e, item, 'move')
                    }
                    onPointerMove={handleStickerPointerMove}
                    onPointerUp={handleStickerPointerUp}
                    style={{
                      left: `${item.x}%`,
                      top: `${item.y}%`,
                      zIndex: item.zIndex + 10,
                      transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
                    }}
                    className={`absolute cursor-grab active:cursor-grabbing rounded-xl p-1 transition-shadow ${
                      isSelected
                        ? 'ring-2 ring-[#2563EB] dark:ring-[#60A5FA] ring-offset-2 ring-offset-transparent'
                        : 'hover:ring-1 hover:ring-[#2563EB]/40'
                    }`}
                  >
                    <StickerRenderer
                      sticker={def}
                      instanceId={`studio-canvas-${item.id}`}
                      config={cfg}
                    />

                    {/* Corner Resize Handle */}
                    {isSelected && (
                      <div
                        role="slider"
                        aria-label={`Resize ${def.name}`}
                        aria-valuemin={50}
                        aria-valuemax={190}
                        aria-valuenow={Math.round(item.scale * 100)}
                        onPointerDown={(e) =>
                          handleStickerPointerDown(e, item, 'resize')
                        }
                        onPointerMove={handleStickerPointerMove}
                        onPointerUp={handleStickerPointerUp}
                        title="Drag to resize"
                        className="absolute -bottom-2 -right-2 h-4.5 w-4.5 rounded-full border-2 border-white bg-[#2563EB] shadow-md cursor-nwse-resize"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Stage Footer Bar */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-neutral-400">
              <span>
                Drag stickers to reposition · Drag corner dot to resize
              </span>
              <div className="flex items-center gap-3">
                <span className="font-mono tabular-nums">
                  {items.length} placed
                </span>
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      playRemovePoof();
                      setItems([]);
                      setSelectedId(null);
                      setSharedCanvas(null);
                    }}
                    className="inline-flex items-center gap-1 text-[#475569] dark:text-neutral-400 hover:text-[#B91C1C] dark:hover:text-red-400 cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Clear Stage</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Docked Selected Sticker Inspector */}
          <div className="rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] p-4 sm:p-5">
            {selectedItem && selectedDef ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1F5F9] dark:border-neutral-800 pb-3">
                  <div>
                    <p className="font-display text-sm font-bold text-[#0F172A] dark:text-white">
                      {selectedDef.name}
                    </p>
                    <p className="text-[11px] text-[#64748B] dark:text-neutral-400">
                      Layer {selectedItem.zIndex} · {FINISH_LABELS[selectedItem.finish]}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={bringSelectedForward}
                      title="Bring Forward"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] dark:border-neutral-800 px-2.5 py-1.5 text-xs font-medium text-[#334155] dark:text-neutral-300 hover:bg-[#F8FAFC] dark:hover:bg-[#1E1E1E] cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Front</span>
                    </button>
                    <button
                      type="button"
                      onClick={sendSelectedBack}
                      title="Send Backward"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] dark:border-neutral-800 px-2.5 py-1.5 text-xs font-medium text-[#334155] dark:text-neutral-300 hover:bg-[#F8FAFC] dark:hover:bg-[#1E1E1E] cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={deleteSelected}
                      aria-label={`Delete ${selectedDef.name} from canvas`}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#FECACA] dark:border-red-900/50 bg-[#FEF2F2] dark:bg-red-950/30 px-2.5 py-1.5 text-xs font-medium text-[#B91C1C] dark:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {/* Scale */}
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label
                        htmlFor="studio-scale"
                        className="font-medium text-[#334155] dark:text-neutral-300"
                      >
                        Scale
                      </label>
                      <span className="font-mono tabular-nums text-[#64748B]">
                        {Math.round(selectedItem.scale * 100)}%
                      </span>
                    </div>
                    <input
                      id="studio-scale"
                      type="range"
                      min={0.5}
                      max={1.8}
                      step={0.05}
                      value={selectedItem.scale}
                      onChange={(e) =>
                        updateSelected({ scale: Number(e.target.value) })
                      }
                      className="mt-2 w-full accent-[#0F172A] dark:accent-white cursor-pointer"
                    />
                  </div>

                  {/* Rotation */}
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label
                        htmlFor="studio-rot"
                        className="font-medium text-[#334155] dark:text-neutral-300"
                      >
                        Rotation
                      </label>
                      <span className="font-mono tabular-nums text-[#64748B]">
                        {Math.round(selectedItem.rotation)}°
                      </span>
                    </div>
                    <input
                      id="studio-rot"
                      type="range"
                      min={-45}
                      max={45}
                      step={1}
                      value={selectedItem.rotation}
                      onChange={(e) =>
                        updateSelected({ rotation: Number(e.target.value) })
                      }
                      className="mt-2 w-full accent-[#0F172A] dark:accent-white cursor-pointer"
                    />
                  </div>

                  {/* Finish */}
                  <div>
                    <span className="block text-xs font-medium text-[#334155] dark:text-neutral-300">
                      Finish
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-lg border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] p-1">
                      {(
                        [
                          { id: 'flat', label: 'Flat' },
                          { id: 'glossy', label: 'Gloss' },
                          { id: 'foil', label: 'Foil' },
                        ] as { id: StickerFinish; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            playFinishTick(opt.id);
                            updateSelected({ finish: opt.id });
                          }}
                          className={`rounded-md py-1 text-[11px] font-medium cursor-pointer ${
                            selectedItem.finish === opt.id
                              ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-2xs'
                              : 'text-[#64748B] dark:text-neutral-400'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Peel Toggle */}
                  <div className="flex flex-col justify-between">
                    <span className="block text-xs font-medium text-[#334155] dark:text-neutral-300">
                      Peel Hover
                    </span>
                    <div className="mt-1.5 flex items-center gap-2">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={selectedItem.peel}
                        onClick={() => {
                          const nextPeel = !selectedItem.peel;
                          if (nextPeel) {
                            playPeelSwish(0.72);
                          } else {
                            playClickPop(0.65);
                          }
                          updateSelected({ peel: nextPeel });
                        }}
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                          selectedItem.peel
                            ? 'bg-[#111111] dark:bg-white'
                            : 'bg-[#CBD5E1] dark:bg-neutral-700'
                        }`}
                      >
                        <span
                          className={`inline-block h-4.5 w-4.5 transform rounded-full transition-transform ${
                            selectedItem.peel
                              ? 'translate-x-5.5 bg-white dark:bg-neutral-950'
                              : 'translate-x-1 bg-white dark:bg-neutral-200'
                          }`}
                        />
                      </button>
                      <span className="text-xs text-[#64748B] dark:text-neutral-400">
                        {selectedItem.peel ? 'Enabled' : 'Off'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Accent Swatches */}
                <div className="flex flex-wrap items-center gap-2 border-t border-[#F1F5F9] dark:border-neutral-800 pt-3">
                  <span className="text-xs font-medium text-[#334155] dark:text-neutral-300 mr-1">
                    Accent
                  </span>
                  {CURATED_SWATCHES.map((swatch) => {
                    const active =
                      selectedItem.color.toLowerCase() ===
                      swatch.hex.toLowerCase();
                    return (
                      <button
                        key={swatch.hex}
                        type="button"
                        title={swatch.name}
                        onClick={() => {
                          playFinishTick('neutral');
                          updateSelected({ color: swatch.hex });
                        }}
                        style={{ backgroundColor: swatch.hex }}
                        className={`h-5.5 w-5.5 rounded-full border-2 cursor-pointer transition-transform ${
                          active
                            ? 'scale-110 border-[#0F172A] dark:border-white'
                            : 'border-white dark:border-neutral-800 hover:scale-105'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 py-1 text-xs text-[#64748B] dark:text-neutral-400">
                <span>
                  Select any sticker on the canvas to adjust its scale,
                  rotation, finish, peel effect, or color.
                </span>
                <button
                  type="button"
                  onClick={() => addStickerToCanvas(STICKER_CATALOG[0])}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-neutral-800 px-2.5 py-1.5 font-medium text-[#0F172A] dark:text-white cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Sticker</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Export Code Modal */}
      <AnimatePresence>
        {exportModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="studio-export-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExportModalOpen(false)}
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
                  id="studio-export-title"
                  className="font-display text-lg font-bold text-[#0F172A] dark:text-white"
                >
                  Export Canvas Code
                </h2>
                <button
                  type="button"
                  onClick={() => setExportModalOpen(false)}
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
                    onClick={() => setExportTab('tsx')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      exportTab === 'tsx'
                        ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-2xs'
                        : 'text-[#64748B] dark:text-neutral-400'
                    }`}
                  >
                    React TSX
                  </button>
                  <button
                    type="button"
                    onClick={() => setExportTab('html')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      exportTab === 'html'
                        ? 'bg-white dark:bg-[#262626] text-[#0F172A] dark:text-white shadow-2xs'
                        : 'text-[#64748B] dark:text-neutral-400'
                    }`}
                  >
                    HTML + CSS
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopyExportCode()}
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

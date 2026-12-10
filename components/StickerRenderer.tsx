'use client';

import React from 'react';
import {
  deriveStudioPalette,
  normalizeFinish,
  type StickerAnimationSpec,
  type StickerConfig,
  type StickerDefinition,
  type StudioPalette,
  type SvgNode,
} from '@/lib/stickers/types';
import {
  extractStickerAnimationStructure,
  flattenClipNodes,
  getShadowCssFilter,
  resolveTokenValue,
} from '@/lib/stickers/code-generator';

interface StickerRendererProps {
  sticker: StickerDefinition;
  config: StickerConfig;
  className?: string;
  /** Optional stable scope to disambiguate identical stickers rendered in multiple slots. */
  instanceId?: string;
  /** When true, pauses CSS animations and defers GPU drop-shadow filters until scrolled near viewport. */
  isOffscreen?: boolean;
}

type BuiltinGradToken =
  | '$gradMain'
  | '$gradSoft'
  | '$gradPaper'
  | '$gradDark'
  | '$gradGold'
  | '$gradWarm';

const USED_GRADS_CACHE = new WeakMap<StickerDefinition, Set<BuiltinGradToken>>();

function collectUsedGrads(
  nodes: SvgNode[],
  out: Set<BuiltinGradToken>
): void {
  for (const node of nodes) {
    if (node.attrs) {
      for (const val of Object.values(node.attrs)) {
        if (
          val === '$gradMain' ||
          val === '$gradSoft' ||
          val === '$gradPaper' ||
          val === '$gradDark' ||
          val === '$gradGold' ||
          val === '$gradWarm'
        ) {
          out.add(val);
        }
      }
    }
    if (node.children) {
      collectUsedGrads(node.children, out);
    }
  }
}

function getUsedGradients(sticker: StickerDefinition): Set<BuiltinGradToken> {
  const cached = USED_GRADS_CACHE.get(sticker);
  if (cached) return cached;
  const set = new Set<BuiltinGradToken>();
  collectUsedGrads(sticker.layers, set);
  USED_GRADS_CACHE.set(sticker, set);
  return set;
}

/**
 * Deterministic, hydration-safe SVG <defs> ID generator (FNV-1a 32-bit).
 * Produces identical gradient and clipPath IDs on server and client without
 * relying on React's tree-position useId() hook, while isolating instances
 * across distinct configs or explicit instanceId scopes.
 */
function buildDeterministicUid(seed: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return `dc${(hash >>> 0).toString(36)}`;
}

function buildAnimStyle(
  anim: StickerAnimationSpec,
  speed: number
): React.CSSProperties {
  const scaledDuration = Number((anim.duration / speed).toFixed(2));
  const scaledDelay = anim.delay
    ? Number((anim.delay / speed).toFixed(2))
    : 0;
  return {
    transformOrigin: anim.origin ?? '60px 60px',
    animationName: anim.name,
    animationDuration: `${scaledDuration}s`,
    animationTimingFunction: anim.easing ?? 'ease-in-out',
    animationDelay: `${scaledDelay}s`,
    animationIterationCount: 'infinite',
  };
}

function renderSvgNode(
  node: SvgNode,
  key: string,
  palette: StudioPalette,
  uid: string,
  speed: number,
  dieCutLayer?: 'vinyl' | 'clip'
): React.ReactElement {
  const props: Record<string, unknown> = { key };

  if (node.attrs) {
    for (const [attrKey, attrVal] of Object.entries(node.attrs)) {
      props[attrKey] = resolveTokenValue(attrVal, palette, uid);
    }
  }

  if (dieCutLayer === 'vinyl' && node.tag !== 'g') {
    const isOpenStroke = node.attrs?.fill === 'none';
    const baseStrokeWidth = Number(node.attrs?.strokeWidth ?? 0);
    props.fill = isOpenStroke ? 'none' : '#FFFFFF';
    props.stroke = '#FFFFFF';
    props.strokeWidth = isOpenStroke ? baseStrokeWidth + 13 : 13;
    props.strokeLinejoin = 'round';
    props.strokeLinecap = 'round';
    delete props.fillOpacity;
    delete props.strokeOpacity;
    delete props.strokeDasharray;
  }

  if (node.anim) {
    props.className = 'dc-anim';
    props.style = buildAnimStyle(node.anim, speed);
  }

  const children = node.children
    ? node.children.map((child, idx) =>
        renderSvgNode(child, `${key}-${idx}`, palette, uid, speed, dieCutLayer)
      )
    : node.text !== undefined
      ? node.text
      : undefined;

  return React.createElement(node.tag, props, children);
}

function StickerRendererBase({
  sticker,
  config,
  className = '',
  instanceId = '',
  isOffscreen = false,
}: StickerRendererProps) {
  const palette = deriveStudioPalette(config.accentColor);
  const rawFilter = getShadowCssFilter(config.shadowStyle);
  const filter = isOffscreen ? 'none' : rawFilter;
  const finish = normalizeFinish(config.finish, sticker.defaultFinish);
  const peelEnabled = config.peel !== false;
  const uid = buildDeterministicUid(
    `${sticker.id}|${palette.accent}|${finish}|${config.size}|${config.speed}|${config.showDieCut ? 1 : 0}|${peelEnabled ? 1 : 0}|${instanceId}`
  );
  const { bodyAnim, bodyLayers } = extractStickerAnimationStructure(sticker);
  const usedGrads = getUsedGradients(sticker);
  const needsClipPath = peelEnabled || finish === 'glossy' || finish === 'foil';
  const clipNodes = needsClipPath ? flattenClipNodes(sticker.dieCutShapes) : [];
  const hasDefs = usedGrads.size > 0 || needsClipPath;

  const triggerClass =
    config.trigger === 'hover'
      ? 'dc-trigger-hover'
      : config.trigger === 'paused'
        ? 'dc-trigger-paused'
        : '';

  const peelClass = peelEnabled ? 'dc-peel' : '';
  const offscreenClass = isOffscreen ? 'dc-offscreen' : '';

  const sheenDuration = Number((4.4 / config.speed).toFixed(2));
  const foilDuration = Number((4.8 / config.speed).toFixed(2));

  const stickerContent = (
    <>
      {/* Pure white kiss-cut vinyl backing synchronized with sticker motion */}
      {config.showDieCut && (
        <g aria-hidden="true">
          {sticker.dieCutShapes.map((node, idx) =>
            renderSvgNode(
              node,
              `vinyl-${sticker.id}-${idx}`,
              palette,
              uid,
              config.speed,
              'vinyl'
            )
          )}
        </g>
      )}

      {/* Primary Illustrated Vector Artwork */}
      {bodyLayers.map((node, idx) =>
        renderSvgNode(
          node,
          `layer-${sticker.id}-${idx}`,
          palette,
          uid,
          config.speed
        )
      )}

      {/* Optional Subtle Material Finish Pass (Flat Vinyl has zero overlay washout) */}
      {finish === 'glossy' && (
        <g
          clipPath={`url(#${uid}-clip)`}
          pointerEvents="none"
          aria-hidden="true"
        >
          <ellipse
            cx={60}
            cy={20}
            rx={56}
            ry={30}
            fill={`url(#${uid}-grad-dome)`}
          />
          <g
            className="dc-anim"
            style={{
              transformOrigin: '60px 60px',
              animationName: 'dc-sheen-sweep',
              animationDuration: `${sheenDuration}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
            }}
          >
            <rect
              x={-25}
              y={-20}
              width={48}
              height={165}
              transform="rotate(24 60 60)"
              fill={`url(#${uid}-grad-gloss)`}
            />
          </g>
        </g>
      )}

      {finish === 'foil' && (
        <g
          clipPath={`url(#${uid}-clip)`}
          pointerEvents="none"
          aria-hidden="true"
        >
          <g
            className="dc-anim"
            style={{
              transformOrigin: '60px 60px',
              animationName: 'dc-foil-sweep',
              animationDuration: `${foilDuration}s`,
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
            }}
          >
            <rect
              x={-35}
              y={-25}
              width={72}
              height={175}
              transform="rotate(26 60 60)"
              fill={`url(#${uid}-grad-foil)`}
            />
          </g>
        </g>
      )}

      {/* Subtle Peel Corner Sheen Overlay (Reveals smoothly on hover when peel is active) */}
      {peelEnabled && (
        <g
          clipPath={`url(#${uid}-clip)`}
          pointerEvents="none"
          aria-hidden="true"
          className="dc-peel-sheen"
        >
          <polygon
            points="38,0 120,0 120,82"
            fill={`url(#${uid}-grad-peel)`}
          />
        </g>
      )}
    </>
  );

  const svgClassName = [
    'inline-block overflow-visible select-none',
    triggerClass,
    peelClass,
    offscreenClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <svg
      width={config.size}
      height={config.size}
      viewBox={sticker.viewBox}
      role="img"
      aria-label={`${sticker.name} ${sticker.isStatic ? 'die-cut' : 'animated'} sticker`}
      className={svgClassName}
      style={filter === 'none' ? undefined : { filter }}
    >
      {hasDefs && (
        <defs>
          {usedGrads.has('$gradMain') && (
            <linearGradient
              id={`${uid}-grad-main`}
              x1="12%"
              y1="8%"
              x2="88%"
              y2="92%"
            >
              <stop offset="0%" stopColor={palette.accentLight} />
              <stop offset="48%" stopColor={palette.accent} />
              <stop offset="100%" stopColor={palette.accentDark} />
            </linearGradient>
          )}

          {usedGrads.has('$gradSoft') && (
            <linearGradient
              id={`${uid}-grad-soft`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor={palette.accentSoft} />
            </linearGradient>
          )}

          {usedGrads.has('$gradPaper') && (
            <linearGradient
              id={`${uid}-grad-paper`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F4F6FA" />
            </linearGradient>
          )}

          {usedGrads.has('$gradDark') && (
            <linearGradient
              id={`${uid}-grad-dark`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#27272A" />
              <stop offset="100%" stopColor="#141414" />
            </linearGradient>
          )}

          {usedGrads.has('$gradGold') && (
            <linearGradient
              id={`${uid}-grad-gold`}
              x1="10%"
              y1="5%"
              x2="90%"
              y2="95%"
            >
              <stop offset="0%" stopColor="#FFE46B" />
              <stop offset="52%" stopColor="#F7C631" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          )}

          {usedGrads.has('$gradWarm') && (
            <linearGradient
              id={`${uid}-grad-warm`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFFDF5" />
              <stop offset="100%" stopColor="#FEF3C7" />
            </linearGradient>
          )}

          {peelEnabled && (
            <linearGradient
              id={`${uid}-grad-peel`}
              x1="100%"
              y1="0%"
              x2="38%"
              y2="62%"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.62} />
              <stop offset="28%" stopColor="#FFFFFF" stopOpacity={0.22} />
              <stop offset="52%" stopColor="#0F172A" stopOpacity={0.07} />
              <stop offset="72%" stopColor="#FFFFFF" stopOpacity={0} />
            </linearGradient>
          )}

          {finish === 'glossy' && (
            <>
              <linearGradient
                id={`${uid}-grad-gloss`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0} />
                <stop offset="36%" stopColor="#FFFFFF" stopOpacity={0.05} />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity={0.36} />
                <stop offset="64%" stopColor="#FFFFFF" stopOpacity={0.05} />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
              </linearGradient>
              <linearGradient
                id={`${uid}-grad-dome`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
              </linearGradient>
            </>
          )}

          {finish === 'foil' && (
            <linearGradient
              id={`${uid}-grad-foil`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#60A5FA" stopOpacity={0} />
              <stop offset="24%" stopColor="#60A5FA" stopOpacity={0.28} />
              <stop offset="44%" stopColor="#C084FC" stopOpacity={0.3} />
              <stop offset="62%" stopColor="#F472B6" stopOpacity={0.26} />
              <stop offset="78%" stopColor="#FBBF24" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#34D399" stopOpacity={0} />
            </linearGradient>
          )}

          {needsClipPath && (
            <clipPath id={`${uid}-clip`}>
              {clipNodes.map((node, idx) =>
                renderSvgNode(
                  node,
                  `clip-${sticker.id}-${idx}`,
                  palette,
                  uid,
                  config.speed,
                  'clip'
                )
              )}
            </clipPath>
          )}
        </defs>
      )}

      {bodyAnim ? (
        <g className="dc-anim" style={buildAnimStyle(bodyAnim, config.speed)}>
          {stickerContent}
        </g>
      ) : (
        stickerContent
      )}
    </svg>
  );
}

export const StickerRenderer = React.memo(
  StickerRendererBase,
  (prev, next) =>
    prev.sticker.id === next.sticker.id &&
    prev.className === next.className &&
    prev.instanceId === next.instanceId &&
    prev.isOffscreen === next.isOffscreen &&
    prev.config.size === next.config.size &&
    prev.config.accentColor === next.config.accentColor &&
    prev.config.finish === next.config.finish &&
    prev.config.showDieCut === next.config.showDieCut &&
    prev.config.shadowStyle === next.config.shadowStyle &&
    prev.config.speed === next.config.speed &&
    prev.config.trigger === next.config.trigger &&
    prev.config.peel === next.config.peel
);


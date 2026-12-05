'use client';

import React, { useId } from 'react';
import {
  deriveStudioPalette,
  type StickerConfig,
  type StickerDefinition,
  type StudioPalette,
  type SvgNode,
} from '@/lib/stickers/types';
import {
  getShadowCssFilter,
  resolveTokenValue,
} from '@/lib/stickers/code-generator';

interface StickerRendererProps {
  sticker: StickerDefinition;
  config: StickerConfig;
  className?: string;
}

function renderSvgNode(
  node: SvgNode,
  key: string,
  palette: StudioPalette,
  uid: string,
  speed: number,
  dieCutLayer?: 'rim' | 'vinyl' | 'clip'
): React.ReactElement {
  const props: Record<string, unknown> = { key };

  if (node.attrs) {
    for (const [attrKey, attrVal] of Object.entries(node.attrs)) {
      props[attrKey] = resolveTokenValue(attrVal, palette, uid);
    }
  }

  if (dieCutLayer === 'rim') {
    props.fill = 'none';
    props.stroke = '#CBD5E1';
    props.strokeOpacity = 0.78;
    props.strokeWidth = 13.5;
    props.strokeLinejoin = 'round';
    props.strokeLinecap = 'round';
  } else if (dieCutLayer === 'vinyl') {
    props.fill = '#FFFFFF';
    props.stroke = '#FFFFFF';
    props.strokeWidth = 11.5;
    props.strokeLinejoin = 'round';
    props.strokeLinecap = 'round';
  }

  if (node.anim && !dieCutLayer) {
    const scaledDuration = Number((node.anim.duration / speed).toFixed(2));
    const scaledDelay = node.anim.delay
      ? Number((node.anim.delay / speed).toFixed(2))
      : 0;
    props.className = 'dc-anim';
    props.style = {
      transformOrigin: node.anim.origin ?? '60px 60px',
      animationName: node.anim.name,
      animationDuration: `${scaledDuration}s`,
      animationTimingFunction: node.anim.easing ?? 'ease-in-out',
      animationDelay: `${scaledDelay}s`,
      animationIterationCount: 'infinite',
    } as React.CSSProperties;
  }

  const children = node.children
    ? node.children.map((child, idx) =>
        renderSvgNode(child, `${key}-${idx}`, palette, uid, speed, undefined)
      )
    : node.text !== undefined
      ? node.text
      : undefined;

  return React.createElement(node.tag, props, children);
}

export function StickerRenderer({
  sticker,
  config,
  className = '',
}: StickerRendererProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const palette = deriveStudioPalette(config.accentColor);
  const filter = getShadowCssFilter(config.shadowStyle);
  const finish = config.finish ?? sticker.defaultFinish;

  const triggerClass =
    config.trigger === 'hover'
      ? 'dc-trigger-hover'
      : config.trigger === 'paused'
        ? 'dc-trigger-paused'
        : '';

  const sheenDuration = Number((4.4 / config.speed).toFixed(2));
  const foilDuration = Number((4.8 / config.speed).toFixed(2));

  return (
    <svg
      width={config.size}
      height={config.size}
      viewBox={sticker.viewBox}
      role="img"
      aria-label={`${sticker.name} animated sticker`}
      className={`inline-block overflow-visible select-none ${triggerClass} ${className}`.trim()}
      style={{ filter: filter === 'none' ? undefined : filter }}
    >
      <defs>
        <linearGradient
          id={`${uid}-grad-main`}
          x1="12%"
          y1="8%"
          x2="88%"
          y2="92%"
        >
          <stop offset="0%" stopColor={palette.accentLight} />
          <stop offset="52%" stopColor={palette.accent} />
          <stop offset="100%" stopColor={palette.accentDark} />
        </linearGradient>

        <linearGradient id={`${uid}-grad-soft`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor={palette.accentSoft} />
        </linearGradient>

        <linearGradient id={`${uid}-grad-paper`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EEF2F6" />
        </linearGradient>

        <linearGradient id={`${uid}-grad-dark`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="48%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0B0F17" />
        </linearGradient>

        <linearGradient
          id={`${uid}-grad-gold`}
          x1="10%"
          y1="5%"
          x2="90%"
          y2="95%"
        >
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>

        <linearGradient id={`${uid}-grad-warm`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>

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
              <stop offset="35%" stopColor="#FFFFFF" stopOpacity={0.06} />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity={0.48} />
              <stop offset="65%" stopColor="#FFFFFF" stopOpacity={0.06} />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
            </linearGradient>
            <linearGradient
              id={`${uid}-grad-dome`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.42} />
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
            <stop offset="24%" stopColor="#60A5FA" stopOpacity={0.36} />
            <stop offset="44%" stopColor="#C084FC" stopOpacity={0.38} />
            <stop offset="62%" stopColor="#F472B6" stopOpacity={0.34} />
            <stop offset="78%" stopColor="#FBBF24" stopOpacity={0.36} />
            <stop offset="100%" stopColor="#34D399" stopOpacity={0} />
          </linearGradient>
        )}

        {finish === 'matte' && (
          <linearGradient
            id={`${uid}-grad-matte`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.24} />
            <stop offset="48%" stopColor="#FFFFFF" stopOpacity={0} />
          </linearGradient>
        )}

        <clipPath id={`${uid}-clip`}>
          {sticker.dieCutShapes.map((node, idx) =>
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
      </defs>

      {/* Two-layer die-cut vinyl backing */}
      {config.showDieCut && (
        <g aria-hidden="true">
          {sticker.dieCutShapes.map((node, idx) =>
            renderSvgNode(
              node,
              `rim-${sticker.id}-${idx}`,
              palette,
              uid,
              config.speed,
              'rim'
            )
          )}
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

      {/* Primary Multi-Layer Vector Artwork */}
      {sticker.layers.map((node, idx) =>
        renderSvgNode(
          node,
          `layer-${sticker.id}-${idx}`,
          palette,
          uid,
          config.speed
        )
      )}

      {/* Clipped Physical Material Finish Pass */}
      {finish === 'glossy' && (
        <g clipPath={`url(#${uid}-clip)`} pointerEvents="none" aria-hidden="true">
          <ellipse
            cx={60}
            cy={22}
            rx={56}
            ry={32}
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
              width={52}
              height={165}
              transform="rotate(24 60 60)"
              fill={`url(#${uid}-grad-gloss)`}
            />
          </g>
        </g>
      )}

      {finish === 'foil' && (
        <g clipPath={`url(#${uid}-clip)`} pointerEvents="none" aria-hidden="true">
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
              width={76}
              height={175}
              transform="rotate(26 60 60)"
              fill={`url(#${uid}-grad-foil)`}
            />
          </g>
        </g>
      )}

      {finish === 'matte' && (
        <g clipPath={`url(#${uid}-clip)`} pointerEvents="none" aria-hidden="true">
          <rect
            x={0}
            y={0}
            width={120}
            height={62}
            fill={`url(#${uid}-grad-matte)`}
          />
        </g>
      )}
    </svg>
  );
}

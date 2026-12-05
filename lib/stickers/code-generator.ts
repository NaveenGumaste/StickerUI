import {
  deriveStudioPalette,
  type KeyframeName,
  type ShadowStyle,
  type StickerConfig,
  type StickerDefinition,
  type StudioPalette,
  type SvgNode,
} from './types';

const KEYFRAME_BODIES: Record<KeyframeName, string> = {
  'dc-float': `0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-4px) rotate(-1.5deg); }`,
  'dc-stamp': `0%, 72%, 100% { transform: scale(1) rotate(-4deg); }
  78% { transform: scale(1.09) rotate(-6deg); }
  84% { transform: scale(0.95) rotate(-3deg); }
  90% { transform: scale(1.02) rotate(-4.5deg); }`,
  'dc-spin-slow': `from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }`,
  'dc-tilt': `0%, 100% { transform: rotate(-4.5deg); }
  50% { transform: rotate(5deg); }`,
  'dc-ring-pulse': `0% { transform: scale(0.76); opacity: 0.9; }
  70% { transform: scale(1.42); opacity: 0; }
  100% { transform: scale(1.42); opacity: 0; }`,
  'dc-draw-check': `0%, 15% { stroke-dashoffset: 48; }
  45%, 85% { stroke-dashoffset: 0; }
  100% { stroke-dashoffset: 48; }`,
  'dc-bounce-climb': `0%, 100% { transform: translate(0px, 0px); }
  45% { transform: translate(3px, -4px); }
  65% { transform: translate(1px, -1px); }`,
  'dc-blink': `0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }`,
  'dc-swing': `0%, 100% { transform: rotate(-8deg); }
  50% { transform: rotate(8deg); }`,
  'dc-heartbeat': `0%, 100% { transform: scale(1); }
  14% { transform: scale(1.12); }
  28% { transform: scale(0.98); }
  42% { transform: scale(1.08); }
  58% { transform: scale(1); }`,
  'dc-flicker': `0%, 100% { transform: scaleY(1) scaleX(1) rotate(0deg); }
  30% { transform: scaleY(1.08) scaleX(0.96) rotate(-2deg); }
  65% { transform: scaleY(0.95) scaleX(1.04) rotate(2deg); }`,
  'dc-bell': `0%, 55%, 100% { transform: rotate(0deg); }
  62% { transform: rotate(13deg); }
  70% { transform: rotate(-11deg); }
  78% { transform: rotate(7deg); }
  86% { transform: rotate(-4deg); }`,
  'dc-twinkle': `0%, 100% { transform: scale(0.88) rotate(0deg); opacity: 0.76; }
  50% { transform: scale(1.12) rotate(10deg); opacity: 1; }`,
  'dc-steam': `0% { transform: translateY(3px); opacity: 0; }
  40% { opacity: 0.9; }
  100% { transform: translateY(-7px); opacity: 0; }`,
  'dc-peel': `0%, 100% { transform: translate(0px, 0px) scale(1); }
  50% { transform: translate(-2px, -2px) scale(1.07); }`,
  'dc-confetti': `0%, 100% { transform: translate(0px, 0px) scale(0.9); opacity: 0.72; }
  50% { transform: translate(4px, -5px) scale(1.12); opacity: 1; }`,
  'dc-compass': `0%, 100% { transform: rotate(-20deg); }
  45% { transform: rotate(26deg); }
  72% { transform: rotate(9deg); }`,
  'dc-plane': `0%, 100% { transform: translate(-2px, 2px) rotate(-3deg); }
  50% { transform: translate(4px, -4px) rotate(4deg); }`,
  'dc-hourglass': `0%, 74% { transform: rotate(0deg); }
  92%, 100% { transform: rotate(180deg); }`,
  'dc-gleam': `0%, 100% { opacity: 0.85; transform: translateX(-3.5px); }
  50% { opacity: 1; transform: translateX(3.5px); }`,
  'dc-click-ripple': `0% { transform: scale(0.5); opacity: 0.9; }
  70% { transform: scale(1.55); opacity: 0; }
  100% { transform: scale(1.55); opacity: 0; }`,
  'dc-tuck': `0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(3.5px); }`,
  'dc-sheen-sweep': `0%, 18% { transform: translateX(-115px); opacity: 0; }
  28% { opacity: 0.9; }
  58% { transform: translateX(135px); opacity: 0.85; }
  66%, 100% { transform: translateX(145px); opacity: 0; }`,
  'dc-foil-sweep': `0% { transform: translateX(-120px); opacity: 0.15; }
  35% { opacity: 0.72; }
  65% { transform: translateX(125px); opacity: 0.72; }
  100% { transform: translateX(145px); opacity: 0.15; }`,
};

const SVG_ATTR_TO_KEBAB: Record<string, string> = {
  strokeWidth: 'stroke-width',
  strokeLinecap: 'stroke-linecap',
  strokeLinejoin: 'stroke-linejoin',
  strokeDasharray: 'stroke-dasharray',
  strokeOpacity: 'stroke-opacity',
  fillOpacity: 'fill-opacity',
  textAnchor: 'text-anchor',
  fontSize: 'font-size',
  fontWeight: 'font-weight',
  fontFamily: 'font-family',
  letterSpacing: 'letter-spacing',
};

export function resolveTokenValue(
  value: string | number,
  palette: StudioPalette,
  uid: string
): string | number {
  if (typeof value !== 'string') return value;
  switch (value) {
    case '$accent':
      return palette.accent;
    case '$accentLight':
      return palette.accentLight;
    case '$accentMid':
      return palette.accentMid;
    case '$accentSoft':
      return palette.accentSoft;
    case '$accentDark':
      return palette.accentDark;
    case '$accentDeep':
      return palette.accentDeep;
    case '$ink':
      return palette.ink;
    case '$inkMuted':
      return palette.inkMuted;
    case '$paper':
      return palette.paper;
    case '$gradMain':
      return `url(#${uid}-grad-main)`;
    case '$gradSoft':
      return `url(#${uid}-grad-soft)`;
    case '$gradPaper':
      return `url(#${uid}-grad-paper)`;
    case '$gradDark':
      return `url(#${uid}-grad-dark)`;
    case '$gradGold':
      return `url(#${uid}-grad-gold)`;
    case '$gradWarm':
      return `url(#${uid}-grad-warm)`;
    default:
      return value;
  }
}

export function getShadowCssFilter(style: ShadowStyle): string {
  if (style === 'crisp') {
    return 'drop-shadow(0 6px 10px rgba(15, 23, 42, 0.15)) drop-shadow(0 2px 3px rgba(15, 23, 42, 0.11))';
  }
  if (style === 'subtle') {
    return 'drop-shadow(0 3px 6px rgba(15, 23, 42, 0.10))';
  }
  return 'none';
}

interface CollectedAnim {
  className: string;
  keyframe: KeyframeName;
  duration: number;
  delay: number;
  origin: string;
  easing: string;
}

function collectAnimations(
  nodes: SvgNode[],
  prefix: string,
  speed: number,
  finish: StickerConfig['finish']
): { animMap: Map<SvgNode, string>; anims: CollectedAnim[] } {
  const animMap = new Map<SvgNode, string>();
  const anims: CollectedAnim[] = [];
  let idx = 1;

  const walk = (list: SvgNode[]) => {
    for (const node of list) {
      if (node.anim) {
        const className = `${prefix}-a${idx++}`;
        animMap.set(node, className);
        const scaledDuration = Number((node.anim.duration / speed).toFixed(2));
        const scaledDelay = node.anim.delay
          ? Number((node.anim.delay / speed).toFixed(2))
          : 0;
        anims.push({
          className,
          keyframe: node.anim.name,
          duration: scaledDuration,
          delay: scaledDelay,
          origin: node.anim.origin ?? '60px 60px',
          easing: node.anim.easing ?? 'ease-in-out',
        });
      }
      if (node.children) {
        walk(node.children);
      }
    }
  };

  walk(nodes);

  if (finish === 'glossy') {
    anims.push({
      className: `${prefix}-sheen`,
      keyframe: 'dc-sheen-sweep',
      duration: Number((4.4 / speed).toFixed(2)),
      delay: 0,
      origin: '60px 60px',
      easing: 'ease-in-out',
    });
  } else if (finish === 'foil') {
    anims.push({
      className: `${prefix}-foil`,
      keyframe: 'dc-foil-sweep',
      duration: Number((4.8 / speed).toFixed(2)),
      delay: 0,
      origin: '60px 60px',
      easing: 'ease-in-out',
    });
  }

  return { animMap, anims };
}

function buildCssRules(
  rootClass: string,
  anims: CollectedAnim[],
  trigger: StickerConfig['trigger'],
  shadowStyle: ShadowStyle
): string {
  const uniqueKeyframes = Array.from(new Set(anims.map((a) => a.keyframe)));
  const lines: string[] = [];

  const filter = getShadowCssFilter(shadowStyle);
  lines.push(
    `.${rootClass} { display: inline-block; overflow: visible;${
      filter !== 'none' ? ` filter: ${filter};` : ''
    } }`
  );

  for (const kf of uniqueKeyframes) {
    lines.push(`@keyframes ${kf} {\n  ${KEYFRAME_BODIES[kf]}\n}`);
  }

  for (const item of anims) {
    const delayPart = item.delay > 0 ? ` ${item.delay}s` : '';
    const playState =
      trigger === 'hover' || trigger === 'paused'
        ? ' animation-play-state: paused;'
        : '';
    lines.push(
      `.${rootClass} .${item.className} { transform-origin: ${item.origin}; animation: ${item.keyframe} ${item.duration}s ${item.easing}${delayPart} infinite;${playState} }`
    );
  }

  if (trigger === 'hover' && anims.length > 0) {
    const hoverSelectors = anims
      .map((a) => `.${rootClass}:hover .${a.className}`)
      .join(', ');
    lines.push(`${hoverSelectors} { animation-play-state: running; }`);
  }

  if (anims.length > 0) {
    const reducedSelectors = anims
      .map((a) => `.${rootClass} .${a.className}`)
      .join(', ');
    lines.push(
      `@media (prefers-reduced-motion: reduce) { ${reducedSelectors} { animation: none; } }`
    );
  }

  return lines.join('\n');
}

function serializeNodes(
  nodes: SvgNode[],
  options: {
    mode: 'svg' | 'jsx';
    indent: string;
    palette: StudioPalette;
    uid: string;
    animMap: Map<SvgNode, string>;
    dieCutLayer?: 'rim' | 'vinyl' | 'clip';
  }
): string {
  const { mode, indent, palette, uid, animMap, dieCutLayer } = options;

  return nodes
    .map((node) => {
      const attrs: string[] = [];
      const animClass = animMap.get(node);
      if (animClass && !dieCutLayer) {
        attrs.push(mode === 'jsx' ? `className="${animClass}"` : `class="${animClass}"`);
      }

      if (node.attrs) {
        for (const [rawKey, rawVal] of Object.entries(node.attrs)) {
          const key =
            mode === 'svg' ? (SVG_ATTR_TO_KEBAB[rawKey] ?? rawKey) : rawKey;
          const val = resolveTokenValue(rawVal, palette, uid);

          if (mode === 'jsx' && typeof rawVal === 'string' && rawVal.startsWith('$grad')) {
            const suffix = rawVal.replace('$grad', '').toLowerCase();
            const gradId =
              suffix === 'main'
                ? 'grad-main'
                : suffix === 'soft'
                  ? 'grad-soft'
                  : suffix === 'paper'
                    ? 'grad-paper'
                    : suffix === 'dark'
                      ? 'grad-dark'
                      : suffix === 'gold'
                        ? 'grad-gold'
                        : 'grad-warm';
            attrs.push(`${key}={\`url(#\${uid}-${gradId})\`}`);
          } else if (mode === 'jsx' && rawVal === '$accent') {
            attrs.push(`${key}={color}`);
          } else if (typeof val === 'number' && mode === 'jsx') {
            attrs.push(`${key}={${val}}`);
          } else {
            attrs.push(`${key}="${val}"`);
          }
        }
      }

      if (dieCutLayer === 'rim') {
        if (mode === 'jsx') {
          attrs.push(
            'fill="none"',
            'stroke="#CBD5E1"',
            'strokeOpacity={0.75}',
            'strokeWidth={13.5}',
            'strokeLinejoin="round"',
            'strokeLinecap="round"'
          );
        } else {
          attrs.push(
            'fill="none"',
            'stroke="#CBD5E1"',
            'stroke-opacity="0.75"',
            'stroke-width="13.5"',
            'stroke-linejoin="round"',
            'stroke-linecap="round"'
          );
        }
      } else if (dieCutLayer === 'vinyl') {
        if (mode === 'jsx') {
          attrs.push(
            'fill="#FFFFFF"',
            'stroke="#FFFFFF"',
            'strokeWidth={11.5}',
            'strokeLinejoin="round"',
            'strokeLinecap="round"'
          );
        } else {
          attrs.push(
            'fill="#FFFFFF"',
            'stroke="#FFFFFF"',
            'stroke-width="11.5"',
            'stroke-linejoin="round"',
            'stroke-linecap="round"'
          );
        }
      }

      const attrStr = attrs.length > 0 ? ` ${attrs.join(' ')}` : '';

      if (node.children && node.children.length > 0) {
        const inner = serializeNodes(node.children, {
          ...options,
          indent: `${indent}  `,
        });
        return `${indent}<${node.tag}${attrStr}>\n${inner}\n${indent}</${node.tag}>`;
      }

      if (node.text !== undefined) {
        return `${indent}<${node.tag}${attrStr}>${node.text}</${node.tag}>`;
      }

      return `${indent}<${node.tag}${attrStr} />`;
    })
    .join('\n');
}

function buildDefsMarkup(
  sticker: StickerDefinition,
  palette: StudioPalette,
  uid: string,
  mode: 'svg' | 'jsx',
  indent: string,
  finish: StickerConfig['finish']
): string {
  const idAttr = (suffix: string) =>
    mode === 'jsx' ? `id={\`\${uid}-${suffix}\`}` : `id="${uid}-${suffix}"`;
  const stopOpacityAttr = (v: number) =>
    mode === 'jsx' ? `stopOpacity={${v}}` : `stop-opacity="${v}"`;
  const mainStop = mode === 'jsx' ? 'stopColor={color}' : `stop-color="${palette.accent}"`;
  const stopColor = (hex: string) =>
    mode === 'jsx' ? `stopColor="${hex}"` : `stop-color="${hex}"`;

  const clipChildren = serializeNodes(sticker.dieCutShapes, {
    mode,
    indent: `${indent}    `,
    palette,
    uid,
    animMap: new Map(),
    dieCutLayer: 'clip',
  });

  const extraGradients =
    finish === 'glossy'
      ? `\n${indent}  <linearGradient ${idAttr('grad-gloss')} x1="0%" y1="0%" x2="100%" y2="0%">
${indent}    <stop offset="0%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0)} />
${indent}    <stop offset="35%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0.06)} />
${indent}    <stop offset="50%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0.46)} />
${indent}    <stop offset="65%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0.06)} />
${indent}    <stop offset="100%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0)} />
${indent}  </linearGradient>
${indent}  <linearGradient ${idAttr('grad-dome')} x1="0%" y1="0%" x2="0%" y2="100%">
${indent}    <stop offset="0%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0.42)} />
${indent}    <stop offset="100%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0)} />
${indent}  </linearGradient>`
      : finish === 'foil'
        ? `\n${indent}  <linearGradient ${idAttr('grad-foil')} x1="0%" y1="0%" x2="100%" y2="100%">
${indent}    <stop offset="0%" ${stopColor('#60A5FA')} ${stopOpacityAttr(0)} />
${indent}    <stop offset="24%" ${stopColor('#60A5FA')} ${stopOpacityAttr(0.36)} />
${indent}    <stop offset="44%" ${stopColor('#C084FC')} ${stopOpacityAttr(0.38)} />
${indent}    <stop offset="62%" ${stopColor('#F472B6')} ${stopOpacityAttr(0.34)} />
${indent}    <stop offset="78%" ${stopColor('#FBBF24')} ${stopOpacityAttr(0.36)} />
${indent}    <stop offset="100%" ${stopColor('#34D399')} ${stopOpacityAttr(0)} />
${indent}  </linearGradient>`
        : `\n${indent}  <linearGradient ${idAttr('grad-matte')} x1="0%" y1="0%" x2="0%" y2="100%">
${indent}    <stop offset="0%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0.24)} />
${indent}    <stop offset="48%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0)} />
${indent}  </linearGradient>`;

  return `${indent}<defs>
${indent}  <linearGradient ${idAttr('grad-main')} x1="12%" y1="8%" x2="88%" y2="92%">
${indent}    <stop offset="0%" ${stopColor(palette.accentLight)} />
${indent}    <stop offset="52%" ${mainStop} />
${indent}    <stop offset="100%" ${stopColor(palette.accentDark)} />
${indent}  </linearGradient>
${indent}  <linearGradient ${idAttr('grad-soft')} x1="0%" y1="0%" x2="0%" y2="100%">
${indent}    <stop offset="0%" ${stopColor('#FFFFFF')} />
${indent}    <stop offset="100%" ${stopColor(palette.accentSoft)} />
${indent}  </linearGradient>
${indent}  <linearGradient ${idAttr('grad-paper')} x1="0%" y1="0%" x2="0%" y2="100%">
${indent}    <stop offset="0%" ${stopColor('#FFFFFF')} />
${indent}    <stop offset="100%" ${stopColor('#EEF2F6')} />
${indent}  </linearGradient>
${indent}  <linearGradient ${idAttr('grad-dark')} x1="0%" y1="0%" x2="0%" y2="100%">
${indent}    <stop offset="0%" ${stopColor('#334155')} />
${indent}    <stop offset="48%" ${stopColor('#1E293B')} />
${indent}    <stop offset="100%" ${stopColor('#0B0F17')} />
${indent}  </linearGradient>
${indent}  <linearGradient ${idAttr('grad-gold')} x1="10%" y1="5%" x2="90%" y2="95%">
${indent}    <stop offset="0%" ${stopColor('#FDE68A')} />
${indent}    <stop offset="50%" ${stopColor('#F59E0B')} />
${indent}    <stop offset="100%" ${stopColor('#B45309')} />
${indent}  </linearGradient>
${indent}  <linearGradient ${idAttr('grad-warm')} x1="0%" y1="0%" x2="0%" y2="100%">
${indent}    <stop offset="0%" ${stopColor('#FFFBEB')} />
${indent}    <stop offset="100%" ${stopColor('#FEF3C7')} />
${indent}  </linearGradient>${extraGradients}
${indent}  <clipPath ${idAttr('clip')}>
${clipChildren}
${indent}  </clipPath>
${indent}</defs>`;
}

function buildFinishOverlayMarkup(
  rootClass: string,
  uid: string,
  finish: StickerConfig['finish'],
  mode: 'svg' | 'jsx',
  indent: string
): string {
  const clipProp =
    mode === 'jsx' ? 'clipPath={`url(#${uid}-clip)`}' : `clip-path="url(#${uid}-clip)"`;
  const fillUrl = (suffix: string) =>
    mode === 'jsx' ? `fill={\`url(#\${uid}-${suffix})\`}` : `fill="url(#${uid}-${suffix})"`;
  const cls = (name: string) =>
    mode === 'jsx' ? `className="${name}"` : `class="${name}"`;
  const ptr = mode === 'jsx' ? 'pointerEvents="none"' : 'pointer-events="none"';

  if (finish === 'glossy') {
    return `${indent}<g ${clipProp} ${ptr} aria-hidden="true">
${indent}  <ellipse cx="60" cy="22" rx="56" ry="32" ${fillUrl('grad-dome')} />
${indent}  <g ${cls(`${rootClass}-sheen`)}>
${indent}    <rect x="-25" y="-20" width="52" height="165" transform="rotate(24 60 60)" ${fillUrl('grad-gloss')} />
${indent}  </g>
${indent}</g>`;
  }

  if (finish === 'foil') {
    return `${indent}<g ${clipProp} ${ptr} aria-hidden="true">
${indent}  <g ${cls(`${rootClass}-foil`)}>
${indent}    <rect x="-35" y="-25" width="76" height="175" transform="rotate(26 60 60)" ${fillUrl('grad-foil')} />
${indent}  </g>
${indent}</g>`;
  }

  return `${indent}<g ${clipProp} ${ptr} aria-hidden="true">
${indent}  <rect x="0" y="0" width="120" height="62" ${fillUrl('grad-matte')} />
${indent}</g>`;
}

export function generatePureSvg(
  sticker: StickerDefinition,
  config: StickerConfig
): string {
  const rootClass = `dc-${sticker.id}`;
  const uid = `dc-${sticker.id}`;
  const palette = deriveStudioPalette(config.accentColor);
  const { animMap, anims } = collectAnimations(
    sticker.layers,
    rootClass,
    config.speed,
    config.finish
  );
  const css = buildCssRules(rootClass, anims, config.trigger, config.shadowStyle);
  const defs = buildDefsMarkup(sticker, palette, uid, 'svg', '  ', config.finish);

  const dieCutMarkup = config.showDieCut
    ? `  <g aria-hidden="true">\n${serializeNodes(sticker.dieCutShapes, {
        mode: 'svg',
        indent: '    ',
        palette,
        uid,
        animMap,
        dieCutLayer: 'rim',
      })}\n${serializeNodes(sticker.dieCutShapes, {
        mode: 'svg',
        indent: '    ',
        palette,
        uid,
        animMap,
        dieCutLayer: 'vinyl',
      })}\n  </g>\n`
    : '';

  const layersMarkup = serializeNodes(sticker.layers, {
    mode: 'svg',
    indent: '  ',
    palette,
    uid,
    animMap,
  });

  const finishOverlay = buildFinishOverlayMarkup(
    rootClass,
    uid,
    config.finish,
    'svg',
    '  '
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${config.size}" height="${config.size}" viewBox="${sticker.viewBox}" role="img" aria-label="${sticker.name} sticker" class="${rootClass}">
  <style>
${css
  .split('\n')
  .map((line) => `    ${line}`)
  .join('\n')}
  </style>
${defs}
${dieCutMarkup}${layersMarkup}
${finishOverlay}
</svg>`;
}

export function generateReactTsx(
  sticker: StickerDefinition,
  config: StickerConfig
): string {
  const rootClass = `dc-${sticker.id}`;
  const uid = `dc-${sticker.id}`;
  const palette = deriveStudioPalette(config.accentColor);
  const { animMap, anims } = collectAnimations(
    sticker.layers,
    rootClass,
    config.speed,
    config.finish
  );
  const css = buildCssRules(rootClass, anims, config.trigger, config.shadowStyle);
  const defs = buildDefsMarkup(sticker, palette, uid, 'jsx', '      ', config.finish);

  const dieCutMarkup = config.showDieCut
    ? `      <g aria-hidden="true">\n${serializeNodes(sticker.dieCutShapes, {
        mode: 'jsx',
        indent: '        ',
        palette,
        uid,
        animMap,
        dieCutLayer: 'rim',
      })}\n${serializeNodes(sticker.dieCutShapes, {
        mode: 'jsx',
        indent: '        ',
        palette,
        uid,
        animMap,
        dieCutLayer: 'vinyl',
      })}\n      </g>\n`
    : '';

  const layersMarkup = serializeNodes(sticker.layers, {
    mode: 'jsx',
    indent: '      ',
    palette,
    uid,
    animMap,
  });

  const finishOverlay = buildFinishOverlayMarkup(
    rootClass,
    uid,
    config.finish,
    'jsx',
    '      '
  );

  return `import React, { useId } from 'react';

export interface ${sticker.componentName}Props {
  size?: number;
  color?: string;
  className?: string;
}

export function ${sticker.componentName}({
  size = ${config.size},
  color = '${palette.accent}',
  className = '',
}: ${sticker.componentName}Props) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={size}
      viewBox="${sticker.viewBox}"
      role="img"
      aria-label="${sticker.name} sticker"
      className={\`${rootClass} \${className}\`.trim()}
    >
      <style>{\`
${css}
      \`}</style>
${defs}
${dieCutMarkup}${layersMarkup}
${finishOverlay}
    </svg>
  );
}`;
}

export function generateHtmlCss(
  sticker: StickerDefinition,
  config: StickerConfig
): string {
  const rootClass = `dc-${sticker.id}`;
  const uid = `dc-${sticker.id}`;
  const palette = deriveStudioPalette(config.accentColor);
  const { animMap, anims } = collectAnimations(
    sticker.layers,
    rootClass,
    config.speed,
    config.finish
  );
  const css = buildCssRules(rootClass, anims, config.trigger, config.shadowStyle);
  const defs = buildDefsMarkup(sticker, palette, uid, 'svg', '  ', config.finish);

  const dieCutMarkup = config.showDieCut
    ? `  <g aria-hidden="true">\n${serializeNodes(sticker.dieCutShapes, {
        mode: 'svg',
        indent: '    ',
        palette,
        uid,
        animMap,
        dieCutLayer: 'rim',
      })}\n${serializeNodes(sticker.dieCutShapes, {
        mode: 'svg',
        indent: '    ',
        palette,
        uid,
        animMap,
        dieCutLayer: 'vinyl',
      })}\n  </g>\n`
    : '';

  const layersMarkup = serializeNodes(sticker.layers, {
    mode: 'svg',
    indent: '  ',
    palette,
    uid,
    animMap,
  });

  const finishOverlay = buildFinishOverlayMarkup(
    rootClass,
    uid,
    config.finish,
    'svg',
    '  '
  );

  return `<!-- 1. Paste into your HTML -->
<svg width="${config.size}" height="${config.size}" viewBox="${sticker.viewBox}" role="img" aria-label="${sticker.name} sticker" class="${rootClass}">
${defs}
${dieCutMarkup}${layersMarkup}
${finishOverlay}
</svg>

/* 2. Paste into your stylesheet */
${css}`;
}

export function generateReactPackBundle(
  items: { sticker: StickerDefinition; config: StickerConfig }[]
): string {
  const header = `import React, { useId } from 'react';

// StickerUI Saved Sticker Pack (${items.length} animated die-cut components)
// Zero external dependencies. Respects prefers-reduced-motion automatically.
`;

  const bodies = items.map(({ sticker, config }) => {
    const raw = generateReactTsx(sticker, config);
    return raw.replace(/^import React, \{ useId \} from 'react';\n\n/, '');
  });

  return `${header}\n${bodies.join('\n\n')}\n`;
}

export function getByteSizeLabel(code: string): string {
  const bytes = new TextEncoder().encode(code).length;
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

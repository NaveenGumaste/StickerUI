import {
  deriveStudioPalette,
  normalizeFinish,
  type KeyframeName,
  type ShadowStyle,
  type StickerAnimationSpec,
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
  'dc-draw-check': `0%, 100% { stroke-dashoffset: 0; }
  18% { stroke-dashoffset: 48; }
  58%, 88% { stroke-dashoffset: 0; }`,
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
  'dc-twinkle': `0%, 100% { transform: scale(0.9) rotate(0deg); }
  50% { transform: scale(1.1) rotate(9deg); }`,
  'dc-steam': `0% { transform: translateY(2px); opacity: 0; }
  35% { opacity: 0.92; }
  100% { transform: translateY(-4px); opacity: 0; }`,
  'dc-peel': `0%, 100% { transform: translate(0px, 0px) scale(1); }
  50% { transform: translate(-2.5px, -2.5px) scale(1.08); }`,
  'dc-confetti': `0%, 100% { transform: translate(0px, 0px) scale(0.94); }
  50% { transform: translate(3.5px, -4.5px) scale(1.08); }`,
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
  70% { transform: scale(1.28); opacity: 0; }
  100% { transform: scale(1.28); opacity: 0; }`,
  'dc-tuck': `0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(3.5px); }`,
  'dc-sheen-sweep': `0%, 18% { transform: translateX(-115px); opacity: 0; }
  28% { opacity: 0.85; }
  58% { transform: translateX(135px); opacity: 0.8; }
  66%, 100% { transform: translateX(145px); opacity: 0; }`,
  'dc-foil-sweep': `0% { transform: translateX(-120px); opacity: 0.12; }
  35% { opacity: 0.62; }
  65% { transform: translateX(125px); opacity: 0.62; }
  100% { transform: translateX(145px); opacity: 0.12; }`,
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

/**
 * When a sticker wraps its entire artwork in a single animated root <g>,
 * hoist that animation so the white die-cut vinyl backing, artwork, and
 * material finish overlays move together as one solid physical sticker.
 */
export function extractStickerAnimationStructure(sticker: StickerDefinition): {
  bodyAnim?: StickerAnimationSpec;
  bodyLayers: SvgNode[];
} {
  if (
    sticker.layers.length === 1 &&
    sticker.layers[0].tag === 'g' &&
    sticker.layers[0].anim &&
    !sticker.layers[0].attrs
  ) {
    return {
      bodyAnim: sticker.layers[0].anim,
      bodyLayers: sticker.layers[0].children ?? [],
    };
  }
  return {
    bodyAnim: undefined,
    bodyLayers: sticker.layers,
  };
}

/**
 * SVG <clipPath> only accepts direct shape children (not nested <g> groups).
 * Flatten any animated <g> wrappers in dieCutShapes into direct shapes while
 * propagating the group's animation to each child shape.
 */
export function flattenClipNodes(
  nodes: SvgNode[],
  inheritedAnim?: StickerAnimationSpec
): SvgNode[] {
  const result: SvgNode[] = [];
  for (const node of nodes) {
    const activeAnim = node.anim ?? inheritedAnim;
    if (node.tag === 'g') {
      if (node.children) {
        result.push(...flattenClipNodes(node.children, activeAnim));
      }
      continue;
    }
    // Open stroked paths don't create meaningful fill clip regions
    if (node.attrs?.fill === 'none') {
      continue;
    }
    result.push(
      activeAnim && !node.anim && !node.attrs?.transform
        ? { ...node, anim: activeAnim }
        : node
    );
  }
  return result;
}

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
    return 'drop-shadow(0 6px 14px rgba(15, 23, 42, 0.13)) drop-shadow(0 2px 4px rgba(15, 23, 42, 0.08))';
  }
  if (style === 'subtle') {
    return 'drop-shadow(0 3px 8px rgba(15, 23, 42, 0.09))';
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

function getAnimSignature(anim: StickerAnimationSpec, speed: number): string {
  const scaledDuration = Number((anim.duration / speed).toFixed(2));
  const scaledDelay = anim.delay
    ? Number((anim.delay / speed).toFixed(2))
    : 0;
  return `${anim.name}|${scaledDuration}|${scaledDelay}|${anim.origin ?? '60px 60px'}|${anim.easing ?? 'ease-in-out'}`;
}

function collectAnimations(
  nodeGroups: SvgNode[][],
  bodyAnim: StickerAnimationSpec | undefined,
  prefix: string,
  speed: number,
  finish: StickerConfig['finish']
): {
  animMap: Map<SvgNode, string>;
  bodyAnimClass?: string;
  anims: CollectedAnim[];
} {
  const animMap = new Map<SvgNode, string>();
  const sigToClass = new Map<string, string>();
  const anims: CollectedAnim[] = [];
  let idx = 1;

  const registerAnim = (anim: StickerAnimationSpec): string => {
    const sig = getAnimSignature(anim, speed);
    const existing = sigToClass.get(sig);
    if (existing) return existing;

    const className = `${prefix}-a${idx++}`;
    sigToClass.set(sig, className);
    const scaledDuration = Number((anim.duration / speed).toFixed(2));
    const scaledDelay = anim.delay
      ? Number((anim.delay / speed).toFixed(2))
      : 0;
    anims.push({
      className,
      keyframe: anim.name,
      duration: scaledDuration,
      delay: scaledDelay,
      origin: anim.origin ?? '60px 60px',
      easing: anim.easing ?? 'ease-in-out',
    });
    return className;
  };

  const bodyAnimClass = bodyAnim ? registerAnim(bodyAnim) : undefined;

  const walk = (list: SvgNode[]) => {
    for (const node of list) {
      if (node.anim) {
        animMap.set(node, registerAnim(node.anim));
      }
      if (node.children) {
        walk(node.children);
      }
    }
  };

  for (const nodes of nodeGroups) {
    walk(nodes);
  }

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

  return { animMap, bodyAnimClass, anims };
}

function buildCssRules(
  rootClass: string,
  anims: CollectedAnim[],
  trigger: StickerConfig['trigger'],
  shadowStyle: ShadowStyle,
  includePeelCss: boolean
): string {
  const uniqueKeyframes = Array.from(new Set(anims.map((a) => a.keyframe)));
  const lines: string[] = [];

  const filter = getShadowCssFilter(shadowStyle);
  lines.push(
    `.${rootClass} { display: inline-block; overflow: visible;${
      filter !== 'none' ? ` filter: ${filter};` : ''
    } }`
  );

  if (includePeelCss) {
    lines.push(
      `.${rootClass}-peel { transform-origin: 24% 76%; transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1), filter 300ms cubic-bezier(0.16, 1, 0.3, 1); }`
    );
    lines.push(
      `.${rootClass}-peel .${rootClass}-peel-sheen { opacity: 0; transform: translate(12px, -12px); transition: opacity 280ms cubic-bezier(0.16, 1, 0.3, 1), transform 320ms cubic-bezier(0.16, 1, 0.3, 1); }`
    );
    lines.push(
      `.${rootClass}-peel:hover { transform: perspective(460px) translateY(-4px) rotateX(11deg) rotateY(-13deg) rotate(-2deg) scale(1.045); filter: drop-shadow(6px 13px 15px rgba(15, 23, 42, 0.22)) drop-shadow(0 3px 5px rgba(15, 23, 42, 0.11)); }`
    );
    lines.push(
      `.${rootClass}-peel:hover .${rootClass}-peel-sheen { opacity: 1; transform: translate(0, 0); }`
    );
  }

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

  const reducedParts: string[] = [];
  if (anims.length > 0) {
    const reducedSelectors = anims
      .map((a) => `.${rootClass} .${a.className}`)
      .join(', ');
    reducedParts.push(`${reducedSelectors} { animation: none; }`);
  }
  if (includePeelCss) {
    reducedParts.push(
      `.${rootClass}-peel, .${rootClass}-peel:hover { transform: none; transition: none; }`
    );
  }
  if (reducedParts.length > 0) {
    lines.push(
      `@media (prefers-reduced-motion: reduce) { ${reducedParts.join(' ')} }`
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
    dieCutLayer?: 'vinyl' | 'clip';
  }
): string {
  const { mode, indent, palette, uid, animMap, dieCutLayer } = options;

  return nodes
    .map((node) => {
      const attrs: string[] = [];
      const animClass = animMap.get(node);
      if (animClass) {
        attrs.push(
          mode === 'jsx' ? `className="${animClass}"` : `class="${animClass}"`
        );
      }

      const isVinylLeaf = dieCutLayer === 'vinyl' && node.tag !== 'g';
      const isOpenStroke = isVinylLeaf && node.attrs?.fill === 'none';
      const baseStrokeWidth = Number(node.attrs?.strokeWidth ?? 0);

      if (node.attrs) {
        for (const [rawKey, rawVal] of Object.entries(node.attrs)) {
          if (
            isVinylLeaf &&
            (rawKey === 'fill' ||
              rawKey === 'stroke' ||
              rawKey === 'strokeWidth' ||
              rawKey === 'strokeLinejoin' ||
              rawKey === 'strokeLinecap' ||
              rawKey === 'fillOpacity' ||
              rawKey === 'strokeOpacity' ||
              rawKey === 'strokeDasharray')
          ) {
            continue;
          }

          const key =
            mode === 'svg' ? (SVG_ATTR_TO_KEBAB[rawKey] ?? rawKey) : rawKey;
          const val = resolveTokenValue(rawVal, palette, uid);

          if (
            mode === 'jsx' &&
            typeof rawVal === 'string' &&
            rawVal.startsWith('$grad')
          ) {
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

      if (isVinylLeaf) {
        const vinylWidth = isOpenStroke ? baseStrokeWidth + 13 : 13;
        const fillVal = isOpenStroke ? 'none' : '#FFFFFF';
        if (mode === 'jsx') {
          attrs.push(
            `fill="${fillVal}"`,
            'stroke="#FFFFFF"',
            `strokeWidth={${vinylWidth}}`,
            'strokeLinejoin="round"',
            'strokeLinecap="round"'
          );
        } else {
          attrs.push(
            `fill="${fillVal}"`,
            'stroke="#FFFFFF"',
            `stroke-width="${vinylWidth}"`,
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

function collectUsedGradients(nodes: SvgNode[]): Set<string> {
  const used = new Set<string>();
  const walk = (list: SvgNode[]) => {
    for (const node of list) {
      if (node.attrs) {
        for (const val of Object.values(node.attrs)) {
          if (typeof val === 'string' && val.startsWith('$grad')) {
            used.add(val);
          }
        }
      }
      if (node.children) walk(node.children);
    }
  };
  walk(nodes);
  return used;
}

function buildDefsMarkup(
  sticker: StickerDefinition,
  clipNodes: SvgNode[],
  animMap: Map<SvgNode, string>,
  palette: StudioPalette,
  uid: string,
  mode: 'svg' | 'jsx',
  indent: string,
  finish: StickerConfig['finish'],
  includePeelDefs: boolean
): string {
  const idAttr = (suffix: string) =>
    mode === 'jsx' ? `id={\`\${uid}-${suffix}\`}` : `id="${uid}-${suffix}"`;
  const stopOpacityAttr = (v: number) =>
    mode === 'jsx' ? `stopOpacity={${v}}` : `stop-opacity="${v}"`;
  const mainStop =
    mode === 'jsx' ? 'stopColor={color}' : `stop-color="${palette.accent}"`;
  const stopColor = (hex: string) =>
    mode === 'jsx' ? `stopColor="${hex}"` : `stop-color="${hex}"`;

  const usedGrads = collectUsedGradients(sticker.layers);
  const needsClip =
    finish === 'glossy' || finish === 'foil' || includePeelDefs;

  const defBlocks: string[] = [];

  if (usedGrads.has('$gradMain')) {
    defBlocks.push(
      `${indent}  <linearGradient ${idAttr('grad-main')} x1="12%" y1="8%" x2="88%" y2="92%">\n${indent}    <stop offset="0%" ${stopColor(palette.accentLight)} />\n${indent}    <stop offset="48%" ${mainStop} />\n${indent}    <stop offset="100%" ${stopColor(palette.accentDark)} />\n${indent}  </linearGradient>`
    );
  }
  if (usedGrads.has('$gradSoft')) {
    defBlocks.push(
      `${indent}  <linearGradient ${idAttr('grad-soft')} x1="0%" y1="0%" x2="0%" y2="100%">\n${indent}    <stop offset="0%" ${stopColor('#FFFFFF')} />\n${indent}    <stop offset="100%" ${stopColor(palette.accentSoft)} />\n${indent}  </linearGradient>`
    );
  }
  if (usedGrads.has('$gradPaper')) {
    defBlocks.push(
      `${indent}  <linearGradient ${idAttr('grad-paper')} x1="0%" y1="0%" x2="0%" y2="100%">\n${indent}    <stop offset="0%" ${stopColor('#FFFFFF')} />\n${indent}    <stop offset="100%" ${stopColor('#F4F6FA')} />\n${indent}  </linearGradient>`
    );
  }
  if (usedGrads.has('$gradDark')) {
    defBlocks.push(
      `${indent}  <linearGradient ${idAttr('grad-dark')} x1="0%" y1="0%" x2="0%" y2="100%">\n${indent}    <stop offset="0%" ${stopColor('#27272A')} />\n${indent}    <stop offset="100%" ${stopColor('#141414')} />\n${indent}  </linearGradient>`
    );
  }
  if (usedGrads.has('$gradGold')) {
    defBlocks.push(
      `${indent}  <linearGradient ${idAttr('grad-gold')} x1="10%" y1="5%" x2="90%" y2="95%">\n${indent}    <stop offset="0%" ${stopColor('#FFE46B')} />\n${indent}    <stop offset="52%" ${stopColor('#F7C631')} />\n${indent}    <stop offset="100%" ${stopColor('#F59E0B')} />\n${indent}  </linearGradient>`
    );
  }
  if (usedGrads.has('$gradWarm')) {
    defBlocks.push(
      `${indent}  <linearGradient ${idAttr('grad-warm')} x1="0%" y1="0%" x2="0%" y2="100%">\n${indent}    <stop offset="0%" ${stopColor('#FFFDF5')} />\n${indent}    <stop offset="100%" ${stopColor('#FEF3C7')} />\n${indent}  </linearGradient>`
    );
  }

  if (includePeelDefs) {
    defBlocks.push(
      `${indent}  <linearGradient ${idAttr('grad-peel')} x1="100%" y1="0%" x2="38%" y2="62%">\n${indent}    <stop offset="0%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0.62)} />\n${indent}    <stop offset="28%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0.22)} />\n${indent}    <stop offset="52%" ${stopColor('#0F172A')} ${stopOpacityAttr(0.07)} />\n${indent}    <stop offset="72%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0)} />\n${indent}  </linearGradient>`
    );
  }

  if (finish === 'glossy') {
    defBlocks.push(
      `${indent}  <linearGradient ${idAttr('grad-gloss')} x1="0%" y1="0%" x2="100%" y2="0%">\n${indent}    <stop offset="0%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0)} />\n${indent}    <stop offset="36%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0.05)} />\n${indent}    <stop offset="50%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0.36)} />\n${indent}    <stop offset="64%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0.05)} />\n${indent}    <stop offset="100%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0)} />\n${indent}  </linearGradient>\n${indent}  <linearGradient ${idAttr('grad-dome')} x1="0%" y1="0%" x2="0%" y2="100%">\n${indent}    <stop offset="0%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0.22)} />\n${indent}    <stop offset="100%" ${stopColor('#FFFFFF')} ${stopOpacityAttr(0)} />\n${indent}  </linearGradient>`
    );
  } else if (finish === 'foil') {
    defBlocks.push(
      `${indent}  <linearGradient ${idAttr('grad-foil')} x1="0%" y1="0%" x2="100%" y2="100%">\n${indent}    <stop offset="0%" ${stopColor('#60A5FA')} ${stopOpacityAttr(0)} />\n${indent}    <stop offset="24%" ${stopColor('#60A5FA')} ${stopOpacityAttr(0.28)} />\n${indent}    <stop offset="44%" ${stopColor('#C084FC')} ${stopOpacityAttr(0.3)} />\n${indent}    <stop offset="62%" ${stopColor('#F472B6')} ${stopOpacityAttr(0.26)} />\n${indent}    <stop offset="78%" ${stopColor('#FBBF24')} ${stopOpacityAttr(0.28)} />\n${indent}    <stop offset="100%" ${stopColor('#34D399')} ${stopOpacityAttr(0)} />\n${indent}  </linearGradient>`
    );
  }

  if (needsClip) {
    const clipChildren = serializeNodes(clipNodes, {
      mode,
      indent: `${indent}    `,
      palette,
      uid,
      animMap,
      dieCutLayer: 'clip',
    });
    defBlocks.push(
      `${indent}  <clipPath ${idAttr('clip')}>\n${clipChildren}\n${indent}  </clipPath>`
    );
  }

  if (defBlocks.length === 0) return '';

  return `${indent}<defs>\n${defBlocks.join('\n')}\n${indent}</defs>\n`;
}

function buildFinishOverlayMarkup(
  rootClass: string,
  uid: string,
  finish: StickerConfig['finish'],
  mode: 'svg' | 'jsx',
  indent: string
): string {
  if (finish === 'flat') return '';

  const clipProp =
    mode === 'jsx'
      ? 'clipPath={`url(#${uid}-clip)`}'
      : `clip-path="url(#${uid}-clip)"`;
  const fillUrl = (suffix: string) =>
    mode === 'jsx'
      ? `fill={\`url(#\${uid}-${suffix})\`}`
      : `fill="url(#${uid}-${suffix})"`;
  const cls = (name: string) =>
    mode === 'jsx' ? `className="${name}"` : `class="${name}"`;
  const ptr = mode === 'jsx' ? 'pointerEvents="none"' : 'pointer-events="none"';

  if (finish === 'glossy') {
    return `\n${indent}<g ${clipProp} ${ptr} aria-hidden="true">
${indent}  <ellipse cx="60" cy="20" rx="56" ry="30" ${fillUrl('grad-dome')} />
${indent}  <g ${cls(`${rootClass}-sheen`)}>
${indent}    <rect x="-25" y="-20" width="48" height="165" transform="rotate(24 60 60)" ${fillUrl('grad-gloss')} />
${indent}  </g>
${indent}</g>`;
  }

  return `\n${indent}<g ${clipProp} ${ptr} aria-hidden="true">
${indent}  <g ${cls(`${rootClass}-foil`)}>
${indent}    <rect x="-35" y="-25" width="72" height="175" transform="rotate(26 60 60)" ${fillUrl('grad-foil')} />
${indent}  </g>
${indent}</g>`;
}

function buildPeelOverlayMarkup(
  rootClass: string,
  uid: string,
  mode: 'svg' | 'jsx',
  indent: string
): string {
  const clipProp =
    mode === 'jsx'
      ? 'clipPath={`url(#${uid}-clip)`}'
      : `clip-path="url(#${uid}-clip)"`;
  const fillUrl =
    mode === 'jsx'
      ? 'fill={`url(#${uid}-grad-peel)`}'
      : `fill="url(#${uid}-grad-peel)"`;
  const ptr = mode === 'jsx' ? 'pointerEvents="none"' : 'pointer-events="none"';

  if (mode === 'jsx') {
    return `\n${indent}{peel && (
${indent}  <g ${clipProp} ${ptr} aria-hidden="true" className="${rootClass}-peel-sheen">
${indent}    <polygon points="38,0 120,0 120,82" ${fillUrl} />
${indent}  </g>
${indent})}`;
  }

  return `\n${indent}<g ${clipProp} ${ptr} aria-hidden="true" class="${rootClass}-peel-sheen">
${indent}  <polygon points="38,0 120,0 120,82" ${fillUrl} />
${indent}</g>`;
}

function buildUnifiedBodyMarkup(params: {
  sticker: StickerDefinition;
  bodyLayers: SvgNode[];
  bodyAnimClass?: string;
  config: StickerConfig;
  finish: StickerConfig['finish'];
  includePeelOverlay: boolean;
  rootClass: string;
  uid: string;
  palette: StudioPalette;
  animMap: Map<SvgNode, string>;
  mode: 'svg' | 'jsx';
  baseIndent: string;
}): string {
  const {
    sticker,
    bodyLayers,
    bodyAnimClass,
    config,
    finish,
    includePeelOverlay,
    rootClass,
    uid,
    palette,
    animMap,
    mode,
    baseIndent,
  } = params;

  const innerIndent = bodyAnimClass ? `${baseIndent}  ` : baseIndent;

  const dieCutMarkup = config.showDieCut
    ? `${innerIndent}<g aria-hidden="true">\n${serializeNodes(sticker.dieCutShapes, {
        mode,
        indent: `${innerIndent}  `,
        palette,
        uid,
        animMap,
        dieCutLayer: 'vinyl',
      })}\n${innerIndent}</g>\n`
    : '';

  const layersMarkup = serializeNodes(bodyLayers, {
    mode,
    indent: innerIndent,
    palette,
    uid,
    animMap,
  });

  const finishOverlay = buildFinishOverlayMarkup(
    rootClass,
    uid,
    finish,
    mode,
    innerIndent
  );
  const peelOverlay = includePeelOverlay
    ? buildPeelOverlayMarkup(rootClass, uid, mode, innerIndent)
    : '';

  const combined = `${dieCutMarkup}${layersMarkup}${finishOverlay}${peelOverlay}`;

  if (bodyAnimClass) {
    const classAttr =
      mode === 'jsx'
        ? `className="${bodyAnimClass}"`
        : `class="${bodyAnimClass}"`;
    return `${baseIndent}<g ${classAttr}>\n${combined}\n${baseIndent}</g>`;
  }

  return combined;
}

export function generatePureSvg(
  sticker: StickerDefinition,
  config: StickerConfig
): string {
  const rootClass = `dc-${sticker.id}`;
  const uid = `dc-${sticker.id}`;
  const finish = normalizeFinish(config.finish, sticker.defaultFinish);
  const peelEnabled = config.peel !== false;
  const palette = deriveStudioPalette(config.accentColor);
  const { bodyAnim, bodyLayers } = extractStickerAnimationStructure(sticker);
  const clipNodes = flattenClipNodes(sticker.dieCutShapes);

  const { animMap, bodyAnimClass, anims } = collectAnimations(
    [sticker.dieCutShapes, clipNodes, bodyLayers],
    bodyAnim,
    rootClass,
    config.speed,
    finish
  );
  const css = buildCssRules(
    rootClass,
    anims,
    config.trigger,
    config.shadowStyle,
    peelEnabled
  );
  const defs = buildDefsMarkup(
    sticker,
    clipNodes,
    animMap,
    palette,
    uid,
    'svg',
    '  ',
    finish,
    peelEnabled
  );

  const bodyMarkup = buildUnifiedBodyMarkup({
    sticker,
    bodyLayers,
    bodyAnimClass,
    config,
    finish,
    includePeelOverlay: peelEnabled,
    rootClass,
    uid,
    palette,
    animMap,
    mode: 'svg',
    baseIndent: '  ',
  });
  const svgClasses = peelEnabled ? `${rootClass} ${rootClass}-peel` : rootClass;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${config.size}" height="${config.size}" viewBox="${sticker.viewBox}" role="img" aria-label="${sticker.name} sticker" class="${svgClasses}">
  <style>
${css
  .split('\n')
  .map((line) => `    ${line}`)
  .join('\n')}
  </style>
${defs}${bodyMarkup}
</svg>`;
}

export function generateReactTsx(
  sticker: StickerDefinition,
  config: StickerConfig
): string {
  const rootClass = `dc-${sticker.id}`;
  const uid = `dc-${sticker.id}`;
  const finish = normalizeFinish(config.finish, sticker.defaultFinish);
  const peelDefault = config.peel !== false;
  const palette = deriveStudioPalette(config.accentColor);
  const { bodyAnim, bodyLayers } = extractStickerAnimationStructure(sticker);
  const clipNodes = flattenClipNodes(sticker.dieCutShapes);

  const { animMap, bodyAnimClass, anims } = collectAnimations(
    [sticker.dieCutShapes, clipNodes, bodyLayers],
    bodyAnim,
    rootClass,
    config.speed,
    finish
  );
  const css = buildCssRules(
    rootClass,
    anims,
    config.trigger,
    config.shadowStyle,
    true
  );
  const defs = buildDefsMarkup(
    sticker,
    clipNodes,
    animMap,
    palette,
    uid,
    'jsx',
    '      ',
    finish,
    true
  );

  const bodyMarkup = buildUnifiedBodyMarkup({
    sticker,
    bodyLayers,
    bodyAnimClass,
    config,
    finish,
    includePeelOverlay: true,
    rootClass,
    uid,
    palette,
    animMap,
    mode: 'jsx',
    baseIndent: '      ',
  });

  return `import React, { useId } from 'react';

export interface ${sticker.componentName}Props {
  size?: number;
  color?: string;
  peel?: boolean;
  className?: string;
}

export function ${sticker.componentName}({
  size = ${config.size},
  color = '${palette.accent}',
  peel = ${peelDefault},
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
      className={\`${rootClass} \${peel ? '${rootClass}-peel' : ''} \${className}\`.trim()}
    >
      <style>{\`
${css}
      \`}</style>
${defs}${bodyMarkup}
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
  const finish = normalizeFinish(config.finish, sticker.defaultFinish);
  const peelEnabled = config.peel !== false;
  const palette = deriveStudioPalette(config.accentColor);
  const { bodyAnim, bodyLayers } = extractStickerAnimationStructure(sticker);
  const clipNodes = flattenClipNodes(sticker.dieCutShapes);

  const { animMap, bodyAnimClass, anims } = collectAnimations(
    [sticker.dieCutShapes, clipNodes, bodyLayers],
    bodyAnim,
    rootClass,
    config.speed,
    finish
  );
  const css = buildCssRules(
    rootClass,
    anims,
    config.trigger,
    config.shadowStyle,
    peelEnabled
  );
  const defs = buildDefsMarkup(
    sticker,
    clipNodes,
    animMap,
    palette,
    uid,
    'svg',
    '  ',
    finish,
    peelEnabled
  );

  const bodyMarkup = buildUnifiedBodyMarkup({
    sticker,
    bodyLayers,
    bodyAnimClass,
    config,
    finish,
    includePeelOverlay: peelEnabled,
    rootClass,
    uid,
    palette,
    animMap,
    mode: 'svg',
    baseIndent: '  ',
  });
  const svgClasses = peelEnabled ? `${rootClass} ${rootClass}-peel` : rootClass;

  return `<!-- 1. Paste into your HTML -->
<svg width="${config.size}" height="${config.size}" viewBox="${sticker.viewBox}" role="img" aria-label="${sticker.name} sticker" class="${svgClasses}">
${defs}${bodyMarkup}
</svg>

/* 2. Paste into your stylesheet */
${css}`;
}

export function generateReactPackBundle(
  items: { sticker: StickerDefinition; config: StickerConfig }[]
): string {
  const header = `import React, { useId } from 'react';

// StickerUI Saved Sticker Pack (${items.length} die-cut sticker components)
// Zero external dependencies. Respects prefers-reduced-motion automatically.
`;

  const bodies = items.map(({ sticker, config }) => {
    const raw = generateReactTsx(sticker, config);
    return raw.replace(/^import React, \{ useId \} from 'react';\n\n/, '');
  });

  return `${header}\n${bodies.join('\n\n')}\n`;
}

const BYTE_SIZE_CACHE = new Map<string, string>();

export function getByteSizeLabel(code: string): string {
  const bytes = new TextEncoder().encode(code).length;
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function makeByteSizeCacheKey(
  sticker: StickerDefinition,
  config: StickerConfig
): string {
  const finish = normalizeFinish(config.finish, sticker.defaultFinish);
  return `${sticker.id}|${config.accentColor}|${finish}|${config.showDieCut ? 1 : 0}|${config.shadowStyle}|${config.speed}|${config.trigger}|${config.peel ? 1 : 0}`;
}

export function peekCachedStickerByteSize(
  sticker: StickerDefinition,
  config: StickerConfig
): string | null {
  return BYTE_SIZE_CACHE.get(makeByteSizeCacheKey(sticker, config)) ?? null;
}

export function getCachedStickerByteSize(
  sticker: StickerDefinition,
  config: StickerConfig
): string {
  const key = makeByteSizeCacheKey(sticker, config);
  const cached = BYTE_SIZE_CACHE.get(key);
  if (cached) return cached;
  const label = getByteSizeLabel(generatePureSvg(sticker, config));
  if (BYTE_SIZE_CACHE.size > 400) {
    BYTE_SIZE_CACHE.clear();
  }
  BYTE_SIZE_CACHE.set(key, label);
  return label;
}

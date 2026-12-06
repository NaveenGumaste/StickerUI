import { ImageResponse } from 'next/og';

export type OgCardKey = 'home' | 'stickerbook' | 'changelog' | 'privacy';

interface OgCardSpec {
  eyebrow: string;
  headline: string;
  description: string;
  pills: string[];
  stickers: Array<{
    label: string;
    bg: string;
    fg: string;
    rotate: string;
    shadow: string;
  }>;
  footerLeft: string;
  footerRight: string;
}

const CARD_SPECS: Record<OgCardKey, OgCardSpec> = {
  home: {
    eyebrow: 'StickerUI',
    headline: 'Animated vector stickers for modern interfaces.',
    description:
      'Crisp illustrated animated and static vinyl stickers with interactive peel effect and flat, glossy, or foil finishes. Copy zero-dependency code instantly.',
    pills: ['React TSX', 'Pure SVG', 'HTML / CSS'],
    stickers: [
      {
        label: 'ANIMATED + STATIC',
        bg: '#2563EB',
        fg: '#FFFFFF',
        rotate: '-4deg',
        shadow: 'rgba(37, 99, 235, 0.24)',
      },
      {
        label: 'ZERO DEPS',
        bg: '#10B981',
        fg: '#FFFFFF',
        rotate: '3deg',
        shadow: 'rgba(16, 185, 129, 0.24)',
      },
      {
        label: 'FLAT · GLOSSY · FOIL',
        bg: '#0F172A',
        fg: '#F8FAFC',
        rotate: '-2deg',
        shadow: 'rgba(15, 23, 42, 0.20)',
      },
    ],
    footerLeft: 'Stickerbook Catalog · Live Finish Inspector · 100% Client-Side',
    footerRight: 'stickerui',
  },
  stickerbook: {
    eyebrow: 'StickerUI / Stickerbook',
    headline: 'Animated & static die-cut stickers, ready to copy.',
    description:
      'Search by keyword or #tag, filter across collections and physical finishes, and export React TSX, Pure SVG, or HTML/CSS.',
    pills: ['Animated + Static', '3 Finishes', 'Live Inspector'],
    stickers: [
      {
        label: 'DASHBOARD & STATUS',
        bg: '#2563EB',
        fg: '#FFFFFF',
        rotate: '-3deg',
        shadow: 'rgba(37, 99, 235, 0.24)',
      },
      {
        label: 'DEVELOPER & CODE',
        bg: '#0F172A',
        fg: '#F8FAFC',
        rotate: '2.5deg',
        shadow: 'rgba(15, 23, 42, 0.22)',
      },
      {
        label: 'COPY REACT / SVG',
        bg: '#059669',
        fg: '#FFFFFF',
        rotate: '-2deg',
        shadow: 'rgba(5, 150, 105, 0.24)',
      },
    ],
    footerLeft: 'Instant Search · Interactive Preview · Saved Packs',
    footerRight: '/stickerbook',
  },
  changelog: {
    eyebrow: 'StickerUI / Changelog',
    headline: 'Release history & studio upgrades.',
    description:
      'Track new animated vector stickers, holographic foil & specular shading improvements, and code compiler releases.',
    pills: ['Stickers', 'Finishes', 'Compilers'],
    stickers: [
      {
        label: 'STUDIO SHADING',
        bg: '#2563EB',
        fg: '#FFFFFF',
        rotate: '-3deg',
        shadow: 'rgba(37, 99, 235, 0.24)',
      },
      {
        label: 'REACT TSX + SVG',
        bg: '#0F172A',
        fg: '#F8FAFC',
        rotate: '3deg',
        shadow: 'rgba(15, 23, 42, 0.22)',
      },
      {
        label: 'RELEASE LOG',
        bg: '#D97706',
        fg: '#FFFFFF',
        rotate: '-2deg',
        shadow: 'rgba(217, 119, 6, 0.24)',
      },
    ],
    footerLeft: 'Chronological Product Updates · StickerUI',
    footerRight: '/changelog',
  },
  privacy: {
    eyebrow: 'StickerUI / Privacy',
    headline: '100% client-side. Zero tracking.',
    description:
      'No tracking cookies, no third-party analytics, and full user control over local browser storage for theme and saved sticker packs.',
    pills: ['No Cookies', 'No Analytics', 'Local Only'],
    stickers: [
      {
        label: '100% CLIENT-SIDE',
        bg: '#059669',
        fg: '#FFFFFF',
        rotate: '-3deg',
        shadow: 'rgba(5, 150, 105, 0.24)',
      },
      {
        label: 'ZERO TRACKERS',
        bg: '#2563EB',
        fg: '#FFFFFF',
        rotate: '3deg',
        shadow: 'rgba(37, 99, 235, 0.24)',
      },
      {
        label: 'LOCAL STORAGE RESET',
        bg: '#0F172A',
        fg: '#F8FAFC',
        rotate: '-2deg',
        shadow: 'rgba(15, 23, 42, 0.22)',
      },
    ],
    footerLeft: 'Transparent Browser Storage Controls · StickerUI',
    footerRight: '/privacy',
  },
};

export function renderOgCard(card: OgCardKey): ImageResponse {
  const spec = CARD_SPECS[card];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#F8F9FA',
          backgroundImage:
            'radial-gradient(circle at 86% 18%, rgba(37, 99, 235, 0.14), transparent 44%), radial-gradient(circle at 12% 88%, rgba(16, 185, 129, 0.10), transparent 40%)',
          padding: '64px 72px',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
          color: '#0F172A',
        }}
      >
        {/* Top brand bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                backgroundColor: '#2563EB',
                border: '4px solid #FFFFFF',
                boxShadow: '0 8px 20px rgba(15, 23, 42, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: '26px',
                fontWeight: 800,
              }}
            >
              S
            </div>
            <div
              style={{
                fontSize: '26px',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: '#0F172A',
              }}
            >
              {spec.eyebrow}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            {spec.pills.map((label) => (
              <div
                key={label}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid #E2E8F0',
                  borderRadius: '10px',
                  padding: '8px 16px',
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#334155',
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Main copy + die-cut sticker badges */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '48px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              maxWidth: '660px',
            }}
          >
            <div
              style={{
                fontSize: '60px',
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-0.04em',
                color: '#0F172A',
              }}
            >
              {spec.headline}
            </div>
            <div
              style={{
                marginTop: '24px',
                fontSize: '24px',
                lineHeight: 1.45,
                color: '#475569',
              }}
            >
              {spec.description}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              alignItems: 'flex-end',
            }}
          >
            {spec.stickers.map((sticker) => (
              <div
                key={sticker.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: sticker.bg,
                  color: sticker.fg,
                  padding: '16px 26px',
                  borderRadius: '22px',
                  border: '6px solid #FFFFFF',
                  boxShadow: `0 14px 28px ${sticker.shadow}`,
                  fontSize: '21px',
                  fontWeight: 800,
                  letterSpacing: '-0.01em',
                  transform: `rotate(${sticker.rotate})`,
                }}
              >
                {sticker.label}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1.5px solid #E2E8F0',
            paddingTop: '22px',
            fontSize: '20px',
            color: '#64748B',
            fontWeight: 500,
          }}
        >
          <div>{spec.footerLeft}</div>
          <div style={{ color: '#2563EB', fontWeight: 700 }}>
            {spec.footerRight}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      },
    }
  );
}

import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { GoogleAnalytics } from '@next/third-parties/google';
import { AnalyticsRouteViews } from '@/components/AnalyticsRouteViews';
import { StudioProvider } from '@/components/StudioProvider';
import { pickStickersByIds } from '@/lib/stickers/subset';
import { SITE_NAME, SITE_URL } from '@/lib/site-url';
import './globals.css';

const bricolage = localFont({
  src: './fonts/bricolage-grotesque-latin.woff2',
  weight: '200 800',
  variable: '--font-display',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
});

const jakarta = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '200 800',
  variable: '--font-sans',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
});

const jetbrains = localFont({
  src: './fonts/jetbrains-mono-latin.woff2',
  weight: '100 800',
  variable: '--font-mono',
  display: 'swap',
  adjustFontFallback: false,
  fallback: ['ui-monospace', 'SFMono-Regular', 'monospace'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: '16x16 32x32 48x48' },
      { url: '/icons/icon-16.png?v=2', sizes: '16x16', type: 'image/png' },
      { url: '/icons/icon-32.png?v=2', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-48.png?v=2', sizes: '48x48', type: 'image/png' },
      { url: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
    shortcut: [{ url: '/favicon.ico?v=2' }],
    apple: [
      {
        url: '/icons/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
};

const FOOTER_STICKER_IDS = [
  'handcrafted-badge',
  'night-mode-moon',
  'octo-buddy',
] as const;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const footerStickers = pickStickersByIds(FOOTER_STICKER_IDS);

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('stickerui:theme:v1')||localStorage.getItem('diecut:theme:v1');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans bg-[#F8F9FA] text-[#0F172A] dark:bg-[#090909] dark:text-neutral-100 antialiased selection:bg-[#2563EB]/20 selection:text-[#1D4ED8] dark:selection:bg-[#3B82F6]/30 dark:selection:text-blue-200"
      >
        <StudioProvider footerStickers={footerStickers}>{children}</StudioProvider>
      </body>
      {process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_GA_ID && (
        <>
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
          <AnalyticsRouteViews />
        </>
      )}
    </html>
  );
}

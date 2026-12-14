'use client';

import { sendGAEvent } from '@next/third-parties/google';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

export function AnalyticsRouteViews() {
  const pathname = usePathname();
  const previousUrl = useRef<string | null>(null);

  useEffect(() => {
    const referrer = previousUrl.current;
    const location = window.location.href;
    previousUrl.current = location;

    // The initial gtag config already records the first document view.
    if (!referrer || referrer === location) return;

    // Some GA tags only report document loads. Give Enhanced Measurement
    // time to publish its history event before falling back to a route view.
    // Each completed navigation keeps its own view, even on rapid Back/Forward.
    const title = document.title;
    window.setTimeout(() => {
      const tracksHistory = window.dataLayer?.some(
        (entry) =>
          entry &&
          typeof entry === 'object' &&
          'event' in entry &&
          (entry.event === 'gtm.historyChange-v2' || entry.event === 'gtm.historyChange')
      );
      if (!tracksHistory) {
        sendGAEvent('event', 'page_view', {
          page_location: location,
          page_referrer: referrer,
          page_title: title,
        });
      }
    }, 500);
  }, [pathname]);

  return null;
}

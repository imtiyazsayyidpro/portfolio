"use client";

import { useEffect } from "react";

/**
 * Loads Mixpanel in the browser (production only, when a token is set) and
 * exposes it on window.mixpanel so lib/analytics can send the same events
 * it sends to Google Analytics. Page views are tracked automatically,
 * including client-side navigation between pages.
 */
export function Mixpanel({ token }: { token: string }) {
  useEffect(() => {
    let cancelled = false;
    import("mixpanel-browser").then(({ default: mixpanel }) => {
      if (cancelled) return;
      mixpanel.init(token, {
        track_pageview: "url-with-path",
        persistence: "localStorage",
        autocapture: false,
      });
      (window as unknown as { mixpanel?: typeof mixpanel }).mixpanel = mixpanel;
    });
    return () => {
      cancelled = true;
    };
  }, [token]);

  return null;
}

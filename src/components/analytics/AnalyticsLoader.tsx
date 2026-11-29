"use client";

import { useEffect } from "react";
import { scheduleOnInteractionOrLoad } from "@/lib/hooks";

const GTM_ID = "GTM-5FFD5XBQ";
const GA4_ID = "G-MKXW098PHJ";

/**
 * Loads Google Tag Manager and Google Analytics 4 after first user interaction
 * or idle time post-load so initial paint/TBT stays clean while preserving
 * full conversion & session analytics for all visitors.
 */
export default function AnalyticsLoader() {
  useEffect(() => {
    const w = window as unknown as {
      __analyticsLoaded?: boolean;
      dataLayer?: unknown[];
      gtag?: (...args: unknown[]) => void;
    };

    if (w.__analyticsLoaded) return;

    w.dataLayer = w.dataLayer || [];
    if (typeof w.gtag !== "function") {
      w.gtag = function gtag(...args: unknown[]) {
        w.dataLayer!.push(args);
      };
    }

    return scheduleOnInteractionOrLoad(() => {
      if (w.__analyticsLoaded) return;
      w.__analyticsLoaded = true;

      // GTM
      w.dataLayer!.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const gtmScript = document.createElement("script");
      gtmScript.async = true;
      gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(gtmScript);

      // GA4
      const gaScript = document.createElement("script");
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
      document.head.appendChild(gaScript);

      w.gtag!("js", new Date());
      w.gtag!("config", GA4_ID, {
        page_path: window.location.pathname,
        send_page_view: true,
      });
    }, 11000);
  }, []);

  return null;
}

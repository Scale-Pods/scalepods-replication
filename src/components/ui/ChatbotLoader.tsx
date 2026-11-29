"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { scheduleOnInteractionOrLoad } from "@/lib/hooks";

/**
 * ChatbotLoader
 * ─────────────
 * Dynamically injects React (UMD), ReactDOM (UMD), and the ScalePods chatbot
 * embed script in strict sequential order. Each script waits for the previous
 * one to fully load before injecting the next, avoiding the race condition
 * that caused the chatbot to silently fail when using Next.js <Script>.
 */
interface ChatbotWindow extends Window {
  __SCALEPODS_LOADER_INIT__?: boolean;
  React?: unknown;
  ReactDOM?: unknown;
}

export default function ChatbotLoader() {
  const pathname = usePathname();
  const shouldHide =
    pathname?.startsWith("/ai-business-automation-webinar") ||
    pathname?.startsWith("/admin");

  useEffect(() => {
    if (shouldHide) return;
    const win = window as ChatbotWindow;
    if (win.__SCALEPODS_LOADER_INIT__) return;

    const loadScript = (src: string): Promise<boolean> => {
      return new Promise((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve(true);
          return;
        }
        const s = document.createElement("script");
        s.src = src;
        s.async = true;
        s.onload = () => resolve(true);
        s.onerror = () => {
          s.remove();
          resolve(false);
        };
        document.body.appendChild(s);
      });
    };

    const loadWithFallbacks = async (sources: string[]): Promise<boolean> => {
      for (const src of sources) {
        const ok = await loadScript(src);
        if (ok) return true;
      }
      return false;
    };

    let started = false;

    const startChatbotLoad = async () => {
      if (started || win.__SCALEPODS_LOADER_INIT__) return;
      started = true;
      win.__SCALEPODS_LOADER_INIT__ = true;

      try {
        if (!win.React) {
          const okReact = await loadWithFallbacks([
            "https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js",
            "https://unpkg.com/react@18.3.1/umd/react.production.min.js",
            "https://cdn.jsdelivr.net/npm/react@18/umd/react.production.min.js",
          ]);
          if (!okReact) return;
        }

        if (!win.ReactDOM) {
          const okDom = await loadWithFallbacks([
            "https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js",
            "https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js",
            "https://cdn.jsdelivr.net/npm/react-dom@18/umd/react-dom.production.min.js",
          ]);
          if (!okDom) return;
        }

        await loadScript("https://updated-chatbot-beta.vercel.app/embed.js");
      } catch {
        // Ignore offline/blocked external scripts
      }
    };

    return scheduleOnInteractionOrLoad(() => {
      void startChatbotLoad();
    }, 12000);
  }, [shouldHide]);

  if (shouldHide) {
    return null;
  }

  return <div id="scalepods-chat-root" />;
}

import { useState, useEffect, type RefObject } from 'react';

export function useMobile(breakpoint: number = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < breakpoint);
    };
    
    // Initial check
    checkMobile();
    
    // Add listener
    window.addEventListener('resize', checkMobile);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkMobile);
  }, [breakpoint]);

  return isMobile;
}

/**
 * Tracks whether a ref element is near/within the viewport so off-screen
 * animations and rAF loops do not burn main-thread CPU during initial load.
 */
export function useInView(ref: RefObject<Element | null>, rootMargin: string = '150px 0px') {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);

  return inView;
}

/**
 * Defers secondary/third-party work until the first genuine user interaction
 * or a post-load idle delay so initial LCP, FCP, and TBT stay unblocked.
 */
export function scheduleOnInteractionOrLoad(
  callback: () => void,
  delayAfterLoadMs: number = 11000
): () => void {
  if (typeof window === "undefined") return () => {};

  let done = false;
  let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
  let idleId: number | undefined;

  const events = ["pointerdown", "keydown", "scroll", "touchstart", "wheel"] as const;

  const runOnce = () => {
    if (done) return;
    done = true;
    cleanup();
    callback();
  };

  const scheduleAfterLoad = () => {
    fallbackTimer = setTimeout(() => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(runOnce, { timeout: 2000 });
      } else {
        runOnce();
      }
    }, delayAfterLoadMs);
  };

  const cleanup = () => {
    for (const evt of events) {
      window.removeEventListener(evt, runOnce);
    }
    window.removeEventListener("load", scheduleAfterLoad);
    if (fallbackTimer !== undefined) clearTimeout(fallbackTimer);
    if (idleId !== undefined && "cancelIdleCallback" in window) {
      window.cancelIdleCallback(idleId);
    }
  };

  for (const evt of events) {
    window.addEventListener(evt, runOnce, { once: true, passive: true });
  }

  if (document.readyState === "complete") {
    scheduleAfterLoad();
  } else {
    window.addEventListener("load", scheduleAfterLoad, { once: true });
  }

  return cleanup;
}

"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speedY: number;
  speedX: number;
  opacityDelta: number;
}

function createParticle(canvasWidth: number, canvasHeight: number): Particle {
  return {
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    size: 0.5 + Math.random() * 1.4,
    opacity: 0.08 + Math.random() * 0.22,
    speedY: -(0.2 + Math.random() * 0.45),
    speedX: (Math.random() - 0.5) * 0.2,
    opacityDelta: (Math.random() * 0.004) * (Math.random() < 0.5 ? 1 : -1),
  };
}

export default function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const isVisibleRef = useRef<boolean>(true);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stopped = false;
    let lastDraw = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.offsetWidth;
      canvas.height = parent.offsetHeight;

      const isSmall = window.innerWidth < 768;
      const cap = isSmall ? 18 : 65;
      const count = Math.floor((canvas.width * canvas.height) / (isSmall ? 26000 : 16000));
      particlesRef.current = Array.from({ length: Math.min(count, cap) }, () =>
        createParticle(canvas.width, canvas.height)
      );
    };

    const animate = (now: number) => {
      if (stopped || !isVisibleRef.current) {
        rafRef.current = 0;
        return;
      }

      // Throttle to ~30fps to reduce main-thread/GPU overhead
      if (now - lastDraw >= 33) {
        lastDraw = now;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const color = resolvedTheme === "dark" ? "255, 255, 255" : "0, 128, 255";

        particlesRef.current.forEach((p) => {
          p.y += p.speedY;
          p.x += p.speedX;
          p.opacity += p.opacityDelta;
          if (p.opacity >= 0.32 || p.opacity <= 0.05) p.opacityDelta *= -1;
          if (p.y < -4) {
            p.y = canvas.height + 2;
            p.x = Math.random() * canvas.width;
          }
          if (p.x < -4) p.x = canvas.width + 2;
          if (p.x > canvas.width + 4) p.x = -2;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${color}, ${p.opacity})`;
          ctx.fill();
        });
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    // Delay canvas resize/animation past initial FCP & LCP (~1.5s) so it never
    // triggers forced reflow or PaintTiming invalidation during initial load.
    let visibilityObserver: IntersectionObserver | null = null;
    let sized = false;
    const startDelay = setTimeout(() => {
      if (stopped) return;

      visibilityObserver = new IntersectionObserver(
        ([entry]) => {
          isVisibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            if (!sized) {
              sized = true;
              resize();
              window.addEventListener("resize", resize);
            }
            if (rafRef.current === 0) {
              rafRef.current = requestAnimationFrame(animate);
            }
          }
        },
        { rootMargin: "150px 0px", threshold: 0 }
      );
      visibilityObserver.observe(canvas);
    }, 1500);

    return () => {
      stopped = true;
      clearTimeout(startDelay);
      window.removeEventListener("resize", resize);
      if (visibilityObserver) visibilityObserver.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );
}

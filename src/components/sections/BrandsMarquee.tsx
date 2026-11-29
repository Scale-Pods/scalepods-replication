"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMobile } from "@/lib/hooks";

const brands = [
  { src: "/brands/BECO.avif", alt: "BECO", type: "transparent", scale: 0.9, w: 280, h: 104 },
  { src: "/brands/gammacode.webp", alt: "Gammacode", type: "transparent", scale: 0.9, w: 256, h: 47 },
  { src: "/brands/krafty-logo-white.webp", alt: "Krafty", type: "transparent-white", scale: 0.9, w: 348, h: 104 },
  { src: "/brands/hobbyfi_logo.webp", alt: "HobbyFi", type: "transparent", scale: 1.35, w: 140, h: 140 },
  { src: "/brands/Break-the-code.webp", alt: "Break The Code", type: "transparent", scale: 1.35, w: 135, h: 120 },
  { src: "/brands/passsionfruit.avif", alt: "Passionfruit", type: "transparent", scale: 1.0, w: 508, h: 106 },
  { src: "/brands/propertygeld.webp", alt: "PropertyGeld", type: "transparent", scale: 0.95, w: 276, h: 104 },
  { src: "/brands/zv_steels_logo.webp", alt: "ZV Steels", type: "transparent", scale: 0.8, w: 147, h: 96 },
  { src: "/brands/lotus-manor.webp", alt: "Lotus Manor", type: "transparent", scale: 1.25, w: 468, h: 140 },
  { src: "/brands/lootah-group.webp", alt: "Lootah Group of Companies", type: "transparent", scale: 1.1, w: 140, h: 120 },
  { src: "/brands/suphalmedia.webp", alt: "Suphal Media", type: "transparent", scale: 1.0, w: 227, h: 112 },
  { src: "/brands/victory-energy-logo.webp", alt: "Victory Energy", type: "victory-energy", scale: 1.25, w: 404, h: 136 },
  { src: "/brands/eequals_logo.webp", alt: "eEquals", type: "transparent", scale: 1.4, w: 337, h: 82 },
  { src: "/brands/aspen-real-estate.webp", alt: "Aspen Real Estate", type: "transparent", scale: 2.2, w: 140, h: 140 },
  { src: "/brands/naples-homes.webp", alt: "Naples Homes", type: "transparent", scale: 1.6, w: 140, h: 140 },
  { src: "/brands/bennett-realty-solutions.webp", alt: "Bennett Realty Solutions", type: "transparent", scale: 2.0, w: 140, h: 140 },
  { src: "/brands/guileo-ai.webp", alt: "Guileo AI", type: "transparent", scale: 1.35, w: 140, h: 140 },
];

const getLogoFilter = (brand: (typeof brands)[number], resolvedTheme: string, isHovered: boolean) => {
  const isDark = resolvedTheme === "dark";

  if (brand.type === "victory-energy") {
    if (isDark) {
      return isHovered
        ? "invert(1) hue-rotate(180deg) drop-shadow(0 0 10px rgba(177, 217, 151, 0.45))"
        : "invert(1) hue-rotate(180deg) grayscale(1) opacity(0.65)";
    }
    return isHovered
      ? "drop-shadow(0 0 10px rgba(0, 0, 0, 0.15))"
      : "grayscale(1) opacity(0.65)";
  }

  if (isHovered) {
    if (brand.type === "transparent-white" && !isDark) {
      return "brightness(0)";
    }
    return "none";
  }

  if (brand.type === "transparent-white") {
    return isDark ? "none" : "brightness(0)";
  }

  return isDark ? "brightness(0) invert(1)" : "brightness(0)";
};

export function BrandsMarquee() {
  const isMobile = useMobile(1023);
  const { resolvedTheme } = useTheme();
  const [isPaused, setIsPaused] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let io: IntersectionObserver | null = null;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;
    let started = false;

    const enableWhenVisible = () => {
      if (started) return;
      started = true;
      cleanupListeners();

      const el = wrapperRef.current;
      if (!el) return;
      io = new IntersectionObserver(
        ([entry]) => setCanAnimate(entry.isIntersecting),
        { rootMargin: "200px 0px" }
      );
      io.observe(el);
    };

    const cleanupListeners = () => {
      window.removeEventListener("scroll", enableWhenVisible);
      window.removeEventListener("pointerdown", enableWhenVisible);
      window.removeEventListener("keydown", enableWhenVisible);
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };

    if (window.scrollY > 40) {
      enableWhenVisible();
    } else {
      window.addEventListener("scroll", enableWhenVisible, { once: true, passive: true });
      window.addEventListener("pointerdown", enableWhenVisible, { once: true, passive: true });
      window.addEventListener("keydown", enableWhenVisible, { once: true, passive: true });
      fallbackTimer = setTimeout(enableWhenVisible, 6000);
    }

    return () => {
      cleanupListeners();
      if (io) io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (isPaused && isMobile) {
      const timer = setTimeout(() => {
        setIsPaused(false);
        setHoveredIndex(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isPaused, isMobile]);

  const activeBrands = [...brands, ...brands];

  return (
    <div
      ref={wrapperRef}
      data-scroll-observed="1"
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        marginTop: isMobile ? "20px" : "40px",
        padding: isMobile ? "20px 0" : "40px 0",
        zIndex: 10,
        maskImage: isMobile ? "none" : "linear-gradient(to right, transparent, var(--color-bg-page) 15%, var(--color-bg-page) 85%, transparent)",
        WebkitMaskImage: isMobile ? "none" : "linear-gradient(to right, transparent, var(--color-bg-page) 15%, var(--color-bg-page) 85%, transparent)",
        opacity: 1,
        transform: "none",
      }}
    >
      <div className="marquee-wrapper-v4">
        <div className={`marquee-track-v4 ${canAnimate ? "marquee-animate" : ""} ${isPaused ? "paused-v3" : ""}`}>
          {activeBrands.map((brand, i) => {
            const isHovered = hoveredIndex === i;
            const isAnyHovered = hoveredIndex !== null;
            const logoFilter = getLogoFilter(brand, resolvedTheme || "dark", isHovered);
            const baseHeight = isMobile ? 32 : 54;

            return (
              <div
                key={`${brand.alt}-${i}`}
                onMouseEnter={() => {
                  if (!isMobile) {
                    setHoveredIndex(i);
                    setIsPaused(true);
                  }
                }}
                onMouseLeave={() => {
                  if (!isMobile) {
                    setHoveredIndex(null);
                    setIsPaused(false);
                  }
                }}
                style={{
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minWidth: isMobile ? "96px" : "140px",
                  height: `${baseHeight}px`,
                  transition: "transform 0.3s ease, opacity 0.3s ease",
                  transform: isHovered ? "scale(1.08)" : "scale(1)",
                  opacity: isHovered ? 1 : isAnyHovered ? 0.35 : 0.7,
                  cursor: "pointer",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={brand.src}
                  alt={brand.alt}
                  width={brand.w}
                  height={brand.h}
                  loading="lazy"
                  decoding="async"
                  style={{
                    height: `${Math.round(baseHeight * (brand.scale || 1))}px`,
                    width: "auto",
                    objectFit: "contain",
                    pointerEvents: "none",
                    userSelect: "none",
                    background: "transparent",
                    filter: logoFilter,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
export default BrandsMarquee;

"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMobile } from "@/lib/hooks";

const brands = [
  { src: "/brands/BECO.avif", alt: "BECO", type: "transparent", scale: 0.9 },
  { src: "/brands/gammacode.webp", alt: "Gammacode", type: "transparent", scale: 0.9 },
  { src: "/brands/krafty-logo-white.webp", alt: "Krafty", type: "transparent-white", scale: 0.9 },
  { src: "/brands/hobbyfi_logo.webp", alt: "HobbyFi", type: "transparent", scale: 1.35 },
  { src: "/brands/Break-the-code.webp", alt: "Break The Code", type: "transparent", scale: 1.35 },
  { src: "/brands/passsionfruit.avif", alt: "Passionfruit", type: "transparent", scale: 1.0 },
  { src: "/brands/propertygeld.webp", alt: "PropertyGeld", type: "transparent", scale: 0.95 },
  { src: "/brands/zv_steels_logo.webp", alt: "ZV Steels", type: "transparent", scale: 0.8 },
  { src: "/brands/lotus-manor.webp", alt: "Lotus Manor", type: "transparent", scale: 1.25 },
  { src: "/brands/lootah-group.webp", alt: "Lootah Group of Companies", type: "transparent", scale: 1.1 },
  { src: "/brands/suphalmedia.avif", alt: "Suphal Media", type: "transparent", scale: 1.0 },
  { src: "/new logos/VE-Logo-Color.svg", alt: "Victory Energy", type: "victory-energy", scale: 1.25 },
  { src: "/brands/eequals_logo.webp", alt: "eEquals", type: "transparent", scale: 1.4 },
  { src: "/brands/aspen-real-estate.webp", alt: "Aspen Real Estate", type: "transparent", scale: 2.2 },
  { src: "/brands/naples-homes.webp", alt: "Naples Homes", type: "transparent", scale: 1.6 },
  { src: "/brands/bennett-realty-solutions.webp", alt: "Bennett Realty Solutions", type: "transparent", scale: 2.0 },
  { src: "/brands/guileo-ai.webp", alt: "Guileo AI", type: "transparent", scale: 1.35 },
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
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
      <style>{`
        .marquee-wrapper-v4 {
          width: 100%;
          overflow: hidden;
          position: relative;
        }
        .marquee-track-v4 {
          display: flex;
          align-items: center;
          width: max-content;
          gap: 56px;
          animation: marquee-v4 28s linear infinite;
          will-change: transform;
          backface-visibility: hidden;
        }
        @media (max-width: 767px) {
          .marquee-track-v4 {
            gap: 36px;
            animation-duration: 22s;
          }
        }
        .paused-v3 {
          animation-play-state: paused !important;
        }
        @keyframes marquee-v4 {
          from { transform: translate3d(0,0,0); }
          to { transform: translate3d(-50%,0,0); }
        }
      `}</style>

      <div className="marquee-wrapper-v4">
        <div className={`marquee-track-v4 ${isPaused ? "paused-v3" : ""}`}>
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

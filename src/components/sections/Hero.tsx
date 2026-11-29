"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import ParticlesBackground from "@/components/ui/ParticlesBackground";
import Link from "next/link";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function Hero() {
  const { resolvedTheme } = useTheme();
  const [desktopVideoSrc, setDesktopVideoSrc] = useState<string | null>(null);

  // Attach desktop background video only on viewports >= 768px after initial paint/idle
  // so mobile never downloads the video and desktop LCP paints immediately from poster.
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth < 768) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const attachVideo = () => setDesktopVideoSrc("/background.mp4");
    const t = setTimeout(() => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(attachVideo, { timeout: 1500 });
      } else {
        attachVideo();
      }
    }, 300);

    return () => clearTimeout(t);
  }, []);

  const isDark = resolvedTheme === "dark";

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--color-bg-page)" }}
    >
      {/* ── MOBILE BACKGROUND POSTER (CSS-gated, zero CLS, zero video download) ── */}
      <div
        className="md:hidden absolute inset-0 w-full h-full z-0"
        style={{
          backgroundImage: "url('/background-poster.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: isDark
            ? "saturate(0.8) brightness(0.55) contrast(1.05) hue-rotate(-8deg)"
            : "saturate(0.35) brightness(1.08) contrast(0.88) hue-rotate(-12deg)",
        }}
      />

      {/* ── MOBILE OVERLAY (alpha gradient without heavy full-screen backdrop blur) ── */}
      <div
        className="md:hidden mobile-video-overlay absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: isDark
            ? "linear-gradient(180deg, rgba(4, 8, 18, 0.84) 0%, rgba(4, 8, 18, 0.76) 35%, rgba(4, 8, 18, 0.8) 70%, rgba(4, 8, 18, 0.88) 100%)"
            : "linear-gradient(180deg, rgba(245, 247, 250, 0.68) 0%, rgba(236, 239, 243, 0.58) 100%)",
        }}
      />

      {/* ── DESKTOP BACKGROUND POSTER + DEFERRED VIDEO (hidden on mobile) ── */}
      <div className="hidden md:block absolute inset-0 w-full h-full z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster="/background-poster.webp"
          className="absolute inset-0 w-full h-full object-cover hero-video"
          style={{
            objectPosition: "center",
            filter: isDark
              ? "hue-rotate(200deg) saturate(0.25) brightness(0.35)"
              : "grayscale(1) contrast(1.1) brightness(1.2) opacity(0.6)",
            opacity: isDark ? 0.35 : 0.22,
            transition: "filter 0.4s ease, opacity 0.4s ease",
            pointerEvents: "none",
          }}
        >
          {desktopVideoSrc && <source src={desktopVideoSrc} type="video/mp4" />}
        </video>
      </div>

      {/* ── PARTICLES (throttled & deferred post-paint) ── */}
      <div style={{ opacity: isDark ? 1 : 0.3, transition: "opacity 0.6s ease", position: "relative", zIndex: 1 }}>
        <ParticlesBackground />
      </div>

      {/* Gradient overlay — DESKTOP ONLY */}
      <div
        className="hidden md:block absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: isDark
            ? "linear-gradient(to bottom, rgba(4,7,13,0.82) 0%, transparent 20%, transparent 68%, rgba(4,7,13,0.96) 100%)"
            : "linear-gradient(to bottom, rgba(255,255,255,0.72) 0%, rgba(250,250,250,0.45) 30%, rgba(250,250,250,0.45) 70%, rgba(255,255,255,0.72) 100%)",
        }}
      />

      {/* ── CONTENT (immediately visible on SSR for fast FCP/LCP) ── */}
      <div
        className="relative z-[3] flex flex-col items-center text-center px-4 sm:px-6 max-w-5xl mx-auto w-full pt-[96px] pb-[64px] md:pt-[160px] md:pb-[80px]"
      >
        {/* App Icon Box */}
        <div className="mb-6">
          <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <div
              className="w-[150px] h-[150px] md:w-[190px] md:h-[190px]"
              style={{
                position: "absolute",
                borderRadius: "50%",
                background: isDark
                  ? "radial-gradient(circle at center, rgba(109, 182, 255, 0.38) 0%, transparent 70%)"
                  : "transparent",
                pointerEvents: "none",
              }}
            />

            <div
              className="w-[90px] h-[90px] md:w-[100px] md:h-[100px] rounded-[18px] md:rounded-[22px] p-[12px] md:p-[14px]"
              style={{
                position: "relative",
                background: isDark ? "var(--color-bg-card)" : "rgba(255,255,255,0.95)",
                border: isDark ? "1px solid var(--color-border)" : "1px solid rgba(15,23,42,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: isDark
                  ? "0 0 28px -5px rgba(109, 182, 255, 0.65)"
                  : "0 12px 40px rgba(15,23,42,0.12)",
                zIndex: 1,
              }}
            >
              <Image
                src="/scalepods-logo.webp"
                alt="ScalePods"
                width={70}
                height={70}
                sizes="(max-width: 767px) 62px, 70px"
                className="w-[62px] md:w-[70px] h-auto object-contain"
                style={{
                  filter: isDark ? "invert(1)" : "none",
                  transition: "filter 0.3s ease",
                }}
                priority
              />
            </div>
          </div>
        </div>

        {/* Badges — Claude & OpenAI Partner Network */}
        <div style={{ marginBottom: "14px" }}>
          <style>{`
            .hero-badges-row {
              display: flex;
              align-items: center;
              justify-content: center;
              flex-wrap: wrap;
              gap: 10px;
              width: 100%;
              max-width: 100%;
            }

            .claude-hero-badge,
            .official-hero-badge,
            .openai-hero-badge {
              display: inline-flex;
              align-items: center;
              gap: 8px;
              padding: 6px 14px;
              border-radius: 99px;
              font-family: var(--font-inter), Inter, sans-serif;
              font-size: 12px;
              font-weight: 600;
              letter-spacing: 0.18em;
              text-transform: uppercase;
              text-decoration: none;
              color: var(--color-text-muted);
              background: rgba(255, 255, 255, 0.04);
              border: 1px solid rgba(255, 255, 255, 0.08);
              transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
              cursor: pointer;
            }

            @media (min-width: 768px) {
              .claude-hero-badge,
              .official-hero-badge,
              .openai-hero-badge {
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
              }
            }

            [data-theme="light"] .claude-hero-badge,
            [data-theme="light"] .official-hero-badge,
            [data-theme="light"] .openai-hero-badge {
              background: rgba(15, 23, 42, 0.03);
              border: 1px solid rgba(15, 23, 42, 0.06);
            }

            .claude-hero-badge:hover {
              transform: scale(1.04);
              background: rgba(255, 255, 255, 0.06);
              border-color: rgba(217, 119, 87, 0.35);
            }

            .official-hero-badge:hover {
              transform: scale(1.04);
              background: rgba(255, 255, 255, 0.06);
              border-color: rgba(109, 182, 255, 0.35);
            }

            .openai-hero-badge:hover {
              transform: scale(1.04);
              background: rgba(255, 255, 255, 0.06);
              border-color: rgba(16, 163, 127, 0.35);
            }

            .claude-badge-bloom-icon-container,
            .openai-badge-bloom-icon-container {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              width: 18px;
              height: 18px;
              flex-shrink: 0;
            }

            .claude-badge-bloom-svg {
              width: 100%;
              height: 100%;
              overflow: visible;
              transform-origin: center;
              animation: badge-pulse 3.5s ease-in-out infinite;
              fill: #D97757;
            }

            .openai-badge-bloom-svg {
              width: 100%;
              height: 100%;
              overflow: visible;
              transform-origin: center;
              animation: badge-pulse 3.5s ease-in-out infinite;
              fill: #10A37F;
            }

            @keyframes badge-pulse {
              0%, 100% { transform: scale(0.88); opacity: 0.85; }
              40%, 70% { transform: scale(1.05); opacity: 1; }
            }

            @media (max-width: 768px) and (min-width: 641px) {
              .hero-badges-row { gap: 6px; padding: 0 8px; }
              .claude-hero-badge, .official-hero-badge, .openai-hero-badge {
                font-size: 10px;
                letter-spacing: 0.1em;
                padding: 5px 10px;
              }
              .claude-badge-bloom-icon-container, .openai-badge-bloom-icon-container {
                width: 14px;
                height: 14px;
              }
            }

            @media (max-width: 640px) {
              .hero-badges-row {
                flex-direction: row;
                flex-wrap: wrap;
                justify-content: center;
                align-items: center;
                gap: 6px;
                padding: 0 4px;
                width: 100%;
              }
              .claude-hero-badge, .official-hero-badge, .openai-hero-badge {
                font-size: clamp(8px, 2.2vw, 9.5px);
                letter-spacing: 0.05em;
                padding: 4.5px 8.5px;
                gap: 4px;
                white-space: nowrap;
                flex-shrink: 0;
              }
              .claude-badge-bloom-icon-container, .openai-badge-bloom-icon-container {
                width: 11px;
                height: 11px;
              }
            }
          `}</style>

          <div className="hero-badges-row">
            <Link href="#claude-partnership" scroll={true} className="claude-hero-badge">
              <span className="claude-badge-bloom-icon-container">
                <svg viewBox="0 0 24 24" className="claude-badge-bloom-svg" aria-hidden="true">
                  <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" />
                </svg>
              </span>
              <span>Claude Partner Network</span>
            </Link>

            <Link href="#claude-partnership" scroll={true} className="official-hero-badge">
              <span>Official Services Partners</span>
            </Link>

            <Link href="#openai-partnership" scroll={true} className="openai-hero-badge">
              <span className="openai-badge-bloom-icon-container">
                <svg viewBox="0 0 24 24" className="openai-badge-bloom-svg" fill="currentColor" aria-hidden="true">
                  <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1683a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4947zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1683a.0757.0757 0 0 1-.071 0l-4.8303-2.7866A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1635a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
                </svg>
              </span>
              <span>OpenAI Partner Network</span>
            </Link>
          </div>
        </div>

        {/* H1 — Immediately visible on SSR for optimal Mobile & Desktop LCP */}
        <h1
          className="text-[clamp(30px,8.2vw,38px)] md:text-[clamp(44px,6.2vw,72px)]"
          style={{
            fontFamily: "var(--font-inter), Inter, sans-serif",
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: "-0.028em",
            marginBottom: "18px",
            maxWidth: "980px",
            backgroundImage: isDark
              ? "linear-gradient(90deg, #7f90a6 0%, #FFFFFF 50%, #7f90a6 100%)"
              : "linear-gradient(90deg, #0f172a 0%, #1e293b 40%, #0f172a 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Automate the Busywork.
          <br />
          Unlock Growth.
        </h1>

        {/* Subtext */}
        <p
          className="hero-subtext text-[14px] md:text-[15px]"
          style={{
            fontFamily: "var(--font-inter), Inter, sans-serif",
            fontWeight: 400,
            lineHeight: 1.6,
            maxWidth: "720px",
            marginBottom: "28px",
            whiteSpace: "normal",
            color: isDark ? undefined : "#475569",
            backgroundImage: isDark
              ? "linear-gradient(90deg, #7f90a6 0%, #FFFFFF 50%, #7f90a6 100%)"
              : undefined,
            WebkitBackgroundClip: isDark ? "text" : undefined,
            WebkitTextFillColor: isDark ? "transparent" : undefined,
            backgroundClip: isDark ? "text" : undefined,
          }}
        >
          We build AI-powered workflow automation solutions that automate repetitive work, reduce operational overhead, and help lean teams scale without unnecessary complexity.
        </p>

        {/* CTA Button */}
        <div style={{ position: "relative", marginBottom: "24px", display: "inline-block" }}>
          <HeroButton href="/contact" isDark={isDark}>
            Book A Free Call
            <ArrowUpRight style={{ width: "15px", height: "15px", marginLeft: "4px" }} />
          </HeroButton>
        </div>

        {/* Social Icons */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "32px", marginBottom: "30px", color: "var(--color-blue-bright)" }}>
          <a
            href="https://www.linkedin.com/company/scalepods-co"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ScalePods LinkedIn"
            style={{ display: "flex", alignItems: "center", color: "inherit", opacity: 0.8, transition: "opacity 0.2s" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
          </a>
          <span style={{ opacity: 0.15, fontSize: "20px", color: "var(--color-text-body)", whiteSpace: "pre" }}>|       |</span>
          <a
            href="https://www.instagram.com/scalepods.co/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ScalePods Instagram"
            style={{ display: "flex", alignItems: "center", color: "inherit", opacity: 0.8, transition: "opacity 0.2s" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
          </a>
        </div>

        {/* Subtle scroll cue */}
        <Link href="#data-analysis" aria-label="Scroll to data analysis section" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", color: "var(--color-text-muted)" }}>
          <ArrowDown style={{ width: "18px", height: "18px" }} />
        </Link>
      </div>

      {/* Breathing floor glow — dark mode desktop only */}
      {isDark && (
        <div
          className="hidden md:block glow-ambient"
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "80vw",
            height: "260px",
            background: "radial-gradient(ellipse at bottom, rgba(109,182,255,0.18) 0%, rgba(109,182,255,0.08) 35%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
      )}

      {/* Thin light seam at bottom — dark mode only */}
      {isDark && (
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "1.5px",
          background: "linear-gradient(90deg, transparent 5%, var(--color-green) 50%, transparent 95%)",
          boxShadow: "0 -20px 60px 0px rgba(109,182,255,0.12), 0 -4px 20px 0px rgba(255,255,255,0.08)",
          zIndex: 1, pointerEvents: "none",
          opacity: 0.4
        }} />
      )}
    </section>
  );
}

function HeroButton({ href, isDark, children }: { href: string; isDark: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} style={{ textDecoration: "none", display: "inline-block" }}>
      <div style={{ position: "relative" }}>
        <div
          style={{
            position: "absolute",
            inset: "-6px",
            background: isDark ? "rgba(177, 217, 151, 0.16)" : "rgba(177, 217, 151, 0.12)",
            filter: "blur(10px)",
            borderRadius: "16px",
            zIndex: 0,
            pointerEvents: "none"
          }}
        />

        <div
          style={{
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            fontFamily: "var(--font-inter), Inter, sans-serif",
            fontSize: "15px",
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: isDark ? "#B1D997" : "#0f172a",
            background: isDark
              ? "linear-gradient(135deg, #050816 0%, #0b1020 100%)"
              : "linear-gradient(135deg, #B1D997 0%, #C5E4B2 50%, #D8EFCC 100%)",
            border: isDark
              ? "1px solid rgba(177, 217, 151, 0.4)"
              : "1px solid rgba(177, 217, 151, 0.3)",
            borderRadius: "12px",
            padding: "16px 36px",
            cursor: "pointer",
            boxShadow: isDark
              ? "0 8px 24px -4px rgba(0, 0, 0, 0.6), 0 0 15px rgba(177, 217, 151, 0.15)"
              : "0 10px 20px -5px rgba(177, 217, 151, 0.25), inset 0 1px 0 rgba(255,255,255,0.4)",
            zIndex: 1,
            transition: "transform 0.25s ease, box-shadow 0.25s ease",
          }}
        >
          <span style={{ position: "relative", zIndex: 3, display: "flex", alignItems: "center", gap: "8px" }}>
            {children}
          </span>
        </div>
      </div>
    </Link>
  );
}

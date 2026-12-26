"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowDown, Volume2, VolumeX, RotateCcw } from "lucide-react";
import ParticlesBackground from "@/components/ui/ParticlesBackground";
import Link from "next/link";
import { useTheme } from "@/components/providers/ThemeProvider";

export default function Hero() {
  const { resolvedTheme } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasUnmutedOnceRef = useRef(false);
  const isMutedRef = useRef(true);
  const [videoAttached, setVideoAttached] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  // Detect mobile vs desktop viewport and attach the matching WebM (VP9+Opus) + faststart MP4 (H.264+AAC)
  // right after first paint so neither viewport downloads the other's video asset.
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);

    const handleChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handleChange);

    let raf: number | undefined;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(() => setVideoAttached(true));
    }

    return () => {
      mq.removeEventListener("change", handleChange);
      if (raf !== undefined) cancelAnimationFrame(raf);
    };
  }, []);

  // Load and start playback whenever sources attach or viewport crosses the mobile/desktop breakpoint
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoAttached || isMobile === null) return;
    video.load();
    video.muted = isMutedRef.current;
    void video.play().catch(() => {});
  }, [videoAttached, isMobile]);

  // Imperatively sync muted state (React JSX muted prop alone can desync DOM state)
  useEffect(() => {
    isMutedRef.current = isMuted;
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Pause and mute when scrolled past hero; resume muted loop when scrolling back
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!video || !videoAttached) return;
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
          video.muted = true;
          setIsMuted(true);
        }
      },
      { threshold: 0.2 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [videoAttached]);

  const handleToggleSound = () => {
    const nextMuted = !isMuted;
    if (!videoAttached) {
      hasUnmutedOnceRef.current = true;
      setIsMobile(window.innerWidth < 768);
      setVideoAttached(true);
      setIsMuted(false);
      if (videoRef.current) {
        videoRef.current.muted = false;
      }
      return;
    }

    const video = videoRef.current;
    if (video) {
      if (!nextMuted && !hasUnmutedOnceRef.current) {
        hasUnmutedOnceRef.current = true;
        video.currentTime = 0;
      }
      video.muted = nextMuted;
      if (!nextMuted) {
        void video.play().catch(() => {
          video.muted = true;
          setIsMuted(true);
          void video.play().catch(() => {});
        });
      }
    }
    setIsMuted(nextMuted);
  };

  const handleRestartVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.muted = false;
    setIsMuted(false);
    void video.play().catch(() => {
      video.muted = true;
      setIsMuted(true);
      void video.play().catch(() => {});
    });
  };

  const isDark = resolvedTheme === "dark";
  const posterSrc = isMobile ? "/videos/hero-mobile-poster.webp" : "/videos/hero-updated-poster.webp";
  const webmSrc = isMobile ? "/videos/hero-mobile.webm" : "/videos/hero-updated.webm";
  const mp4Src = isMobile ? "/videos/hero-mobile.mp4" : "/videos/hero-updated.mp4";
  const sourceKey = isMobile ? "mobile" : "desktop";

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--color-bg-page)" }}
    >
      {/* ── INSTANT FALLBACK BACKDROP (pure CSS gradient shown before poster/video loads) ── */}
      {!videoAttached && (
        <div
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
          style={{
            background: isDark
              ? "radial-gradient(ellipse 85% 60% at 50% 35%, rgba(16, 40, 78, 0.55) 0%, rgba(4, 7, 13, 0.96) 72%, #04070D 100%)"
              : "radial-gradient(ellipse 85% 60% at 50% 35%, rgba(219, 234, 254, 0.55) 0%, rgba(248, 250, 247, 0.96) 72%, #F8FAF7 100%)",
          }}
        />
      )}

      {/* ── BACKGROUND STREAMING VIDEO (breakpoint-matched WebM VP9+Opus first, H.264+AAC faststart MP4 fallback) ── */}
      <div className="block absolute inset-0 w-full h-full z-0 pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload={videoAttached ? "metadata" : "none"}
          poster={isMobile === null ? undefined : posterSrc}
          onCanPlay={() => {
            const video = videoRef.current;
            if (video && !isMuted && video.paused) {
              video.muted = false;
              void video.play().catch(() => {});
            }
          }}
          className="absolute inset-0 w-full h-full object-cover hero-video"
          style={{
            objectPosition: "center",
            filter: isDark
              ? isMuted
                ? "brightness(0.82) contrast(1.06)"
                : "brightness(0.95) contrast(1.05)"
              : "grayscale(0.2) contrast(1.05) brightness(1.1)",
            opacity: isDark ? (isMuted ? 0.62 : 0.88) : 0.25,
            transition: "filter 0.4s ease, opacity 0.4s ease",
            pointerEvents: "none",
          }}
        >
          {videoAttached && isMobile !== null && (
            <>
              <source key={`${sourceKey}-webm`} src={webmSrc} type="video/webm" />
              <source key={`${sourceKey}-mp4`} src={mp4Src} type="video/mp4" />
            </>
          )}
        </video>
      </div>

      {/* ── PARTICLES (throttled & deferred post-paint) ── */}
      <div style={{ opacity: isDark ? 1 : 0.3, transition: "opacity 0.6s ease", position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1 }}>
        <ParticlesBackground />
      </div>

      {/* Gradient readability scrim */}
      <div
        className="block absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: isDark
            ? isMuted
              ? "radial-gradient(ellipse 68% 58% at 50% 48%, rgba(4,7,13,0.62) 0%, rgba(4,7,13,0.34) 68%, rgba(4,7,13,0.88) 100%)"
              : "linear-gradient(to bottom, rgba(4,7,13,0.55) 0%, rgba(4,7,13,0.22) 25%, rgba(4,7,13,0.22) 72%, rgba(4,7,13,0.85) 100%)"
            : "linear-gradient(to bottom, rgba(255,255,255,0.78) 0%, rgba(250,250,250,0.58) 30%, rgba(250,250,250,0.58) 70%, rgba(255,255,255,0.78) 100%)",
          transition: "background 0.4s ease",
        }}
      />

      {/* ── CONTENT (immediately visible on SSR for fast FCP/LCP) ── */}
      <div className="hero-content-wrap">
        {/* App Icon Box */}
        <div className="hero-icon-outer">
          <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <div
              className="hero-icon-glow"
              style={{
                background: isDark
                  ? "radial-gradient(circle at center, rgba(109, 182, 255, 0.38) 0%, transparent 70%)"
                  : "transparent",
              }}
            />

            <div
              className="hero-icon-box"
              style={{
                background: isDark ? "var(--color-bg-card)" : "rgba(255,255,255,0.95)",
                border: isDark ? "1px solid var(--color-border)" : "1px solid rgba(15,23,42,0.08)",
                boxShadow: isDark
                  ? "0 0 28px -5px rgba(109, 182, 255, 0.65)"
                  : "0 12px 40px rgba(15,23,42,0.12)",
              }}
            >
              <Image
                src="/scalepods-hero-logo.webp"
                alt="ScalePods"
                width={70}
                height={70}
                sizes="(max-width: 767px) 62px, 70px"
                className="hero-icon-img"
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

        {/* H1 — Painted foreground fill so Chromium records immediate SSR Text LCP */}
        <h1
          className="text-[clamp(30px,8.2vw,38px)] md:text-[clamp(44px,6.2vw,72px)]"
          style={{
            fontFamily: "var(--font-inter), Inter, sans-serif",
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: "-0.028em",
            marginBottom: "18px",
            maxWidth: "980px",
            color: isDark ? "#E8EEF5" : "#0F172A",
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
            color: isDark ? "#CBD5E1" : "#475569",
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

      {/* ── HERO AUDIO CONTROLS (unmutes & restarts from 0:00 on first click) ── */}
      <div
        style={{
          position: "absolute",
          left: "24px",
          bottom: "78px",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={isMuted ? "Turn hero video sound on" : "Mute hero video sound"}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 14px",
            borderRadius: "9999px",
            fontFamily: "var(--font-inter), Inter, sans-serif",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.02em",
            cursor: "pointer",
            color: isMuted
              ? isDark ? "#CBD5E1" : "#1E293B"
              : isDark ? "#B1D997" : "#0F172A",
            background: isDark ? "rgba(8, 10, 14, 0.72)" : "rgba(255, 255, 255, 0.85)",
            border: isMuted
              ? isDark ? "1px solid rgba(255, 255, 255, 0.14)" : "1px solid rgba(15, 23, 42, 0.12)"
              : isDark ? "1px solid rgba(177, 217, 151, 0.45)" : "1px solid rgba(15, 23, 42, 0.25)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            boxShadow: "0 4px 16px rgba(0, 0, 0, 0.25)",
            transition: "opacity 0.2s ease, border-color 0.2s ease, color 0.2s ease",
          }}
        >
          {isMuted ? (
            <>
              <VolumeX style={{ width: "14px", height: "14px" }} />
              <span>Sound On</span>
            </>
          ) : (
            <>
              <Volume2 style={{ width: "14px", height: "14px" }} />
              <span>Mute</span>
            </>
          )}
        </button>

        {!isMuted && videoAttached && (
          <button
            type="button"
            onClick={handleRestartVideo}
            aria-label="Restart hero video from beginning"
            title="Restart from 0:00"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "34px",
              height: "34px",
              borderRadius: "9999px",
              cursor: "pointer",
              color: isDark ? "#CBD5E1" : "#1E293B",
              background: isDark ? "rgba(8, 10, 14, 0.72)" : "rgba(255, 255, 255, 0.85)",
              border: isDark ? "1px solid rgba(255, 255, 255, 0.14)" : "1px solid rgba(15, 23, 42, 0.12)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              boxShadow: "0 4px 16px rgba(0, 0, 0, 0.25)",
            }}
          >
            <RotateCcw style={{ width: "14px", height: "14px" }} />
          </button>
        )}
      </div>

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

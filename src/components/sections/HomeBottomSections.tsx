"use client";

import { useState, useEffect, useRef, memo } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, TrendingUp, Database, Heart, HelpCircle,
  ChevronLeft, ChevronRight, Sparkles, ChevronUp, ChevronDown, Users, MessageCircle
} from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMobile, useInView } from "@/lib/hooks";
import ParticlesBackground from "@/components/ui/ParticlesBackground";
import { C, F, fup, H2, Sub, GlowingButton, SectionGlow, Section } from "./SectionShared";

const TestimonialCarousel = dynamic(
  () => import("@/components/ui/TestimonialCarousel"),
  { ssr: false }
);

// ═══════════════════════════════════════════════════════════════════════════════
// CASE STUDIES (OUR CLIENTS) - CINEMATIC REDESIGN
// ═══════════════════════════════════════════════════════════════════════════════

const caseStudiesData = [
  {
    id: 1,
    category: "REAL ESTATE OUTBOUND",
    title: "Lotus Manor Dubai",
    href: "/resources/case-studies/lotus-manor-real-estate-sales-automation-dubai",
    description: "Lotus Manor automated multichannel outbound follow-ups across 1,000+ prospects in Dubai's real estate market, achieving a 21% response rate and eliminating manual lead chasing.",
    metrics: [
      { value: "21%", label: "Response Rate" },
      { value: "25+ hrs", label: "Saved Weekly" }
    ],
    image: "/brands/lotus-manor-new.webp",
    accent: "var(--color-blue-mid)"
  },
  {
    id: 2,
    category: "HEAVY INDUSTRIAL AI",
    title: "ZV Steels India",
    href: "/resources/case-studies/zv-steels-recruitment-automation-tool",
    description: "ZV Steels deployed four custom automation engines to eliminate recruitment latency, automate 3-way logistics audit verification, and retain wholesale pipeline leads.",
    metrics: [
      { value: "80%", label: "Screening Cut" },
      { value: "30 min", label: "Interview Booking" }
    ],
    image: "/brands/zv-steels-new.webp",
    accent: "var(--color-green)"
  },
  {
    id: 3,
    category: "CRM SALES AUTOMATION",
    title: "A Squared Real Estate",
    href: "/resources/case-studies/asquared-real-estate-sales-automation-dubai",
    description: "A Squared turned 22,000 CRM leads into active pipeline using AI sales reps, Bitrix24 workflow automation layers, and autonomous multi-touch WhatsApp follow-up cadences.",
    metrics: [
      { value: "< 5 min", label: "First Contact (94%)" },
      { value: "2.6×", label: "Reply Rates" }
    ],
    image: "/brands/asquared-brand-1x1.webp",
    accent: "var(--color-blue-mid)"
  },
  {
    id: 4,
    category: "PROCUREMENT AUTOMATION",
    title: "Lootah Group of Companies",
    href: "/resources/case-studies/lootah-group-procurement-workflow-automation",
    description: "Lootah Group replaced disconnected spreadsheets with an automated procurement workflow platform, reducing PO data ingestion time by ~95% and detecting unapproved supplier price hikes.",
    metrics: [
      { value: "~95%", label: "PO Ingestion Cut" },
      { value: "2–5%", label: "Price Hikes Flagged" }
    ],
    image: "/brands/lootah-group-new.svg",
    accent: "var(--color-blue-mid)"
  },
  {
    id: 5,
    category: "FINANCIAL STUDIO",
    title: "MACRO Media USA",
    href: "/resources/case-studies/macro-media-finance-workflow-automation",
    description: "Macro Media replaced local HTML spreadsheets with Macro Studio, achieving 100% task ownership, sub-2-second global cloud sync, and 30% faster month-end coordination.",
    metrics: [
      { value: "100%", label: "Task Ownership" },
      { value: "30%", label: "Coordination Saved" }
    ],
    image: "/brands/macro-media-box.svg",
    accent: "var(--color-blue-mid)"
  },
  {
    id: 6,
    category: "REAL ESTATE GROWTH OS",
    title: "Bennett Realty USA",
    href: "/resources/case-studies/bennett-realty-real-estate-workflow-automation",
    description: "Bennett Realty deployed a custom brokerage platform connecting lead capture, sub-2-minute replies, transaction tracking, and 24/7 agent support, cutting missed deadlines by ~90%.",
    metrics: [
      { value: "< 2 min", label: "Lead Response" },
      { value: "~90%", label: "Fewer Missed Deadlines" }
    ],
    image: "/brands/bennett-realty-box.svg",
    accent: "var(--color-blue-mid)"
  },
  {
    id: 7,
    category: "MULTI-ENTITY INDUSTRIAL AI",
    title: "Victory Energy USA",
    href: "/resources/case-studies/victory-energy-business-automation",
    description: "Victory Energy automated recruiting, sales response, marketing production, and financial operations across 17 entities, cutting resume screening by 74% and closing books in 5 days.",
    metrics: [
      { value: "74%", label: "Screening Cut" },
      { value: "5 Days", label: "Month-End Close" }
    ],
    image: "/brands/victory-energy-box.svg",
    accent: "var(--color-blue-mid)"
    },
  {
    id: 8,
    category: "LUXURY REAL ESTATE FUB AUTOMATION",
    title: "Ryan Schwartz USA",
    href: "/resources/case-studies/ryan-schwartz-fub-crm-automation",
    description: "Ryan Schwartz deployed an AI ecosystem around Follow Up Boss, achieving <45s speed-to-lead, 38% WhatsApp engagement, and 22% appointment booking across Naples and Aspen.",
    metrics: [
      { value: "< 45s", label: "Speed-to-Lead" },
      { value: "38%", label: "WhatsApp Reply" }
    ],
    image: "/brands/ryan-schwartz-box.svg",
    accent: "var(--color-blue-mid)"
  }
];

export function CaseStudies() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const { resolvedTheme } = useTheme();
  const isMobile = useMobile(1024);
  const sectionRef = useRef<HTMLElement | null>(null);
  const isVisible = useInView(sectionRef);
  const SLIDE_DURATION = 12000; // 12 seconds

  useEffect(() => {
    if (isPaused || !isVisible) return;

    let startTime = Date.now();
    let lastUiUpdate = 0;
    let animationFrame: number;

    const step = (now: number) => {
      if (now - lastUiUpdate >= 100) {
        lastUiUpdate = now;
        const elapsed = Date.now() - startTime;
        const currentProgress = (elapsed / SLIDE_DURATION) * 100;

        if (currentProgress >= 100) {
          setActiveIndex((prev) => (prev + 1) % caseStudiesData.length);
          setProgress(0);
          startTime = Date.now();
        } else {
          setProgress(currentProgress);
        }
      }
      animationFrame = requestAnimationFrame(step);
    };

    animationFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrame);
  }, [activeIndex, isPaused, isVisible]);

  const activeStudy = caseStudiesData[activeIndex];

  return (
    <section 
      ref={sectionRef}
      id="clients" 
      className="mobile-section-spacing"
      style={{ 
        position: "relative", 
        background: C.bgPage, 
        padding: "140px 24px",
        minHeight: isMobile ? "auto" : "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>
        
        {/* Header Section */}
        <div style={{ textAlign: "center", marginBottom: isMobile ? "24px" : "32px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: isMobile ? "14px" : "8px" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: "8px",
              padding: "4px 12px", borderRadius: "100px",
              background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", border: "1px solid var(--color-border)",
            }}>
              <Users style={{ width: "12px", height: "12px", color: "var(--color-blue-mid)" }} />
              <span style={{ fontFamily: F.inter, fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", color: C.txtBright }}>
                OUR CLIENTS
              </span>
            </div>
          </div>
          <H2 
            plain="Success Stories with " 
            italic="Workflow Automation" 
            style={{ fontSize: isMobile ? "clamp(24px, 5.8vw, 30px)" : "clamp(40px, 4vw, 56px)", marginBottom: isMobile ? "10px" : "4px" }} 
          />
          <Sub style={{ fontSize: "14px", marginBottom: "0" }}>Discover how businesses and creators achieve results</Sub>
        </div>

        {/* Cinematic Carousel Container */}
        <div 
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "1100px",
            height: isMobile ? "auto" : "min(540px, 60vh)",
            margin: "0 auto",
            background: "rgba(255,255,255,0.01)",
            backdropFilter: "blur(4px)",
            borderRadius: isMobile ? "20px" : "32px",
            border: "1px solid var(--color-border-faint)",
            overflow: "hidden",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            boxShadow: resolvedTheme === 'dark' ? "0 40px 100px -20px rgba(0,0,0,0.8)" : "0 20px 50px -10px rgba(0,0,0,0.05)"
          }}
        >
          {/* Left Panel: Content */}
          <div style={{
            flex: isMobile ? "none" : "0 0 42%",
            padding: isMobile ? "24px 16px" : "clamp(32px, 4vw, 48px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
            zIndex: 2,
            background: resolvedTheme === 'dark' ? "rgba(4, 7, 13, 0.4)" : "rgba(255, 255, 255, 0.4)",
            backdropFilter: "blur(20px)"
          }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStudy.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <div style={{ 
                  fontSize: "10px", 
                  fontWeight: 800, 
                  color: activeStudy.accent, 
                  letterSpacing: "0.15em", 
                  marginBottom: "12px" 
                }}>
                  {activeStudy.category}
                </div>
                
                <h3 style={{ 
                  fontFamily: F.inter, 
                  fontSize: "clamp(24px, 2.5vw, 32px)", 
                  fontWeight: 800, 
                  color: C.txtBright, 
                  lineHeight: 1.1, 
                  marginBottom: "16px",
                  letterSpacing: "-0.02em"
                }}>
                  <Link 
                    href={activeStudy.href}
                    style={{ color: "inherit", textDecoration: "none" }}
                  >
                    {activeStudy.title}
                  </Link>
                </h3>
                
                <p style={{ 
                  fontFamily: F.inter, 
                  fontSize: "14px", 
                  color: C.txtBody, 
                  lineHeight: 1.6, 
                  marginBottom: "20px",
                  opacity: 0.85,
                  maxWidth: "400px"
                }}>
                  {activeStudy.description}
                </p>

                {/* KPI Metrics */}
                <div style={{ display: "flex", gap: "12px", marginBottom: "18px" }}>
                  {activeStudy.metrics.map((m, idx) => (
                    <div key={idx} style={{ 
                      flex: 1,
                      padding: "12px 16px",
                      borderRadius: "16px",
                      background: "rgba(var(--color-text-bright-rgb), 0.03)",
                      border: "1px solid var(--color-border-faint)",
                      backdropFilter: "blur(8px)"
                    }}>
                      <div style={{ fontSize: "18px", fontWeight: 800, color: C.txtBright, marginBottom: "2px" }}>{m.value}</div>
                      <div style={{ fontSize: "9px", fontWeight: 700, color: C.txtMuted, textTransform: "uppercase", letterSpacing: "0.05em" }}>{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* CTA Link */}
                <div style={{ marginBottom: "20px" }}>
                  <Link
                    href={activeStudy.href}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "9px 18px",
                      borderRadius: "100px",
                      background: "rgba(var(--color-text-bright-rgb), 0.05)",
                      border: "1px solid var(--color-border)",
                      color: C.txtBright,
                      fontFamily: F.inter,
                      fontSize: "12px",
                      fontWeight: 700,
                      letterSpacing: "0.03em",
                      textDecoration: "none",
                      transition: "all 0.2s ease"
                    }}
                    className="hover:border-[var(--color-blue-mid)] hover:scale-[1.02]"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight size={14} color={activeStudy.accent} />
                  </Link>
                </div>

                {/* Progress Indicator */}
                <div style={{ 
                  width: "100%", 
                  height: "2px", 
                  background: "rgba(var(--color-text-bright-rgb), 0.1)",
                  borderRadius: "2px",
                  overflow: "hidden"
                }}>
                  <motion.div 
                    style={{ 
                      height: "100%", 
                      background: activeStudy.accent,
                      width: `${progress}%`
                    }} 
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Panel: Visuals */}
          <div style={{
            flex: isMobile ? "none" : "1",
            height: isMobile ? "280px" : "auto",
            position: "relative",
            overflow: "hidden",
            background: "#000"
          }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStudy.id}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{ width: "100%", height: "100%" }}
              >
                <img 
                  src={activeStudy.image}
                  alt={activeStudy.title}
                  loading="lazy"
                  decoding="async"
                  style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.7 }}
                />
                <div style={{ 
                  position: "absolute", 
                  inset: 0, 
                  background: `linear-gradient(to right, ${resolvedTheme === 'dark' ? '#04070D' : '#F8FAF7'} 0%, transparent 40%)`,
                  display: isMobile ? 'none' : 'block'
                }} />
                <div style={{ 
                  position: "absolute", 
                  inset: 0, 
                  background: `linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%)`,
                  display: isMobile ? 'block' : 'none'
                }} />

                {/* Floating KPI Cards */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  style={{
                    position: "absolute",
                    bottom: isMobile ? "12px" : "24px",
                    right: isMobile ? "12px" : "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    zIndex: 10
                  }}
                >
                  <div style={{
                    padding: isMobile ? "8px 12px" : "12px 20px",
                    background: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: isMobile ? "12px" : "16px",
                    boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px"
                  }}>
                    <TrendingUp size={isMobile ? 15 : 18} color={activeStudy.accent} />
                    <div>
                      <div style={{ fontSize: isMobile ? "13px" : "16px", fontWeight: 800, color: "#fff" }}>{activeStudy.metrics[0].value}</div>
                      <div style={{ fontSize: isMobile ? "8px" : "9px", fontWeight: 600, color: "rgba(255,255,255,0.7)", textTransform: "uppercase" }}>Impact Delivered</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            {!isMobile && (
              <div style={{ 
                position: "absolute", 
                top: "50%",
                left: "24px", 
                right: "24px",
                transform: "translateY(-50%)",
                display: "flex", 
                justifyContent: "space-between",
                zIndex: 10,
                pointerEvents: "none"
              }}>
                <button 
                  type="button"
                  aria-label="Previous case study"
                  onClick={() => setActiveIndex((prev) => (prev - 1 + caseStudiesData.length) % caseStudiesData.length)}
                  style={{
                    width: "40px", height: "40px", borderRadius: "50%",
                    background: "rgba(255,255,255,0.1)", backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.2)", color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer", transition: "transform 0.2s ease", pointerEvents: "auto"
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button 
                  type="button"
                  aria-label="Next case study"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % caseStudiesData.length)}
                  style={{
                    width: "40px", height: "40px", borderRadius: "50%",
                    background: "rgba(255,255,255,0.1)", backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.2)", color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    cursor: "pointer", transition: "transform 0.2s ease", pointerEvents: "auto"
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Thumbnail Navigation */}
        <div style={{ 
          display: "flex", 
          justifyContent: isMobile ? "flex-start" : "center", 
          gap: isMobile ? "8px" : "10px", 
          marginTop: isMobile ? "20px" : "20px",
          overflowX: isMobile ? "auto" : "visible",
          maxWidth: "100%",
          padding: isMobile ? "4px 8px" : "0",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
          msOverflowStyle: "none"
        }}>
          {caseStudiesData.map((study, idx) => (
            <motion.button
              key={study.id}
              type="button"
              aria-label={`View case study: ${study.title}`}
              onClick={() => setActiveIndex(idx)}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: isMobile ? "70px" : "100px",
                height: isMobile ? "40px" : "56px",
                borderRadius: "10px",
                overflow: "hidden",
                position: "relative",
                border: activeIndex === idx ? `2px solid ${study.accent}` : "1px solid var(--color-border-faint)",
                background: "var(--color-bg-card)",
                cursor: "pointer",
                transition: "border-color 0.3s ease",
                flexShrink: 0
              }}
            >
              <img 
                src={study.image}
                alt=""
                loading="lazy"
                decoding="async" 
                style={{ width: "100%", height: "100%", objectFit: "cover", opacity: activeIndex === idx ? 1 : 0.4 }}
              />
              {activeIndex === idx && (
                <motion.div 
                  layoutId="active-thumb"
                  style={{ 
                    position: "absolute", 
                    inset: 0, 
                    background: `linear-gradient(to top, ${study.accent}44, transparent)`,
                    zIndex: 1
                  }} 
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* View All Case Studies Link */}
        <div style={{ textAlign: "center", marginTop: "24px" }}>
          <Link
            href="/resources/case-studies"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontFamily: F.inter,
              fontSize: "13px",
              fontWeight: 600,
              color: "var(--color-text-muted)",
              textDecoration: "none",
              transition: "color 0.2s ease"
            }}
            className="hover:text-[var(--color-text-bright)]"
          >
            <span>View all client case studies</span>
            <ArrowRight size={14} />
          </Link>
        </div>

      </div>

      <SectionGlow />
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════

const I_SVG = {
  n8n: <svg width="22" height="22" viewBox="0 0 40 40" fill="currentColor"><text x="6" y="26" fontFamily="sans-serif" fontWeight="800" fontSize="18" fill="currentColor">n8n</text></svg>,
  zapier: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
  make: <svg width="22" height="22" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="4" /><circle cx="16" cy="12" r="5" fill="currentColor" /></svg>,
  openai: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2A10 10 0 0 0 2 12A10 10 0 0 0 12 22A10 10 0 0 0 22 12A10 10 0 0 0 12 2Z" /><path d="M12 2v20M2 12h20M5 5l14 14M5 19L19 5" /></svg>,
  slack: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z" /><path d="M20.5 10H16V5.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v4.5z" /><path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5z" /><path d="M3.5 14H8v4.5c0 .83-.67 1.5-1.5 1.5S5 19.33 5 18.5V14z" /><path d="M14 9.5c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5h-5c-.83 0-1.5.67-1.5 1.5z" /><path d="M14 20.5v-4.5h4.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-4.5z" /><path d="M10 14.5c0-.83-.67-1.5-1.5-1.5h-5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5z" /><path d="M10 3.5v4.5H5.5C4.67 8 4 7.33 4 6.5S4.67 5 5.5 5h4.5z" /></svg>,
  airtable: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l10 6-10 6L2 8l10-6zm0 14l10-6v4l-10 6-10-6v-4l10 6z" /></svg>,
  hubspot: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><path d="M6.5 6.5l4 4M17.5 6.5l-4 4M12 15v5" /></svg>,
  salesforce: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" /></svg>,
  stripe: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /><path d="M6 14h.01" /></svg>,
  twilio: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /><circle cx="8" cy="12" r="2.5" fill="var(--color-bg-card-alt)" /><circle cx="16" cy="12" r="2.5" fill="var(--color-bg-card-alt)" /></svg>,
  notion: <svg width="22" height="22" viewBox="0 0 100 100"><path d="M10 10v80h80V10H10zm11 11h58v58H21V21zm9 8v29l32-15V14l-32 15z" fill="currentColor" /></svg>,
  google: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z" /></svg>,
};

// Generate repeatable sets of icons for continuous marquees (minimum 12 items to prevent blank loop gaps)
const row1 = ["n8n", "make", "zapier", "openai", "n8n", "make", "zapier", "openai", "n8n", "make", "zapier", "openai", "n8n", "make", "zapier", "openai"];
const row2 = ["slack", "stripe", "airtable", "salesforce", "slack", "stripe", "airtable", "salesforce", "slack", "stripe", "airtable", "salesforce", "slack", "stripe"];
const row3 = ["hubspot", "twilio", "google", "notion", "hubspot", "twilio", "google", "notion", "hubspot", "twilio", "google", "notion", "hubspot", "twilio", "google"];

const MarqueeRow = memo(function MarqueeRow({ items, direction = 1, speed = 30 }: { items: string[], direction?: number, speed?: number }) {
  const { resolvedTheme } = useTheme();
  const isMobile = useMobile(768);
  const rowRef = useRef<HTMLDivElement | null>(null);
  const isVisible = useInView(rowRef);
  return (
    <div 
      ref={rowRef}
      data-scroll-observed="1"
      style={{ 
        position: "relative",
        display: "flex", 
        gap: isMobile ? "8px" : "16px", 
        width: "fit-content", 
        padding: "4px 0", 
        willChange: isVisible ? "transform" : "auto", 
        zIndex: 10, 
        opacity: 1 
      }}
    >
      <div style={{
        display: "flex",
        width: "max-content",
        animationName: isVisible ? "marquee-int" : "none",
        animationDuration: `${speed}s`,
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
        animationDirection: direction === 1 ? 'normal' : 'reverse',
        transform: "translate3d(0,0,0)",
        willChange: isVisible ? "transform" : "auto"
      }}>
        {[...items, ...items].map((iconKey, i) => (
          <div key={i} style={{
            width: isMobile ? "48px" : "60px", 
            height: isMobile ? "48px" : "60px", 
            borderRadius: isMobile ? "10px" : "14px",
            background: "var(--color-glass-bg)", backdropFilter: "blur(16px)",
            border: "1px solid var(--color-border)",
            boxShadow: resolvedTheme === 'dark' ? "0px 2px 12px rgba(0,0,0,0.5)" : "0px 2px 6px rgba(0,0,0,0.05)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "var(--color-text-bright)",
            flexShrink: 0,
            margin: isMobile ? "0 4px" : "0 8px"
          }}>
            {I_SVG[iconKey as keyof typeof I_SVG] || <Database />}
          </div>
        ))}
      </div>
    </div>
  );
});

export function Integrations() {
  const isMobile = useMobile(768);
  const { resolvedTheme } = useTheme();
  return (
    <Section id="integrations">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: isMobile ? "14px" : "16px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          padding: "6px 14px", borderRadius: "100px",
          background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", border: "1px solid var(--color-border)",
        }}>
          <Database style={{ width: "12px", height: "12px", color: "var(--color-blue-mid)" }} />
          <span style={{ fontFamily: F.inter, fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", color: C.txtBright }}>
            INTEGRATIONS
          </span>
        </div>
      </div>
      <H2 plain="Seamless Integrations for " italic="AI Workflows" />
      <Sub>Connect your business software and data sources so your AI workflow automation can operate across the tools your teams already use, creating a connected layer for AI business process automation.</Sub>

      {/* Marquee Container */}
      <div style={{ display: "flex", justifyContent: "center", margin: isMobile ? "0 0 24px" : "60px 0 40px" }}>
        <div style={{
          position: "relative",
          width: "100%", maxWidth: isMobile ? "100%" : "800px",
          background: "rgba(255,255,255,0.03)", backdropFilter: "blur(16px)",
          border: "1px solid var(--color-border)",
          borderRadius: "24px",
          padding: "24px 0",
          overflow: "hidden",
          boxShadow: resolvedTheme === 'dark' ? "0 20px 60px rgba(0,0,0,0.6)" : "0 10px 30px rgba(0,0,0,0.05)",
          contain: isMobile ? "paint" : "none"
        }}>
          {/* Fade overlay masks strictly inside the container */}
          <div className="integration-fade" style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: isMobile ? "40px" : "120px", background: `linear-gradient(to right, var(--color-bg-card) 10%, transparent 100%)`, zIndex: 10, pointerEvents: "none" }} />
          <div className="integration-fade" style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: isMobile ? "40px" : "120px", background: `linear-gradient(to left, var(--color-bg-card) 10%, transparent 100%)`, zIndex: 10, pointerEvents: "none" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: "8px", overflow: "hidden" }}>
            <MarqueeRow items={row1} direction={1} speed={isMobile ? 20 : 32} />
            <MarqueeRow items={row2} direction={-1} speed={isMobile ? 22 : 38} />
            <MarqueeRow items={row3} direction={1} speed={isMobile ? 21 : 28} />
          </div>
        </div>
      </div>

      <p style={{
        fontFamily: F.inter, fontSize: "16px", color: C.txtMuted,
        textAlign: "center", marginBottom: "40px"
      }}>
        “Our AI automation connects your stack to create a unified, intelligent workflow.”
      </p>

      {/* Flashing Book a Call CTA */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <GlowingButton href="/contact">
          Book a Call <ArrowUpRight style={{ width: "16px", height: "16px" }} />
        </GlowingButton>
      </div>
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// REVIEWS
// ═══════════════════════════════════════════════════════════════════════════════

export function Reviews() {
  const isMobile = useMobile(768);
  const { resolvedTheme } = useTheme();
  return (
    <section 
      id="reviews" 
      className="mobile-section-spacing"
      style={{ 
        position: "relative", 
        background: C.bgPage, 
        padding: "140px 24px",
        minHeight: isMobile ? "auto" : "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: isMobile ? "14px" : "4px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          padding: "6px 14px", borderRadius: "100px",
          background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", border: "1px solid var(--color-border)",
        }}>
          <Heart style={{ width: "12px", height: "12px", color: "var(--color-blue-mid)", fill: "var(--color-blue-mid)" }} />
          <span style={{ fontFamily: F.inter, fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", color: C.txtBright }}>
            REVIEWS
          </span>
        </div>
      </div>
      <div style={{ transform: isMobile ? "none" : "scale(0.9)", transformOrigin: "top center", marginBottom: isMobile ? "24px" : "12px" }}>
        <H2 plain="Trusted by " italic="Visionaries" />
        <Sub style={{ marginBottom: isMobile ? "0px" : "12px" }}>Hear from real users who achieved measurable results with our automation solutions.</Sub>
      </div>

      <div style={{ marginTop: isMobile ? "0px" : "24px" }}>
        <TestimonialCarousel />
      </div>
      </div>

      <SectionGlow />
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// FAQ
// ═══════════════════════════════════════════════════════════════════════════════

const faqData = [
  {
    q: "What types of processes can you automate with AI workflow automation and AI business process automation?",
    a: "We specialize in automating repetitive workflows across operations, marketing, sales, and customer support using AI and custom logic."
  },
  {
    q: "Do I need technical knowledge to use your service?",
    a: "Not at all. Our team handles strategy, setup, integration, and optimization. You focus on your goals while we build and manage the automation."
  },
  {
    q: "Can you integrate with our existing tools?",
    a: "Yes! We support integrations with CRMs, project management tools, communication apps, and more — tailored to your stack."
  },
  {
    q: "How long does enterprise process automation implementation take?",
    a: "Most clients see their first automation live within 1—2 weeks, depending on complexity and the number of workflows."
  },
  {
    q: "Is your AI secure and compliant?",
    a: "Absolutely. We use enterprise-grade security practices and ensure compliance with major data privacy standards like GDPR."
  }
];

export function FAQ() {
  const isMobile = useMobile(1023);
  const { resolvedTheme } = useTheme();
  const [openIndex, setOpenIndex] = useState<number | null>(1); // Default second one open like mock

  return (
    <Section id="faq">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: isMobile ? "14px" : "16px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          padding: "6px 14px", borderRadius: "100px",
          background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", border: "1px solid var(--color-border)",
        }}>
          <MessageCircle style={{ width: "12px", height: "12px", color: "var(--color-blue-mid)" }} />
          <span style={{ fontFamily: F.inter, fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", color: C.txtBright }}>
            FAQ'S
          </span>
        </div>
      </div>
      <H2 plain="Frequently Asked Questions " italic="About Automation" />
      <Sub>Find quick answers about workflow automation, AI implementation, integrations, security, and business process automation.</Sub>

      <div style={{
        display: "flex", flexWrap: "wrap", gap: isMobile ? "20px" : "32px", marginTop: isMobile ? "0px" : "60px",
        alignItems: "flex-start", justifyContent: "center", paddingBottom: "10px"
      }}>

        {/* Left Side: Still Have Questions Card */}
        <motion.div variants={fup(0.1)} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{
          flex: isMobile ? "1 1 100%" : "1 1 300px", maxWidth: isMobile ? "100%" : "340px", background: "rgba(255,255,255,0.03)", backdropFilter: "blur(16px)",
          borderRadius: "24px", border: "1px solid var(--color-border)",
          padding: isMobile ? "28px 20px" : "40px 30px", display: "flex", flexDirection: "column",
          alignItems: "center", textAlign: "center", boxShadow: resolvedTheme === 'dark' ? "0 20px 40px rgba(0,0,0,0.4)" : "0 10px 30px rgba(0,0,0,0.05)"
        }}>
          <div style={{
            width: "48px", height: "48px", borderRadius: "12px",
            background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", border: "1px solid var(--color-border)",
            display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px", color: C.txtBright
          }}>
            <HelpCircle style={{ width: "24px", height: "24px" }} />
          </div>

          <h3 style={{ fontFamily: F.inter, fontSize: "20px", fontWeight: 600, color: C.txtBright, margin: "0 0 16px 0" }}>
            Still Have Questions?
          </h3>
          <p style={{ fontFamily: F.inter, fontSize: "15px", color: C.txtMuted, lineHeight: 1.6, margin: "0 0 32px 0" }}>
            Still have questions? Feel free to get in touch with us today!
          </p>

          <GlowingButton href="/contact">
            <ArrowUpRight style={{ width: "15px", height: "15px", marginRight: "6px" }} /> Ask A Question
          </GlowingButton>
        </motion.div>

        {/* Right Side: Accordion */}
        <motion.div variants={fup(0.2)} initial="initial" whileInView="whileInView" viewport={{ once: true }} style={{
          flex: isMobile ? "1 1 100%" : "1 1 480px", maxWidth: isMobile ? "100%" : "680px", display: "flex", flexDirection: "column", gap: "10px"
        }}>
          {faqData.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} style={{
                background: isOpen ? "var(--color-bg-card-alt)" : "var(--color-bg-card)",
                border: isOpen ? "1px solid var(--color-blue-mid)" : "1px solid var(--color-border)",
                borderRadius: "12px", overflow: "hidden", transition: "all 0.3s ease"
              }}>
                <h3 style={{ margin: 0, fontSize: "inherit", fontWeight: "inherit", lineHeight: "inherit" }}>
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    style={{
                      width: "100%", background: "transparent", border: "none",
                      padding: isMobile ? "16px 18px" : "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between",
                      cursor: "pointer", color: C.blueMid,
                      fontFamily: F.inter, fontSize: isMobile ? "15px" : "16px", fontWeight: isOpen ? 500 : 400, textAlign: "left",
                    }}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp style={{ width: "20px", height: "20px", opacity: 0.8 }} /> : <ChevronDown style={{ width: "20px", height: "20px", opacity: 0.5, color: C.txtMuted }} />}
                  </button>
                </h3>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div style={{
                        padding: isMobile ? "0 18px 18px" : "0 24px 24px", color: C.txtMuted, fontFamily: F.inter,
                        fontSize: "15px", lineHeight: 1.6
                      }}>
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

      </div>
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// FINAL CTA
// ═══════════════════════════════════════════════════════════════════════════════
export function FinalCTA() {
  const { resolvedTheme } = useTheme();
  const isMobile = useMobile(768);
  return (
    <section 
      id="contact" 
      className="mobile-section-spacing"
      style={{ 
        position: "relative", 
        background: C.bgPage, 
        padding: isMobile ? "72px 16px" : "160px 24px", 
        textAlign: "center", 
        overflow: "hidden",
      }}
    >

      {/* Ambient Button Radial Glow (Under Particles) */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%", transform: "translate(-50%, -10px)",
        width: "600px", height: "400px",
        background: resolvedTheme === 'dark' 
          ? "radial-gradient(circle, rgba(var(--color-text-bright-rgb), 0.08) 0%, transparent 60%)"
          : "radial-gradient(circle, rgba(var(--color-text-bright-rgb), 0.05) 0%, transparent 60%)",
        zIndex: 0, pointerEvents: "none"
      }} />

      {/* Footer Line Light Source (Under Particles) */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "1px",
        background: resolvedTheme === 'dark'
          ? "linear-gradient(90deg, transparent 10%, rgba(var(--color-text-bright-rgb), 0.4) 50%, transparent 90%)"
          : "linear-gradient(90deg, transparent 10%, rgba(var(--color-text-bright-rgb), 0.15) 50%, transparent 90%)",
        boxShadow: resolvedTheme === 'dark' 
          ? "0 -10px 40px 10px rgba(var(--color-text-bright-rgb), 0.1)"
          : "0 -10px 40px 10px rgba(var(--color-text-bright-rgb), 0.03)",
        zIndex: 0, pointerEvents: "none"
      }} />
      <div style={{
        position: "absolute", bottom: 0, left: "20%", right: "20%", height: "100px",
        background: resolvedTheme === 'dark'
          ? "radial-gradient(ellipse at bottom, rgba(var(--color-text-bright-rgb), 0.1) 0%, transparent 70%)"
          : "radial-gradient(ellipse at bottom, rgba(var(--color-text-bright-rgb), 0.05) 0%, transparent 70%)",
        zIndex: 0, pointerEvents: "none"
      }} />

      {/* Particles Background Layer */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, opacity: 0.85, pointerEvents: "none" }}>
        <ParticlesBackground />
      </div>

      <div style={{ position: "relative", zIndex: 2, maxWidth: "680px", margin: "0 auto" }}>
        {/* Reach out anytime with faint lines */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginBottom: isMobile ? "20px" : "32px" }}>
          <div style={{ height: "1px", width: "60px", background: resolvedTheme === 'dark' ? "linear-gradient(90deg, transparent, rgba(var(--color-text-bright-rgb), 0.2))" : "linear-gradient(90deg, transparent, rgba(var(--color-text-bright-rgb), 0.1))" }} />
          <span style={{ fontFamily: F.inter, fontSize: "14px", fontStyle: "italic", color: C.txtMuted }}>
            Reach out anytime
          </span>
          <div style={{ height: "1px", width: "60px", background: resolvedTheme === 'dark' ? "linear-gradient(270deg, transparent, rgba(var(--color-text-bright-rgb), 0.2))" : "linear-gradient(270deg, transparent, rgba(var(--color-text-bright-rgb), 0.1))" }} />
        </div>

        {/* Header */}
        <h2 style={{ 
          fontFamily: F.inter, 
          fontSize: isMobile ? "28px" : "42px", 
          fontWeight: 700, 
          color: C.txtBright, 
          marginBottom: "8px", 
          lineHeight: 1.2 
        }}>
          Ready to Automate Smarter?<br />
          Let's <span style={{ fontFamily: F.serif, fontStyle: "italic", fontWeight: 400, color: C.txtBody }}>Build Together</span>
        </h2>

        {/* Sub Header */}
        <p style={{ fontFamily: F.inter, fontSize: "16px", color: C.txtBody, marginTop: isMobile ? "12px" : "24px", marginBottom: isMobile ? "28px" : "48px" }}>
          Schedule a call and begin building a scalable automation strategy.
        </p>

        {/* Glowing Button */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: isMobile ? "32px" : "48px" }}>
          <GlowingButton href="/contact">
            <span>Book A Free Call</span> <ArrowUpRight style={{ width: "16px", height: "16px", marginLeft: "6px" }} />
          </GlowingButton>
        </div>



        {/* Social Line */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "24px", marginBottom: isMobile ? "24px" : "32px", color: "var(--color-blue-bright)" }}>
          <a href="https://www.linkedin.com/company/scalepods-co" target="_blank" rel="noopener noreferrer" aria-label="ScalePods LinkedIn" style={{ display: "flex", alignItems: "center", color: "inherit", opacity: 0.8, transition: "opacity 0.2s" }} onMouseEnter={e => e.currentTarget.style.opacity = "1"} onMouseLeave={e => e.currentTarget.style.opacity = "0.8"}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
          </a>
          <span style={{ opacity: 0.15, fontSize: "16px", color: "var(--color-text-body)", userSelect: "none" }}>|</span>
          <a href="https://wa.me/919867271848?text=Hi%20ScalePods!%20I'm%20interested%20in%20discussing%20custom%20workflow%20automation%20solutions%20for%20my%20business." target="_blank" rel="nofollow noopener noreferrer" aria-label="Chat with ScalePods on WhatsApp" style={{ display: "flex", alignItems: "center", color: "inherit", opacity: 0.8, transition: "opacity 0.2s" }} onMouseEnter={e => e.currentTarget.style.opacity = "1"} onMouseLeave={e => e.currentTarget.style.opacity = "0.8"}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.5A8.5 8.5 0 0 1 13.5 20c-1.3 0-2.6-.3-3.8-.9L4 21l2-5.5A8.5 8.5 0 1 1 22 11.5z" />
              <path d="M9 8.5c.2-.4.6-.7 1.1-.5l1.5.6c.3.1.4.5.3.8l-.5.9c.7.8 1.4 1.5 2.2 2.2l.9-.5c.3-.1.7 0 .8.3l.6 1.5c.2.5-.1.9-.5 1.1-.9.4-2.1.2-3.3-.6S9 11.2 9 8.5z" />
            </svg>
          </a>
          <span style={{ opacity: 0.15, fontSize: "16px", color: "var(--color-text-body)", userSelect: "none" }}>|</span>
          <a href="https://www.instagram.com/scalepods.co/" target="_blank" rel="noopener noreferrer" aria-label="ScalePods Instagram" style={{ display: "flex", alignItems: "center", color: "inherit", opacity: 0.8, transition: "opacity 0.2s" }} onMouseEnter={e => e.currentTarget.style.opacity = "1"} onMouseLeave={e => e.currentTarget.style.opacity = "0.8"}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
          </a>
        </div>

        {/* Email Address */}
        <a 
          href="mailto:info@scalepods.co" 
          style={{ 
            fontFamily: F.inter, 
            fontSize: "16px", 
            color: C.txtBright, 
            textDecoration: "none", 
            transition: "color 0.2s",
            display: "inline-block",
            marginBottom: isMobile ? "16px" : "40px"
          }} 
          onMouseEnter={e => e.currentTarget.style.color = C.blueOn} 
          onMouseLeave={e => e.currentTarget.style.color = C.txtBright}
        >
          info@scalepods.co
        </a>
      </div>
    </section>
  );
}

// ── SVG icons ─────────────────────────────────────────────────────────────────
function LinkedInIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>;
}
function InstagramIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>;
}

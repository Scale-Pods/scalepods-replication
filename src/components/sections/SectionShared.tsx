"use client";

import React, { memo } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMobile } from "@/lib/hooks";
import ScrollReveal from "@/components/ui/ScrollReveal";

// ── Design tokens — exact CSS Peeper values ───────────────────────────────────
export const C = {
  bgPage: "var(--color-bg-page)",
  bgCard: "var(--color-bg-card)",
  bgInput: "var(--color-bg-input)",
  border: "var(--color-border)",
  txtBright: "var(--color-text-bright)",
  txtMid: "var(--color-text-mid)",
  txtBody: "var(--color-text-body)",
  txtMuted: "var(--color-text-muted)",
  txtFaint: "var(--color-text-faint)",
  blueMid: "var(--color-blue-mid)",
  blueOn: "var(--color-blue-bright)",
  green: "var(--color-green)",
};

export const F = {
  inter: "var(--font-inter), Inter, sans-serif",
  serif: "var(--font-instrument), 'Instrument Serif', Georgia, serif",
};

// card base style – matches live site card appearance
export const card = {
  background: "var(--color-glass-bg)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
  border: `1px solid var(--color-glass-border)`,
  boxShadow: "var(--card-shadow), var(--card-shadow-inset)",
  borderRadius: "28px",
} as const;

// Scroll-triggered blur-reveal + fade-up — applied to all cards, badges, and blocks
export const fup = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

// ── Shared components ─────────────────────────────────────────────────────────
export const Label = memo(function Label({ icon, text }: { icon: string; text: string }) {
  const isMobile = useMobile(767);
  return (
    <ScrollReveal>
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        gap: "8px", 
        marginBottom: isMobile ? "14px" : "16px" 
      }}>
        <span style={{ fontSize: "13px" }}>{icon}</span>
        <span style={{ fontFamily: F.inter, fontSize: "11px", fontWeight: 600, letterSpacing: "0.17em", textTransform: "uppercase" as const, color: C.txtMuted }}>
          {text}
        </span>
      </div>
    </ScrollReveal>
  );
});

export const H2 = memo(function H2({ plain, italic, style = {} }: { plain: string; italic?: string; style?: React.CSSProperties }) {
  const isMobile = useMobile(767);
  return (
    <ScrollReveal delay={0.05}>
      <h2 style={{
        fontFamily: F.inter, 
        fontSize: isMobile ? "clamp(24px, 6.2vw, 30px)" : "clamp(32px, 4.2vw, 52px)",
        fontWeight: 500, color: C.txtBright,
        lineHeight: 1.15, letterSpacing: "-0.022em",
        textAlign: "center", marginBottom: isMobile ? "12px" : "8px",
        ...style
      }}>
        {plain}
        {italic && (
          <em style={{ fontFamily: F.serif, fontStyle: "italic", fontWeight: 400, color: C.txtBody }}>
            {" "}{italic}
          </em>
        )}
      </h2>
    </ScrollReveal>
  );
});

export const Sub = memo(function Sub({ children, style = {} }: { children: string; style?: React.CSSProperties }) {
  const isMobile = useMobile(767);
  return (
    <ScrollReveal delay={0.1}>
      <p style={{
        fontFamily: F.inter, fontSize: "15px", fontWeight: 400, color: C.txtBody,
        lineHeight: 1.65, textAlign: "center", maxWidth: "520px", 
        marginTop: "0px",
        marginRight: "auto",
        marginBottom: isMobile ? "28px" : "12px",
        marginLeft: "auto",
        ...style
      }}>{children}</p>
    </ScrollReveal>
  );
});


// Global Glowing CTA Button (Flashy Lamp Lighting)
export const GlowingButton = memo(function GlowingButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <motion.a href={href}
      initial="rest" whileHover="hover"
      style={{ textDecoration: "none", position: "relative", display: "inline-block" }}
    >
      {/* Ambient background lamp reflection positioned BEHIND the button */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%", transform: "translate(-50%, -10px)",
        width: "350px", height: "180px",
        background: "radial-gradient(ellipse at center, var(--color-green) 0%, transparent 60%)",
        opacity: 0.1,
        zIndex: -1, pointerEvents: "none"
      }} />

      <div style={{
        position: "relative",
        display: "flex", alignItems: "center", gap: "8px",
        fontFamily: F.inter, fontSize: "15px", fontWeight: 600, color: "#000",
        background: "var(--color-green)",
        border: `1px solid var(--color-green)`,
        borderRadius: "12px", padding: "14px 32px",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(var(--color-green-rgb), 0.3)",
      }}>

        {/* Soft lamp wash that spreads towards edges on hover */}
        <motion.div
          variants={{
            rest: { opacity: 0.16, width: "140px", height: "50px" },
            hover: { opacity: 0.36, width: "260px", height: "80px" },
          }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute",
            left: "50%",
            bottom: "-30px",
            transform: "translateX(-50%)",
            background: "radial-gradient(ellipse at center, var(--color-green) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />


        <span style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: "6px" }}>
          {children}
        </span>


      </div>
    </motion.a>
  );
});

// ═══════════════════════════════════════════════════════════════════════════════
// GLOBAL SECTION GLOW COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
export const SectionGlow = memo(function SectionGlow() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  // Soft, cinematic neutral atmospheric glow (User requested #25282D)
  const glowColor = isDark ? "#25282D" : "#E5E7EB"; 

  return (
    <>
      {/* Diffuse, atmospheric floor ambient glow */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "200px",
        background: `radial-gradient(ellipse at bottom, ${glowColor} 0%, transparent 75%)`,
        zIndex: 0, pointerEvents: "none",
        opacity: isDark ? 0.4 : 0.25
      }} />
      {/* Subtle crisp bounding line with glow */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "1px",
        background: `linear-gradient(90deg, transparent 15%, ${glowColor} 50%, transparent 85%)`,
        boxShadow: `0 -10px 40px 5px ${glowColor}`,
        zIndex: 0, pointerEvents: "none",
        opacity: isDark ? 0.8 : 0.6
      }} />
    </>
  );
});

// Section wrapper — 96px top/bottom padding
export function Section({ id, children, style = {} }: { id?: string; children: React.ReactNode; style?: React.CSSProperties }) {
  const { resolvedTheme } = useTheme();
  const isMobile = useMobile(768);
  return (
    <section 
      id={id} 
      className="mobile-section-spacing"
      style={{ 
        position: "relative", 
        background: C.bgPage, 
        padding: "140px 24px",
        ...style
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {children}
      </div>

      <SectionGlow />
    </section>
  );
}

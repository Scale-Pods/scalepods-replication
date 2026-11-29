"use client";

import { useState, useEffect, useRef, memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, animate } from "framer-motion";
import { Check, X, ArrowRight, ArrowUpRight, Users, Clock, Zap, GitBranch, Sliders, Settings, Bot, Sparkles, Maximize, PieChart, TrendingUp, BarChart3, Plug, Database, Heart, MessageCircle, HelpCircle, ChevronDown, ChevronUp, Layers, GitCompare, Search, Brain, MoveDiagonal, PlugZap, ChevronLeft, ChevronRight } from "lucide-react";
import ScrollRevealText from "@/components/ui/ScrollRevealText";
import ActivityBarChart from "@/components/ui/ActivityBarChart";
import FuturisticGauge from "@/components/ui/FuturisticGauge";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMobile } from "@/lib/hooks";
import { BrandsMarquee } from "./BrandsMarquee";
import { C, F, card, fup, Label, H2, Sub, GlowingButton, SectionGlow, Section } from "./SectionShared";

export { BrandsMarquee };

// SERVICES
// ═══════════════════════════════════════════════════════════════════════════════
export function Services() {
  const { resolvedTheme } = useTheme();
  const isMobile = useMobile(1023);
  return (
    <section 
      id="services" 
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
          <Bot style={{ width: "12px", height: "12px", color: "var(--color-blue-mid)" }} />
          <span style={{ fontFamily: F.inter, fontSize: "10px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: C.txtMuted }}>
            SERVICES
          </span>
        </div>
      </div>
      <div style={{ transform: isMobile ? "none" : "scale(0.9)", transformOrigin: "top center", marginBottom: isMobile ? "24px" : "8px" }}>
        <H2 plain="Smarter Services," italic="Built with AI" />
        <Sub style={{ marginBottom: isMobile ? "0px" : "12px" }}>Everything you need to automate operations, improve productivity, and build scalable AI-powered workflows for sales, marketing, finance, and operations.</Sub>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-3 w-full">

        {/* 1 – Automate Repetitive Tasks (1col) */}
        <motion.div {...fup(0)} initial="rest" whileHover="hover" style={{ ...card, padding: "12px", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
          {/* Vertical Infinite Scroller Visual */}
          <div style={{ position: "relative", height: "140px", marginBottom: "16px", display: "flex", flexDirection: "column", justifyContent: "center", borderRadius: "16px", overflow: "hidden", background: resolvedTheme === 'dark' ? "rgba(255, 255, 255, 0.01)" : "rgba(15, 23, 42, 0.02)", border: resolvedTheme === 'dark' ? "1px solid rgba(255, 255, 255, 0.04)" : "1px solid rgba(15, 23, 42, 0.06)", backdropFilter: "blur(16px)" }}>
            {/* Top/Bottom Fade & Blur Mask */}
            <div style={{
              position: "absolute", inset: 0, zIndex: 5,
              background: `linear-gradient(to bottom, var(--color-bg-card) 0%, transparent 25%, transparent 75%, var(--color-bg-card) 100%)`,
              pointerEvents: "none"
            }} />
            <div style={{
              position: "absolute", inset: 0, zIndex: 4,
              backdropFilter: "blur(2px)",
              maskImage: "linear-gradient(to bottom, black 0%, transparent 25%, transparent 75%, black 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 25%, transparent 75%, black 100%)",
              pointerEvents: "none"
            }} />

            <motion.div
              animate={{ y: [0, "-50%"] }}
              transition={{ duration: 28, ease: "linear", repeat: Infinity }}
              style={{ display: "flex", flexDirection: "column", gap: "8px" }}
            >
              {[0, 1].map((set) => (
                <div key={set} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {[
                    { text: "Social media auto-post", cat: "Marketing", color: "#B1D997", status: "done" },
                    { text: "CRM Lead enrichment", cat: "Sales", color: "#6DB6FF", status: "spin" },
                    { text: "Auto-Invoice parsing", cat: "Finance", color: "#FF8F6D", status: "done" },
                    { text: "Support Ticket routing", cat: "Operations", color: "#B39DFF", status: "spin" },
                    { text: "Customer sentiment check", cat: "Success", color: "#6DB6FF", status: "pending" },
                    { text: "Data sync to warehouse", cat: "DataHub", color: "#B1D997", status: "done" },
                  ].map((it, i) => (
                    <div key={i} style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "8px 12px", borderRadius: "10px",
                      background: resolvedTheme === 'dark' ? "rgba(255, 255, 255, 0.03)" : "#FFFFFF",
                      border: resolvedTheme === 'dark' ? "1px solid rgba(255, 255, 255, 0.06)" : "1px solid rgba(15, 23, 42, 0.08)",
                      boxShadow: resolvedTheme === 'dark' ? "0 4px 12px rgba(0,0,0,0.15)" : "0 4px 10px rgba(15,23,42,0.04)",
                      margin: isMobile ? "0 4px" : "0 12px"
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: it.color, display: "inline-block" }} />
                        <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                          <span style={{ fontFamily: F.inter, fontSize: "10.5px", fontWeight: 550, color: C.txtBright }}>{it.text}</span>
                          <span style={{ fontFamily: F.inter, fontSize: "8px", color: C.txtMuted }}>{it.cat}</span>
                        </div>
                      </div>
                      
                      <div style={{ display: "flex", alignItems: "center" }}>
                        {it.status === "done" && (
                          <div style={{ background: resolvedTheme === 'dark' ? "rgba(177, 217, 151, 0.1)" : "rgba(143, 188, 106, 0.1)", padding: "2px 6px", borderRadius: "6px", display: "flex", alignItems: "center", gap: "3px" }}>
                            <Check style={{ width: "9px", height: "9px", color: resolvedTheme === 'dark' ? "#B1D997" : "#8FBC6A" }} />
                            <span style={{ fontFamily: F.inter, fontSize: "8px", fontWeight: 600, color: resolvedTheme === 'dark' ? "#B1D997" : "#8FBC6A" }}>Active</span>
                          </div>
                        )}
                        {it.status === "spin" && (
                          <div style={{ background: resolvedTheme === 'dark' ? "rgba(109, 182, 255, 0.1)" : "rgba(0, 106, 220, 0.07)", padding: "2px 6px", borderRadius: "6px", display: "flex", alignItems: "center", gap: "4px" }}>
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} style={{ width: "8px", height: "8px", borderRadius: "50%", border: "1.5px solid var(--color-blue-mid)", borderTopColor: "transparent" }} />
                            <span style={{ fontFamily: F.inter, fontSize: "8px", fontWeight: 600, color: C.blueMid }}>Running</span>
                          </div>
                        )}
                        {it.status === "pending" && (
                          <div style={{ background: resolvedTheme === 'dark' ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.04)", padding: "2px 6px", borderRadius: "6px", display: "flex", alignItems: "center" }}>
                            <span style={{ fontFamily: F.inter, fontSize: "8px", fontWeight: 600, color: C.txtMuted }}>Idle</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Text Content */}
          <div style={{ textAlign: "center" }}>
            <h3 style={{ fontFamily: F.inter, fontSize: "17px", fontWeight: 700, color: C.blueMid, marginBottom: "4px" }}>
              Automate Repetitive Tasks
            </h3>
            <p style={{ fontFamily: F.inter, fontSize: "14px", color: C.txtMuted, lineHeight: 1.6 }}>
              We help you streamline internal operations with business workflow automation, replacing repetitive manual work with reliable, connected processes. For larger teams, this can extend into enterprise workflow automation and IT operations automation.
            </p>
          </div>
        </motion.div>

        {/* 2 – Automated Workflows (2cols Wide) - SIDE BY SIDE LAYOUT */}
        <motion.div {...fup(0.1)} initial="rest" whileHover="hover" className="md:col-span-2 flex flex-col md:flex-row items-center gap-4 relative overflow-hidden" style={{ ...card, padding: "12px" }}>
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(var(--color-blue-mid-rgb), 0.08) 0%, transparent 70%)", zIndex: 0 }} />

          <div style={{ position: "relative", flex: 1.2, height: "140px", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}>
            <div style={{ position: "relative", width: "240px", height: "120px", transform: "scale(0.85)" }}>
 
              {/* Connection Pipelines Grid Lines */}
              <svg width="240" height="120" style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
                <path d="M 24 24 L 120 60" stroke={resolvedTheme === 'dark' ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)"} strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 84 14 L 120 60" stroke={resolvedTheme === 'dark' ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)"} strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 174 19 L 120 60" stroke={resolvedTheme === 'dark' ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)"} strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 224 54 L 120 60" stroke={resolvedTheme === 'dark' ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)"} strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 194 104 L 120 60" stroke={resolvedTheme === 'dark' ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)"} strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 114 114 L 120 60" stroke={resolvedTheme === 'dark' ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)"} strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 34 94 L 120 60" stroke={resolvedTheme === 'dark' ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.08)"} strokeWidth="1" strokeDasharray="3 3" />
              </svg>

              {/* Central Glowing AI Star Node */}
              <div style={{
                position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
                width: "48px", height: "48px", borderRadius: "50%",
                border: resolvedTheme === 'dark' ? "1px solid rgba(255,255,255,0.15)" : "1px solid rgba(15,23,42,0.15)",
                background: resolvedTheme === 'dark' ? "rgba(255,255,255,0.05)" : "#FFFFFF",
                backdropFilter: "blur(16px)", display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: resolvedTheme === 'dark' ? "0 0 30px rgba(109,182,255,0.25)" : "0 8px 24px rgba(0, 106, 220, 0.12), 0 0 15px rgba(0, 106, 220, 0.05)",
                zIndex: 20
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" fill="#ACD791" stroke="#ACD791" strokeWidth="2" />
                </svg>
              </div>
 
              {/* Animated Data Packets */}
              {[...Array(7)].map((_, i) => {
                const positions = [
                  { x: 10, y: 10 }, { x: 70, y: 0 }, { x: 160, y: 5 },
                  { x: 210, y: 40 }, { x: 180, y: 90 }, { x: 100, y: 100 }, { x: 20, y: 80 }
                ];
                const pos = positions[i] || { x: 0, y: 0 };
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 0, y: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      x: [pos.x - 120, 0],
                      y: [pos.y - 60, 0],
                    }}
                    transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.35, ease: "linear" }}
                    style={{
                      position: "absolute", top: "50%", left: "50%",
                      width: "4px", height: "4px",
                      background: resolvedTheme === 'dark' ? "#ACD791" : "#8FBC6A",
                      borderRadius: "50%",
                      boxShadow: resolvedTheme === 'dark' ? "0 0 6px #ACD791" : "0 0 4px #8FBC6A",
                      zIndex: 15
                    }}
                  />
                );
              })}
 
              {/* Elegant Interactive Floating Platform Nodes */}
              {[
                { x: 10, y: 10, icon: <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.034l4.71 6.225 5.5-6.225zm-4.66 17.513h1.833L7.084 4.126H5.117l8.467 15.637z" /></svg> },
                { x: 70, y: 0, icon: <svg width="13" height="13" viewBox="0 0 38 38"><path d="M11.4 0a5.7 5.7 0 000 11.4 5.7 5.7 0 000-11.4zM0 11.4a5.7 5.7 0 005.7 5.7c3.1 0 5.7-2.6 5.7-5.7H0zm5.7 5.7a5.7 5.7 0 000 11.4 5.7 5.7 0 000-11.4zM11.4 22.8a5.7 5.7 0 00-5.7 5.7c0 3.1 2.6 5.7 5.7 5.7s5.7-2.6 5.7-5.7h-5.7zm5.7-11.4a5.7 5.7 0 005.7 5.7H22.8c3.1 0 5.7-2.6 5.7-5.7s-2.6-5.7-5.7-5.7z" fill="currentColor" /></svg> },
                { x: 160, y: 5, icon: <svg width="12" height="12" viewBox="0 0 100 100"><path d="M10 10v80h80V10H10zm11 11h58v58H21V21zm9 8v29l32-15V14l-32 15z" fill="currentColor" /></svg> },
                { x: 210, y: 40, icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.06 13.5H8.94V8.5h6.12v1.85h-3.9v1.44h3.69v1.61h-3.69v1.4h3.9v1.7z" /></svg> },
                { x: 180, y: 90, icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" /></svg> },
                { x: 100, y: 100, icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg> },
                { x: 20, y: 80, icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><path d="M9 9h.01" /><path d="M15 9h.01" /></svg> },
              ].map((pos, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 4 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    position: "absolute", top: pos.y, left: pos.x,
                    width: "32px", height: "32px", borderRadius: "10px",
                    background: resolvedTheme === 'dark' ? "rgba(255, 255, 255, 0.03)" : "#FFFFFF",
                    border: resolvedTheme === 'dark' ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid rgba(15, 23, 42, 0.12)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    backdropFilter: "blur(4px)",
                    boxShadow: resolvedTheme === 'dark' ? "0 4px 10px rgba(0,0,0,0.3)" : "0 4px 12px rgba(15, 23, 42, 0.08)",
                    color: resolvedTheme === 'dark' ? "#D5DBE6" : "#0F172A",
                    zIndex: 10
                  }}
                >
                  {pos.icon}
                </motion.div>
              ))}

            </div>
          </div>
 
          <div style={{ flex: 1, textAlign: "center" }}>
            <h3 style={{ fontFamily: F.inter, fontSize: "17px", fontWeight: 700, color: C.blueMid, marginBottom: "4px" }}>Workflow Automation Platform</h3>
            <p style={{ fontFamily: F.inter, fontSize: "14px", color: C.txtMuted, lineHeight: 1.5 }}>Build intelligent workflows across your tools with a workflow automation platform designed to connect triggers, AI agents, approvals, data, and actions.</p>
          </div>
        </motion.div>

        {/* 3 – Real-Time Intelligence (1col) */}
        <motion.div {...fup(0.2)} initial="rest" whileHover="hover" style={{ ...card, padding: "12px" }}>
          <div style={{ position: "relative", width: "100%", height: "140px", marginBottom: "16px", display: "flex", justifyContent: "center", alignItems: "center" }}>
            {/* Background Stacks */}
            <div style={{ position: "absolute", top: "10px", width: "88%", height: "120px", background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", borderRadius: "16px", border: "1px solid var(--color-border)", transform: "translateY(-10px) scale(0.94)", zIndex: 0, opacity: 0.4 }} />
            <div style={{ position: "absolute", top: "20px", width: "88%", height: "120px", background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", borderRadius: "16px", border: "1px solid var(--color-border)", transform: "translateY(-5px) scale(0.97)", zIndex: 1, opacity: 0.7 }} />

            {/* Main Visual Container */}
            <motion.div
              style={{
                position: "relative", width: "88%", height: "120px",
                background: resolvedTheme === 'dark' ? C.bgCard : "#FFFFFF",
                borderRadius: "16px",
                border: resolvedTheme === 'dark' ? `1px solid ${C.border}` : "1px solid rgba(15, 23, 42, 0.1)",
                boxShadow: resolvedTheme === 'dark' ? "0 20px 40px rgba(0,0,0,0.4)" : "0 10px 24px rgba(15, 23, 42, 0.05), 0 2px 6px rgba(15, 23, 42, 0.03)",
                zIndex: 2, padding: "10px", overflow: "hidden"
              }}
            >
              {/* Premium Command Search Bar */}
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                background: resolvedTheme === 'dark' ? "var(--color-bg-input)" : "#F8FAFC",
                border: resolvedTheme === 'dark' ? "1px solid var(--color-border)" : "1px solid rgba(15, 23, 42, 0.08)",
                borderRadius: "8px", padding: "4px 6px", marginBottom: "8px"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Search style={{ width: "9px", height: "9px", color: resolvedTheme === 'dark' ? "#8E95A3" : "#64748B" }} />
                  <span style={{ fontFamily: F.inter, fontSize: "9px", color: resolvedTheme === 'dark' ? "#8E95A3" : "#64748B", fontWeight: 450 }}>Research market channels...</span>
                </div>
                <span style={{ fontFamily: F.inter, fontSize: "8px", color: C.txtMuted, background: resolvedTheme === 'dark' ? "rgba(255,255,255,0.06)" : "rgba(15, 23, 42, 0.05)", padding: "1px 4px", borderRadius: "3px" }}>⌘K</span>
              </div>

              {/* High-Contrast Interactive Insight Rows */}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {[
                  { text: "Software & SaaS Industry", val: "+14.6%", cat: "High Match", color: "#6DB6FF" },
                  { text: "Enterprise Workflow Audit", val: "Verified", cat: "Ops", color: "#ACD791" },
                  { text: "AI Automation Readiness", val: "Ready", cat: "Strategy", color: "#B39DFF" },
                ].map((it, i) => (
                  <motion.div
                    key={i}
                    variants={{ rest: { x: 0 }, hover: { x: 6 } }}
                    transition={{ delay: i * 0.05, duration: 0.35 }}
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      background: resolvedTheme === 'dark' ? "rgba(255, 255, 255, 0.02)" : "#F8FAFC",
                      border: resolvedTheme === 'dark' ? "1px solid rgba(255, 255, 255, 0.04)" : "1px solid rgba(15, 23, 42, 0.06)",
                      borderRadius: "6px", padding: "4px 8px"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: it.color }} />
                      <span style={{ fontFamily: F.inter, fontSize: "8.5px", fontWeight: 550, color: C.txtBright }}>{it.text}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <span style={{ fontFamily: F.inter, fontSize: "7.5px", color: C.txtMuted }}>{it.cat}</span>
                      <span style={{ fontFamily: F.inter, fontSize: "8px", fontWeight: 600, color: it.color }}>{it.val}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
          <div style={{ textAlign: "center" }}>
            <h3 style={{ fontFamily: F.inter, fontSize: "17px", fontWeight: 700, color: C.blueMid, marginBottom: "4px" }}>Real-Time Intelligence</h3>
            <p style={{ fontFamily: F.inter, fontSize: "14px", color: C.txtMuted, lineHeight: 1.6 }}>Make faster, better decisions with live operational data, connected workflows, and AI-powered insights.</p>
          </div>
        </motion.div>

        {/* 4 – Custom AI Agent (1col) */}
        <motion.div {...fup(0.3)} initial="rest" whileHover="hover" style={{ ...card, padding: "12px" }}>
          <div style={{ position: "relative", height: "140px", marginBottom: "16px", display: "flex", flexDirection: "column", borderRadius: "16px", overflow: "hidden", border: resolvedTheme === 'dark' ? `1px solid ${C.border}` : "1px solid rgba(15, 23, 42, 0.1)", background: resolvedTheme === 'dark' ? C.bgCard : "#FFFFFF", boxShadow: resolvedTheme === 'dark' ? "0 20px 40px rgba(0,0,0,0.4)" : "0 10px 24px rgba(15, 23, 42, 0.05)" }}>
            {/* VS Code/Arc Mac-style Window Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", background: resolvedTheme === 'dark' ? "rgba(255, 255, 255, 0.01)" : "#F8FAFC", borderBottom: resolvedTheme === 'dark' ? "1px solid rgba(255, 255, 255, 0.06)" : "1px solid rgba(15, 23, 42, 0.08)" }}>
              <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
                <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#FF5F56" }} />
                <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#FFBD2E" }} />
                <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#27C93F" }} />
              </div>

              {/* Clean Active Editor Tabs */}
              <div style={{ display: "flex", gap: "4px", margin: "0 10px", flex: 1 }}>
                <div style={{
                  background: resolvedTheme === 'dark' ? "rgba(255, 255, 255, 0.04)" : "#FFFFFF",
                  borderTop: resolvedTheme === 'dark' ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(15,23,42,0.08)",
                  borderLeft: resolvedTheme === 'dark' ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(15,23,42,0.08)",
                  borderRight: resolvedTheme === 'dark' ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(15,23,42,0.08)",
                  borderBottom: "none",
                  borderRadius: "5px 5px 0 0",
                  padding: "2px 8px",
                  fontFamily: F.inter,
                  fontSize: "8px",
                  fontWeight: 600,
                  color: C.txtBright,
                  display: "flex",
                  alignItems: "center",
                  gap: "4px"
                }}>
                  <Bot style={{ width: "8px", height: "8px", color: "var(--color-blue-mid)" }} />
                  agent.py
                </div>
                <div style={{ fontFamily: F.inter, fontSize: "8px", color: C.txtMuted, padding: "2px 4px", opacity: 0.6 }}>config.yml</div>
              </div>

              <div style={{ background: resolvedTheme === 'dark' ? "rgba(255, 255, 255, 0.04)" : "rgba(15, 23, 42, 0.05)", border: resolvedTheme === 'dark' ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid rgba(15, 23, 42, 0.08)", borderRadius: "4px", padding: "2px 6px", fontSize: "8px", color: C.txtMuted, fontFamily: F.inter, fontWeight: 500 }}>
                Python
              </div>
            </div>

            {/* Code Content Editor */}
            <div style={{ position: "relative", flex: 1, overflow: "hidden", padding: "8px 0", background: resolvedTheme === 'dark' ? "#0A0D14" : "#FAFBFD" }}>
              <div style={{ position: "absolute", inset: 0, zIndex: 5, background: `linear-gradient(to bottom, transparent 40%, ${resolvedTheme === 'dark' ? '#0A0D14' : '#FAFBFD'} 100%)`, pointerEvents: "none" }} />

              <motion.div
                animate={{ y: [0, -180] }}
                transition={{ duration: 16, ease: "linear", repeat: Infinity }}
                style={{ display: "flex", flexDirection: "column", gap: "6px" }}
              >
                {[0, 1].map((set) => (
                  <div key={set} style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    {[
                      { l: 1, c: "# Auto-initialize scheduler agent", t: "comment" },
                      { l: 2, c: "self.activation_limit =", v: "24", t: "normal" },
                      { l: 3, c: "self.current_mode = ", v: '"active_routing"', t: "normal" },
                      { l: 4, c: "def evaluate_incoming_leads(self, count):", t: "def" },
                      { l: 5, c: "if count > self.activation_limit:", t: "keyword", indent: true },
                      { l: 6, c: "self.dispatch_agent(mode='scale')", t: "normal", indent: true },
                      { l: 7, c: "return self.current_mode", t: "keyword", indent: true },
                    ].map((line, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", padding: "0 12px" }}>
                        <div style={{ minWidth: "12px", fontFamily: "monospace", fontSize: "8px", color: resolvedTheme === 'dark' ? "#3E4451" : "#94A3B8", textAlign: "right" }}>
                          {line.l}
                        </div>
                        <div style={{ fontFamily: "monospace", fontSize: "9px", lineHeight: "1.4", color: resolvedTheme === 'dark' ? "#ABB2BF" : "#383A42", whiteSpace: "pre" }}>
                          {line.indent && "  "}
                          {line.t === "comment" && <span style={{ color: "#5C6370", fontStyle: "italic" }}>{line.c}</span>}
                          {line.t === "def" && (
                            <>
                              <span style={{ color: resolvedTheme === 'dark' ? "#C678DD" : "#A626A2", fontWeight: 600 }}>def </span>
                              <span style={{ color: resolvedTheme === 'dark' ? "#61AFEF" : "#4078F2" }}>{line.c.substring(4)}</span>
                            </>
                          )}
                          {line.t === "keyword" && (
                            <>
                              <span style={{ color: resolvedTheme === 'dark' ? "#C678DD" : "#A626A2", fontWeight: 600 }}>{line.c.split(" ")[0]} </span>
                              <span>{line.c.substring(line.c.split(" ")[0].length + 1)}</span>
                            </>
                          )}
                          {line.t === "normal" && <span>{line.c}</span>}
                          {line.v && <span style={{ color: resolvedTheme === 'dark' ? "#98C379" : "#50A14F" }}>{line.v}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <h3 style={{ fontFamily: F.inter, fontSize: "17px", fontWeight: 700, color: C.blueMid, marginBottom: "4px" }}>Custom AI Agent Development</h3>
            <p style={{ fontFamily: F.inter, fontSize: "14px", color: C.txtMuted, lineHeight: 1.6 }}>We develop custom AI agents and AI automation services that integrate seamlessly with your existing tools, systems, and business processes.</p>
          </div>
        </motion.div>

        {/* 5 – AI Strategy Consulting (1col) */}
        <motion.div {...fup(0.4)} initial="rest" whileHover="hover" style={{ ...card, padding: "12px" }}>
          <div style={{ position: "relative", height: "140px", marginBottom: "16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ transform: "scale(0.95)", transformOrigin: "center" }}>
              <svg width="220" height="130" viewBox="0 0 220 130">
              <motion.path
                d="M110 65 L40 25 M110 65 L60 110 M110 65 L170 30 M110 65 L190 90"
                stroke={resolvedTheme === 'dark' ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.1)"} strokeWidth="1.5" strokeDasharray="4 4"
                variants={{ rest: { strokeDashoffset: [0, -20] } }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
              />

              {/* Dynamic Connecting Lines Backdrops */}
              <circle cx="40" cy="25" r="16" fill={resolvedTheme === 'dark' ? C.bgCard : "#FFFFFF"} stroke={resolvedTheme === 'dark' ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.12)"} strokeWidth="1.5" style={{ filter: resolvedTheme === 'dark' ? "none" : "drop-shadow(0 2px 6px rgba(0,0,0,0.04))" }} />
              <rect x="34" y="19" width="3" height="12" fill="#545B7D" rx="1" />
              <rect x="40" y="15" width="3" height="16" fill="var(--color-text-muted)" rx="1" />
              <rect x="46" y="23" width="3" height="8" fill="#545B7D" rx="1" />

              <circle cx="60" cy="110" r="12" fill={resolvedTheme === 'dark' ? C.bgCard : "#FFFFFF"} stroke={resolvedTheme === 'dark' ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.12)"} strokeWidth="1.5" style={{ filter: resolvedTheme === 'dark' ? "none" : "drop-shadow(0 2px 6px rgba(0,0,0,0.04))" }} />
              <circle cx="60" cy="110" r="4" fill="#6DB6FF" />

              <circle cx="170" cy="30" r="10" fill={resolvedTheme === 'dark' ? C.bgCard : "#FFFFFF"} stroke={resolvedTheme === 'dark' ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.12)"} strokeWidth="1.5" />
              <circle cx="170" cy="30" r="3" fill="#B1D997" />

              <motion.circle
                cx="190" cy="90" r="18" fill="rgba(172,215,145,0.08)" stroke="rgba(172,215,145,0.3)"
                variants={{ rest: { scale: [1, 1.12, 1], opacity: [0.8, 1, 0.8] } }} transition={{ duration: 3, repeat: Infinity }}
              />
              <path d="M190 82L193.37 88.83L200.9 89.92L195.45 95.23L196.74 102.72L190 99.18L183.26 102.72L184.55 95.23L179.1 89.92L186.63 88.83L190 82Z" fill="#ACD791" />

              {/* Pulsing Central Hub Node */}
              <motion.circle cx="110" cy="65" r="7" fill="#6DB6FF" variants={{ rest: { scale: [1, 1.3, 1], filter: ["blur(0px)", "blur(1.5px)", "blur(0px)"] } }} transition={{ duration: 2.5, repeat: Infinity }} />
              <circle cx="110" cy="65" r="4" fill="#FFFFFF" />
            </svg>
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <h3 style={{ fontFamily: F.inter, fontSize: "17px", fontWeight: 700, color: C.blueMid, marginBottom: "4px" }}>AI Automation Services & Strategy Consulting</h3>
            <p style={{ fontFamily: F.inter, fontSize: "14px", color: C.txtMuted, lineHeight: 1.6 }}>Get expert guidance to identify automation opportunities, design the right architecture, and implement AI solutions around measurable business goals. We also design AI business process automation for repeatable, high-volume workflows.</p>
          </div>
        </motion.div>

      </div>
      </div>

      <SectionGlow />
    </section>
  );
}




export function DataAnalysis() {
  const isMobile = useMobile(1023);
  return (
    <Section id="data-analysis">
      <div style={{ 
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center", 
        justifyContent: "center", 
        textAlign: "center",
        minHeight: isMobile ? "auto" : "600px",
        padding: isMobile ? "12px 0" : "100px 32px",
        width: "100%",
        maxWidth: "100%",
        overflow: "hidden"
      }}>

      {/* Badge matching live site */}
      <div style={{
        display: "inline-flex", alignItems: "center", gap: "8px",
        padding: "6px 16px", borderRadius: "20px",
        background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", border: `1px solid var(--color-border)`,
        marginBottom: isMobile ? "20px" : "32px",
      }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--color-blue-mid)" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
        <span style={{ fontFamily: F.inter, fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: C.txtBright }}>
          WE ANALYZE YOUR DATA
        </span>
      </div>

      <div style={{ maxWidth: "1000px", margin: "0 auto", width: "100%", padding: "0" }}>
        <ScrollRevealText
          className="justify-center text-center"
          words={[
            { text: "We" },
            { text: "analyze" },
            { text: "your" },
            { text: "data," },
            { text: "users," },
            { text: "systems," },
            { text: "and" },
            { text: "processes" },
            { text: "to" },
            { text: "identify" },
            { text: "what" },
            { text: "to" },
            { text: "automate", italic: true, accentColor: "#ACD791" },
            { text: "and" },
            { text: "where" },
            { text: "AI" },
            { text: "can" },
            { text: "create" },
            { text: "measurable", italic: true, accentColor: "#ACD791" },
            { text: "value.", italic: true, accentColor: "#ACD791", newLine: !isMobile },
            { text: "Our" },
            { text: "AI" },
            { text: "automation" },
            { text: "services" },
            { text: "include" },
            { text: "workflow" },
            { text: "design," },
            { text: "custom", italic: true, accentColor: "#ACD791" },
            { text: "AI", italic: true, accentColor: "#ACD791" },
            { text: "agents,", italic: true, accentColor: "#ACD791" },
            { text: "integrations," },
            { text: "implementation," },
            { text: "and" },
            { text: "optimization.", italic: true, accentColor: "#ACD791" },
          ]}
          fontFamily={F.inter}
          fontSize={isMobile ? "22px" : "clamp(18px, 2.5vw, 30px)"}
          color="var(--color-text-muted)"
          italicFontFamily={F.serif}
          lineHeight={isMobile ? 1.3 : 1.4}
        />
      </div>

      {/* Trusted Brands Marquee */}
      <div style={{ 
        marginTop: isMobile ? "36px" : "120px", 
        width: "100%", 
        maxWidth: "1200px", 
        zIndex: 1,
        paddingBottom: isMobile ? "0px" : "0"
      }}>
        <p style={{
          fontFamily: "var(--font-inter), Inter, sans-serif",
          fontSize: isMobile ? "14px" : "18px",
          color: "var(--color-text-muted)",
          marginBottom: isMobile ? "20px" : "48px",
          fontWeight: 400,
          letterSpacing: "0.01em"
        }}>
          Trusted by thousands of companies and investors all over the world
        </p>
        <BrandsMarquee />
      </div>
    </div>
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// BENEFITS
// ═══════════════════════════════════════════════════════════════════════════════

const BenefitCard = memo(function BenefitCard({ card, i }: { card: any, i: number }) {
  const [hovered, setHovered] = useState(false);
  const { resolvedTheme } = useTheme();
  const isMobile = useMobile(768);

  return (
    <motion.div
      {...fup(i * 0.1)}
      initial="rest"
      whileHover="hover"
      animate="rest"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        background: C.bgCard,
        borderRadius: "28px",
        padding: isMobile ? "24px 16px" : "32px 0",
        overflow: "hidden",
        border: `1.5px solid ${C.border}`,
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: isMobile ? "auto" : "340px",
        boxShadow: resolvedTheme === 'dark' ? "0 15px 45px -10px rgba(0,0,0,0.6)" : "0 10px 30px -10px rgba(0,0,0,0.05)",
        cursor: "default",
        transform: "translate3d(0,0,0)",
        willChange: "transform"
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, var(--color-border), transparent)", zIndex: 2 }} />
      <div style={{ position: "absolute", bottom: 0, left: "20%", right: "20%", height: "1.5px", background: "linear-gradient(90deg, transparent, var(--color-border), transparent)", pointerEvents: "none", zIndex: 2 }} />
      <div style={{ 
        width: "100%", 
        height: isMobile ? "130px" : "160px", 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        position: "relative", 
        zIndex: 1,
        marginBottom: isMobile ? "12px" : "20px"
      }}>
        <div style={{ transform: isMobile ? "scale(0.8)" : "scale(0.9)" }}>
          <card.Icon hovered={hovered} />
        </div>
      </div>
      <div style={{ padding: isMobile ? "0 8px" : "0 28px", position: "relative", zIndex: 1 }}>
        <motion.h3
          variants={{ rest: { color: C.blueMid }, hover: { color: "#94D1FF" } }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontFamily: F.inter, fontSize: "17px", fontWeight: 700, marginBottom: "8px", lineHeight: 1.3 }}
        >
          {card.title}
        </motion.h3>
        <p style={{ fontFamily: F.inter, fontSize: "14px", color: C.txtMuted, lineHeight: 1.6, marginBottom: 0 }}>
          {card.desc}
        </p>
      </div>
    </motion.div>
  );
});

const AIStrategyGrowthGraph = memo(function AIStrategyGrowthGraph({ hovered, resolvedTheme }: { hovered: boolean; resolvedTheme?: string }) {
  const [phase, setPhase] = useState(0);
  const requestRef = useRef<number | null>(null);
  
  useEffect(() => {
    let lastTime = performance.now();
    const animate = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      
      // Auto-play infinite wave propagation, slightly accelerated on hover for kinetic feedback
      setPhase((prev) => prev + (hovered ? 2.0 : 1.0) * delta);
      requestRef.current = requestAnimationFrame(animate);
    };
    
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [hovered]);

  const startX = 10;
  const endX = 230;
  const step = 4;
  const points: [number, number][] = [];
  
  for (let x = startX; x <= endX; x += step) {
    const progress = (x - startX) / (endX - startX);
    // Math wave mapping: climbs from y=120 down to y=40 organically with stable endpoints
    const baseY = 120 - progress * 80;
    const wave = Math.sin(progress * Math.PI * 2.5 - phase) * 8 * Math.sin(progress * Math.PI);
    points.push([x, baseY + wave]);
  }
  
  const linePath = `M ${points.map(([x, y]) => `${x},${y}`).join(" L ")}`;
  const areaPath = `${linePath} L ${endX},150 L ${startX},150 Z`;

  // Track dynamic nodes moving directly along the wave curvature
  const getNodePos = (progress: number): [number, number] => {
    const x = startX + progress * (endX - startX);
    const baseY = 120 - progress * 80;
    const wave = Math.sin(progress * Math.PI * 2.5 - phase) * 8 * Math.sin(progress * Math.PI);
    return [x, baseY + wave];
  };

  const node1 = getNodePos(0.25);
  const node2 = getNodePos(0.65);
  const node3 = getNodePos(1.0); // Perfect peak node (remains mathematically anchored at x=230, y=40)

  const isDark = resolvedTheme === "dark";
  const lineColor = isDark ? "#38BDF8" : "#2563EB"; // Neon cyan/blue vs deep vibrant cobalt
  const accentColor = isDark ? "#ACD791" : "#8FBC6A"; // Premium brand green (adaptive)
  const gridColor = isDark ? "rgba(228, 233, 242, 0.06)" : "rgba(15, 23, 42, 0.05)";

  return (
    <svg 
      width="100%" 
      height="100%" 
      viewBox="0 0 240 160" 
      preserveAspectRatio="xMidYMid meet"
      style={{ 
        overflow: "visible",
        width: "240px",
        height: "160px"
      }}
    >
      <defs>
        {/* Futuristic glowing dropshadow */}
        <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        
        {/* Soft background wave fill gradient */}
        <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lineColor} stopOpacity={isDark ? 0.28 : 0.18} />
          <stop offset="100%" stopColor={lineColor} stopOpacity={0} />
        </linearGradient>

        {/* Multi-stop glowing line path gradient */}
        <linearGradient id="chartLineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={lineColor} />
          <stop offset="50%" stopColor="#818CF8" />
          <stop offset="100%" stopColor={accentColor} />
        </linearGradient>
      </defs>

      {/* Cyber Grid Coordinates */}
      <g stroke={gridColor} strokeWidth="1" strokeDasharray="3 3">
        <line x1="10" y1="40" x2="230" y2="40" />
        <line x1="10" y1="80" x2="230" y2="80" />
        <line x1="10" y1="120" x2="230" y2="120" />
        <line x1="65" y1="20" x2="65" y2="150" />
        <line x1="120" y1="20" x2="120" y2="150" />
        <line x1="175" y1="20" x2="175" y2="150" />
      </g>

      {/* Base X-Axis line */}
      <line x1="10" y1="150" x2="230" y2="150" stroke={gridColor} strokeWidth="1.5" />

      {/* Shaded dynamic gradient area under curve */}
      <path d={areaPath} fill="url(#chartAreaGrad)" />

      {/* Hardware-accelerated dynamic main line */}
      <path 
        d={linePath} 
        fill="none" 
        stroke="url(#chartLineGrad)" 
        strokeWidth="3.5" 
        strokeLinecap="round"
        style={{
          filter: hovered ? "url(#neonGlow)" : "none",
          transition: "filter 0.3s ease"
        }}
      />

      {/* Multi-frequency pulsing data tracking nodes */}
      {/* Node 1 (Low freq pulse) */}
      <g transform={`translate(${node1[0]}, ${node1[1]})`}>
        <circle r="7" fill={lineColor} opacity="0.3">
          <animate attributeName="r" values="5;10;5" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle r="4" fill="url(#chartLineGrad)" stroke={isDark ? "#04070D" : "#FFF"} strokeWidth="1.5" />
      </g>

      {/* Node 2 (Medium freq pulse) */}
      <g transform={`translate(${node2[0]}, ${node2[1]})`}>
        <circle r="7" fill="#818CF8" opacity="0.3">
          <animate attributeName="r" values="5;10;5" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle r="4" fill="url(#chartLineGrad)" stroke={isDark ? "#04070D" : "#FFF"} strokeWidth="1.5" />
      </g>

      {/* Node 3 (High freq pulse at stable peak endpoint) */}
      <g transform={`translate(${node3[0]}, ${node3[1]})`}>
        <circle r="9" fill={accentColor} opacity="0.25">
          <animate attributeName="r" values="5;13;5" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle r="4" fill={accentColor} stroke={isDark ? "#04070D" : "#FFF"} strokeWidth="2" />
      </g>
    </svg>
  );
});

const benefitCards = [
  {
    title: "Real-Time Intelligence",
    desc: "Access accurate, real-time data to drive smarter decisions across connected workflows and business operations.",
    Icon: function RadarSweep({ hovered }: { hovered: boolean }) {
      return (
        <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
          <style>{`
            .radar-panel {
              position: relative;
              width: 160px;
              height: 160px;
              border-radius: 50%;
              border: 1px solid var(--color-border);
              box-shadow: 
                inset 0 0 0 26px transparent,
                inset 0 0 0 27px var(--color-border),
                inset 0 0 0 53px transparent,
                inset 0 0 0 54px var(--color-border);
              overflow: hidden;
              animation: breathing 8s infinite ease-in-out;
              will-change: transform, opacity;
            }
            
            @keyframes breathing {
              0%, 100% { transform: scale(0.96); opacity: 0.7; }
              50% { transform: scale(1.02); opacity: 1; }
            }
            
            .radar-panel:before {
              content: '';
              display: block;
              position: absolute;
              top: 0;
              left: 50%;
              width: 1px;
              height: 100%;
              background: var(--color-border);
            }
            
            .radar-panel:after {
              content: '';
              display: block;
              position: absolute;
              top: 50%;
              left: 0;
              width: 100%;
              height: 1px;
              background: var(--color-border);
            }
            
            .radar-scanner {
              position: absolute;
              top: 0;
              left: 0;
              width: 160px;
              height: 160px;
              background: conic-gradient(from 0deg, transparent 70%, rgba(var(--color-blue-mid-rgb), 0.2) 99%, var(--color-blue-mid) 100%);
              border-radius: 50%;
              transform-origin: center;
              animation: scanning 4s infinite linear;
              will-change: transform;
            }
            
            .radar-targets {
              list-style: none;
              margin: 0;
              padding: 0;
            }
            
            .radar-target {
              display: block;
              position: absolute;
              width: 6px;
              height: 6px;
              border-radius: 50%;
              background: #6DB6FF;
              box-shadow: 0 0 10px #6DB6FF;
              opacity: 0;
              animation: target-pulse 4s infinite linear;
              will-change: opacity, transform;
            }

            @keyframes scanning {
              100% { transform: rotate(360deg); }
            }
            
            @keyframes target-pulse {
              1% { opacity: 0.5; transform: scale(2.5); }
              3% { opacity: 1; transform: scale(1.5); }
              60% { opacity: 0; transform: scale(0.6); }
            }
          `}</style>

          <div className="radar-panel">
            <div 
              className="radar-scanner" 
              style={{ 
                animationPlayState: 'running',
                opacity: hovered ? 1 : 0.35,
                transition: 'opacity 0.6s ease'
              }} 
            />
            <ul className="radar-targets">
              <li className="radar-target" style={{ animationDelay: "2250ms", top: "30%", left: "30%", opacity: hovered ? 1 : 0.15, transition: 'opacity 0.8s ease' }} />
              <li className="radar-target" style={{ animationDelay: "3200ms", top: "15%", left: "60%", opacity: hovered ? 1 : 0.15, transition: 'opacity 0.8s ease' }} />
              <li className="radar-target" style={{ animationDelay: "5050ms", top: "70%", left: "80%", opacity: hovered ? 1 : 0.15, transition: 'opacity 0.8s ease' }} />
              <li className="radar-target" style={{ animationDelay: "1100ms", top: "60%", left: "20%", opacity: hovered ? 1 : 0.15, transition: 'opacity 0.8s ease' }} />
              <li className="radar-target" style={{ animationDelay: "3000ms", top: "30%", left: "50%", opacity: hovered ? 1 : 0.15, transition: 'opacity 0.8s ease' }} />
            </ul>
          </div>
        </div>
      );
    }
  },
  {
    title: "AI Strategy & Growth",
    desc: "Get expert guidance to implement intelligent workflow automation that supports measurable business outcomes.",
    Icon: function Bars({ hovered }: { hovered: boolean }) {
      const { resolvedTheme } = useTheme();
      return <AIStrategyGrowthGraph hovered={hovered} resolvedTheme={resolvedTheme} />;
    }
  },
  {
    title: "Custom AI Solutions",
    desc: "We develop custom AI solutions that integrate with your tools and extend your automation platform as your needs grow, from marketing automation to operational workflows.",
    Icon: function Nodes({ hovered }: { hovered: boolean }) {
      return (
        <svg width="200" height="160" viewBox="0 0 210 200">
          <motion.g
            animate={{
              rotate: 360,
              scale: hovered ? 1.08 : 1
            }}
            transition={{
              rotate: { duration: hovered ? 15 : 45, repeat: Infinity, ease: "linear" },
              scale: { duration: 0.5, ease: "easeOut" }
            }}
            style={{ transformOrigin: "105px 100px", willChange: "transform" }}
          >
            <line x1="105" y1="100" x2="50" y2="50" stroke="var(--color-border)" strokeWidth="2" />
            <line x1="105" y1="100" x2="160" y2="45" stroke="var(--color-border)" strokeWidth="2" />
            <line x1="105" y1="100" x2="35" y2="115" stroke="var(--color-border)" strokeWidth="2" />
            <line x1="105" y1="100" x2="175" y2="125" stroke="var(--color-border)" strokeWidth="2" />
            <line x1="105" y1="100" x2="115" y2="165" stroke="var(--color-border)" strokeWidth="2" />
            <circle cx="50" cy="50" r="4.5" fill="var(--color-bg-card-alt)" stroke="var(--color-border)" strokeWidth="1" />
            <circle cx="160" cy="45" r="4.5" fill="var(--color-bg-card-alt)" stroke="var(--color-border)" strokeWidth="1" />
            <circle cx="35" cy="115" r="4.5" fill="var(--color-bg-card-alt)" stroke="var(--color-border)" strokeWidth="1" />
            <circle cx="175" cy="125" r="4.5" fill="var(--color-bg-card-alt)" stroke="var(--color-border)" strokeWidth="1" />
            <circle cx="115" cy="165" r="4.5" fill="var(--color-bg-card-alt)" stroke="var(--color-border)" strokeWidth="1" />
            <circle cx="105" cy="100" r="14" fill="var(--color-bg-card-alt)" stroke="var(--color-border)" strokeWidth="1" />
            <circle cx="105" cy="100" r="9" fill="rgba(var(--color-blue-mid-rgb), 0.1)" stroke="rgba(var(--color-blue-mid-rgb), 0.3)" strokeWidth="0.5" />
            <circle cx="105" cy="100" r="2" fill="#6DB6FF" />
            {[0, 60, 120, 180, 240, 300].map(angle => {
              const r = 5.5;
              const x = 105 + r * Math.cos(angle * Math.PI / 180);
              const y = 100 + r * Math.sin(angle * Math.PI / 180);
              return <circle key={angle} cx={x} cy={y} r="1" fill="#6DB6FF" opacity="0.8" />;
            })}
            <circle cx="105" cy="100" r="10" fill="none" stroke="#6DB6FF" strokeWidth="0.5" strokeDasharray="1 3" opacity="0.4" />
          </motion.g>
        </svg>
      );
    }
  },
];

export function Benefits() {
  const isMobile = useMobile(768);
  return (
    <Section id="benefits">
      <Label icon="✦" text="BENEFITS" />
      <H2 plain="Why Choose " italic="Us?" />
      <Sub>Automate growth with intelligence, speed, and scalable enterprise process automation.</Sub>

      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
        gap: isMobile ? "16px" : "24px",
        marginTop: isMobile ? "0px" : "48px"
      }}>
        {benefitCards.map((card, i) => (
          <BenefitCard key={i} card={card} i={i} />
        ))}
      </div>
    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// FEATURES
// ═══════════════════════════════════════════════════════════════════════════════
export function Features() {
  const isMobile = useMobile(768);
  const items = [
    {
      title: "Workflow Automation",
      desc: "Automate complex business processes with a workflow automation platform built to improve speed, consistency, visibility, and efficiency.",
      Visual: ({ hovered }: { hovered: boolean }) => (
        <FeatureVisual hovered={hovered} i1={<GitBranch style={{ width: "30px", height: "30px" }} />} i2={<Brain style={{ width: "30px", height: "30px" }} />} />
      )
    },
    {
      title: "Custom AI Solutions",
      desc: "Build tailored AI systems that align with your business goals, processes, data, and automation priorities.",
      Visual: ({ hovered }: { hovered: boolean }) => (
        <FeatureVisual 
          hovered={hovered} 
          i1={
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><circle cx="4" cy="12" r="2" />
              <line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><circle cx="12" cy="10" r="2" />
              <line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><circle cx="20" cy="14" r="2" />
            </svg>
          } 
          i2={<Settings style={{ width: "30px", height: "30px" }} />} 
        />
      )
    },
    {
      title: "AI Assistant",
      desc: "Deploy intelligent virtual agents to streamline tasks.",
      Visual: ({ hovered }: { hovered: boolean }) => (
        <FeatureVisual hovered={hovered} i1={<Bot style={{ width: "32px", height: "32px" }} />} i2={<Sparkles style={{ width: "30px", height: "30px" }} />} />
      )
    },
    {
      title: "Sales Automation",
      desc: "Use AI to support sales automation, campaign execution, lead management, personalization, and customer engagement.",
      Visual: ({ hovered }: { hovered: boolean }) => (
        <FeatureVisual hovered={hovered} i1={<MoveDiagonal style={{ width: "28px", height: "28px" }} />} i2={<PieChart style={{ width: "28px", height: "28px" }} />} />
      )
    },
    {
      title: "Performance Tracking",
      desc: "Track automation results in real time so teams can identify bottlenecks, measure impact, and continuously improve workflows.",
      Visual: ({ hovered }: { hovered: boolean }) => (
        <FeatureVisual hovered={hovered} i1={<TrendingUp style={{ width: "30px", height: "30px" }} />} i2={<BarChart3 style={{ width: "30px", height: "30px" }} />} />
      )
    },
    {
      title: "Seamless Integrations",
      desc: "Connect your tools and apps to create a unified automation platform for AI-powered processes.",
      Visual: ({ hovered }: { hovered: boolean }) => (
        <FeatureVisual hovered={hovered} i1={<PlugZap style={{ width: "30px", height: "30px" }} />} i2={<Database style={{ width: "30px", height: "30px" }} />} />
      )
    },
  ];

  return (
    <Section id="features">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: isMobile ? "14px" : "4px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 14px", borderRadius: "100px", background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", border: "1px solid var(--color-border)" }}>
          <Layers style={{ width: "12px", height: "12px", color: "var(--color-blue-mid)" }} />
          <span style={{ fontFamily: F.inter, fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", color: C.txtBright }}>FEATURES</span>
        </div>
      </div>
      <div style={{ transform: isMobile ? "none" : "scale(0.85)", transformOrigin: "top center", marginBottom: isMobile ? "24px" : "8px" }}>
        <H2 plain="AI-Powered " italic="Automation Features" />
        <Sub style={{ marginBottom: isMobile ? "0px" : "12px" }}>Everything you need to automate operations, boost productivity, and connect AI-powered workflows.</Sub>
      </div>

      <div style={{ 
        display: "grid", 
        gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", 
        gap: isMobile ? "14px" : "10px", 
        maxWidth: "1050px", 
        margin: "0 auto",
        width: "100%"
      }}>
        {items.map((it, i) => (
          <FeatureCard key={i} it={it} i={i} />
        ))}
      </div>
    </Section>
  );
}

function FeatureCard({ it, i }: { it: any; i: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const isMobile = useMobile(768);
  return (
    <motion.div 
      {...fup(i * 0.05)} 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ ...card, border: `1px solid var(--color-border)`, borderRadius: "12px", padding: "16px", textAlign: "center", display: "flex", flexDirection: "column", gap: "8px", minHeight: isMobile ? "auto" : "220px", justifyContent: "flex-start" }}
    >
      <it.Visual hovered={isHovered} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <h3 style={{ fontFamily: F.inter, fontSize: "14px", fontWeight: 700, color: C.blueMid, marginBottom: "2px" }}>{it.title}</h3>
        <p style={{ fontFamily: F.inter, fontSize: "11.5px", color: C.txtMuted, lineHeight: 1.35 }}>{it.desc}</p>
      </div>
    </motion.div>
  );
}

// Sub-component to standardize the box-in-box visual pattern
function FeatureVisual({ hovered, i1, i2 }: { hovered: boolean; i1: React.ReactNode; i2: React.ReactNode }) {
  return (
    <div style={{ 
      position: "relative", width: "100%", height: "110px", 
      background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", 
      borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", 
      overflow: "hidden", border: "1px solid var(--color-border)",
      boxShadow: "inset 0 2px 10px rgba(0,0,0,0.2)"
    }}>
      <motion.div 
        animate={{ 
          background: hovered ? "var(--color-bg-input)" : "var(--color-bg-card)",
          boxShadow: hovered ? "0 0 20px var(--green-glow-40), 0 5px 20px rgba(0,0,0,0.3)" : "none",
          color: hovered ? "var(--color-green)" : "var(--color-text-faint)"
        }}
        style={{
          border: "1px solid var(--color-border)",
          borderRadius: "10px", padding: "8px 16px", display: "flex", alignItems: "center", gap: "12px"
        }}
        transition={{ duration: 0.3 }}
      >
        <div style={{ filter: hovered ? "drop-shadow(0 0 6px var(--color-green))" : "none", display: "flex", alignItems: "center" }}>{i1}</div>
        <div style={{ height: "24px", width: "1.2px", background: "var(--color-border)" }} />
        <div style={{ filter: hovered ? "drop-shadow(0 0 6px var(--color-green))" : "none", display: "flex", alignItems: "center" }}>{i2}</div>
      </motion.div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// COMPARISON — ScalePods vs Others
// ═══════════════════════════════════════════════════════════════════════════════
const pros = ["Fast setup with ready-to-deploy AI workflows", "Built to grow and adapt with you", "Real-time, AI-powered analytics", "Automates repetitive tasks and reduces operational overhead", "Expert support + AI guidance"];
const cons = ["Slower execution and manual setup", "Requires manual updates as you scale", "Limited or delayed reporting", "Higher labor costs, less automation", "Generic support or none at all"];

export function Comparison() {
  const { resolvedTheme } = useTheme();
  const isMobile = useMobile(768);
  return (
    <Section id="comparison">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: isMobile ? "14px" : "16px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          padding: "6px 14px", borderRadius: "100px",
          background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", border: "1px solid var(--color-border)",
        }}>
          <GitCompare style={{ width: "12px", height: "12px", color: "var(--color-blue-mid)" }} />
          <span style={{ fontFamily: F.inter, fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", color: C.txtBright }}>
            COMPARISON
          </span>
        </div>
      </div>
      <H2 plain="Why Choose ScalePods for " italic="Enterprise Process Automation" />
      <Sub>Understand the capabilities and outcomes you can expect from a scalable automation partner.</Sub>

      <div style={{ 
        maxWidth: "1100px", 
        margin: isMobile ? "0 auto 16px" : "60px auto 20px", 
        display: "grid", 
        gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(320px, 1fr))", 
        gap: isMobile ? "20px" : "32px" 
      }}>
        {/* ScalePods column */}
        <motion.div variants={fup(0)} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: isMobile ? "16px" : "24px" }}>
            {/* Cropped logo: 2193×377 ≈ 5.8:1 ratio → 200px wide × 34px tall */}
            <div style={{ position: "relative", width: "200px", height: "34px" }}>
              <Image
                src="/scalepods-navbar-logo.webp"
                alt="ScalePods"
                fill
                sizes="200px"
                style={{
                  objectFit: "contain",
                  objectPosition: "center center",
                  filter: resolvedTheme === "dark" ? "invert(1)" : "none",
                  transition: "filter 0.3s ease",
                }}
              />
            </div>
          </div>
          <div style={{ ...card, padding: isMobile ? "8px 16px" : "12px 24px" }}>
            {pros.map((item, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: "16px",
                padding: isMobile ? "16px 0" : "24px 0",
                borderBottom: i < pros.length - 1 ? `1px solid var(--color-border)` : "none",
              }}>
                <Check style={{ width: "16px", height: "16px", flexShrink: 0, color: C.green }} />
                <span style={{ fontFamily: F.inter, fontSize: isMobile ? "14px" : "15px", color: C.txtBright }}>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Others column */}
        <motion.div variants={fup(0.1)} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px", height: isMobile ? "34px" : "48px", marginBottom: isMobile ? "16px" : "24px" }}>
            <Layers style={{ width: "24px", height: "24px", color: C.txtBody }} />
            <p style={{ fontFamily: F.serif, fontSize: "28px", fontStyle: "italic", color: C.txtBody, margin: 0 }}>
              Others
            </p>
          </div>
          <div style={{ ...card, padding: isMobile ? "8px 16px" : "12px 24px" }}>
            {cons.map((item, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: "16px",
                padding: isMobile ? "16px 0" : "24px 0",
                borderBottom: i < cons.length - 1 ? `1px solid var(--color-border)` : "none",
              }}>
                <X style={{ width: "16px", height: "16px", flexShrink: 0, color: C.blueMid }} />
                <span style={{ fontFamily: F.inter, fontSize: isMobile ? "14px" : "15px", color: C.txtFaint }}>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Evaluate CTA */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: "32px" }}>
        <GlowingButton href="/contact">
          <span>Evaluate Your Funnel</span> <ArrowUpRight style={{ width: "15px", height: "15px", marginLeft: "6px" }} />
        </GlowingButton>
      </div>

    </Section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PROCESS
// ═══════════════════════════════════════════════════════════════════════════════

const processSteps = [
  {
    label: "STEP 1",
    num: "01",
    title: "Discover & Analyze",
    desc: "We audit your existing workflows, tools, and customer data to uncover inefficiencies and automation opportunities. Every system is mapped for clarity before implementation, including enterprise workflow automation and IT operations automation opportunities.",
  },
  {
    label: "STEP 2",
    num: "02",
    title: "Design & Implement",
    desc: "We create tailored AI workflows that align with your goals. Our team builds, tests, and deploys smart systems that integrate into your operations seamlessly.",
  },
  {
    label: "STEP 3",
    num: "03",
    title: "Optimize & Scale",
    desc: "We track key metrics and continuously refine performance using real-time insights. As your business evolves, your automation grows with it.",
  }
];

const Step3WaveChart = memo(function Step3WaveChart() {
  const [phase, setPhase] = useState(0);
  const requestRef = useRef<number | null>(null);

  useEffect(() => {
    let lastTime = performance.now();
    const animate = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      
      // Infinite propagation of wave phase shift
      setPhase((prev) => prev + 1.2 * delta);
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  const startX = 0;
  const endX = 200;
  const step = 4;
  const points: [number, number][] = [];

  for (let x = startX; x <= endX; x += step) {
    const progress = x / endX;
    
    // Baseline climbs smoothly from y=75 to y=40
    const baseY = 75 - progress * 35;
    
    // Smooth undulations that organically dampen to exactly 0 at margins
    // to prevent clipping or spilling outside the card container bounds
    const wave = Math.sin(progress * Math.PI * 3 - phase) * 12 * Math.sin(progress * Math.PI);
    points.push([x, baseY + wave]);
  }

  const linePath = `M ${points.map(([x, y]) => `${x},${y}`).join(" L ")}`;
  const areaPath = `${linePath} L ${endX},100 L ${startX},100 Z`;

  return (
    <div style={{
      position: "relative",
      width: "100%",
      height: "100%",
      overflow: "hidden",
      borderRadius: "inherit",
      display: "flex",
      alignItems: "flex-end"
    }}>
      {/* Subtle data dashboard grids */}
      <div style={{
        position: "absolute",
        inset: 0,
        opacity: 0.12,
        backgroundImage: "linear-gradient(rgba(109, 182, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(109, 182, 255, 0.1) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        pointerEvents: "none"
      }} />

      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 200 100" 
        preserveAspectRatio="xMidYMid slice" 
        style={{ 
          position: "absolute", 
          bottom: 0,
          left: 0,
          right: 0,
          width: "100%",
          height: "100%",
          overflow: "hidden",
          willChange: "transform"
        }}
      >
        <defs>
          <linearGradient id="chartGradStep3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(109, 182, 255, 0.25)" />
            <stop offset="100%" stopColor="rgba(109, 182, 255, 0)" />
          </linearGradient>
          <filter id="neonGlowStep3" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Dynamic shaded curve fill */}
        <path d={areaPath} fill="url(#chartGradStep3)" />

        {/* Dynamic primary glowing wave */}
        <path 
          d={linePath} 
          fill="none" 
          stroke="#6DB6FF" 
          strokeWidth="2.5" 
          strokeLinecap="round"
          style={{ filter: "url(#neonGlowStep3)" }}
        />
      </svg>
    </div>
  );
});

export function Process() {
  const [activeTab, setActiveTab] = useState(0);
  const { resolvedTheme } = useTheme();
  const isMobile = useMobile(1023);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % processSteps.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="process" 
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
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: isMobile ? "14px" : "8px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          padding: "6px 14px", borderRadius: "100px",
          background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", border: "1px solid var(--color-border)",
        }}>
          <Zap style={{ width: "12px", height: "12px", color: "var(--color-blue-mid)" }} />
          <span style={{ fontFamily: F.inter, fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: C.txtMuted }}>
            PROCESS
          </span>
        </div>
      </div>
      <H2 plain="Our Simple & " italic="Smart Automation Process" />
      <Sub style={{ marginBottom: isMobile ? "28px" : "12px" }}>A clear, structured approach to identifying opportunities, designing workflows, and implementing scalable automation for marketing, sales, and operations.</Sub>

      <div style={{ borderRadius: "16px", border: `1px solid ${C.border}`, background: C.bgCard, overflow: "hidden", marginTop: isMobile ? "0px" : "16px" }}>
        {/* Navigation Tabs */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", padding: "8px", gap: "6px" }}>
          {processSteps.map((step, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                style={{
                  padding: isMobile ? "8px 4px" : "8px",
                  borderRadius: "8px",
                  background: isActive ? "var(--color-bg-card-alt)" : "transparent",
                  border: `1px solid ${isActive ? "rgba(var(--color-green-rgb), 0.3)" : "var(--color-border)"}`,
                  color: isActive ? C.green : C.txtMuted,
                  fontFamily: F.inter,
                  fontSize: isMobile ? "11px" : "13px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  textAlign: "center"
                }}
              >
                {step.label}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ minHeight: "300px" }}>

          {/* Left Column - Visual Mockups */}
          <div style={{ position: "relative", padding: isMobile ? "16px 12px" : "24px", overflow: "hidden" }}>
            {/* Gradient glow behind visuals */}
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(var(--color-blue-mid-rgb), 0.08) 0%, transparent 70%)", zIndex: 0 }} />

            <AnimatePresence mode="wait">
              {activeTab === 0 ? (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{ position: "relative", zIndex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "16px" }}
                >
                  <div style={{ display: "flex", gap: isMobile ? "8px" : "12px" }}>
                    <div style={{ flex: 1, background: C.bgInput, border: `1px solid ${C.border}`, borderRadius: "12px", padding: isMobile ? "12px 10px" : "16px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                        <span style={{ fontSize: isMobile ? "10px" : "11px", color: C.txtMuted }}>Customers</span>
                        <span style={{ fontSize: "10px", color: C.txtFaint, border: `1px solid ${C.border}`, borderRadius: "4px", padding: "2px 6px" }}>+ Chart</span>
                      </div>
                      <div style={{ fontSize: isMobile ? "20px" : "24px", fontWeight: 700, color: C.txtBright, marginBottom: "8px" }}>-32%</div>
                      <svg width="100%" height="40" viewBox="0 0 100 40" preserveAspectRatio="none">
                        <path d="M0 30 Q 15 40 25 30 T 50 30 T 75 35 T 100 25" fill="none" stroke="var(--color-border)" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div style={{ flex: 1, background: C.bgInput, border: `1px solid ${C.border}`, borderRadius: "12px", padding: isMobile ? "12px 10px" : "16px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                        <span style={{ fontSize: isMobile ? "10px" : "11px", color: C.txtMuted }}>Cost Management</span>
                        <span style={{ fontSize: "10px", color: C.txtFaint, border: `1px solid ${C.border}`, borderRadius: "4px", padding: "2px 6px" }}>+ Chart</span>
                      </div>
                      <div style={{ fontSize: "24px", fontWeight: 700, color: C.txtBright, marginBottom: "8px" }}>-54%</div>
                      <svg width="100%" height="40" viewBox="0 0 100 40" preserveAspectRatio="none">
                        <path d="M0 35 Q 15 20 25 25 T 50 35 T 75 25 T 100 30" fill="none" stroke="var(--color-border)" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>
                  {/* Floating Weakest Systems card animated slightly upwards */}
                  <motion.div
                    initial={{ y: 20 }} animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(16px)", border: `1px solid var(--color-border)`, borderRadius: "12px", padding: "16px", boxShadow: resolvedTheme === 'dark' ? "0 10px 40px rgba(0,0,0,0.5)" : "0 10px 30px rgba(0,0,0,0.05)", zIndex: 10, marginTop: "8px" }}
                  >
                    <div style={{ fontSize: "11px", color: C.txtMuted, marginBottom: "16px" }}>Weakest Systems</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                      <div style={{ width: "32px", height: "32px", background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <BarChart3 style={{ width: "16px", height: "16px", color: C.txtFaint }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                          <span style={{ fontSize: "13px", color: C.txtBright, fontWeight: 500 }}>Marketing & ads</span>
                          <span style={{ fontSize: "12px", color: C.txtMuted }}>32% <span style={{ color: C.txtFaint }}>Score</span></span>
                        </div>
                        <div style={{ width: "100%", height: "4px", background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", borderRadius: "2px", overflow: "hidden" }}>
                          <div style={{ width: "32%", height: "100%", background: C.txtFaint, borderRadius: "2px" }} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ) : activeTab === 1 ? (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{ position: "relative", zIndex: 1, height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  {/* Activity Bar Chart */}
                  <div style={{ position: "absolute", inset: "10px 20px", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.35 }}>
                    <ActivityBarChart />
                  </div>

                  {/* Floating Code Editor Overlay */}
                  <motion.div
                    initial={{ y: 20 }} animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    style={{ background: "var(--color-bg-input)", border: `1px solid var(--color-border)`, borderRadius: "12px", width: "90%", padding: "16px", boxShadow: resolvedTheme === 'dark' ? "0 20px 50px rgba(0,0,0,0.6)" : "0 10px 30px rgba(0,0,0,0.05)", zIndex: 10 }}
                  >
                    <div style={{ fontFamily: "monospace", fontSize: "12px", color: C.txtMuted, display: "flex", flexDirection: "column", gap: "8px", whiteSpace: "pre-wrap" }}>
                      <div><span style={{ color: "#545B7D" }}>// Build & Implement -{">"}</span></div>
                      <div><span style={{ color: "#c678dd" }}>async function</span> <span style={{ color: "#61afef" }}>generateResponse</span>(prompt) {'{'}</div>
                      <div style={{ paddingLeft: "16px" }}><span style={{ color: "#c678dd" }}>const</span> response = <span style={{ color: "#c678dd" }}>await</span> <span style={{ color: "#56b6c2" }}>fetch</span>(<span style={{ color: "#98c379" }}>'https://api.openai.com/...'</span>, {'{'}</div>
                      <div style={{ paddingLeft: "32px" }}>method: <span style={{ color: "#98c379" }}>'POST'</span>,</div>
                      <div style={{ paddingLeft: "32px" }}>headers: {'{'}</div>
                      <div style={{ paddingLeft: "48px" }}><span style={{ color: "#98c379" }}>'Content-Type'</span>: <span style={{ color: "#98c379" }}>'application/json'</span>,</div>
                      <div style={{ paddingLeft: "32px" }}>{'}'}</div>
                      <div style={{ paddingLeft: "16px" }}>{'})'}</div>
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{ position: "relative", zIndex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden", borderRadius: "12px" }}
                >
                  {/* Dedicated Wrapper Container for Wave Chart */}
                  <div style={{ 
                    position: "relative", 
                    width: "100%", 
                    height: "160px", 
                    marginBottom: "20px", 
                    overflow: "hidden", 
                    borderRadius: "12px", 
                    border: "1px solid var(--color-border-faint)",
                    background: resolvedTheme === 'dark' ? "rgba(255, 255, 255, 0.01)" : "rgba(15, 23, 42, 0.01)"
                  }}>
                    <Step3WaveChart />
                  </div>

                  {/* Floating Growth Tracker Card */}
                  <motion.div
                    initial={{ y: 20 }} animate={{ y: [0, -8, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(16px)", border: `1px solid var(--color-border)`, borderRadius: "12px", padding: "16px", boxShadow: resolvedTheme === 'dark' ? "0 10px 40px rgba(0,0,0,0.5)" : "0 10px 30px rgba(0,0,0,0.05)", zIndex: 10 }}
                  >
                    <div style={{ fontSize: "11px", color: C.txtMuted, marginBottom: "16px" }}>Growth & Efficiency Driven by AI</div>
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                      <div style={{ width: "32px", height: "32px", background: "rgba(255,255,255,0.05)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <TrendingUp style={{ width: "16px", height: "16px", color: C.blueMid }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                          <span style={{ fontSize: "13px", color: C.txtBright, fontWeight: 500 }}>Marketing & ads</span>
                          <span style={{ fontSize: "12px", color: C.txtBright }}>84% <span style={{ color: C.txtFaint }}>Score</span></span>
                        </div>
                        <div style={{ width: "100%", height: "4px", background: "var(--color-glass-bg)", backdropFilter: "blur(16px)", borderRadius: "2px", overflow: "hidden" }}>
                          <motion.div
                            initial={{ width: "0%" }} animate={{ width: "84%" }} transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                            style={{ height: "100%", background: C.blueMid, borderRadius: "2px", boxShadow: "0 0 10px #6DB6FF" }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column - Descriptive Text */}
          <div style={{ padding: "32px 32px 32px 24px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab} // triggers re-animation on tab change
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ display: "flex", flexDirection: "column", gap: "12px" }}
              >
                <span style={{ fontFamily: F.inter, fontSize: "16px", fontWeight: 600, color: C.txtFaint }}>
                  {processSteps[activeTab].num}
                </span>
                <h3 style={{ fontFamily: F.inter, fontSize: "28px", fontWeight: 600, color: C.blueMid }}>
                  {processSteps[activeTab].title}
                </h3>
                <p style={{ fontFamily: F.inter, fontSize: "16px", color: C.txtMuted, lineHeight: 1.7 }}>
                  {processSteps[activeTab].desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
      </div>

      <SectionGlow />
    </section>
  );
}


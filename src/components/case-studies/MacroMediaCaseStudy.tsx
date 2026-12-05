"use client";

import React from "react";
import Link from "next/link";
import { 
  ArrowUpRight, 
  Workflow, 
  Layers, 
  ShieldCheck, 
  BarChart3, 
  Cpu, 
  Info,
  CheckCircle2, 
  Clock, 
  TrendingDown, 
  Database, 
  FileCheck, 
  AlertTriangle, 
  Lock, 
  History, 
  Zap,
  Users,
  CalendarCheck
} from "lucide-react";
import AnimatedMetric from "@/components/ui/AnimatedMetric";
import BlogFaqAccordion from "@/components/ui/BlogFaqAccordion";

interface MacroMediaProps {
  faqs?: Array<{ q: string; a: string }>;
}

const defaultFaqs = [
  {
    q: "1. What was the key issue with MACRO's old finance file?",
    a: "Information was stored locally on each user's computer inside a single HTML file. When one team member updated a task, teammates could not see the changes automatically and had to manually share updated files—wasting time and risking outdated versions."
  },
  {
    q: "2. What is Macro Studio?",
    a: "Macro Studio is an online, multi-user web application built by ScalePods specifically for MACRO's finance and accounting team. It brings an operational work guide and a live monthly close tracker together so staff can define process owners, set deadlines, and monitor progress."
  },
  {
    q: "3. How does Macro Studio enable multi-location team coordination?",
    a: "Macro Studio connects to a shared cloud database. Whenever an authorized team member updates task progress, other active users in Los Angeles or the Philippines see the update in under two seconds."
  },
  {
    q: "4. How does Macro Studio ensure data security?",
    a: "It uses Clerk authentication and Role-Based Access Control (RBAC). Only users with authorized company email addresses can sign in, with separate Edit and View roles governing who can modify vs. review records."
  },
  {
    q: "5. How was process ownership enhanced following Macro Studio's implementation?",
    a: "Around 90 monthly MACRO finance processes now have explicit owners, due dates, and completion timestamps. Managers can review progress in real time through a maker-checker workflow without chasing status updates."
  },
  {
    q: "6. What was ScalePods' methodology for enhancing MACRO's finance function?",
    a: "ScalePods took a staged approach: first building the Macro Studio application, shared cloud database, verified login roles, and sub-2-second real-time tracking, creating a dependable foundation for subsequent automated approval and alert workflows."
  },
  {
    q: "7. How did ScalePods assist MACRO?",
    a: "ScalePods transformed MACRO's individual HTML finance file into Macro Studio—a secure multi-user web application that strengthened access control, clarified 100% task ownership, and cut coordination time by roughly 30%."
  },
  {
    q: "8. Can workflow automation support multi-location finance functions?",
    a: "Yes. A shared web platform allows distributed teams across time zones to work from identical processes, owners, and deadlines with instant updates—removing manual file transfers."
  }
];

export default function MacroMediaCaseStudy({ faqs }: MacroMediaProps) {
  const activeFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  return (
    <>
      <style>{`
        .macro-workflow-dark {
          display: none !important;
        }
        .macro-workflow-light {
          display: block !important;
        }
        .dark .macro-workflow-dark,
        [data-theme="dark"] .macro-workflow-dark {
          display: block !important;
        }
        .dark .macro-workflow-light,
        [data-theme="dark"] .macro-workflow-light {
          display: none !important;
        }
        .joaquin-overlay {
          background: rgba(255, 255, 255, 0.95);
          color: #0f172a;
          border: 1px solid rgba(15, 23, 42, 0.08);
        }
        .dark .joaquin-overlay,
        [data-theme="dark"] .joaquin-overlay {
          background: rgba(15, 23, 42, 0.95) !important;
          color: #ffffff !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
        }
        .joaquin-name {
          color: #0f172a;
        }
        .dark .joaquin-name,
        [data-theme="dark"] .joaquin-name {
          color: #ffffff !important;
        }
        .joaquin-title {
          color: #475569;
        }
        .dark .joaquin-title,
        [data-theme="dark"] .joaquin-title {
          color: #94a3b8 !important;
        }
      `}</style>

      {/* ── Top section: Title, Stats, Testimonial (Full Width) ── */}
      <div style={{ marginTop: "40px" }} className="px-6 md:px-10">
        {/* Category */}
        <div style={{
          fontSize: "11px",
          fontWeight: 600,
          color: "var(--color-text-bright)",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          marginBottom: "16px"
        }}>
          CASE STUDY
        </div>

        {/* H1 Headline */}
        <h1 style={{
          fontFamily: "var(--font-inter), sans-serif",
          fontSize: "clamp(24px, 3.5vw, 42px)",
          fontWeight: 700,
          color: "var(--color-text-bright)",
          lineHeight: 1.25,
          marginBottom: "28px",
          letterSpacing: "-0.02em",
          textAlign: "left"
        }}>
          How MACRO Improved Finance Processes and Reduced Coordination Time by 30%
        </h1>

        {/* Executive Summary Intro */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          marginBottom: "36px",
          color: "var(--color-text-muted)",
          fontSize: "16px",
          lineHeight: 1.65
        }}>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Effective finance teams need to organize, coordinate, and communicate clearly so everyone knows what must be done. Previously, MACRO Media coordinated accounting procedures using a single HTML file built for individual use—forcing teams in Los Angeles and the Philippines to exchange updated files manually.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            ScalePods transformed that isolated file into <strong>Macro Studio</strong>, a collaborative online application consolidating finance coordination, accounting procedures, task owners and deadlines, a shared cloud database, verified login, and real-time updates in one place.
          </p>
          <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)", textAlign: "justify", textJustify: "inter-word" }}>
            This demonstrates <strong>workflow automation</strong> in practice: six concurrent users collaborating with sub-2-second updates, ~90 monthly tasks with clear owners and deadlines, zero data loss, and ~30% less coordination time.
          </p>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "32px" }} />

        {/* Running Metrics Flex Container */}
        <div 
          style={{ 
            padding: "8px 0", 
            display: "flex", 
            justifyContent: "space-between",
            alignItems: "flex-start",
            width: "100%"
          }}
          className="flex-wrap md:flex-nowrap gap-y-6 md:gap-y-0"
        >
          {/* Metric 1 */}
          <div className="w-[48%] md:w-auto flex flex-col items-start text-left">
            <div style={{ fontSize: "clamp(32px, 3.5vw, 42px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              <AnimatedMetric value={6} suffix="" /> Users
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Working concurrently on one shared close tracker
            </div>
          </div>

          {/* Metric 2 */}
          <div className="w-[48%] md:w-auto flex flex-col items-end md:items-center text-right md:text-center">
            <div style={{ fontSize: "clamp(32px, 3.5vw, 42px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              &lt; 2 sec
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              For task updates to sync across all users
            </div>
          </div>

          {/* Metric 3 */}
          <div className="w-[48%] md:w-auto flex flex-col items-start md:items-center text-left md:text-center">
            <div style={{ fontSize: "clamp(32px, 3.5vw, 42px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              <AnimatedMetric value={100} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Of ~90 close tasks with assigned owners &amp; due dates
            </div>
          </div>

          {/* Metric 4 */}
          <div className="w-[48%] md:w-auto flex flex-col items-end text-right">
            <div style={{ fontSize: "clamp(32px, 3.5vw, 42px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              ~<AnimatedMetric value={30} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Estimated reduction in close coordination time
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)", marginTop: "32px", marginBottom: "48px" }} />
      </div>

      {/* ── Testimonial & Company Overview Card ── */}
      <div className="premium-card" style={{
        padding: "40px",
        marginBottom: "64px",
        display: "flex",
        flexDirection: "column",
        gap: "32px"
      }}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left Column: Image with overlay */}
          <div className="md:col-span-5" style={{ position: "relative", width: "100%", aspectRatio: "1.15", borderRadius: "16px", overflow: "hidden" }}>
            <img
              src="/reviews/joaquin-cornejo-v2.webp"
              alt="Joaquin Cornejo - Controller at MACRO"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
            />
            {/* Name/Title overlay */}
            <div className="joaquin-overlay" style={{
              position: "absolute",
              bottom: "12px",
              left: "12px",
              right: "auto",
              maxWidth: "calc(100% - 24px)",
              borderRadius: "12px",
              padding: "12px 16px",
              backdropFilter: "blur(8px)"
            }}>
              <div className="joaquin-name" style={{ fontWeight: 700, fontSize: "15px", lineHeight: 1.2, marginBottom: "2px" }}>Joaquin Cornejo</div>
              <div className="joaquin-title" style={{ fontSize: "12px", fontWeight: 500 }}>Controller at MACRO</div>
            </div>
          </div>

          {/* Right Column: Statement & Logo */}
          <div className="md:col-span-7" style={{ paddingLeft: "8px", display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Logo & Company Name */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#0F172A",
                padding: "6px 14px",
                borderRadius: "10px",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)"
              }}>
                <img
                  src="/brands/macro-logo.svg"
                  alt="MACRO Logo"
                  style={{
                    height: "36px",
                    width: "auto",
                    objectFit: "contain"
                  }}
                />
              </div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)" }}>
                MACRO (Los Angeles, USA)
              </div>
            </div>

            <blockquote style={{
              fontSize: "clamp(16px, 1.8vw, 20px)",
              fontWeight: 500,
              lineHeight: 1.6,
              color: "var(--color-text-bright)",
              fontStyle: "italic",
              margin: 0,
              textAlign: "left"
            }}>
              “Very fast and competent team. I got too busy with other work to keep up with their pace. I will rehire them once I free up.”
            </blockquote>

            <p style={{ fontSize: "13px", color: "var(--color-text-muted)", margin: 0 }}>
              &mdash; <strong>Joaquin Cornejo</strong>, Controller at MACRO
            </p>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)" }} />

        {/* Company Info Footer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* About (6 cols) */}
          <div className="md:col-span-6">
            <h4 style={{
              fontSize: "11px",
              fontWeight: 600,
              color: "var(--color-text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: "8px"
            }}>
              About MACRO Media &amp; Macro Studio
            </h4>
            <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
              MACRO is a Los Angeles-based media and entertainment company spanning film, television, and digital content. ScalePods partnered with MACRO&apos;s finance leaders to build Macro Studio—showing how <strong>business process automation tools</strong> help multi-location teams coordinate procedures, deadlines, reviews, and close tracking in one secure application.
            </p>
          </div>

          {/* Metadata Fields (3 cols) */}
          <div className="md:col-span-3" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div>
                <div style={{ fontSize: "10.5px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                  Client
                </div>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-text-bright)" }}>
                  Joaquin Cornejo
                </div>
                <div style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>
                  Controller
                </div>
              </div>

              <div>
                <div style={{ fontSize: "10.5px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                  Location
                </div>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-text-bright)" }}>
                  Los Angeles, USA
                </div>
                <div style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>
                  California
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div>
                <div style={{ fontSize: "10.5px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                  Product
                </div>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-blue-mid)" }}>
                  Macro Studio
                </div>
              </div>

              <div>
                <div style={{ fontSize: "10.5px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                  Industry
                </div>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-text-bright)" }}>
                  Media &amp; Entertainment
                </div>
              </div>
            </div>
          </div>

          {/* Core Capabilities (3 cols) */}
          <div className="md:col-span-3">
            <h4 style={{
              fontSize: "11px",
              fontWeight: 600,
              color: "var(--color-text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: "12px"
            }}>
              Core Capabilities
            </h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <Link
                href="/solutions/operations-workflow-automation"
                style={{
                  fontSize: "12px",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  background: "var(--color-bg-card-alt)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-blue-mid)",
                  textDecoration: "none",
                  fontWeight: 600,
                  transition: "all 0.2s ease"
                }}
                className="hover:border-blue-400"
              >
                Operations Automation
              </Link>
              <Link
                href="/solutions/sales-workflow-automation"
                style={{
                  fontSize: "12px",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  background: "var(--color-bg-card-alt)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-blue-mid)",
                  textDecoration: "none",
                  fontWeight: 600,
                  transition: "all 0.2s ease"
                }}
                className="hover:border-blue-400"
              >
                Workflow Management
              </Link>
              {["Monthly Close Tracker", "Clerk Authentication", "Role-Based Access", "Shared Database", "Maker-Checker Setup"].map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: "12px",
                    padding: "4px 10px",
                    borderRadius: "6px",
                    background: "var(--color-bg-card-alt)",
                    border: "1px solid var(--color-border)",
                    color: "var(--color-text-muted)"
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Content Container ── */}
      <div style={{ marginTop: "40px" }}>
        <div style={{ maxWidth: "100%", margin: "0 auto" }} className="px-6 md:px-10">

          {/* ── Challenges Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2 style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "16px",
              letterSpacing: "-0.02em"
            }}>
              The Challenges
            </h2>
            <p style={{
              fontSize: "16px",
              color: "var(--color-text-muted)",
              lineHeight: 1.65,
              marginBottom: "40px",
              maxWidth: "100%",
              textAlign: "justify",
              textJustify: "inter-word"
            }}>
              MACRO&apos;s finance team handles payments, bills, payroll, and accounting reviews—all requiring clear task owners and deadlines. Relying on a single local HTML file created three operational challenges across locations:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Challenge Card 1 */}
              <div className="premium-card" style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px"
              }}>
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/macro-media/challenge-single-html-tracker.png" 
                    alt="Monthly close tracker dashboard showing isolated single-user data in local storage" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    1. The Previous Finance File Was Built for Individual Use Only
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Data lived locally in browser storage, so updates made by one user were invisible to teammates unless files were manually exchanged. Using shared <strong>automation tools for business</strong> keeps critical process records consistent in one centralized location.
                  </p>
                </div>
              </div>

              {/* Challenge Card 2 */}
              <div className="premium-card" style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px"
              }}>
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/macro-media/challenge-sensitive-information-ownership.png" 
                    alt="Monthly close calendar showing missing task owners and unauthenticated access risks" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    2. Finance Data Required Stronger Security &amp; Ownership
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    The legacy file lacked user authentication, edit vs. review permissions, and consistent owner/deadline tracking. <strong>Intelligent automation tools</strong> help teams manage recurring close steps while keeping access and responsibilities clearly defined.
                  </p>
                </div>
              </div>

              {/* Challenge Card 3 */}
              <div className="premium-card" style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px"
              }}>
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/macro-media/challenge-onshore-offshore-coordination.png" 
                    alt="Real-time task synchronization friction between onshore Los Angeles and offshore Philippines finance teams" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    3. Multi-Location Teams Needed Real-Time Updates
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    With finance teams split between Los Angeles and the Philippines across time zones, waiting for manual file transfers delayed dependent close tasks. MACRO needed a shared cloud web app where every authorized staff member sees updates immediately.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── The Solution Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2 style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "16px",
              letterSpacing: "-0.02em"
            }}>
              Our Solution: Turning the Prototype Into Macro Studio
            </h2>
            
            <p style={{
              fontSize: "16px",
              color: "var(--color-text-muted)",
              lineHeight: 1.65,
              marginBottom: "40px",
              maxWidth: "100%",
              textAlign: "justify",
              textJustify: "inter-word"
            }}>
              ScalePods converted MACRO&apos;s standalone HTML finance file into <strong>Macro Studio</strong>—incorporating our{" "}
              <Link href="/solutions/operations-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                Operations Workflow Automation
              </Link>{" "}
              architecture and a shared cloud database so teams can <strong>automate business operations</strong> with full visibility.
            </p>

            {/* Solution Block 1 */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <Workflow style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    Turning the Prototype Into Macro Studio
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                    Macro Studio unified two core workflows inside one secure portal: a centralized <strong>Work Guide</strong> containing MACRO&apos;s chart data and accounting procedures, paired with a live <strong>Monthly Close Tracker</strong> where process owners, statuses, and deadlines are coordinated without file handoffs.
                  </p>
                </div>
                <div className="md:col-span-6" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/macro-media/solution-prototype-to-macro-studio.png" 
                    alt="Accounting and finance department org chart and operational guide in Macro Studio" 
                    style={{ width: "100%", height: "auto", display: "block" }} 
                  />
                </div>
              </div>
            </div>

            {/* Solution Block 2 */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 order-2 md:order-1" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/macro-media/solution-centralized-database.png" 
                    alt="Shared cloud database replacing file swapping for team collaboration in Macro Studio" 
                    style={{ width: "100%", height: "auto", display: "block" }} 
                  />
                </div>
                <div className="md:col-span-6 order-1 md:order-2">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <Database style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    A Shared Database Replaced Exchanging Files
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                    Replacing local browser storage with a shared cloud database ensures that every authorized user sees edits in less than 2 seconds—eliminating manual file sharing between Los Angeles and the Philippines.
                  </p>
                </div>
              </div>
            </div>

            {/* Solution Block 3 */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <Lock style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    Login and User Roles Were Built Into the Application
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                    Addressing the lack of security in the prototype, ScalePods implemented Clerk for corporate authentication and Role-Based Access Control (RBAC). Access is restricted strictly to verified company emails, with clear separation between Edit roles (for accounting staff making updates) and View roles (for management and oversight), ensuring confidential financial workflows remain protected.
                  </p>
                </div>
                <div className="md:col-span-6" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/macro-media/solution-clerk-authentication-roles.png" 
                    alt="Secure login and role-based access control interface in Macro Studio with Edit and View permissions" 
                    style={{ width: "100%", height: "auto", display: "block" }} 
                  />
                </div>
              </div>
            </div>

            {/* Solution Block 4 */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 order-2 md:order-1" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/macro-media/solution-monthly-close-tasks.png" 
                    alt="Monthly close task manager showing 100% assigned task owners, due dates, and completion progress" 
                    style={{ width: "100%", height: "auto", display: "block" }} 
                  />
                </div>
                <div className="md:col-span-6 order-1 md:order-2">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <CalendarCheck style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    A Clearer View of Monthly Close Tasks
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                    Macro Studio assigns explicit owners, deadlines, statuses, and completion timestamps across all ~90 finance processes—alongside a maker-checker review workflow where managers track progress directly as part of modern <strong>operations automation</strong>.
                  </p>
                </div>
              </div>
            </div>

            {/* Solution Block 5 */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <Layers style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    Automation Was Scheduled in Steps
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                    ScalePods applied <strong>intelligent process automation</strong> in deliberate stages: first building a dependable shared web app, real-time synchronization, and clear owner tracking—laying the foundation for subsequent automated approvals and reminder alerts.
                  </p>
                </div>
                <div className="md:col-span-6" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/macro-media/solution-phased-automation-steps.png" 
                    alt="Phased workflow automation roadmap showing core data, authentication, and approval workflows" 
                    style={{ width: "100%", height: "auto", display: "block" }} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── The 7-Step Workflow Architecture ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2 style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "16px",
              letterSpacing: "-0.02em"
            }}>
              The 7-Step Workflow Architecture
            </h2>
            <p style={{
              fontSize: "16px",
              color: "var(--color-text-muted)",
              lineHeight: 1.65,
              marginBottom: "32px",
              maxWidth: "100%",
              textAlign: "justify",
              textJustify: "inter-word"
            }}>
              Macro Studio coordinates MACRO&apos;s finance close across seven straightforward stages—demonstrating how <strong>workflow automation tools</strong> connect tasks and keep distributed teams aligned:
            </p>

            {/* 7 Steps Horizontal/Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-7 gap-3 mb-8">
              {[
                { num: "01", name: "LOG IN", desc: "Team members log in using their authorized company email." },
                { num: "02", name: "ACCESS", desc: "Open the common work guide and monthly close tracker." },
                { num: "03", name: "ALLOCATE", desc: "Define explicit process owners and due dates." },
                { num: "04", name: "EDIT", desc: "Staff update process status and close progress." },
                { num: "05", name: "SYNCHRONIZE", desc: "Active users view edits in under 2 seconds." },
                { num: "06", name: "COORDINATE", desc: "LA and Philippines teams coordinate from identical data." },
                { num: "07", name: "EXTEND", desc: "Expand smoothly into automated approvals and alerts." },
              ].map((step, idx) => (
                <div key={idx} className="premium-card" style={{ padding: "16px 12px", textAlign: "center" }}>
                  <span style={{ fontSize: "11px", fontWeight: 800, color: "var(--color-blue-mid)", display: "block", marginBottom: "4px" }}>
                    {step.num}
                  </span>
                  <strong style={{ fontSize: "12px", color: "var(--color-text-bright)", display: "block", marginBottom: "6px", letterSpacing: "0.03em" }}>
                    {step.name}
                  </strong>
                  <p style={{ fontSize: "11.5px", color: "var(--color-text-muted)", lineHeight: 1.4, margin: 0 }}>
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
            
            {/* Workflow Diagram (Light & Dark) */}
            <div className="premium-card" style={{
              width: "100%",
              padding: "24px",
              overflow: "hidden"
            }}>
              <img 
                src="/images/case-studies/macro-media/macro-studio-workflow-light.png" 
                alt="ScalePods Macro Studio workflow automation diagram showing verified login to real-time sync (Light)" 
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "16px",
                  display: "block"
                }} 
                className="macro-workflow-light"
              />
              <img 
                src="/images/case-studies/macro-media/macro-studio-workflow-dark.png" 
                alt="ScalePods Macro Studio workflow automation diagram showing verified login to real-time sync (Dark)" 
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "16px",
                  display: "block"
                }} 
                className="macro-workflow-dark"
              />
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── The Results Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2 style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "16px",
              letterSpacing: "-0.02em"
            }}>
              The Results
            </h2>
            <p style={{
              fontSize: "16px",
              color: "var(--color-text-muted)",
              lineHeight: 1.65,
              marginBottom: "40px",
              maxWidth: "100%",
              textAlign: "justify",
              textJustify: "inter-word"
            }}>
              Macro Studio went live as a shared web application, replacing the isolated browser prototype. Within the first month of live deployment, the team reported clear qualitative and quantitative improvements:
            </p>

            {/* 6 Results Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Result 1 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                  6 Concurrent Users
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Global Collaboration
                </h4>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  The tracker seamlessly supported six concurrent users across onshore (Los Angeles) and offshore (Philippines) teams during the very first month of live operations.
                </p>
              </div>

              {/* Result 2 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                  &lt; 2 Seconds
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Sub-2s Synchronization
                </h4>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  Task status updates and completion milestones synchronized across all logged-in team members in under two seconds, keeping everyone on identical information.
                </p>
              </div>

              {/* Result 3 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                  0 Incidents
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Zero Data Loss
                </h4>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  Zero data loss incidents recorded during the first month after transitioning from volatile browser localStorage to an enterprise-grade cloud database.
                </p>
              </div>

              {/* Result 4 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                  100% Coverage
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Complete Task Ownership
                </h4>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  All ~90 monthly close tasks tracked in the application had assigned owners and explicit deadlines, up from partial and ambiguous coverage in the prototype.
                </p>
              </div>

              {/* Result 5 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                  ~30% Less Time
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Coordination Efficiency
                </h4>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  Teams reported an estimated 30% reduction in coordination overhead, eliminating repetitive email threads and file sharing just to confirm task progress.
                </p>
              </div>

              {/* Result 6 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                  Strict RBAC
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Verified Authentication
                </h4>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  Access was locked down to verified corporate emails, establishing clean audit boundaries and protecting confidential financial information.
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Why ScalePods? ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2 style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "16px",
              letterSpacing: "-0.02em"
            }}>
              Why ScalePods?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="premium-card" style={{ padding: "32px" }}>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                  The Team Didn&apos;t Need Another File. It Needed a Shared System.
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                  MACRO didn&apos;t need another static spreadsheet—it needed a multi-location system supporting real-time sharing, secure authorization, fast updates, defined owners, and manager visibility. This is the essence of{" "}
                  <Link href="/solutions/operations-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                    business operations automation
                  </Link>
                  : pairing practical <strong>operations automation tools</strong> and{" "}
                  <Link href="/resources/blog/business-process-automation-ai-replace-manual-workflows" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                    <strong>AI business process automation</strong>
                  </Link>{" "}
                  to organize daily work without adding unnecessary complexity.
                </p>
              </div>

              <div className="premium-card" style={{ padding: "32px" }}>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                  Develop a Robust System First, Then Expand Automation
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                  By establishing Macro Studio&apos;s cloud database, RBAC security, and real-time sync first, MACRO built a reliable base for future approvals and alerts—an effective approach to <strong>automation in operations</strong>. For another cross-functional example, see{" "}
                  <Link href="/resources/case-studies/victory-energy-business-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                    how Victory Energy automated its 4 core business functions
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Ready to Improve Call to Action ── */}
          <div className="premium-card" style={{
            padding: "48px 36px",
            textAlign: "center",
            marginBottom: "80px",
            background: "radial-gradient(ellipse at top, rgba(56, 189, 248, 0.08) 0%, rgba(15, 23, 42, 0.5) 100%)",
            border: "1px solid rgba(56, 189, 248, 0.2)"
          }}>
            <h3 style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(22px, 2.5vw, 32px)",
              fontWeight: 800,
              color: "var(--color-text-bright)",
              marginBottom: "16px"
            }}>
              Are You Keen to Enhance Your Team&apos;s Daily Operations?
            </h3>
            <p style={{
              fontSize: "15px",
              color: "var(--color-text-muted)",
              lineHeight: 1.6,
              maxWidth: "680px",
              margin: "0 auto 28px"
            }}>
              A local file may work for an individual, but distributed teams need shared real-time visibility and secure access controls. ScalePods builds bespoke workflows and <strong>business AI solutions</strong> that make cross-team work easier to organize, track, and complete.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 28px",
                  borderRadius: "24px",
                  fontSize: "14.5px",
                  fontWeight: 600,
                  background: "var(--color-blue-mid)",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  boxShadow: "0 4px 14px rgba(56, 189, 248, 0.25)",
                  transition: "all 0.2s ease"
                }}
                className="hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>Arrange a Free Consultation with ScalePods</span>
                <ArrowUpRight size={16} />
              </Link>
              <Link
                href="/resources/case-studies"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 28px",
                  borderRadius: "24px",
                  fontSize: "14.5px",
                  fontWeight: 600,
                  background: "var(--color-bg-card-alt)",
                  color: "var(--color-text-bright)",
                  border: "1px solid var(--color-border)",
                  textDecoration: "none",
                  transition: "all 0.2s ease"
                }}
                className="hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>Explore All Case Studies</span>
              </Link>
            </div>
          </div>

          {/* ── FAQ Section ── */}
          <div style={{ marginBottom: "60px" }}>
            <h2 style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(22px, 2.5vw, 30px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "24px",
              letterSpacing: "-0.02em"
            }}>
              Frequently Asked Questions
            </h2>
            <BlogFaqAccordion faqData={activeFaqs} />
          </div>

        </div>
      </div>
    </>
  );
}

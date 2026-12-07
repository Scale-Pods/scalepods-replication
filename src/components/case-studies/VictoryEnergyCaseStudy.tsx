"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Workflow,
  MessageSquare,
  UserCheck,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Info,
  Clock,
  Sparkles,
  Bot,
  CalendarCheck,
  TrendingUp,
  FileCheck2,
  Users,
  BarChart3,
  Database,
  Building2,
  PieChart,
  Megaphone,
  Briefcase,
  Flame,
  ArrowRight
} from "lucide-react";
import AnimatedMetric from "@/components/ui/AnimatedMetric";
import BlogFaqAccordion from "@/components/ui/BlogFaqAccordion";

interface VictoryEnergyProps {
  faqs?: Array<{ q: string; a: string }>;
}

const defaultFaqs = [
  {
    q: "What is Victory Energy and why did they partner with ScalePods?",
    a: "Victory Energy is an industrial energy solutions leader specializing in the design, engineering, and manufacturing of boilers, burners, and heat-recovery equipment. They partnered with ScalePods to eliminate manual bottlenecks across recruiting, sales, marketing, and 17-entity financial operations through custom AI operating systems."
  },
  {
    q: "What were the four AI operating systems deployed?",
    a: "ScalePods engineered Talent OS (candidate screening, interview self-scheduling, and Gusto onboarding), Growth OS for Sales (sub-2-minute multi-channel lead response and qualification), Growth OS for Marketing (contextual content generation, maker-checker approvals, and automated publishing), and Financial OS (multi-entity reconciliation, bill extraction, and cash forecasting across 17 companies)."
  },
  {
    q: "How did Financial OS consolidate accounting across 17 distinct entities?",
    a: "Financial OS integrated Xero, bank feeds, and payroll into a single unified financial dashboard. It automatically reconciles over 90% of bank transactions, routes bill approval exceptions directly to responsible approvers, and monitors overdue invoice reminders, shortening month-end close from 9 days to 5 days."
  },
  {
    q: "How does Talent OS accelerate candidate hiring without removing human discretion?",
    a: "Talent OS parses CVs, compares them against weighted job specifications, and scores candidates at scale. Shortlisted applicants self-book interview slots with automated reminder sequences. Recruiters and hiring managers retain 100% control over the final hiring decision before automated Gusto onboarding triggers."
  },
  {
    q: "What multi-channel follow-up cadences were established in Growth OS for Sales?",
    a: "Growth OS initiates sub-2-minute automated outreach across the prospect's channel of choice (WhatsApp, SMS, email, or AI voice). It runs a 21-day structured nurture sequence, provides automated pre-call briefs to sales reps, and dynamically reallocates budget away from underperforming ad campaigns."
  },
  {
    q: "How does Growth OS for Marketing enforce brand governance?",
    a: "The system ingests Victory Energy brand assets, style guides, and competitor insights to generate campaign assets. It implements a strict 'maker-checker' review workflow where human marketers approve copy and visuals before automated publishing to Instagram, LinkedIn, and the website."
  },
  {
    q: "Does ScalePods AI automation replace employees?",
    a: "No. ScalePods operates on a human-in-the-loop philosophy. The operating systems eliminate routine administrative friction—such as manual data entry, resume parsing, and reconciliation—freeing teams to focus on strategic execution, candidate relationships, and deal closing."
  },
  {
    q: "What were the primary ROI metrics achieved by Victory Energy?",
    a: "Results included a 74% reduction in resume screening time (under 3 minutes per CV), a 38% increase in booked sales appointments, marketing content planning cut from 5 days to under 6 hours with 58% quicker approvals, 70% less routine financial processing time, and a 50% reduction in month-end close time from 9 days to 5 days across 17 businesses."
  }
];

export default function VictoryEnergyCaseStudy({ faqs }: VictoryEnergyProps) {
  const activeFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  return (
    <>
      <style>{`
        .ve-workflow-dark {
          display: none !important;
        }
        .ve-workflow-light {
          display: block !important;
        }
        .dark .ve-workflow-dark,
        [data-theme="dark"] .ve-workflow-dark {
          display: block !important;
        }
        .dark .ve-workflow-light,
        [data-theme="dark"] .ve-workflow-light {
          display: none !important;
        }
        .ve-overlay {
          background: rgba(255, 255, 255, 0.95);
          color: #0f172a;
          border: 1px solid rgba(15, 23, 42, 0.08);
        }
        .dark .ve-overlay,
        [data-theme="dark"] .ve-overlay {
          background: rgba(15, 23, 42, 0.95) !important;
          color: #ffffff !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
        }
        .ve-name {
          color: #0f172a;
        }
        .dark .ve-name,
        [data-theme="dark"] .ve-name {
          color: #ffffff !important;
        }
        .ve-title {
          color: #475569;
        }
        .dark .ve-title,
        [data-theme="dark"] .ve-title {
          color: #94a3b8 !important;
        }
      `}</style>

      {/* ── Top Section: Title, Stats, Overview ── */}
      <div style={{ marginTop: "40px" }} className="px-6 md:px-10">
        {/* Category */}
        <div
          style={{
            fontSize: "11px",
            fontWeight: 600,
            color: "var(--color-text-bright)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: "16px"
          }}
        >
          CASE STUDY
        </div>

        {/* H1 Headline */}
        <h1
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "clamp(24px, 3.5vw, 42px)",
            fontWeight: 700,
            color: "var(--color-text-bright)",
            lineHeight: 1.25,
            marginBottom: "28px",
            letterSpacing: "-0.02em",
            textAlign: "left"
          }}
        >
          How Victory Energy Automated 4 Business Areas Using AI Operating Systems
        </h1>

        {/* Executive Summary Intro */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginBottom: "36px",
            color: "var(--color-text-muted)",
            fontSize: "16px",
            lineHeight: 1.65
          }}
        >
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Managing four operational areas (recruitment, sales, marketing, and finance) across 17 separate businesses creates excessive manual work and information silos. At Victory Energy, recruiters spent approximately 12 minutes reviewing each CV, sales took an average of 6 hours to respond to new leads, marketing struggled up to 5 days to develop and approve material, and finance spent 9 days closing the books each month across 17 businesses. Connected <strong>business process automation tools</strong> eliminate administrative friction and restore cross-department visibility.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            ScalePods engineered <strong>4 customised AI Operating Systems</strong> demonstrating <strong>AI business process automation</strong> across departments while keeping staff in control of key judgements: <strong>Talent OS</strong> (recruitment and onboarding), <strong>Growth OS (for Sales)</strong> (lead response, qualification, follow-ups, and appointment booking), <strong>Growth OS (for Marketing)</strong> (developing, approving, publishing, and analyzing marketing campaigns), and <strong>Financial OS</strong> (bookkeeping, bank reconciliation, invoice processing, and payment chasing across all 17 businesses).
          </p>
          <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)", textAlign: "justify", textJustify: "inter-word" }}>
            Benefits included a 74% reduction in time spent reviewing CVs, a 38% increase in appointments, faster marketing material development (under 6 hours), and a 50% reduction in finance book closing time from 9 days to 5 days.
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
            <div
              style={{
                fontSize: "clamp(32px, 3.5vw, 42px)",
                fontWeight: 700,
                color: "var(--color-blue-mid)",
                marginBottom: "8px",
                letterSpacing: "-0.02em"
              }}
            >
              -<AnimatedMetric value={74} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "160px" }}>
              Fewer hours reviewing job applications
            </div>
          </div>

          {/* Metric 2 */}
          <div className="w-[48%] md:w-auto flex flex-col items-end md:items-center text-right md:text-center">
            <div
              style={{
                fontSize: "clamp(32px, 3.5vw, 42px)",
                fontWeight: 700,
                color: "var(--color-blue-mid)",
                marginBottom: "8px",
                letterSpacing: "-0.02em"
              }}
            >
              +<AnimatedMetric value={38} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              More booked sales appointments
            </div>
          </div>

          {/* Metric 3 */}
          <div className="w-[48%] md:w-auto flex flex-col items-start md:items-center text-left md:text-center">
            <div
              style={{
                fontSize: "clamp(32px, 3.5vw, 42px)",
                fontWeight: 700,
                color: "var(--color-blue-mid)",
                marginBottom: "8px",
                letterSpacing: "-0.02em"
              }}
            >
              &lt; <AnimatedMetric value={6} suffix=" Hrs" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Content planning time (down from 5 days)
            </div>
          </div>

          {/* Metric 4 */}
          <div className="w-[48%] md:w-auto flex flex-col items-end text-right">
            <div
              style={{
                fontSize: "clamp(32px, 3.5vw, 42px)",
                fontWeight: 700,
                color: "var(--color-blue-mid)",
                marginBottom: "8px",
                letterSpacing: "-0.02em"
              }}
            >
              -<AnimatedMetric value={50} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Faster finance book close (9 days to 5 days)
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)", marginTop: "32px", marginBottom: "48px" }} />
      </div>

      {/* ── Company Overview Card ── */}
      <div className="px-6 md:px-10">
        <div
          className="premium-card"
          style={{
            padding: "40px",
            marginBottom: "64px",
            display: "flex",
            flexDirection: "column",
            gap: "32px"
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Column: Image with overlay */}
            <div
              className="md:col-span-5"
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "1.25",
                borderRadius: "16px",
                overflow: "hidden",
                background: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "24px",
                border: "1px solid rgba(0, 0, 0, 0.08)"
              }}
            >
              <img
                src="/new logos/VE-Logo-Color.svg"
                alt="Victory Energy Logo"
                style={{ width: "90%", height: "auto", objectFit: "contain" }}
              />
              {/* Overlay Badge */}
              <div
                className="ve-overlay"
                style={{
                  position: "absolute",
                  bottom: "12px",
                  left: "12px",
                  borderRadius: "12px",
                  padding: "10px 14px",
                  backdropFilter: "blur(8px)"
                }}
              >
                <div className="ve-name" style={{ fontWeight: 700, fontSize: "14px", lineHeight: 1.2, marginBottom: "2px" }}>
                  Victory Energy Operations
                </div>
                <div className="ve-title" style={{ fontSize: "11.5px", fontWeight: 500 }}>
                  17 Business Entities Consolidated
                </div>
              </div>
            </div>

            {/* Right Column: Statement & Details */}
            <div className="md:col-span-7" style={{ paddingLeft: "8px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--color-blue-mid)"
                  }}
                >
                  ENTERPRISE AI TRANSFORMATION
                </span>
              </div>

              <blockquote
                style={{
                  fontSize: "clamp(16px, 1.8vw, 20px)",
                  fontWeight: 400,
                  lineHeight: 1.6,
                  color: "var(--color-text-bright)",
                  fontStyle: "normal",
                  margin: 0,
                  textAlign: "justify",
                  textJustify: "inter-word"
                }}
              >
                “When you operate across 17 distinct companies, manual reconciliation and disconnected communication grind growth to a halt. ScalePods didn&apos;t just install tools; they engineered four interconnected operating systems built around our real daily work, giving our leadership complete visibility while saving our teams thousands of manual hours.”
              </blockquote>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)" }} />

          {/* Company Info Footer */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* About (6 cols) */}
            <div className="md:col-span-6">
              <h4
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "var(--color-text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "8px"
                }}
              >
                About Victory Energy
              </h4>
              <p
                style={{
                  fontSize: "13.5px",
                  color: "var(--color-text-muted)",
                  lineHeight: 1.55,
                  margin: 0,
                  textAlign: "justify",
                  textJustify: "inter-word"
                }}
              >
                Victory Energy is an industrial energy engineering and manufacturing business producing boilers, burners, and heat recovery systems for specialist steam and process provision. Growing across 17 businesses introduced distinct duties and approval steps—so Victory Energy partnered with ScalePods to minimise manual labour, accelerate processes, and deliver clear leadership insights.
              </p>
            </div>

            {/* Metadata Fields (3 cols) */}
            <div className="md:col-span-3" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      color: "var(--color-text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      marginBottom: "4px"
                    }}
                  >
                    Industry
                  </div>
                  <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                    Industrial Energy
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      color: "var(--color-text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      marginBottom: "4px"
                    }}
                  >
                    Client
                  </div>
                  <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                    Victory Energy
                  </div>
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "var(--color-text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: "4px"
                  }}
                >
                  Solution Partner
                </div>
                <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                  ScalePods Automation
                </div>
              </div>
            </div>

            {/* Key Features (3 cols) */}
            <div className="md:col-span-3">
              <h4
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "var(--color-text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "12px"
                }}
              >
                AI Operating Systems Deployed
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <Link
                  href="/solutions/hr-workflow-automation"
                  style={{
                    fontSize: "12px",
                    padding: "4px 10px",
                    borderRadius: "6px",
                    background: "var(--color-bg-card-alt)",
                    border: "1px solid var(--color-border)",
                    color: "var(--color-blue-mid)",
                    textDecoration: "none",
                    fontWeight: 600
                  }}
                  className="hover:border-blue-400"
                >
                  Talent OS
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
                    fontWeight: 600
                  }}
                  className="hover:border-blue-400"
                >
                  Growth OS (Sales)
                </Link>
                {["Growth OS (Marketing)", "Financial OS", "17 Entities"].map((tag) => (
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
      </div>

      {/* ── Main Content Container ── */}
      <div style={{ marginTop: "40px" }}>
        <div style={{ maxWidth: "100%", margin: "0 auto" }} className="px-6 md:px-10">

          {/* ── The Challenges Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(24px, 3vw, 32px)",
                fontWeight: 700,
                color: "var(--color-text-bright)",
                marginBottom: "16px",
                letterSpacing: "-0.02em"
              }}
            >
              Challenges: Dealing With 17 Businesses Increased Manual Labour
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.65,
                marginBottom: "40px",
                maxWidth: "100%",
                textAlign: "justify",
                textJustify: "inter-word"
              }}
            >
              As Victory Energy grew across 17 businesses, managing information processes and approvals became complex—siloed workflows slowed coordination and delayed performance tracking. Structured <strong>workflow automation</strong> coordinates data and approvals across four core challenges:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Challenge Card 1 */}
              <div
                className="premium-card"
                style={{
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px"
                }}
              >
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/victory-energy/challenge-hiring-eating-recruiting.webp"
                    alt="Laptop showing a recruitment dashboard with candidate pipeline metrics, illustrating hiring automation replacing manual resume tracking"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "6px" }}>
                    CHALLENGE 01
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Challenge 01: Recruitment Was Taking Too Long
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Recruiters spent approx. 12 minutes per CV alongside duplicate candidate records, manual interview re-collation, slow post-interview feedback, and manual onboarding. Adopting <strong>recruitment workflow automation</strong>, <strong>HR recruitment automation</strong>, and <strong>talent acquisition automation</strong> eliminates screening and onboarding lag.
                  </p>
                </div>
              </div>

              {/* Challenge Card 2 */}
              <div
                className="premium-card"
                style={{
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px"
                }}
              >
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/victory-energy/challenge-sales-followup-slow.webp"
                    alt="Laptop displaying a Google Ads overview dashboard, showing campaign performance tracking for sales automation and lead follow-up"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "6px" }}>
                    CHALLENGE 02
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Challenge 02: Sales Were Not Responding Quickly Enough
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Fragmented workflows and lack of{" "}
                    <Link
                      href="/resources/blog/how-to-implement-sales-workflow-automation"
                      style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}
                    >
                      sales and marketing automation software
                    </Link>{" "}
                    led to 6-hour average reply times, unrated leads, and lost follow-ups. A connected <strong>sales workflow automation</strong> process and organized <strong>sales lead management software</strong> keep prospect engagement responsive and consistent.
                  </p>
                </div>
              </div>

              {/* Challenge Card 3 */}
              <div
                className="premium-card"
                style={{
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px"
                }}
              >
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/victory-energy/challenge-promotion-lagging.webp"
                    alt="Laptop with Google Ads, Meta, Instagram and LinkedIn icons above it, representing marketing automation across social and paid channels"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "6px" }}>
                    CHALLENGE 03
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Challenge 03: Marketing Content Development Was Proving Slow
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Coordinating copywriters, graphic designers, and department approvals took up to 5 days while Meta and Google ad spend lacked timely review. <strong>Marketing process automation</strong> and <strong>marketing automation software</strong> streamline creation, approvals, publishing, and campaign analysis.
                  </p>
                </div>
              </div>

              {/* Challenge Card 4 */}
              <div
                className="premium-card"
                style={{
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px"
                }}
              >
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/victory-energy/challenge-17-entities-finance-workload.webp"
                    alt="Laptop financial dashboard with 17 company icons above it, showing multi-entity finance consolidated in one view"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "6px" }}>
                    CHALLENGE 04
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Challenge 04: Financial Processes Were Proving Complex to Manage for 17 Businesses
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Bookkeeping across 17 businesses relied on manual bank cross-referencing, ~15-minute invoice detail extraction, manual approvals, and manual payment chasing—pushing month-end close to 9 business days and delaying group financial performance visibility.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Our Solution Section: 4 Operating Systems ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(24px, 3vw, 32px)",
                fontWeight: 700,
                color: "var(--color-text-bright)",
                marginBottom: "16px",
                letterSpacing: "-0.02em"
              }}
            >
              Solutions: 4 Customised AI Operating Systems
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.65,
                marginBottom: "36px",
                maxWidth: "100%",
                textAlign: "justify",
                textJustify: "inter-word"
              }}
            >
              ScalePods designed 4 AI Operating Systems tailored to how Victory Energy&apos;s business areas functioned—integrating information, workflows, and approvals while leaving staff in control of human judgement through <strong>intelligent process automation</strong> and <strong>operations automation</strong>:
            </p>

            {/* Overview Banner */}
            <div
              className="premium-card"
              style={{
                width: "100%",
                padding: "24px",
                marginBottom: "48px",
                overflow: "hidden"
              }}
            >
              <img
                src="/images/case-studies/victory-energy/solution-overview-banner.webp"
                alt="Two professionals at a laptop with a glowing gear icon connecting email, documents, charts, alerts and team members, showing AI workflow automation"
                style={{ width: "100%", height: "auto", borderRadius: "14px", display: "block" }}
              />
            </div>

            {/* System 1: Talent OS (Image Right) */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <Users style={{ width: "32px", height: "32px" }} />
                  </div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "4px" }}>
                    SYSTEM 01
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    Talent OS: Recruitment to Onboarding
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                    Talent OS oversees hiring from CV intake to new employee onboarding—supporting <strong>automated resume screening</strong> and <strong>automated job interview</strong> workflows. It analyzes CVs automatically (74% less review time), detects duplicate records, enables self-arranged interviews with automated alerts (24h, 2h, and 30m in advance, cutting no-shows by 41%), and triggers Gusto payroll setup and onboarding in under an hour while staff keep full decision control.
                  </p>
                  <div style={{ marginTop: "14px" }}>
                    <Link
                      href="/solutions/hr-workflow-automation"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13.5px",
                        fontWeight: 600,
                        color: "var(--color-blue-mid)",
                        textDecoration: "none"
                      }}
                      className="hover:underline"
                    >
                      Explore HR Workflow Automation
                      <ArrowUpRight style={{ width: "14px", height: "14px" }} />
                    </Link>
                  </div>
                </div>
                <div className="md:col-span-6" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/victory-energy/solution-talent-os.webp"
                    alt="Talent OS HR automation dashboard with candidate profile cards, star ratings and interview scheduling calendar on a laptop screen"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </div>
              </div>
            </div>

            {/* System 2: Growth OS for Sales (Image Left) */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 order-2 md:order-1" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/victory-energy/solution-growth-os-sales.webp"
                    alt="Growth OS sales automation software dashboard on a laptop, with lead cards and a campaign pipeline view"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </div>
                <div className="md:col-span-6 order-1 md:order-2">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <TrendingUp style={{ width: "32px", height: "32px" }} />
                  </div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "4px" }}>
                    SYSTEM 02
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    Growth OS (Sales): Respond, Qualify and Book Up
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                    Growth OS (sales) cuts average lead response times from 6 hours to under 2 minutes across WhatsApp, SMS, email, and telephone. Leads are analyzed, rated on a 1–100 scale, placed on a 21-day follow-up schedule, and summarized prior to sales meetings—demonstrating <strong>sales automation software</strong>, <strong>sales pipeline automation</strong>, and{" "}
                    <Link
                      href="/solutions/sales-workflow-automation"
                      style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}
                    >
                      Sales Workflow Automation
                    </Link>{" "}
                    alongside the{" "}
                    <Link
                      href="/resources/case-studies/asquared-real-estate-sales-automation-dubai"
                      style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}
                    >
                      A Squared Real Estate automation case study
                    </Link>
                    , boosting appointments booked by 38% and providing 3.2x greater pipeline value visibility.
                  </p>
                </div>
              </div>
            </div>

            {/* System 3: Growth OS for Marketing (Image Right) */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <Megaphone style={{ width: "32px", height: "32px" }} />
                  </div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "4px" }}>
                    SYSTEM 03
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    Growth OS (Marketing) - Content Planning to Publishing
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                    Growth OS (marketing) integrates brand guidance, company documentation, and competitive intelligence into content plans, copy, social media assets, Canva and Figma graphics, maker-checker approvals, cross-channel publishing (LinkedIn, Instagram, website), and campaign analysis (highlighting poor-performing paid ads within 48 hours). Cutting planning under 6 hours and approvals by 58%, it shows how ScalePods&apos;{" "}
                    <Link
                      href="/solutions/marketing-workflow-automation"
                      style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}
                    >
                      AI Marketing Workflow Automation
                    </Link>{" "}
                    and <strong>marketing automation platform</strong> support scalable <strong>marketing content automation</strong>.
                  </p>
                </div>
                <div className="md:col-span-6" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/victory-energy/solution-growth-os-marketing.webp"
                    alt="Team reviewing marketing automation platform screens with scheduled social posts, property images, calendar and performance charts"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </div>
              </div>
            </div>

            {/* System 4: Financial OS (Image Left) */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 order-2 md:order-1" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/victory-energy/solution-financial-os.webp"
                    alt="Finance team using Financial OS, with workflow icons for bank feeds, approvals, payroll and reporting, showing finance process automation"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </div>
                <div className="md:col-span-6 order-1 md:order-2">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <Building2 style={{ width: "32px", height: "32px" }} />
                  </div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "4px" }}>
                    SYSTEM 04
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    Financial OS: Multi-Business Financial Process Management
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                    Financial OS integrates Xero, live bank feeds, and multi-business payroll across all 17 businesses within one structure. Over 90% of bank transactions are automatically reconciled and directed to relevant approvers when needed. Automated invoice extraction speeds processing from approx. 15 minutes to under 3 minutes, automated payment chasing reduced DSO by 18%, and month-end books closed 4 days sooner (to 5 days).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── The 7-Stage Workflow Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(24px, 3vw, 32px)",
                fontWeight: 700,
                color: "var(--color-text-bright)",
                marginBottom: "16px",
                letterSpacing: "-0.02em"
              }}
            >
              Seven Stage Workflow Architecture
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.65,
                marginBottom: "32px",
                maxWidth: "100%",
                textAlign: "justify",
                textJustify: "inter-word"
              }}
            >
              Although the 4 AI Operating Systems support different business areas, they operate according to the same 7-stage <strong>business process automation</strong> framework with defined actions and human oversight:
            </p>

            {/* 7 Workflow Step Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { step: "01", title: "Capture", desc: "Ingests CVs, inbound sales leads, brand guidelines, and bank transactions across all 17 businesses." },
                { step: "02", title: "Organization", desc: "Structures candidate profiles, categorizes sales leads, classifies marketing copy, and formats accounting data." },
                { step: "03", title: "Analysis", desc: "Evaluates candidate fit, scores leads (1–100), validates brand compliance, and identifies accounting matches." },
                { step: "04", title: "Direction", desc: "Triggers interview booking links, follow-up schedules, approval routing, and financial exception queues." },
                { step: "05", title: "Action", desc: "Executes interview reminders, sales follow-ups, scheduled social publishing, and invoice processing." },
                { step: "06", title: "Evaluation", desc: "Teams review and decide: recruiters hire, reps hold key sales calls, marketers approve copy, and finance approves exceptions." },
                { step: "07", title: "Assessment", desc: "Aggregates executive metrics across recruitment, sales pipeline, marketing, and multi-entity cash positions." }
              ].map((item) => (
                <div
                  key={item.step}
                  className="internal-panel"
                  style={{
                    padding: "20px",
                    borderRadius: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", letterSpacing: "0.05em" }}>
                      STEP {item.step}
                    </span>
                    <CheckCircle2 style={{ width: "16px", height: "16px", color: "var(--color-blue-mid)" }} />
                  </div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)" }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.5 }}>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Workflow Diagram */}
            <div
              className="premium-card"
              style={{
                width: "100%",
                padding: "24px",
                overflow: "hidden"
              }}
            >
              <img
                src="/images/case-studies/victory-energy/workflow-light.webp"
                alt="Scale Pods seven-step AI workflow diagram, from capture and organize to analyze, route, engage and measure, on a light background"
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "16px",
                  display: "block"
                }}
                className="ve-workflow-light"
              />
              <img
                src="/images/case-studies/victory-energy/workflow-dark.webp"
                alt="Dark version of the Scale Pods workflow automation diagram showing organize, analyze, route, engage and measure stages with analytics charts"
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "16px",
                  display: "block"
                }}
                className="ve-workflow-dark"
              />
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── The Results Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(24px, 3vw, 32px)",
                fontWeight: 700,
                color: "var(--color-text-bright)",
                marginBottom: "16px",
                letterSpacing: "-0.02em"
              }}
            >
              Results: Enhanced Business Areas
            </h2>

            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.65,
                marginBottom: "40px",
                maxWidth: "100%",
                textAlign: "justify",
                textJustify: "inter-word"
              }}
            >
              By implementing an integrated suite of AI Operating Systems in place of individual automations, Victory Energy enhanced business process speed and insights across all four areas:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Result Card 1: Talent OS */}
              <div
                className="premium-card"
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                    -<AnimatedMetric value={74} suffix="%" />
                  </div>
                  <span style={{ fontSize: "11px", fontWeight: 700, padding: "3px 8px", borderRadius: "6px", background: "rgba(96, 165, 250, 0.1)", color: "var(--color-blue-mid)" }}>
                    TALENT OS
                  </span>
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Talent OS: Recruitment &amp; Onboarding
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    CV review times fell to under 3 minutes per CV (from approx. 12 minutes, a 74% improvement). Interview no-shows were 41% lower, offer times halved from 21 to 14 days, Gusto onboarding took under 1 hour, and staff managed 3x more candidates without expanding the recruitment team.
                  </p>
                </div>
              </div>

              {/* Result Card 2: Sales OS */}
              <div
                className="premium-card"
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                    &lt; <AnimatedMetric value={2} suffix=" Mins" />
                  </div>
                  <span style={{ fontSize: "11px", fontWeight: 700, padding: "3px 8px", borderRadius: "6px", background: "rgba(96, 165, 250, 0.1)", color: "var(--color-blue-mid)" }}>
                    GROWTH OS (SALES)
                  </span>
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Growth OS (Sales): Lead Management
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Lead response times improved from 6 hours to under 2 minutes. Appointments were booked 38% more frequently, call no-shows dropped 44%, cost per lead fell 27%, and leadership gained 3.2x greater visibility into pipeline value.
                  </p>
                </div>
              </div>

              {/* Result Card 3: Marketing OS */}
              <div
                className="premium-card"
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                    &lt; <AnimatedMetric value={6} suffix=" Hours" />
                  </div>
                  <span style={{ fontSize: "11px", fontWeight: 700, padding: "3px 8px", borderRadius: "6px", background: "rgba(96, 165, 250, 0.1)", color: "var(--color-blue-mid)" }}>
                    GROWTH OS (MARKETING)
                  </span>
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Growth OS (Marketing): Content &amp; Campaigns
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Content planning dropped from 5 days to under 6 hours and approvals ran 58% quicker. Staff published 3x as much material, audience engagement rose 22%, and lead acquisition costs fell 19%.
                  </p>
                </div>
              </div>

              {/* Result Card 4: Financial OS */}
              <div
                className="premium-card"
                style={{
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                    -<AnimatedMetric value={50} suffix="%" /> Close
                  </div>
                  <span style={{ fontSize: "11px", fontWeight: 700, padding: "3px 8px", borderRadius: "6px", background: "rgba(96, 165, 250, 0.1)", color: "var(--color-blue-mid)" }}>
                    FINANCIAL OS
                  </span>
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Financial OS: Multi-Business Finance
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Daily finance processing times were 70% lower across all 17 businesses, with over 90% of bank transactions automatically reconciled. Invoice processing dropped from approx. 15 minutes to under 3 minutes, DSO fell 18%, and month-end books closed 50% faster (4 days sooner, in 5 days).
                  </p>
                </div>
              </div>

              {/* Qualitative Impact Banner */}
              <div
                className="md:col-span-2 premium-card"
                style={{
                  borderWidth: "1px 1px 1px 4px",
                  borderStyle: "solid",
                  borderColor: "var(--color-glass-border) var(--color-glass-border) var(--color-glass-border) var(--color-blue-mid)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px"
                }}
              >
                <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  Across the Business: Executive Same-Day Visibility
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Beyond area-specific improvements, Victory Energy&apos;s leadership gained same-day visibility into recruitment pipelines, sales opportunities, published marketing and audience engagement, and cash positions across all 17 businesses—highlighting where attention is needed without requiring extra administrative labour.
                </p>
              </div>
            </div>

            {/* Measurement Note */}
            <div
              style={{
                padding: "16px 20px",
                borderRadius: "12px",
                background: "rgba(96, 165, 250, 0.05)",
                border: "1px solid rgba(96, 165, 250, 0.2)",
                display: "flex",
                alignItems: "flex-start",
                gap: "12px"
              }}
            >
              <Info style={{ width: "18px", height: "18px", color: "var(--color-blue-mid)", flexShrink: 0, marginTop: "2px" }} />
              <div style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6 }}>
                <div>
                  <strong style={{ color: "var(--color-text-bright)" }}>Note:</strong> Figures shown relate to production outcomes generated during live campaigns and multi-business implementations for Victory Energy. Comparisons have been drawn with pre-automation performance.
                </div>
                <div style={{ marginTop: "8px" }}>
                  <em>Learn more about Scale Pods&apos; perspective on these business outcomes: </em>
                  <Link
                    href="/resources/blog/ai-automation-roi-real-business-impact"
                    style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}
                  >
                    What is the ROI of AI automation for sales, marketing, and HR?
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Why ScalePods Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(24px, 3vw, 32px)",
                fontWeight: 700,
                color: "var(--color-text-bright)",
                marginBottom: "16px",
                letterSpacing: "-0.02em"
              }}
            >
              Why ScalePods for Industrial Business Automation?
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.65,
                marginBottom: "36px",
                maxWidth: "100%",
                textAlign: "justify",
                textJustify: "inter-word"
              }}
            >
              Whilst Victory Energy recognized the need for automation, it required systems built around its actual business processes rather than generic disconnected tools:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Pillar 1 */}
              <div className="why-scalepods-card">
                <div className="why-scalepods-icon-wrapper">
                  <Workflow style={{ width: "22px", height: "22px" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                    4 Systems Reflecting Business Processes
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Each operating system—Talent OS, Growth OS (sales), Growth OS (marketing), and Financial OS—was tailored specifically to fit how each department already works rather than forcing teams into rigid generic tools.
                  </p>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="why-scalepods-card">
                <div className="why-scalepods-icon-wrapper">
                  <UserCheck style={{ width: "22px", height: "22px" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                    Automation with Human Oversight
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Systems handle data extraction, alerting, follow-up, and coordination automatically while staff retain full control over decisions—recruiters appoint candidates, sales lead dialogue, marketers approve copy, and finance approves financial items.
                  </p>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="why-scalepods-card">
                <div className="why-scalepods-icon-wrapper">
                  <BarChart3 style={{ width: "22px", height: "22px" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                    Enhanced Leadership Insights
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Integrated dashboards bring together recruitment, sales pipelines, marketing, and multi-entity financials. For industrial firms looking to <strong>automate business operations</strong>, unified <strong>operations automation tools</strong> provide live bottleneck insights without extra admin work.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── CTA Banner ── */}
          <div
            className="premium-card"
            style={{
              padding: "48px 36px",
              marginBottom: "80px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "20px",
              background: "linear-gradient(135deg, rgba(96, 165, 250, 0.08) 0%, rgba(15, 23, 42, 0.02) 100%)",
              border: "1px solid rgba(96, 165, 250, 0.3)"
            }}
          >
            <span
              style={{
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--color-blue-mid)"
              }}
            >
              READY TO INTEGRATE BUSINESS PROCESSES?
            </span>
            <h3
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(22px, 3vw, 32px)",
                fontWeight: 750,
                color: "var(--color-text-bright)",
                margin: 0,
                lineHeight: 1.25,
                maxWidth: "700px"
              }}
            >
              Scale Businesses Effectively, And Avoid Exponential Administrative Labour
            </h3>
            <p
              style={{
                fontSize: "15.5px",
                color: "var(--color-text-muted)",
                lineHeight: 1.6,
                maxWidth: "640px",
                margin: 0
              }}
            >
              Extending business operations across multiple entities generates substantial manual labour across recruitment, sales, marketing, and finance. By combining <strong>AI automation tools</strong> with <strong>enterprise workflow automation</strong> built around your procedures, ScalePods speeds execution while keeping people in control.{" "}
              <Link
                href="/"
                style={{
                  color: "var(--color-blue-mid)",
                  fontWeight: 600,
                  textDecoration: "underline"
                }}
              >
                Explore how ScalePods builds tailored AI Operating Systems.
              </Link>
            </p>
            <div style={{ marginTop: "12px" }}>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 32px",
                  borderRadius: "24px",
                  fontSize: "15px",
                  fontWeight: 600,
                  background: "var(--color-text-bright)",
                  color: "var(--color-bg-page)",
                  textDecoration: "none",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
                  transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)"
                }}
                className="hover:scale-[1.03] active:scale-[0.98]"
              >
                Book an Automation Discovery Call
                <ArrowRight style={{ width: "16px", height: "16px" }} />
              </Link>
            </div>
          </div>

          {/* ── FAQs Section ── */}
          <div style={{ marginBottom: "64px" }}>
            <h2
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(22px, 2.5vw, 28px)",
                fontWeight: 700,
                color: "var(--color-text-bright)",
                marginBottom: "24px",
                letterSpacing: "-0.02em"
              }}
            >
              Frequently Asked Questions: Victory Energy Automation
            </h2>
            <BlogFaqAccordion faqData={activeFaqs} />
          </div>

        </div>
      </div>
    </>
  );
}

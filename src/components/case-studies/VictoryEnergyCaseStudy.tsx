"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Info,
  Users,
  TrendingUp,
  Megaphone,
  Building2,
  Workflow,
  UserCheck,
  BarChart3,
} from "lucide-react";
import AnimatedMetric from "@/components/ui/AnimatedMetric";
import BlogFaqAccordion from "@/components/ui/BlogFaqAccordion";

interface VictoryEnergyProps {
  faqs?: Array<{ q: string; a: string }>;
}

const defaultFaqs = [
  {
    q: "What is Victory Energy and why did they partner with ScalePods?",
    a: "Victory Energy is an industrial energy solutions leader specializing in the design, engineering, and manufacturing of boilers, burners, and heat-recovery equipment. They partnered with ScalePods to eliminate manual bottlenecks across recruiting, sales, marketing, and 17-entity financial operations through custom AI operating systems.",
  },
  {
    q: "What were the four AI operating systems deployed?",
    a: "ScalePods engineered Talent OS (candidate screening, interview self-scheduling, and Gusto onboarding), Growth OS for Sales (sub-2-minute multi-channel lead response and qualification), Growth OS for Marketing (contextual content generation, maker-checker approvals, and automated publishing), and Financial OS (multi-entity reconciliation, bill extraction, and cash forecasting across 17 companies).",
  },
  {
    q: "How did Financial OS consolidate accounting across 17 distinct entities?",
    a: "Financial OS integrated Xero, bank feeds, and payroll into a single unified financial dashboard. It automatically reconciles over 90% of bank transactions, routes bill approval exceptions directly to responsible approvers, and monitors overdue invoice reminders, shortening month-end close from 9 days to 5 days.",
  },
  {
    q: "How does Talent OS accelerate candidate hiring without removing human discretion?",
    a: "Talent OS parses CVs, compares them against weighted job specifications, and scores candidates at scale. Shortlisted applicants self-book interview slots with automated reminder sequences. Recruiters and hiring managers retain 100% control over the final hiring decision before automated Gusto onboarding triggers.",
  },
  {
    q: "What multi-channel follow-up cadences were established in Growth OS for Sales?",
    a: "Growth OS initiates sub-2-minute automated outreach across the prospect's channel of choice (WhatsApp, SMS, email, or AI voice). It runs a 21-day structured nurture sequence, provides automated pre-call briefs to sales reps, and dynamically reallocates budget away from underperforming ad campaigns.",
  },
  {
    q: "How does Growth OS for Marketing enforce brand governance?",
    a: "The system ingests Victory Energy brand assets, style guides, and competitor insights to generate campaign assets. It implements a strict 'maker-checker' review workflow where human marketers approve copy and visuals before automated publishing to Instagram, LinkedIn, and the website.",
  },
  {
    q: "Does ScalePods AI automation replace employees?",
    a: "No. ScalePods operates on a human-in-the-loop philosophy. The operating systems eliminate routine administrative friction—such as manual data entry, resume parsing, and reconciliation—freeing teams to focus on strategic execution, candidate relationships, and deal closing.",
  },
  {
    q: "What were the primary ROI metrics achieved by Victory Energy?",
    a: "Results included a 74% reduction in resume screening time (under 3 minutes per CV), a 38% increase in booked sales appointments, marketing content planning cut from 5 days to under 6 hours with 58% quicker approvals, 70% less routine financial processing time, and a 50% reduction in month-end close time from 9 days to 5 days across 17 businesses.",
  },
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

      {/* ── Top Section: Title, Opening Intro, Headline Stats, At A Glance ── */}
      <div style={{ marginTop: "40px" }} className="px-6 md:px-10">
        {/* Category */}
        <div
          style={{
            fontSize: "11px",
            fontWeight: 600,
            color: "var(--color-text-bright)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: "16px",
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
            textAlign: "left",
          }}
        >
          How Victory Energy Automated 4 Business Areas Using AI Operating Systems
        </h1>

        {/* Opening Intro */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            marginBottom: "36px",
            color: "var(--color-text-muted)",
            fontSize: "16px",
            lineHeight: 1.65,
          }}
        >
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Managing a single business is already challenging. Managing four areas (recruitment, sales, marketing, and finance) across 17 different businesses is even more complex.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            At Victory Energy, staff spent excessive time on manual processes, and there were also issues with information silos.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Recruitment staff spend considerable time reviewing CVs and managing interviews. The sales team takes an average of 6 hours to respond to new leads. Marketing struggled to both develop and approve material, a process that sometimes took 5 days. Finally, across the 17 businesses, the finance department was responsible for bookkeeping and spent 9 days closing the books at month-end.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            For organizations facing similar challenges, business process automation tools can help connect departments, reduce manual administration, and improve visibility across business operations.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Beyond individual automation, Victory Energy requires an integrated solution for its business processes.
          </p>
          <p style={{ margin: "4px 0 0", fontWeight: 600, color: "var(--color-text-bright)" }}>
            ScalePods therefore produced 4 customised AI Operating Systems:
          </p>
          <ul
            style={{
              margin: 0,
              paddingLeft: "22px",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              listStyleType: "disc",
            }}
          >
            <li><strong style={{ color: "var(--color-text-bright)" }}>Talent OS:</strong> for managing recruitment and onboarding.</li>
            <li><strong style={{ color: "var(--color-text-bright)" }}>Growth OS (for Sales):</strong> for managing sales lead response, qualification, follow-ups, together with appointment booking.</li>
            <li><strong style={{ color: "var(--color-text-bright)" }}>Growth OS (for Marketing):</strong> for developing, approving, and publishing marketing materials together with analyzing marketing campaigns.</li>
            <li><strong style={{ color: "var(--color-text-bright)" }}>Financial OS:</strong> for bookkeeping, including bank reconciliation, invoice processing, and chasing payments, in all 17 businesses.</li>
          </ul>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            These systems demonstrate how AI business process automation can support multiple departments through connected workflows rather than isolated automation tools.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            With basic processes automated, staff can use their judgment when making decisions.
          </p>
          <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)", textAlign: "justify", textJustify: "inter-word" }}>
            Benefits included a 74% reduction in time spent reviewing CVs, a 38% increase in appointments, faster marketing material development, and a 50% reduction in finance book closing time from 9 days to 5 days.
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
            width: "100%",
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
                letterSpacing: "-0.02em",
              }}
            >
              -<AnimatedMetric value={74} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "160px" }}>
              Less time taken to review CVs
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
                letterSpacing: "-0.02em",
              }}
            >
              +<AnimatedMetric value={38} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Appointments booked more frequently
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
                letterSpacing: "-0.02em",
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
                letterSpacing: "-0.02em",
              }}
            >
              -<AnimatedMetric value={50} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Finance book closing time (9 days to 5 days)
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)", marginTop: "32px", marginBottom: "40px" }} />

        {/* At A Glance Section */}
        <div style={{ marginBottom: "52px" }}>
          <h2
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(22px, 2.8vw, 30px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "20px",
              letterSpacing: "-0.02em",
            }}
          >
            At A Glance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" style={{ marginBottom: "18px" }}>
            <div className="premium-card" style={{ padding: "24px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                Talent OS: Recruitment and Onboarding
              </h3>
              <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                <li>74% less time taken to review CVs.</li>
                <li>41% fewer interview &lsquo;no-shows&rsquo;.</li>
                <li>Offer times were decreased to 14 days from 21.</li>
                <li>Takes less than 1 hour to onboard employees.</li>
                <li>3x people managed, without increasing the size of the recruitment team.</li>
              </ul>
            </div>

            <div className="premium-card" style={{ padding: "24px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                Growth OS (for Sales): Lead Management
              </h3>
              <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                <li>Response times to leads were reduced to under 2 minutes (from 6 hours).</li>
                <li>Appointments were booked 38% more frequently.</li>
                <li>There was a 44% decrease in call &lsquo;no-shows&rsquo;.</li>
                <li>Costs incurred per lead were 27% lower.</li>
                <li>Leadership saw a 3.2-fold increase in sales pipeline value.</li>
              </ul>
            </div>

            <div className="premium-card" style={{ padding: "24px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                Growth OS (for Marketing): Content and Campaigns
              </h3>
              <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                <li>Content planning time was reduced to under 6 hours (from 5 days).</li>
                <li>Approvals for content were 58% quicker.</li>
                <li>Staff published 3 times as much material.</li>
                <li>Audience engagement rose by 22%.</li>
                <li>Lead purchasing cost was reduced by 19%.</li>
              </ul>
            </div>

            <div className="premium-card" style={{ padding: "24px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                Financial OS: Multi-business Finance
              </h3>
              <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                <li>Finance daily processing times were 70% lower.</li>
                <li>Over 90% of bank transactions were automatically reconciled.</li>
                <li>Invoice processing times were reduced to under 3 minutes (from approx. 15 minutes).</li>
                <li>Days Sales Outstanding (DSO) was 18% lower.</li>
                <li>Books were closed 4 days quicker (to 5 days).</li>
              </ul>
            </div>
          </div>
          <p style={{ margin: 0, fontSize: "15px", fontWeight: 500, color: "var(--color-text-bright)" }}>
            <strong>Business scale:</strong> 17 businesses were integrated within one business structure.
          </p>
        </div>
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
            gap: "32px",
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
                border: "1px solid rgba(0, 0, 0, 0.08)",
              }}
            >
              <img
                src="/new logos/VE-Logo-Color.svg"
                alt="Victory Energy Logo"
                style={{ width: "90%", height: "auto", objectFit: "contain" }}
              />
              <div
                className="ve-overlay"
                style={{
                  position: "absolute",
                  bottom: "12px",
                  left: "12px",
                  borderRadius: "12px",
                  padding: "10px 14px",
                  backdropFilter: "blur(8px)",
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
                    color: "var(--color-blue-mid)",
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
                  textJustify: "inter-word",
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
            <div className="md:col-span-5">
              <h4
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "var(--color-text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "8px",
                }}
              >
                Client Overview
              </h4>
              <p
                style={{
                  fontSize: "13.5px",
                  color: "var(--color-text-muted)",
                  lineHeight: 1.55,
                  margin: 0,
                  textAlign: "justify",
                  textJustify: "inter-word",
                }}
              >
                Victory Energy is an industrial energy engineering and manufacturing business producing boilers, burners, and heat recovery systems across 17 integrated business entities.
              </p>
            </div>

            {/* Project Detail Grid (4 cols) */}
            <div className="md:col-span-4" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "2px" }}>
                  Client
                </div>
                <div style={{ fontSize: "13.5px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                  Victory Energy
                </div>
              </div>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "2px" }}>
                  Industry
                </div>
                <div style={{ fontSize: "13.5px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                  Industrial Energy
                </div>
              </div>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "2px" }}>
                  Solution Partner
                </div>
                <div style={{ fontSize: "13.5px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                  ScalePods Automation
                </div>
              </div>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "2px" }}>
                  Business Scale
                </div>
                <div style={{ fontSize: "13.5px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                  17 businesses.
                </div>
              </div>
            </div>

            {/* Systems Deployed (3 cols) */}
            <div className="md:col-span-3">
              <h4
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "var(--color-text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "10px",
                }}
              >
                Systems Deployed
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {["Talent OS", "Growth OS (sales)", "Growth OS (marketing)", "Financial OS"].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: "12px",
                      padding: "4px 10px",
                      borderRadius: "6px",
                      background: "var(--color-bg-card-alt)",
                      border: "1px solid var(--color-border)",
                      color: "var(--color-text-muted)",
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

          {/* ── About Victory Energy & Project Detail Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <h2
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "clamp(24px, 3vw, 32px)",
                    fontWeight: 700,
                    color: "var(--color-text-bright)",
                    marginBottom: "4px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  About Victory Energy
                </h2>
                <p style={{ fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Victory Energy is an industrial energy engineering and manufacturing business.
                </p>
                <p style={{ fontSize: "16px", fontWeight: 600, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                  It produces:
                </p>
                <ul style={{ margin: 0, paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "15.5px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li>Boilers.</li>
                  <li>Burners.</li>
                  <li>Heat recovery systems.</li>
                </ul>
                <p style={{ fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  These allow businesses to benefit from specialist steam, heat, and process provision.
                </p>
                <p style={{ fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  As Victory Energy grew to 17 businesses, its internal processes became more complex, with each business following different duties, documentation, and approval procedures.
                </p>
                <p style={{ fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Victory Energy worked with ScalePods to enhance its recruitment, sales, marketing, and finance areas.
                </p>
                <p style={{ fontSize: "16px", fontWeight: 600, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                  The aims were to:
                </p>
                <ul style={{ margin: 0, paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "15.5px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li>Minimise the amount of manual labour.</li>
                  <li>Accelerate business processes.</li>
                  <li>Provide improved insights for leadership.</li>
                </ul>
              </div>

              <div className="lg:col-span-5 premium-card" style={{ padding: "28px" }}>
                <h2
                  style={{
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "var(--color-text-bright)",
                    marginBottom: "16px",
                    letterSpacing: "-0.015em",
                  }}
                >
                  Project Detail
                </h2>
                <div style={{ border: "1px solid var(--color-border)", borderRadius: "10px", overflow: "hidden" }}>
                  {[
                    { label: "Client", value: "Victory Energy" },
                    { label: "Industry", value: "Industrial Energy" },
                    { label: "Solution Partner", value: "ScalePods Automation" },
                    { label: "Business Scale", value: "17 businesses." },
                    { label: "Project scope", value: "Automating recruitment, sales, marketing, and finance." },
                    { label: "Systems deployed", value: "Talent OS, Growth OS (sales), Growth OS (marketing), Financial OS." },
                  ].map((row, idx, arr) => (
                    <div
                      key={row.label}
                      style={{
                        padding: "12px 14px",
                        borderBottom: idx < arr.length - 1 ? "1px solid var(--color-border)" : "none",
                        background: idx % 2 === 0 ? "var(--color-bg-card-alt)" : "transparent",
                        fontSize: "13.5px",
                      }}
                    >
                      <span style={{ fontWeight: 700, color: "var(--color-text-bright)" }}>{row.label}: </span>
                      <span style={{ color: "var(--color-text-muted)" }}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── The Challenges Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(24px, 3vw, 32px)",
                fontWeight: 700,
                color: "var(--color-text-bright)",
                marginBottom: "16px",
                letterSpacing: "-0.02em",
              }}
            >
              Challenges: Dealing with 17 Businesses increased manual labour.
            </h2>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.65,
                marginBottom: "36px",
                maxWidth: "100%",
              }}
            >
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                As Victory Energy grew, managing information processes and approvals became more complex. Siloed workflows slowed coordination, delayed decisions, and made performance tracking difficult.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                A structured workflow automation approach can help businesses coordinate information and approvals across different departments.
              </p>
              <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
                Each area faced different challenges.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Challenge Card 1 */}
              <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/victory-energy/challenge-hiring-eating-recruiting.webp"
                    alt="Laptop showing a recruitment dashboard with candidate pipeline metrics, illustrating hiring automation replacing manual resume tracking"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                    CHALLENGE 01
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    Challenge 01: Recruitment was taking too long
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    The recruitment area was receiving large numbers of CVs. Approximately 12 minutes were spent reviewing each of these.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    In addition, interview arrangements had to be managed. Staff had to correspond via email, and then chase up candidates. Feedback on interviews also had to be collated, and laborious manual data entry undertaken.
                  </p>
                  <p style={{ fontSize: "13.5px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                    Main issues were:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                    <li>Lengthy CV review periods.</li>
                    <li>Multiple candidate records.</li>
                    <li>Slow feedback provision after interviews.</li>
                    <li>Constant re-collation of interview arrangements.</li>
                    <li>Manual onboarding procedures.</li>
                  </ul>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    These factors slowed the recruitment process and restricted time available for recruiters to analyze and engage with candidates.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Businesses looking to improve these processes can explore recruitment workflow automation,{" "}
                    <Link href="/resources/blog/hr-automation-complete-guide-2026" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      HR recruitment automation
                    </Link>
                    , and talent acquisition automation to streamline candidate screening, interview scheduling, and onboarding.
                  </p>
                </div>
              </div>

              {/* Challenge Card 2 */}
              <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/victory-energy/challenge-sales-followup-slow.webp"
                    alt="Laptop displaying a Google Ads overview dashboard, showing campaign performance tracking for sales automation and lead follow-up"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                    CHALLENGE 02
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    Challenge 02: Sales were not responding quickly enough
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Sales and marketing procedures were also fragmented without unified{" "}
                    <Link
                      href="/resources/blog/how-to-implement-sales-workflow-automation"
                      style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}
                    >
                      sales and marketing automation software
                    </Link>
                    .
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Victory Energy did not have a defined method for qualifying and rating leads. Consequently, sales staff frequently spent time chasing up uninterested leads, whilst more interested leads had to wait for responses.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    On average, it was taking 6 hours to reply to new leads.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    As there were no uniform alerting and auto-follow-up procedures, there were occasions when leads were lost.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Victory Energy wanted to improve its query response procedures. It also wished to analyze lead interest levels and successfully transfer well-matched leads onto sales appointments.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    A connected sales workflow automation process can help businesses improve lead response, qualification, and follow-up. It can also support sales lead management software requirements by keeping lead information and engagement activity organized.
                  </p>
                </div>
              </div>

              {/* Challenge Card 3 */}
              <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/victory-energy/challenge-promotion-lagging.webp"
                    alt="Laptop with Google Ads, Meta, Instagram and LinkedIn icons above it, representing marketing automation across social and paid channels"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                    CHALLENGE 03
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    Challenge 03: Marketing content development was proving slow
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    It could take up to 5 days to fully devise marketing material.
                  </p>
                  <p style={{ fontSize: "13.5px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                    Typically, several teams were involved in this process:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                    <li>Copy writers</li>
                    <li>Graphic designers</li>
                    <li>And department heads who then approved the output.</li>
                  </ul>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Transferring material between these different groups caused added delays.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Furthermore, there was coordination involved in publishing material on various platforms. At the same time, monitoring expenditure on Meta and Google adverts was not sufficiently rigorous. Occasionally, poor-performing advertising campaigns continued to run.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Therefore, Victory Energy wanted to streamline its marketing material development and improve its campaign analysis provision.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Marketing process automation and marketing automation software can help coordinate content creation, approvals, publishing and campaign monitoring.
                  </p>
                </div>
              </div>

              {/* Challenge Card 4 */}
              <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/victory-energy/challenge-17-entities-finance-workload.webp"
                    alt="Laptop financial dashboard with 17 company icons above it, showing multi-entity finance consolidated in one view"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                    CHALLENGE 04
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    Challenge 04: Financial processes were proving complex to manage for 17 businesses
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Staff within the finance team were responsible for bookkeeping for the 17 businesses.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Much finance-related labour was undertaken manually. For example, bank transactions had to be cross-referenced and invoice details extracted; this took around 15 minutes per invoice. Approvals for invoices and chasing of late payments were also undertaken manually.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Closing the books each month was taking 9 business days. Consequently, it was proving difficult to promptly assess group financial performance.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Victory Energy wished to enhance its financial procedures to facilitate improved bank reconciliation, quicker invoice processing and enhanced multi-business insights.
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
                letterSpacing: "-0.02em",
              }}
            >
              Solutions: 4 Customised AI Operating Systems
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "28px" }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                ScalePods designed 4 AI Operating Systems, which reflected how Victory Energy&apos;s different business areas functioned.
              </p>

              {/* AI Operating System Business Focus Table */}
              <div className="premium-card" style={{ overflow: "hidden", margin: "4px 0" }}>
                <div style={{ padding: "12px 18px", background: "var(--color-bg-card-alt)", borderBottom: "1px solid var(--color-border)", fontSize: "13px", fontWeight: 700, color: "var(--color-text-bright)" }}>
                  AI Operating System Business Focus
                </div>
                {[
                  { system: "Talent OS", focus: "Recruitment and onboarding." },
                  { system: "Growth OS (sales)", focus: "Lead response, qualification, and sales follow-up." },
                  { system: "Growth OS (marketing)", focus: "Marketing material development, approval, publishing, and campaign analysis." },
                  { system: "Financial OS", focus: "Multi-business bookkeeping including bank reconciliation and invoice processing." },
                ].map((item, idx, arr) => (
                  <div
                    key={item.system}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "minmax(170px, 240px) 1fr",
                      gap: "12px",
                      padding: "11px 18px",
                      borderBottom: idx < arr.length - 1 ? "1px solid var(--color-border)" : "none",
                      fontSize: "14px",
                    }}
                  >
                    <strong style={{ color: "var(--color-blue-mid)" }}>{item.system}:</strong>
                    <span style={{ color: "var(--color-text-muted)" }}>{item.focus}</span>
                  </div>
                ))}
              </div>

              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Information, processes, and approvals were integrated. Whilst automated procedures were implemented, staff maintained control over judgements.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                This approach illustrates how intelligent process automation and{" "}
                <Link href="/solutions/operations-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  operations automation
                </Link>{" "}
                can connect department-specific processes within a wider business structure.
              </p>
            </div>

            {/* Overview Banner */}
            <div
              className="premium-card"
              style={{
                width: "100%",
                padding: "24px",
                marginBottom: "48px",
                overflow: "hidden",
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
                <div className="md:col-span-6" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ color: "var(--color-blue-mid)" }}>
                    <Users style={{ width: "32px", height: "32px" }} />
                  </div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                    SYSTEM 01
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    System 01: Talent OS Recruitment to Onboarding
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Talent OS oversees the recruitment process from receipt of a CV right through to onboarding of new employees.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Previously, processes involved much correspondence.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Talent OS automatically analyzes CVs. It can recognize duplicate records and assess which candidates best fulfil particular roles.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Candidates can then self-arrange interviews. This again limits communication between recruitment and candidates.
                  </p>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                    The system also automatically issues pre-interview alerts:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                    <li>24 hours in advance.</li>
                    <li>2 hours in advance.</li>
                    <li>And 30 minutes in advance.</li>
                  </ul>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    This led to a 41% decrease in interview &lsquo;no-shows&rsquo;.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Following an offer being accepted, Gusto is used to automatically instigate new employee setup and ensure payroll compliance. The onboarding process can then be completed in under an hour.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    These capabilities support automated resume screening and automated job interview workflows, helping recruitment teams manage high volumes of candidates more efficiently.
                  </p>
                  <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                    Benefits of Talent OS
                  </p>
                  <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                    <li>Automatic CV analysis and assessment.</li>
                    <li>Duplicate record detection.</li>
                    <li>Efficient candidate assessment.</li>
                    <li>Self-arrangement of interviews.</li>
                    <li>Automatic interview alerts.</li>
                    <li>Fast new employee set-up and onboarding.</li>
                  </ul>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Although staff continue to make recruitment decisions, Talent OS streamlines related administration.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                    Find out how ScalePods&apos;{" "}
                    <Link
                      href="/solutions/hr-workflow-automation"
                      style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px" }}
                    >
                      HR Workflow Automation
                    </Link>{" "}
                    can help with recruitment, interview, and onboarding procedures using AI.
                  </p>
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
                <div className="md:col-span-6 order-1 md:order-2" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ color: "var(--color-blue-mid)" }}>
                    <TrendingUp style={{ width: "32px", height: "32px" }} />
                  </div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                    SYSTEM 02
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    System 02: Growth OS (sales): Respond, Qualify and Book Up
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Growth OS (sales) enables Victory Energy to respond to and consistently manage sales leads.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Previously, it was taking an average of 6 hours to reply to new leads. Now, this has been reduced to under 2 minutes.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    The system integrates WhatsApp, SMS, email, and telephone so queries can be effectively managed.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    New leads are analyzed and enhanced within the system. They are then rated on a scale of 1-100 and their level of interest assessed. Suitable follow-up action is then initiated, according to a 21-day schedule. Sales pipelines are also updated.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Prior to meetings, the system produces a summary for sales staff so that they can effectively engage with potential customers.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    As a result, Victory Energy was able to boost the number of appointments booked by 38%. Furthermore, leadership was provided with 3.2 times greater visibility of pipeline value.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    These functions reflect how{" "}
                    <Link href="/resources/blog/best-sales-automation-software-2026" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      sales automation software
                    </Link>{" "}
                    and sales pipeline automation can help businesses manage prospect engagement and improve sales visibility.
                  </p>
                  <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                    Benefits of Growth OS (sales)
                  </p>
                  <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                    <li>Swift query responses.</li>
                    <li>Automated lead qualification and rating.</li>
                    <li>Cross-channel follow-up.</li>
                    <li>Enhanced preparation for sales meetings.</li>
                    <li>Automatic pipeline updating.</li>
                    <li>Greater sales opportunity awareness.</li>
                  </ul>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                    This is also applicable to any business seeking to optimize sales query, qualification, and follow-up procedures (see also our{" "}
                    <Link
                      href="/resources/case-studies/asquared-real-estate-sales-automation-dubai"
                      style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px" }}
                    >
                      A Squared Real Estate automation case study
                    </Link>
                    ).
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                    Explore{" "}
                    <Link
                      href="/solutions/sales-workflow-automation"
                      style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px" }}
                    >
                      Sales Workflow Automation
                    </Link>{" "}
                    to see how AI can support lead response, qualification, and sales pipeline management.
                  </p>
                </div>
              </div>
            </div>

            {/* System 3: Growth OS for Marketing (Image Right) */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ color: "var(--color-blue-mid)" }}>
                    <Megaphone style={{ width: "32px", height: "32px" }} />
                  </div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                    SYSTEM 03
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    System 03: Growth OS (marketing) - Content Planning to Publishing
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Growth OS (marketing) provides an integrated platform for developing, approving, and publishing marketing material.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Drawing on the company&apos;s documentation, brand guidance, and competitive intelligence, the system ensures that marketing material is appropriately aligned with the company.
                  </p>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                    It can be used to develop:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                    <li>Content plans.</li>
                    <li>Marketing copy.</li>
                    <li>Social media material.</li>
                    <li>And graphics (using Canva and Figma workflows).</li>
                  </ul>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Post development, a &lsquo;maker-checker&rsquo; procedure is adopted. Relevant personnel analyze and then approve marketing material before it is published.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Approved marketing can then be published on LinkedIn, Instagram, and the company website.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Moreover, the system is able to analyze marketing campaign effectiveness. Poor-performing paid marketing is highlighted within 48 hours, allowing staff to then re-evaluate it.
                  </p>
                  <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                    Benefits of Growth OS (marketing)
                  </p>
                  <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                    <li>Accelerated content planning.</li>
                    <li>Marketing material aligned to brand.</li>
                    <li>Formalised analysis and approval procedures.</li>
                    <li>Cross-channel marketing publishing.</li>
                    <li>Effective marketing campaign analysis.</li>
                    <li>Earlier detection of underperforming advertising.</li>
                  </ul>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Content planning times were cut to under 6 hours. In addition, there was a 58% improvement in approval times.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    The system demonstrates how{" "}
                    <Link href="/resources/blog/marketing-automation-complete-guide-2026" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      marketing automation platform
                    </Link>{" "}
                    capabilities can support marketing content automation, campaign coordination, and publishing workflows.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                    Find out more about ScalePods&apos;{" "}
                    <Link
                      href="/solutions/marketing-workflow-automation"
                      style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px" }}
                    >
                      AI Marketing Workflow Automation
                    </Link>{" "}
                    and how integrated workflows can assist with marketing content planning, approval, and publishing together with campaign analysis.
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
                <div className="md:col-span-6 order-1 md:order-2" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ color: "var(--color-blue-mid)" }}>
                    <Building2 style={{ width: "32px", height: "32px" }} />
                  </div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                    SYSTEM 04
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    System 04: Financial OS: Multi-business Financial Process Management
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Financial OS integrates the bookkeeping for all 17 businesses within one business structure.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    It incorporates Xero, live bank feeds, and multi-business payroll information so that daily, monthly, and quarterly bookkeeping can occur.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    One of the key features of this system is its automatic bank reconciliation functionality.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Bank transactions are matched against bookkeeping information. Where required, relevant approvers are directed to examine transactions. Over 90% of bank transactions were automatically reconciled.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Invoice processing was also expedited. Financial OS automatically extracts invoice details, meaning that each invoice can now be processed in under 3 minutes (previously approx. 15 minutes).
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    The system can also automatically chase payments. This resulted in an 18% reduction in DSO.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    With real-time financial information together with end-of-month reports, the books were closed 4 days sooner (to 5 days).
                  </p>
                  <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                    Benefits of Financial OS
                  </p>
                  <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                    <li>Automatic bank reconciliation.</li>
                    <li>Fast invoice data extraction.</li>
                    <li>Clear direction of information for approval.</li>
                    <li>Automatic payment chasing.</li>
                    <li>Multi-business financial insights.</li>
                    <li>Accelerated book closing.</li>
                  </ul>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    All in all, the financial process had therefore become more structured. Moreover, there was greater awareness of financial group performance and less time was spent on manual financial labour.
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
                letterSpacing: "-0.02em",
              }}
            >
              Seven Stage Workflow Architecture
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "32px" }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Although the 4 AI Operating Systems relate to different business areas, they operate according to the same 7-stage workflow framework.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Information flows through the stages of capture, organization, analysis, action, and evaluation.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                This is an example of{" "}
                <Link href="/resources/blog/business-process-automation-ai-replace-manual-workflows" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  business process automation
                </Link>{" "}
                in which information moves through connected stages, with defined actions and human oversight.
              </p>
            </div>

            {/* 7 Workflow Step Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {[
                {
                  step: "Stage 01: Capture",
                  intro: "Information is gathered from each area's information sources.",
                  lead: "For example,",
                  items: ["CVs.", "Sales leads.", "Brand guidance.", "Company documentation.", "And bank transaction details for the 17 businesses."],
                },
                {
                  step: "Stage 02: Organization",
                  intro: "Information is formatted in a manner that is suitable for each area to use.",
                  lead: "Systems:",
                  items: ["Compile structured candidate profiles.", "Categorise sales leads.", "Classify marketing material.", "And develop bookkeeping information."],
                },
                {
                  step: "Stage 03: Analysis",
                  intro: "AI then analyzes the information and highlights areas requiring attention.",
                  lead: "For instance,",
                  items: ["CVs are analyzed to identify which candidates best fit a given role.", "Sales leads are rated on a scale of 1-100.", "Marketing material is checked to ensure it conforms to brand guidance.", "Bookkeeping information is examined to detect matching and non-matching items."],
                },
                {
                  step: "Stage 04: Direction",
                  intro: "Appropriate action is then taken for each item.",
                  lead: "This may include:",
                  items: ["Sending an interview appointment link to a candidate.", "Adding a lead to a follow-up schedule.", "Forwarding marketing material for approval.", "And directing financial non-matching items to the relevant approver."],
                },
                {
                  step: "Stage 05: Action",
                  intro: "Based on workflow rules, systems undertake standard actions.",
                  lead: "For example,",
                  items: ["Sales follow-up.", "Interview alerting.", "Social media publishing.", "And invoice and financial processing."],
                },
                {
                  step: "Stage 06: Evaluation",
                  intro: "Staff continue to play an evaluative role.",
                  items: ["Recruiters analyze candidates and then make appointment decisions.", "Sales staff manage crucial sales discussions.", "Marketing teams evaluate and approve marketing material.", "And finance staff analyze and approve financial items."],
                  outro: "Thus, human judgement continues to be an integral part of the process.",
                },
                {
                  step: "Stage 07: Assessment",
                  intro: "Systems gather evaluation data and present it on dashboards.",
                  lead: "Leaders can therefore analyze:",
                  items: ["Recruitment.", "Sales pipelines.", "Marketing.", "And financial information for the 17 businesses."],
                  outro: "This provides an enhanced awareness of what is occurring within a business and where further attention may be required.",
                },
              ].map((item, idx) => (
                <div
                  key={item.step}
                  className={`internal-panel ${idx === 6 ? "md:col-span-2" : ""}`}
                  style={{
                    padding: "20px",
                    borderRadius: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-blue-mid)", margin: 0 }}>
                      {item.step}
                    </h3>
                    <CheckCircle2 style={{ width: "16px", height: "16px", color: "var(--color-blue-mid)" }} />
                  </div>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.5, margin: 0 }}>
                    {item.intro}
                  </p>
                  {item.lead && (
                    <p style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                      {item.lead}
                    </p>
                  )}
                  <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "3px", fontSize: "13px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                    {item.items.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  {item.outro && (
                    <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.5, margin: "2px 0 0" }}>
                      {item.outro}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Workflow Diagram */}
            <div
              className="premium-card"
              style={{
                width: "100%",
                padding: "24px",
                marginBottom: "24px",
                overflow: "hidden",
              }}
            >
              <img
                src="/images/case-studies/victory-energy/workflow-light.webp"
                alt="Scale Pods seven-step AI workflow diagram, from capture and organize to analyze, route, engage and measure, on a light background"
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "16px",
                  display: "block",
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
                  display: "block",
                }}
                className="ve-workflow-dark"
              />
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
                gap: "12px",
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
                letterSpacing: "-0.02em",
              }}
            >
              Why ScalePods for Industrial Business Automation?
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "36px" }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                As businesses develop, often different information sources and procedures are adopted by different business areas.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Over time, this can make it more challenging to share, monitor and approve information. It can also impede understanding of overall business performance.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Whilst Victory Energy recognized the need for automation, it also required systems which were in line with its actual business processes.
              </p>
              <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
                ScalePods therefore devised 4 integrated operating systems for Victory Energy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Pillar 1 */}
              <div className="why-scalepods-card" style={{ alignItems: "flex-start" }}>
                <div className="why-scalepods-icon-wrapper">
                  <Workflow style={{ width: "22px", height: "22px" }} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    4 Systems Reflecting Business Processes
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                    Each system was developed for a particular business area:
                  </p>
                  <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                    <li>Talent OS: for recruitment and onboarding.</li>
                    <li>Growth OS (sales): for sales lead response and follow-up.</li>
                    <li>Growth OS (marketing): for marketing material development and campaign management.</li>
                    <li>Financial OS for multi-business bookkeeping and reconciliation.</li>
                  </ul>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                    Whilst systems were not imposed upon all areas, they were developed to fit with how each one worked.
                  </p>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="why-scalepods-card" style={{ alignItems: "flex-start" }}>
                <div className="why-scalepods-icon-wrapper">
                  <UserCheck style={{ width: "22px", height: "22px" }} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    Automation with Human Oversight
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Whilst systems automate processes such as data extraction, alerting, follow-up, and coordination, staff retain responsibility for decision-making.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Recruiters decide who to appoint. Sales staff manage key sales dialogue. Marketing teams approve marketing material. And finance personnel analyze and approve financial items.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    This decreases manual labour and yet maintains human decision-making involvement.
                  </p>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="why-scalepods-card" style={{ alignItems: "flex-start" }}>
                <div className="why-scalepods-icon-wrapper">
                  <BarChart3 style={{ width: "22px", height: "22px" }} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    Enhanced Leadership Insights
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Often, where information is held in different information sources, leaders must invest time in gathering information from various business areas.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    The 4 operating systems collate key information and present it on integrated dashboards.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Leaders can also analyze recruitment, sales, marketing, and multi-business financial information. This facilitates the identification of bottlenecks and provides greater awareness of business performance. Importantly, no extra administrative labour is required to achieve this.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    For industrial businesses looking to automate business operations, integrated{" "}
                    <Link href="/resources/blog/operations-automation-guide-2026" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      operations automation tools
                    </Link>{" "}
                    can help bring departmental information together and support more consistent reporting.
                  </p>
                </div>
              </div>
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
                letterSpacing: "-0.02em",
              }}
            >
              Results: Enhanced Business Areas
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "36px" }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                By implementing an integrated suite of AI Operating Systems in place of individual automations, Victory Energy enhanced business process speed and insights.
              </p>
              <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
                Improvements were realised for the 4 business areas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Result Card 1: Talent OS */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                    -<AnimatedMetric value={74} suffix="%" />
                  </div>
                  <span style={{ fontSize: "11px", fontWeight: 700, padding: "3px 8px", borderRadius: "6px", background: "rgba(96, 165, 250, 0.1)", color: "var(--color-blue-mid)" }}>
                    TALENT OS
                  </span>
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  Talent OS
                </h3>
                <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, listStyleType: "disc" }}>
                  <li>CV review times were reduced to under 3 minutes per CV (from approx 12 minutes). This represented a 74% improvement.</li>
                  <li>Interview &lsquo;no-shows&rsquo; were 41% lower.</li>
                  <li>Offer times were halved to 14 days.</li>
                  <li>Under 1 hour was taken to onboard new employees using Gusto.</li>
                  <li>Staff could manage 3 times greater numbers of people without increasing the recruitment workforce.</li>
                </ul>
              </div>

              {/* Result Card 2: Growth OS (sales) */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                    &lt; <AnimatedMetric value={2} suffix=" Mins" />
                  </div>
                  <span style={{ fontSize: "11px", fontWeight: 700, padding: "3px 8px", borderRadius: "6px", background: "rgba(96, 165, 250, 0.1)", color: "var(--color-blue-mid)" }}>
                    GROWTH OS (SALES)
                  </span>
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  Growth OS (sales)
                </h3>
                <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, listStyleType: "disc" }}>
                  <li>Response times to leads were improved to under 2 minutes (from 6 hours).</li>
                  <li>Appointments were booked 38% more frequently.</li>
                  <li>Call &lsquo;no-shows&rsquo; were 44% lower.</li>
                  <li>Costs incurred per lead were 27% less.</li>
                  <li>Leadership was able to analyze 3.2 times greater pipeline value.</li>
                </ul>
              </div>

              {/* Result Card 3: Growth OS (marketing) */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                    &lt; <AnimatedMetric value={6} suffix=" Hours" />
                  </div>
                  <span style={{ fontSize: "11px", fontWeight: 700, padding: "3px 8px", borderRadius: "6px", background: "rgba(96, 165, 250, 0.1)", color: "var(--color-blue-mid)" }}>
                    GROWTH OS (MARKETING)
                  </span>
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  Growth OS (marketing)
                </h3>
                <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, listStyleType: "disc" }}>
                  <li>Content planning times were reduced to under 6 hours (from 5 days).</li>
                  <li>Approvals for content were 58% quicker.</li>
                  <li>Staff published 3 times greater numbers of items.</li>
                  <li>Audience engagement rose by 22%.</li>
                  <li>Costs incurred in acquiring leads were 19% lower.</li>
                </ul>
              </div>

              {/* Result Card 4: Financial OS */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                    -<AnimatedMetric value={50} suffix="%" /> Close
                  </div>
                  <span style={{ fontSize: "11px", fontWeight: 700, padding: "3px 8px", borderRadius: "6px", background: "rgba(96, 165, 250, 0.1)", color: "var(--color-blue-mid)" }}>
                    FINANCIAL OS
                  </span>
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  Financial OS
                </h3>
                <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, listStyleType: "disc" }}>
                  <li>Daily financial processing times were 70% lower.</li>
                  <li>Over 90% of bank transactions were automatically reconciled.</li>
                  <li>Invoice processing times were reduced to under 3 minutes (from approx. 15 minutes).</li>
                  <li>DSO was 18% lower.</li>
                  <li>Books were closed 4 days sooner (to 5 days).</li>
                </ul>
              </div>

              {/* Across the Business Banner */}
              <div
                className="md:col-span-2 premium-card"
                style={{
                  borderWidth: "1px 1px 1px 4px",
                  borderStyle: "solid",
                  borderColor: "var(--color-glass-border) var(--color-glass-border) var(--color-glass-border) var(--color-blue-mid)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  Across the Business
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Beyond the area-specific improvements, Victory Energy&apos;s leadership was able to access same-day insights relating to:
                </p>
                <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li>Recruitment pipelines.</li>
                  <li>Sales opportunities.</li>
                  <li>Published marketing and audience engagement.</li>
                  <li>And cash position for the 17 businesses.</li>
                </ul>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  This therefore facilitated more effective business information review and highlighted where further attention may be required. Again, no extra administrative labour was needed.
                </p>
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
              gap: "18px",
              background: "linear-gradient(135deg, rgba(96, 165, 250, 0.08) 0%, rgba(15, 23, 42, 0.02) 100%)",
              border: "1px solid rgba(96, 165, 250, 0.3)",
            }}
          >
            <h2
              style={{
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--color-blue-mid)",
                margin: 0,
              }}
            >
              Ready to Integrate Business Processes?
            </h2>
            <h3
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(22px, 3vw, 32px)",
                fontWeight: 750,
                color: "var(--color-text-bright)",
                margin: 0,
                lineHeight: 1.25,
                maxWidth: "740px",
              }}
            >
              Scale Businesses Effectively, And Avoid Exponential Administrative Labour
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "15.5px", color: "var(--color-text-muted)", lineHeight: 1.65, maxWidth: "720px" }}>
              <p style={{ margin: 0 }}>
                Extending business operations to include multiple business entities can generate substantial volumes of manual labour in the areas of recruitment, sales, marketing, and finance.
              </p>
              <p style={{ margin: 0 }}>
                ScalePods develops tailored AI Operating Systems to match how a business works.
              </p>
              <p style={{ margin: 0 }}>
                Whether you wish to enhance recruitment candidate screening, optimize sales lead follow-up, improve marketing workflows, or effectively process financial information, the aim is always to facilitate more straightforward business process management.
              </p>
              <p style={{ margin: 0 }}>
                By combining AI automation tools with connected workflows, businesses can explore enterprise workflow automation across different functions while maintaining appropriate human oversight.{" "}
                <Link
                  href="/"
                  style={{
                    color: "var(--color-blue-mid)",
                    fontWeight: 600,
                    textDecoration: "underline",
                  }}
                >
                  Explore how ScalePods builds tailored AI Operating Systems.
                </Link>
              </p>
              <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
                Book an Automation Discovery Call to explore how integrated AI workflows could add value to your business.
              </p>
            </div>
            <div style={{ marginTop: "8px" }}>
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
                  transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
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
                letterSpacing: "-0.02em",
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

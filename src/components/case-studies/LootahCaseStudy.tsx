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
  Zap
} from "lucide-react";
import AnimatedMetric from "@/components/ui/AnimatedMetric";
import BlogFaqAccordion from "@/components/ui/BlogFaqAccordion";

interface LootahProps {
  faqs?: Array<{ q: string; a: string }>;
}

const defaultFaqs = [
  {
    q: "1. What is procurement automation?",
    a: "Procurement automation uses technology to automate and manage procurement procedures—including purchase order processing, supplier data handling, price analysis, reporting, and auditing—helping organizations minimize manual effort and gain control over spend data."
  },
  {
    q: "2. How did ScalePods achieve a 95% time saving on Lootah's purchase order processing?",
    a: "ScalePods deployed a 3-stage Smart Import procedure. Staff paste original purchase order data into the platform, columns and records are automatically aligned against historical files, and items are categorized as new, updated, or aligned—cutting batch processing from 30–45 minutes to under 2 minutes."
  },
  {
    q: "3. How does automated supplier pricing analysis work?",
    a: "New supplier pricing is compared automatically against existing procurement records. Multi-Change Item and High Price Variance analyses highlight materials whose prices changed more than once or rose substantially so buyers can review them immediately."
  },
  {
    q: "4. What is a procurement management system?",
    a: "A procurement management system enables businesses to centrally manage purchase order handling, supplier data, pricing variance analysis, reporting, role-based access controls, and audit history from one connected platform."
  },
  {
    q: "5. How does procurement automation improve data visibility?",
    a: "A centralized procurement dashboard brings key purchasing metrics together in real time—giving senior management instant visibility into total procurement expenditure, active suppliers, and PO line items instead of waiting days for manual reports."
  },
  {
    q: "6. Why is an audit function important?",
    a: "An audit function monitors data governance by logging who amended procurement records, what changed, and when—promoting staff accountability and making price or order variations easy to investigate."
  },
  {
    q: "7. Is it possible to automate procurement workflows for construction and manufacturing businesses?",
    a: "Yes. Construction and manufacturing businesses process high volumes of purchase orders, supplier pricing, and material specifications. Workflow automation fits your existing purchasing steps to gather data, track rate changes, and improve executive reporting."
  },
  {
    q: "8. How can a business begin to automate procurement workflows?",
    a: "Start by identifying which procurement workflows consume the most manual effort—reviewing how purchase orders are entered, where supplier rates are tracked, and how management reports are compiled—so you can prioritize the highest-impact automation steps first."
  }
];

export default function LootahCaseStudy({ faqs }: LootahProps) {
  const activeFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  return (
    <>
      <style>{`
        .lootah-workflow-dark {
          display: none !important;
        }
        .lootah-workflow-light {
          display: block !important;
        }
        .dark .lootah-workflow-dark,
        [data-theme="dark"] .lootah-workflow-dark {
          display: block !important;
        }
        .dark .lootah-workflow-light,
        [data-theme="dark"] .lootah-workflow-light {
          display: none !important;
        }
        .taslim-overlay {
          background: rgba(255, 255, 255, 0.95);
          color: #0f172a;
          border: 1px solid rgba(15, 23, 42, 0.08);
        }
        .dark .taslim-overlay,
        [data-theme="dark"] .taslim-overlay {
          background: rgba(15, 23, 42, 0.95) !important;
          color: #ffffff !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
        }
        .taslim-name {
          color: #0f172a;
        }
        .dark .taslim-name,
        [data-theme="dark"] .taslim-name {
          color: #ffffff !important;
        }
        .taslim-title {
          color: #475569;
        }
        .dark .taslim-title,
        [data-theme="dark"] .taslim-title {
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
          Lootah Group Automated Their Purchase Process and Cut the Time to Process Purchase Orders by 95%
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
            Many organizations deal with purchase data—processing purchase orders, analyzing supplier pricing, and maintaining buying records. As the Lootah Group of Companies grew, manually managing purchase data across multiple spreadsheets created backlogs and made expenditure harder to monitor.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            ScalePods delivered a centralized procurement automation solution covering purchase order ingestion, supplier pricing analysis, executive reporting, role-based access controls, and AI-powered auditing—reducing batch processing times from 30–45 minutes to under 2 minutes while flagging estimated 2–5% unapproved price increases for review.
          </p>
          <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)", textAlign: "justify", textJustify: "inter-word" }}>
            This demonstrates <strong>automation in procurement</strong>, where connected workflows eliminate manual effort and give senior management instant clarity over spend.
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
              ~<AnimatedMetric value={95} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              PO data ingestion time reduced
            </div>
          </div>

          {/* Metric 2 */}
          <div className="w-[48%] md:w-auto flex flex-col items-end md:items-center text-right md:text-center">
            <div style={{ fontSize: "clamp(32px, 3.5vw, 42px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              2–5%
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Unapproved supplier price hikes flagged
            </div>
          </div>

          {/* Metric 3 */}
          <div className="w-[48%] md:w-auto flex flex-col items-start md:items-center text-left md:text-center">
            <div style={{ fontSize: "clamp(32px, 3.5vw, 42px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              &lt; 2 min
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "160px" }}>
              PO batch processing time
            </div>
          </div>

          {/* Metric 4 */}
          <div className="w-[48%] md:w-auto flex flex-col items-end text-right">
            <div style={{ fontSize: "clamp(32px, 3.5vw, 42px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              Real-Time
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "160px" }}>
              Procurement spend visibility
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
              src="/reviews/TASLIM.webp"
              alt="Taslim Kausar Attar - Property Manager at Lootah Group of Companies"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
            />
            {/* Name/Title overlay */}
            <div className="taslim-overlay" style={{
              position: "absolute",
              bottom: "12px",
              left: "12px",
              right: "auto",
              maxWidth: "calc(100% - 24px)",
              borderRadius: "12px",
              padding: "12px 16px",
              backdropFilter: "blur(8px)"
            }}>
              <div className="taslim-name" style={{ fontWeight: 700, fontSize: "15px", lineHeight: 1.2, marginBottom: "2px" }}>Taslim Kausar Attar</div>
              <div className="taslim-title" style={{ fontSize: "12px", fontWeight: 500 }}>Property Manager at Lootah Group of Companies</div>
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
                background: "#ffffff",
                padding: "8px 16px",
                borderRadius: "10px",
                border: "1px solid rgba(0, 0, 0, 0.08)",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)"
              }}>
                <img
                  src="/brands/lootah-group.png"
                  alt="Lootah Group of Companies Logo"
                  style={{
                    height: "36px",
                    width: "auto",
                    objectFit: "contain"
                  }}
                />
              </div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)" }}>
                Lootah Group of Companies
              </div>
            </div>

            <blockquote style={{
              fontSize: "clamp(15px, 1.7vw, 18.5px)",
              fontWeight: 400,
              lineHeight: 1.6,
              color: "var(--color-text-bright)",
              fontStyle: "normal",
              margin: 0,
              textAlign: "justify",
              textJustify: "inter-word"
            }}>
              “I have been trying to find a solution to create a procurement website that matches my vision and requirements, and is a step up from e-learning with current AI automation. Scalepods has fulfilled all the requirements...It was a great experience working with everyone at Scalepods. Would like to especially thank Mr. Adnan Shaikh and Mr. Raunak Kumar for listening to all my requirements and assuring me that they would be fulfilled, and Mr. Viraj Goswami and Mr. Mithul are the brains behind creating a fantastic website that not only fulfills the procurement need, dashboard, and comparison of price with new and previous data, but also provides WhatsApp as well as email connectivity to get new quotations. Thank you so much, everyone, at Scalepods.”
            </blockquote>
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
              About Lootah Group of Companies
            </h4>
            <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
              Based in Dubai, UAE, the Lootah Group of Companies is a multi-sector organization across construction, procurement, real estate, and industrial trading—each requiring structured handling of purchase orders, materials data, and <strong>automated procurement</strong> visibility.
            </p>
          </div>

          {/* Metadata Fields (3 cols) */}
          <div className="md:col-span-3" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                  Industry
                </div>
                <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                  Construction &amp; Procurement
                </div>
              </div>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                  Location
                </div>
                <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                  Dubai, UAE
                </div>
              </div>
            </div>
            <div>
              <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                Solution
              </div>
              <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                Centralized Procurement Platform
              </div>
            </div>
          </div>

          {/* Key Features (3 cols) */}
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
                href="/solutions/manufacturing-workflow-automation"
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
                Manufacturing AI
              </Link>
              {["Smart PO Import", "Price Variance Tracking", "Spend Dashboard", "RBAC", "AI Audit Trail"].map((tag) => (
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
              Challenge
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
              Prior to automation, Excel was used across Lootah&apos;s procurement process. Staff had to manually input data, transfer records between spreadsheets, carry out comparisons by hand, and compile reports—creating four primary bottlenecks.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Challenge Card 1 */}
              <div className="premium-card" style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px"
              }}>
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/lootah/challenge-po-batch-time.png" 
                    alt="Manual procurement process with 30-45 minute PO batch processing latency" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    1. Processing Batches of Purchase Orders Was Time-Consuming
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Purchase order data arrived in varying formats, forcing staff to spend up to 45 minutes per batch transferring spreadsheets, aligning columns, comparing history, and validating entries manually. They needed <strong>automated data processing</strong> to collect and structure records effortlessly.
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
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    2. Identifying Supplier Pricing Alterations Was Challenging
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Across thousands of construction and trading materials, even minor unit price hikes significantly raise total spend—yet small changes easily hid inside huge spreadsheets. Lootah needed <strong>supply chain workflow automation</strong> to detect rate shifts and alert the team immediately.
                  </p>
                </div>
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/lootah/challenge-price-increases.png" 
                    alt="Construction materials procurement team identifying supplier price increases through manual spreadsheet comparisons" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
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
                    src="/images/case-studies/lootah/challenge-executive-waiting.png" 
                    alt="Construction procurement team reviewing spreadsheets and manual reports before procurement process automation" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    3. Senior Management Had to Wait Several Days for Procurement Reports
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Leadership needed visibility into total procurement spend, active suppliers, PO line items, and material pricing—yet compiling consolidated spreadsheets took 2–3 days, leaving insights outdated on arrival. They required one central reporting dashboard.
                  </p>
                </div>
              </div>

              {/* Challenge Card 4 */}
              <div className="premium-card" style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px"
              }}>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    4. Data Governance and Staff Accountability Were Challenging
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Because multiple team members could alter shared spreadsheets, tracking who changed supplier pricing, what data was modified, or when edits happened was nearly impossible. Controlled role access and a verifiable audit function were critical.
                  </p>
                </div>
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/lootah/challenge-audit-accountability.png" 
                    alt="Procurement audit trail and role-based access control for tracking changes to procurement data" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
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
              Our Solution: Centralized Procurement Workflow Automation Platform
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
              ScalePods built a central buying automation system that fits how Lootah already operates—uniting procurement, supplier pricing, categorization, analysis, executive reporting, access controls, and auditing while applying principles from{" "}
              <Link href="/solutions/manufacturing-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                AI automation for manufacturing
              </Link>{" "}
              and <strong>manufacturing process automation</strong>.
            </p>

            {/* Solution Block 1 */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <Workflow style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    1. Centralised Data
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                    Instead of switching between separate spreadsheets, staff check every purchase order, alignment rule, supplier rate change, and audit log in one place. Clear standardization builds a strong foundation for <strong>workflow automation</strong>, creating a central{" "}
                    <Link href="/solutions/operations-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                      workflow automation platform
                    </Link>{" "}
                    that connects daily <strong>operations automation</strong> tasks across teams.
                  </p>
                </div>
                <div className="md:col-span-6" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/lootah/solution-built-for-teams.png" 
                    alt="Professional viewing ScalePods procurement intelligence dashboard" 
                    style={{ width: "100%", height: "auto", display: "block" }} 
                  />
                </div>
              </div>
            </div>

            {/* Solution Block 2: 3-Step Smart Import Workflow */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 order-2 md:order-1" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/lootah/solution-smart-import-workflow.png" 
                    alt="ScalePods purchase order import workflow for importing, matching, and classifying procurement data" 
                    style={{ width: "100%", height: "auto", display: "block" }} 
                  />
                </div>
                <div className="md:col-span-6 order-1 md:order-2">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <FileCheck style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    2. 3 Stage Smart Import Procedure
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, marginBottom: "16px" }}>
                    Entering buying data used to take 30–45 minutes per batch. ScalePods deployed <strong>intelligent process automation</strong> and structured <strong>business process automation tools</strong> to process batches in under 2 minutes (~95% time saved):
                  </p>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                    <li style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.5 }}>
                      <strong style={{ color: "var(--color-text-bright)" }}>Stage 1 – Paste:</strong> Staff paste raw purchase order logs directly into the system, eliminating manual cell-by-cell data entry.
                    </li>
                    <li style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.5 }}>
                      <strong style={{ color: "var(--color-text-bright)" }}>Stage 2 – Smart Align:</strong> Columns and line items automatically align against historical procurement records to detect modifications and support data governance.
                    </li>
                    <li style={{ fontSize: "13.5px", color: "var(--color-text-bright)" }}>
                      <strong style={{ color: "var(--color-text-bright)" }}>Stage 3 – Categorize:</strong> Every record is categorized automatically as <strong>New</strong> (never seen before), <strong>Updated</strong> (modified pricing/terms), or <strong>Aligned</strong> (matches historical entries).
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Solution Block 3: Price Variance Analytics */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <AlertTriangle style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    3. Automatic Supplier Pricing Analysis
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, marginBottom: "14px", textAlign: "justify", textJustify: "inter-word" }}>
                    Checking supplier prices across thousands of materials manually is error-prone. Two automated tools support <strong>supply chain automation</strong> by making rate shifts clear immediately:
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div className="internal-panel" style={{ padding: "12px 16px", borderRadius: "10px" }}>
                      <div style={{ fontSize: "13.5px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "4px" }}>
                        Multi-Change Item Analysis
                      </div>
                      <div style={{ fontSize: "12.5px", color: "var(--color-text-muted)" }}>
                        Flags materials whose supplier prices changed more than once across buying runs so staff can quickly inspect repeat variances.
                      </div>
                    </div>
                    <div className="internal-panel" style={{ padding: "12px 16px", borderRadius: "10px" }}>
                      <div style={{ fontSize: "13.5px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "4px" }}>
                        High Price Variance Analysis
                      </div>
                      <div style={{ fontSize: "12.5px", color: "var(--color-text-muted)" }}>
                        Identifies significant supplier rate increases so buyers can review estimated 2–5% unapproved price hikes before further spend occurs.
                      </div>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-6" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/lootah/solution-price-variance-flagging.png" 
                    alt="Procurement analytics dashboard highlighting supplier price changes and purchase order price variance" 
                    style={{ width: "100%", height: "auto", display: "block" }} 
                  />
                </div>
              </div>
            </div>

            {/* Solution Block 4: Live Spend Dashboard */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 order-2 md:order-1" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/lootah/solution-live-spend-dashboard.png" 
                    alt="Procurement analytics dashboard showing purchase quote data, material costs, and procurement spend" 
                    style={{ width: "100%", height: "auto", display: "block" }} 
                  />
                </div>
                <div className="md:col-span-6 order-1 md:order-2">
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                    <BarChart3 style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                    4. Live Procurement Data Visibility
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                    Instead of waiting 2–3 days for manual reports, leadership monitors Total Spend, Active Suppliers, and Purchase Order Line Items across daily, monthly, and yearly horizons in the PR Quote Data Dashboard—demonstrating how <strong>business AI solutions</strong> and <strong>AI and manufacturing</strong> data connectivity enhance executive oversight.
                  </p>
                </div>
              </div>
            </div>

            {/* Solution Block 5: RBAC & Audit Trail Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* RBAC Card */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "100%", height: "180px", borderRadius: "12px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/lootah/solution-role-based-access.png" 
                    alt="ScalePods procurement system with role-based access control and user permission management" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", color: "var(--color-blue-mid)" }}>
                    <Lock style={{ width: "20px", height: "20px" }} />
                    <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                      5. Access Controls
                    </h3>
                  </div>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: "0 0 10px 0", textAlign: "justify", textJustify: "inter-word" }}>
                    Different staff members require tailored access controls across procurement data:
                  </p>
                  <div style={{ fontSize: "12.5px", color: "var(--color-text-muted)", lineHeight: 1.55, display: "flex", flexDirection: "column", gap: "4px" }}>
                    <div><strong style={{ color: "var(--color-text-bright)" }}>Admin:</strong> Full system access</div>
                    <div><strong style={{ color: "var(--color-text-bright)" }}>Editor:</strong> Procurement data input and alignment</div>
                    <div><strong style={{ color: "var(--color-text-bright)" }}>Viewer:</strong> Read-only access</div>
                  </div>
                </div>
              </div>

              {/* Audit Trail Card */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "100%", height: "180px", borderRadius: "12px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/lootah/solution-ai-audit-history.png" 
                    alt="Procurement workflow dashboard illustrating purchase quote records and tracked data changes" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", color: "var(--color-blue-mid)" }}>
                    <History style={{ width: "20px", height: "20px" }} />
                    <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                      6. Audit Function
                    </h3>
                  </div>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    The AI-based audit function monitors and logs data and alignment amendments so staff can establish <strong>what</strong> data was amended, <strong>when</strong> it occurred, <strong>who</strong> effected the amendment, and <strong>how</strong> procurement data was altered.
                  </p>
                </div>
              </div>
            </div>

            {/* Solution Block 6: Source of Truth Banner */}
            <div className="premium-card" style={{ padding: "28px", marginTop: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8">
                  <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                    Procurement Data Becomes a Source of Truth
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    PO information, supplier pricing, inventory connectivity, dashboards, user permissions, and audit records all operate within the same platform. That makes it a practical model of{" "}
                    <Link href="/solutions/operations-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                      Operations automation
                    </Link>{" "}
                    applied to heavy industrial purchasing.
                  </p>
                </div>
                <div className="md:col-span-4" style={{ borderRadius: "10px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/lootah/solution-source-of-truth.png" 
                    alt="Centralized procurement data dashboard displaying purchase order records and supplier comparisons" 
                    style={{ width: "100%", height: "auto", display: "block" }} 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── The Workflow Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2 style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "16px",
              letterSpacing: "-0.02em"
            }}>
              How the Procurement Automation Workflow Operates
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
              Elements of procurement data handling work together in a connected nine-stage workflow—demonstrating <strong>automation in operations</strong> where structured processes support daily business activities:
            </p>

            {/* 9 Workflow Step Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                { step: "01", title: "1. Input", desc: "Original data on purchase orders, suppliers, and materials is input." },
                { step: "02", title: "2. Align", desc: "New columns and data are aligned with extant data." },
                { step: "03", title: "3. Categorise", desc: "Data is labelled as new, updated, or aligned." },
                { step: "04", title: "4. Analyze", desc: "Supplier pricing and procurement data are analyzed to recognize any alterations." },
                { step: "05", title: "5. Highlight", desc: "Multi-Change Item and High Price Variance Analysis identify data that may require further analysis." },
                { step: "06", title: "6. Report", desc: "Key procurement data—total expenditure, current suppliers, and PO line items—appears on the executive dashboard." },
                { step: "07", title: "7. Access control", desc: "Access to, and amendment of, procurement data is determined via the Role-Based Access Control function." },
                { step: "08", title: "8. Audit", desc: "The AI-based audit function logs data and alignment amendments." },
                { step: "09", title: "9. Decide", desc: "Staff analyze data variations and utilize this to inform procurement decision-making." }
              ].map((item) => (
                <div 
                  key={item.step} 
                  className="internal-panel" 
                  style={{ 
                    padding: "18px", 
                    borderRadius: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-blue-mid)", letterSpacing: "0.05em" }}>
                      STAGE {item.step}
                    </span>
                    <CheckCircle2 style={{ width: "15px", height: "15px", color: "var(--color-blue-mid)" }} />
                  </div>
                  <div style={{ fontSize: "14.5px", fontWeight: 700, color: "var(--color-text-bright)" }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "12.5px", color: "var(--color-text-muted)", lineHeight: 1.45 }}>
                    {item.desc}
                  </div>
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
                src="/images/case-studies/lootah/lootah-procurement-workflow.png" 
                alt="ScalePods procurement automation workflow diagram showing PO ingestion, price variance, and reporting (Light)" 
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "16px",
                  display: "block"
                }} 
                className="lootah-workflow-light"
              />
              <img 
                src="/images/case-studies/lootah/lootah-procurement-workflow-2.png" 
                alt="ScalePods procurement automation workflow diagram showing PO ingestion, price variance, and reporting (Dark)" 
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "16px",
                  display: "block"
                }} 
                className="lootah-workflow-dark"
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
              Results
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
              Implementing a centralised procurement automation solution in place of individual spreadsheets enabled the Lootah Group of Companies to enhance and increase visibility across procurement operations:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Result 1 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  ~<AnimatedMetric value={95} suffix="%" />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    A 95% Time Saving on Batch PO Processing
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Batch purchase order processing fell from 30–45 minutes to under 2 minutes, letting staff collate and review well-structured buying data with less manual effort.
                  </p>
                </div>
              </div>

              {/* Result 2 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  2–5%
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Identification of Estimated 2–5% Supplier Pricing Increases
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Multi-Change Item and High Price Variance analyses automatically flag estimated 2–5% unapproved supplier rate hikes across materials for buyer analysis before payments proceed.
                  </p>
                </div>
              </div>

              {/* Result 3 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  Live Access
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Live Data Visibility &amp; Instant Procurement Access
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Senior staff view total expenditure, current suppliers, and PO line items directly on the PR Quote Data Dashboard instead of waiting 2–3 days for manual reports.
                  </p>
                </div>
              </div>

              {/* Result 4 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  Governance
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Improved Data Governance &amp; Audit Accountability
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Admin, Editor, and Viewer role permissions alongside the AI-based audit trail record what data changed, when, who made it, and how it was altered.
                  </p>
                </div>
              </div>
            </div>

            {/* Measurement Note */}
            <div style={{
              padding: "16px 20px",
              borderRadius: "12px",
              background: "rgba(96, 165, 250, 0.05)",
              border: "1px solid rgba(96, 165, 250, 0.2)",
              display: "flex",
              alignItems: "flex-start",
              gap: "12px"
            }}>
              <Info style={{ width: "18px", height: "18px", color: "var(--color-blue-mid)", flexShrink: 0, marginTop: "2px" }} />
              <div style={{ fontSize: "12.5px", color: "var(--color-text-muted)", lineHeight: 1.5 }}>
                <strong style={{ color: "var(--color-text-bright)" }}>Understanding the Results:</strong> The 95% time saving figure compares the previous manual batch processing time (30–45 minutes) against the new under 2-minute workflow. The 2–5% figure relates to estimated supplier pricing increases highlighted for further analysis; it is not a definite cost-saving figure.
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Why ScalePods Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2 style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "16px",
              letterSpacing: "-0.02em"
            }}>
              Why Choose ScalePods for Procurement Automation?
            </h2>
            <p style={{
              fontSize: "16px",
              color: "var(--color-text-muted)",
              lineHeight: 1.65,
              marginBottom: "36px",
              maxWidth: "100%",
              textAlign: "justify",
              textJustify: "inter-word"
            }}>
              For organizations scaling past manual spreadsheets, <strong>automation tools for business</strong> connect routine tasks and information so teams can <strong>automate business operations</strong> smoothly. Explore our{" "}
              <Link href="/solutions/operations-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                ScalePods Operations Workflow Automation solution page
              </Link>
              , read how{" "}
              <Link href="/resources/blog/business-process-automation-ai-replace-manual-workflows" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                AI business process automation
              </Link>{" "}
              eliminates manual bottlenecks, or explore our{" "}
              <Link href="/resources/blog/operations-automation-guide-2026" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                Operations Automation Guide for 2026
              </Link>
              .
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Pillar 1 */}
              <div className="premium-card" style={{
                borderWidth: "1px 1px 1px 4px",
                borderStyle: "solid",
                borderColor: "var(--color-glass-border) var(--color-glass-border) var(--color-glass-border) var(--color-blue-mid)",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "10px"
              }}>
                <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  Built Around Real Business Workflows
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  ScalePods integrates purchase order ingestion, supplier pricing analysis, procurement reporting, and auditing inside a centralized platform—solving real operational friction rather than forcing teams into rigid generic tools.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="premium-card" style={{
                borderWidth: "1px 1px 1px 4px",
                borderStyle: "solid",
                borderColor: "var(--color-glass-border) var(--color-glass-border) var(--color-glass-border) var(--color-blue-mid)",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "10px"
              }}>
                <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  Manufacturing &amp; Supply Chain Readiness
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  For construction and industrial leaders managing high PO volumes and supplier quotes, our{" "}
                  <Link href="/solutions/manufacturing-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                    AI Automation for Manufacturing solution
                  </Link>{" "}
                  connects data cleanly across purchasing and operations.
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Frequently Asked Questions Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2 style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "16px",
              letterSpacing: "-0.02em"
            }}>
              Frequently Asked Questions
            </h2>
            <p style={{
              fontSize: "16px",
              color: "var(--color-text-muted)",
              lineHeight: 1.6,
              marginBottom: "32px",
              maxWidth: "100%"
            }}>
              Common questions about procurement workflow automation, PO batch processing, and price variance detection.
            </p>

            <BlogFaqAccordion faqData={activeFaqs} />
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Conversion CTA Section ── */}
          <div style={{ marginBottom: "0px" }}>
            <div className="premium-card" style={{
              borderWidth: "1px 1px 1px 4px",
              borderStyle: "solid",
              borderColor: "var(--color-glass-border) var(--color-glass-border) var(--color-glass-border) var(--color-blue-mid)",
              padding: "48px 32px",
              textAlign: "center"
            }}>
              <h3 style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(24px, 3.5vw, 36px)",
                fontWeight: 700,
                color: "var(--color-text-bright)",
                marginBottom: "16px",
                letterSpacing: "-0.02em"
              }}>
                Make Procurement More Efficient
              </h3>
              
              <p style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.65,
                marginBottom: "32px",
                maxWidth: "680px",
                marginLeft: "auto",
                marginRight: "auto"
              }}>
                If your team spends too much time on purchase orders, price checks, or reports, explore our{" "}
                <Link href="/solutions/operations-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                  ScalePods Operations Workflow Automation page
                </Link>{" "}
                to see how a centralized buying system cuts manual work and makes spend data easy to track.
              </p>

              <div style={{ display: "inline-block" }}>
                <Link href="/contact" style={{ textDecoration: "none" }}>
                  <div className="group text-[#0f172a]" style={{
                    position: "relative",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontFamily: "var(--font-inter), sans-serif",
                    fontSize: "15px",
                    fontWeight: 700,
                    background: "#6DB6FF",
                    border: "1px solid #6DB6FF",
                    borderRadius: "10px",
                    padding: "12px 28px",
                    cursor: "pointer",
                    transition: "all 0.2s ease-in-out",
                    boxShadow: "0 4px 12px rgba(109, 182, 255, 0.25)"
                  }}>
                    <span>Contact Our ScalePods Team</span>
                    <ArrowUpRight style={{ width: "16px", height: "16px" }} />
                  </div>
                </Link>
              </div>
              
              <p style={{
                fontSize: "13px",
                color: "var(--color-text-faint)",
                marginTop: "16px",
                marginBottom: "8px"
              }}>
                No commitment. Just insights.
              </p>

              <div style={{ fontSize: "13px", color: "var(--color-text-muted)" }}>
                Questions? Reach us directly at{" "}
                <a href="mailto:info@scalepods.co" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                  info@scalepods.co
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

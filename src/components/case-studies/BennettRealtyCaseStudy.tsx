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
  Users
} from "lucide-react";
import AnimatedMetric from "@/components/ui/AnimatedMetric";
import BlogFaqAccordion from "@/components/ui/BlogFaqAccordion";

interface BennettRealtyProps {
  faqs?: Array<{ q: string; a: string }>;
}

const defaultFaqs = [
  {
    q: "1. What is Bennett Realty Growth OS?",
    a: "ScalePods built a custom automation system for Gregory Bennett that links client query capture and qualification, meeting bookings, property deal management, agent hiring, and AI-based agent support in one place."
  },
  {
    q: "2. How does the system manage queries outside office hours?",
    a: "The system collects client inquiries from websites, Facebook, Instagram, and SMS, then sends automated chat and text replies around the clock so Bennett Realty responds quickly even when no agents are free."
  },
  {
    q: "3. Does Bennett Realty Growth OS replace real estate agents?",
    a: "No. The system helps agents by cutting down manual admin work—saving roughly 8–10 hours per deal—while human agents continue managing client relationships, property deals, and negotiations."
  },
  {
    q: "4. How does automated property deal management reduce missed deadlines?",
    a: "The system tracks critical milestones in every property deal—including inspections, appraisals, loan approvals, and document signing dates—sending proactive alerts to all parties and flagging issues that need action."
  },
  {
    q: "5. What is the AI-based agent coach?",
    a: "The AI-based coach gives agents 24/7 answers on real estate workflows, contracts, and compliance rules—resolving roughly 60% of routine inquiries without interrupting senior staff."
  },
  {
    q: "6. How does the system improve agent hiring?",
    a: "The system checks candidates, sends onboarding forms, and automates interview bookings—compressing agent hiring and onboarding timelines from roughly 3 weeks to under 10 days."
  }
];

export default function BennettRealtyCaseStudy({ faqs }: BennettRealtyProps) {
  const activeFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  return (
    <>
      <style>{`
        .bennett-workflow-dark {
          display: none !important;
        }
        .bennett-workflow-light {
          display: block !important;
        }
        .dark .bennett-workflow-dark,
        [data-theme="dark"] .bennett-workflow-dark {
          display: block !important;
        }
        .dark .bennett-workflow-light,
        [data-theme="dark"] .bennett-workflow-light {
          display: none !important;
        }
        .bennett-overlay {
          background: rgba(255, 255, 255, 0.95);
          color: #0f172a;
          border: 1px solid rgba(15, 23, 42, 0.08);
        }
        .dark .bennett-overlay,
        [data-theme="dark"] .bennett-overlay {
          background: rgba(15, 23, 42, 0.95) !important;
          color: #ffffff !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
        }
        .bennett-name {
          color: #0f172a;
        }
        .dark .bennett-name,
        [data-theme="dark"] .bennett-name {
          color: #ffffff !important;
        }
        .bennett-title {
          color: #475569;
        }
        .dark .bennett-title,
        [data-theme="dark"] .bennett-title {
          color: #94a3b8 !important;
        }
      `}</style>

      {/* ── Top Section: Title, Stats, Testimonial (Full Width) ── */}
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
          How Bennett Realty Expanded While Reducing Administration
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
            Growing a real estate company involves far more than generating new inquiries. Clients expect fast replies, property deals require tracking key inspection, appraisal, and closing steps, and expanding teams need consistent hiring and training support.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            <Link href="/" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
              ScalePods
            </Link>{" "}
            built <strong>Bennett Realty Growth OS</strong> for Gregory Bennett to connect client query resolution, meeting bookings, property deal tracking, agent hiring, and 24/7 AI coaching into one system—delivering sub-2-minute lead responses, 35% higher bookings, and 8–10 hours saved per deal with ~90% fewer missed deadlines.
          </p>
          <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)", textAlign: "justify", textJustify: "inter-word" }}>
            <strong>Real estate workflow automation</strong> helps firms scale transactions and serve clients faster without adding unnecessary administrative headcount.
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
              Under 2 Mins
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "160px" }}>
              Faster response time
            </div>
          </div>

          {/* Metric 2 */}
          <div className="w-[48%] md:w-auto flex flex-col items-end md:items-center text-right md:text-center">
            <div style={{ fontSize: "clamp(32px, 3.5vw, 42px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              +<AnimatedMetric value={35} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Increase in bookings
            </div>
          </div>

          {/* Metric 3 */}
          <div className="w-[48%] md:w-auto flex flex-col items-start md:items-center text-left md:text-center">
            <div style={{ fontSize: "clamp(32px, 3.5vw, 42px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              <AnimatedMetric value={8} suffix="–10 Hrs" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "160px" }}>
              Saved per property transaction
            </div>
          </div>

          {/* Metric 4 */}
          <div className="w-[48%] md:w-auto flex flex-col items-end text-right">
            <div style={{ fontSize: "clamp(32px, 3.5vw, 42px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              ~<AnimatedMetric value={90} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "160px" }}>
              Fewer missed transaction deadlines
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)", marginTop: "32px", marginBottom: "48px" }} />
      </div>

      {/* ── Testimonial & Company Overview Card ── */}
      <div className="px-6 md:px-10">
        <div className="premium-card" style={{
          padding: "40px",
          marginBottom: "64px",
          display: "flex",
          flexDirection: "column",
          gap: "32px"
        }}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Column: Image with overlay */}
            <div className="md:col-span-5" style={{ 
              position: "relative", 
              width: "100%", 
              aspectRatio: "1.15", 
              borderRadius: "16px", 
              overflow: "hidden",
              background: "#ffffff" 
            }}>
              <img
                src="/reviews/gregory-bennett.webp"
                alt="Gregory Bennett - Founder & Principal Broker, Bennett Realty Solutions"
                style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center" }}
              />
              {/* Name/Title overlay */}
              <div className="bennett-overlay" style={{
                position: "absolute",
                bottom: "12px",
                left: "12px",
                right: "auto",
                maxWidth: "calc(100% - 24px)",
                borderRadius: "12px",
                padding: "12px 16px",
                backdropFilter: "blur(8px)"
              }}>
                <div className="bennett-name" style={{ fontWeight: 700, fontSize: "15px", lineHeight: 1.2, marginBottom: "2px" }}>
                  Gregory Bennett
                </div>
                <div className="bennett-title" style={{ fontSize: "12px", fontWeight: 500 }}>
                  Founder &amp; Principal Broker, Bennett Realty Solutions
                </div>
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
                    src="/brands/bennett-realty.png"
                    alt="Bennett Realty Solutions Logo"
                    style={{
                      height: "24px",
                      width: "auto",
                      objectFit: "contain"
                    }}
                  />
                </div>
                <div style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)" }}>
                  Bennett Realty Solutions
                </div>
              </div>

              <blockquote style={{
                fontSize: "clamp(16px, 1.8vw, 20px)",
                fontWeight: 400,
                lineHeight: 1.6,
                color: "var(--color-text-bright)",
                fontStyle: "normal",
                margin: 0,
                textAlign: "justify",
                textJustify: "inter-word"
              }}>
                “Growing a brokerage usually means hiring more coordinators just to keep up with follow-ups and paperwork. ScalePods gave us an entire growth operating system that connects our leads, transaction deadlines, and agent support. Tasks that used to slip through the cracks now happen automatically in minutes.”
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
                About Bennett Realty Solutions
              </h4>
              <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Bennett Realty Solutions is a premier full-service real estate brokerage licensed in Maryland, Washington D.C., and Virginia. As its prospect volume and transaction pipeline grew, the team partnered with ScalePods to build a repeatable operational engine that handles lead triage, contract milestones, and agent onboarding without unnecessary manual work.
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
                    Real Estate
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                    Client
                  </div>
                  <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                    Gregory Bennett
                  </div>
                </div>
              </div>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                  Headquarters
                </div>
                <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                  Greenbelt, MD, USA (DC Metro)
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
                Key Focus Areas
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <Link
                  href="/solutions/real-estate-workflow-automation"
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
                  Real Estate Automation
                </Link>
                {["Growth OS", "Transaction Mgmt", "Agent Coaching"].map((tag) => (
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
              Challenge: Admin Work Was Slowing Business Growth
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
              As Bennett Realty received more client inquiries and managed higher property deal volume, manual coordination created four core challenges across the brokerage.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1: Image Top, Panel Bottom */}
              <div className="premium-card" style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px"
              }}>
                <div style={{ width: "100%", height: "180px", borderRadius: "16px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/bennett-realty/challenge-leads-waiting-response.jpg" 
                    alt="Leads Were Waiting Long for a Response" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    1. Slow Query Resolution
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Prospective buyers and sellers reach out outside office hours or while agents are at viewings. Without a fast, consistent <strong>real estate lead generation system</strong> that responds and follows up automatically, delayed replies risk losing prospects to faster competitors.
                  </p>
                </div>
              </div>

              {/* Card 2: Panel Top, Image Bottom */}
              <div className="premium-card" style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px"
              }}>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    2. Agents Spend Too Much Time on Admin
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Entering client details, updating records, sending reminders, and tracking follow-ups pulled agents away from closing deals. A <strong>CRM for real estate</strong> teams combined with automated <strong>real estate lead management</strong> removes repetitive data work and frees agents for high-value conversations.
                  </p>
                </div>
                <div style={{ width: "100%", height: "180px", borderRadius: "16px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/bennett-realty/challenge-agents-simple-tasks.jpg" 
                    alt="Agents Spent Time on Simple Tasks" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                </div>
              </div>

              {/* Card 3: Image Top, Panel Bottom */}
              <div className="premium-card" style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px"
              }}>
                <div style={{ width: "100%", height: "180px", borderRadius: "16px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/bennett-realty/challenge-transaction-mistakes.jpg" 
                    alt="Managing Transactions Had Many Mistakes" 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    3. Property Deal Management Was Hard
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Property deals involve inspections, appraisals, loan approvals, and document signing. Managed manually, late or missed updates slow down closings. Automated workflows link updates, documents, and milestones across every deal stage.
                  </p>
                </div>
              </div>

              {/* Card 4: Panel Top, Image Bottom */}
              <div className="premium-card" style={{
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "16px"
              }}>
                <div className="internal-panel" style={{ padding: "20px", flex: 1 }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    4. Hiring and Agent Support Added More Admin
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Manual candidate reviews and interview booking stretched hiring to roughly three weeks, while routine agent questions about contracts and legal rules overloaded senior staff. <strong>AI for real estate agents</strong> helps answer common queries and cut leadership admin.
                  </p>
                </div>
                <div style={{ width: "100%", height: "180px", borderRadius: "16px", overflow: "hidden" }}>
                  <img 
                    src="/images/case-studies/bennett-realty/challenge-hiring-agents-hard.jpg" 
                    alt="Hiring and Supporting New Agents Was Hard to Grow" 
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
              Solution – Bennett Realty Growth OS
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
              ScalePods built Bennett Realty Growth OS to link client queries, bookings, property deals, agent hiring, and agent support inside connected business processes—a practical model of <strong>automation in real estate</strong> and <strong>real estate AI</strong>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Solution Card 1 */}
              <div className="premium-card" style={{
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "12px"
              }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <Workflow style={{ width: "28px", height: "28px" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    1. Integrated Business Functions
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Brings client query capture, qualification, meeting bookings, property deal tracking, agent hiring, and support into one workflow—delivering structured <strong>real estate CRM lead management</strong> without switching tools.
                  </p>
                </div>
              </div>

              {/* Solution Card 2 */}
              <div className="premium-card" style={{
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "12px"
              }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <Clock style={{ width: "28px", height: "28px" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    2. Faster Query Resolution
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Collects inquiries from websites, Facebook, Instagram, and SMS, qualifying buyers and sellers outside office hours and routing ready leads to online calendars—powering responsive <strong>real estate lead generation</strong>, <strong>real estate lead nurturing</strong>, and <strong>AI for real estate leads</strong>.
                  </p>
                </div>
              </div>

              {/* Solution Card 3 */}
              <div className="premium-card" style={{
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "12px"
              }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <ShieldCheck style={{ width: "28px", height: "28px" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    3. Automated Property Deal Management
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Coordinates buyers, sellers, lenders, and title agents while monitoring inspections, appraisals, loan approvals, document signing, and closing tasks—with <strong>real estate workflow automation software</strong> alerts preventing manual deadline misses.
                  </p>
                </div>
              </div>

              {/* Solution Card 4 */}
              <div className="premium-card" style={{
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "12px"
              }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <Bot style={{ width: "28px", height: "28px" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    4. 24/7 AI-Based Agent Support
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    An AI-based agent coach (a{" "}
                    <Link href="/resources/blog/ai-employees-digital-workforce-guide" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      24/7 AI agent procedural &amp; compliance assistant
                    </Link>
                    ) provides instant answers on brokerage processes, contracts, and rules so <strong>AI for real estate agents</strong> cuts leadership interruptions and makes vital workflow guidance accessible anytime.
                  </p>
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
              9-Stage Process – From Lead Generation to Deal Completion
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
              Bennett Realty Growth OS links nine key operational stages—connecting <strong>real estate lead generation</strong>, <strong>real estate lead management</strong>, property deals, and agent support in one unified process:
            </p>

            {/* 9 Workflow Step Pills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {[
                { step: "01", title: "STEP 01 – Generate", desc: "Collects client queries across websites, landing pages, Meta ads, and SMS inside one real estate lead generation system." },
                { step: "02", title: "STEP 02 – Resolve", desc: "Uses chat and text tools to reply ideally within 2 minutes while client interest is highest." },
                { step: "03", title: "STEP 03 – Assess", desc: "Asks questions on buy/sell intent, budget, property type, and mortgage pre-approval for organized real estate lead management." },
                { step: "04", title: "STEP 04 – Arrange", desc: "Clients book meetings or property viewings directly through the integrated agent calendar." },
                { step: "05", title: "STEP 05 – Engage", desc: "Uses automated email and text real estate lead nurturing so early-stage buyers and sellers never go cold." },
                { step: "06", title: "STEP 06 – Manage", desc: "Tracks inspection dates, appraisals, and closing documents while sending alerts to keep everyone updated." },
                { step: "07", title: "STEP 07 – Coach", desc: "Gives agents 24/7 AI-based guidance on real estate workflows, contracts, and compliance rules." },
                { step: "08", title: "STEP 08 – Recruit", desc: "Checks candidates, sends forms, and automates interview booking to speed up hiring and onboarding." },
                { step: "09", title: "STEP 09 – Ensure Uniformity", desc: "Reuses and shares media across channels while live dashboards help managers spot areas needing action." }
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
            <div className="premium-card" style={{
              width: "100%",
              padding: "24px",
              overflow: "hidden"
            }}>
              <img 
                src="/images/case-studies/bennett-realty/workflow-light.jpg" 
                alt="Bennett Realty Growth OS 9-Stage Architecture Diagram (Light Theme)" 
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "16px",
                  display: "block"
                }} 
                className="bennett-workflow-light"
              />
              <img 
                src="/images/case-studies/bennett-realty/workflow-dark.jpg" 
                alt="Bennett Realty Growth OS 9-Stage Architecture Diagram (Dark Theme)" 
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "16px",
                  display: "block"
                }} 
                className="bennett-workflow-dark"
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
              Outcomes – Faster Query Replies and Less Admin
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
              Bennett Realty Growth OS helped address the brokerage&apos;s key issues—making it faster to reply to client queries, manage property deals, and reduce administrative labour:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Result Card 1 */}
              <div className="premium-card" style={{
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "12px"
              }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  &lt; <AnimatedMetric value={2} suffix=" Mins" />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Under 2 Minutes
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Average query reply times fell from 4 hours to under 2 minutes—helping Bennett Realty reach prospective buyers and sellers sooner while they were still keen.
                  </p>
                </div>
              </div>

              {/* Result Card 2 */}
              <div className="premium-card" style={{
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "12px"
              }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  +<AnimatedMetric value={35} suffix="%" />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    35% Increase in Booking Arrangements
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Faster replies and clearer client updates helped increase booking arrangements by 35%, allowing agents to speak with more buyers and sellers about their property needs.
                  </p>
                </div>
              </div>

              {/* Result Card 3 */}
              <div className="premium-card" style={{
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "12px"
              }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  <AnimatedMetric value={8} suffix="–10 Hrs" />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    8–10 Hours Saved
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Automation helped Bennett Realty manage property deals with less manual effort—saving around 8–10 hours of admin time per property deal on document checks and routine updates.
                  </p>
                </div>
              </div>

              {/* Result Card 4 */}
              <div className="premium-card" style={{
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "12px"
              }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  ~<AnimatedMetric value={90} suffix="%" />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Around 90% Fewer Missed Deadlines
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Automated tracking of key dates, inspection contingencies, and alerts helped staff act on time—reducing missed deadlines across property deals by around 90%.
                  </p>
                </div>
              </div>

              {/* Qualitative Impact Banner */}
              <div className="md:col-span-2 premium-card" style={{
                borderWidth: "1px 1px 1px 4px",
                borderStyle: "solid",
                borderColor: "var(--color-glass-border) var(--color-glass-border) var(--color-glass-border) var(--color-blue-mid)",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "8px"
              }}>
                <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  Additional Benefits – Agent Training and Hiring
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  The system also helped with agent training and hiring. The AI-based coach resolved around 60% of common agent queries—saving senior staff around 5–7 hours each week—while automated candidate checking, form delivery, and interview booking reduced new agent onboarding time from 3 weeks to under 10 days.
                </p>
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
                <strong style={{ color: "var(--color-text-bright)" }}>Note:</strong> These outcome figures are estimates based on similar real estate business projects. Actual results may vary depending on business processes, the number of client queries, system setup, and staff use.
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
              Why Choose ScalePods for Real Estate Business Process Automation?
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
              Real estate firms need to manage more than client queries and bookings—they also must track property deals, train agents, and keep client updates clear. ScalePods builds <strong>real estate automation</strong> that connects lead management, client updates, property deals, and agent workflows:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Pillar 1 */}
              <div className="why-scalepods-card">
                <div className="why-scalepods-icon-wrapper">
                  <Workflow style={{ width: "22px", height: "22px" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                    Real Estate-Specific Automation
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Bennett Realty Growth OS was built around the daily needs of a real estate brokerage—uniting key tasks instead of forcing agents to switch across separate <strong>real estate lead generation platforms</strong>.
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
                    Human Element
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Automation supports real estate agents rather than replacing them—handling routine admin so agents have more time to negotiate deals, guide clients, and grow the business.
                  </p>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="why-scalepods-card">
                <div className="why-scalepods-icon-wrapper">
                  <ShieldCheck style={{ width: "22px", height: 22 }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                    Active Monitoring
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Because property deals have strict milestone dates and documents, background monitoring flags upcoming deadlines automatically so staff never have to manually hunt for updates.
                  </p>
                </div>
              </div>

              {/* Pillar 4 */}
              <div className="why-scalepods-card">
                <div className="why-scalepods-icon-wrapper">
                  <Layers style={{ width: "22px", height: "22px" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                    Integrated Functionality
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Instead of splitting details across disconnected spreadsheets and CRMs, ScalePods connects leads, client updates, and property deals in one unified platform for stronger <strong>CRM tools for real estate</strong> and <strong>real estate CRM lead management</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── FAQ Section ── */}
          <div style={{ marginBottom: "80px" }}>
            <h2 style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "32px",
              letterSpacing: "-0.02em"
            }}>
              FAQs – Real Estate Business Process Automation
            </h2>
            <BlogFaqAccordion faqData={activeFaqs} />
          </div>

          {/* ── Call to Action Card ── */}
          <div className="premium-card" style={{
            padding: "48px 36px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            marginBottom: "32px"
          }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "12px",
              fontWeight: 700,
              color: "var(--color-blue-mid)",
              textTransform: "uppercase",
              letterSpacing: "0.08em"
            }}>
              <Sparkles style={{ width: "16px", height: "16px" }} />
              Are You Keen to Improve Your Real Estate Business Processes?
            </div>
            <h3 style={{
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              lineHeight: 1.25,
              maxWidth: "680px",
              margin: 0
            }}>
              Grow Your Real Estate Business Without Adding Admin
            </h3>
            <p style={{
              fontSize: "15.5px",
              color: "var(--color-text-muted)",
              lineHeight: 1.6,
              maxWidth: "640px",
              margin: 0,
              textAlign: "justify",
              textJustify: "inter-word"
            }}>
              Growth does not have to mean more manual busywork. From <strong>real estate lead generation</strong> and <strong>real estate lead follow-up</strong> to property deal tracking and <strong>real estate agent automation</strong>, ScalePods builds custom workflow engines around how your brokerage operates.
            </p>
            <div style={{ marginTop: "12px" }}>
              <Link
                href="/contact"
                className="blog-back-btn"
                style={{
                  background: "var(--color-blue-mid)",
                  color: "#ffffff",
                  borderColor: "transparent",
                  padding: "12px 28px",
                  fontSize: "14px",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px"
                }}
              >
                <span>Book a Discovery Call</span>
                <ArrowUpRight style={{ width: "16px", height: "16px" }} />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

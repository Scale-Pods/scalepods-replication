"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowUpRight, 
  Workflow, 
  MessageSquare, 
  UserCheck, 
  CheckCircle2, 
  Layers, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  Bot, 
  CalendarCheck, 
  TrendingUp, 
  MapPin, 
  Calendar, 
  Users,
  Search,
  Zap,
  Lock,
  Globe,
  Sliders,
  Check
} from "lucide-react";
import AnimatedMetric from "@/components/ui/AnimatedMetric";
import BlogFaqAccordion from "@/components/ui/BlogFaqAccordion";

interface MiguelCaseStudyProps {
  faqs?: Array<{ q: string; a: string }>;
}

const defaultFaqs = [
  {
    q: "1. What is an AI-led clinic lead generation tool?",
    a: "An AI-led clinic lead generation tool helps businesses discover and contact prospective clinics—collecting clinic data, finding social profiles and contact details, creating personalized outreach messages, managing automated follow-ups, qualifying interested leads via BANT, and syncing bookings into Pipedrive CRM and Calendly."
  },
  {
    q: "2. How were 47 clinics identified?",
    a: "A central sheet defined the target cities and clinic categories. An automated scraper collected clinic records from public and commercial directories while licensed data tools added social media links and staff contacts—identifying and processing 47 of 50 target clinics automatically, with 3 flagged for manual review."
  },
  {
    q: "3. How did AI create personalized messages for clinics?",
    a: "The AI reviewed each clinic's website and recent social posts to extract services, positioning, staff credentials, and clinic achievements—generating tailored opening hooks that a human team member reviewed and approved before sending."
  },
  {
    q: "4. How was LinkedIn engagement managed?",
    a: "Approved messages were sent via Unipile's LinkedIn API using randomized timing and strict daily caps of 15–20 actions per account. While no technical setup guarantees permanent platform immunity, these limits gave the team tighter outreach control with zero accounts restricted during the pilot."
  },
  {
    q: "5. How did the AI Concierge qualify leads using BANT?",
    a: "When a clinic expressed interest, the AI Concierge responded in under 60 seconds to qualify Budget, Authority, Need, and Timeline conversationally—then passed verified qualification details directly into Pipedrive CRM."
  },
  {
    q: "6. What tools were integrated into the lead generation workflow?",
    a: "The workflow connected Unipile (LinkedIn outreach), Pipedrive CRM (lead and qualification tracking), Calendly (appointment booking), a central targeting sheet, and AI models to personalize outreach, filter out-of-office replies, and qualify buyers."
  },
  {
    q: "7. Can this lead generation tool scale to additional regions and markets?",
    a: "Yes. Miguel can target new geographic areas or clinic types simply by adding rows to the central control sheet—and the same outbound architecture can be adapted across other B2B verticals."
  }
];

export default function MiguelCaseStudy({ faqs }: MiguelCaseStudyProps) {
  const activeFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  return (
    <>
      <style>{`
        .miguel-overlay {
          background: rgba(255, 255, 255, 0.95);
          color: #0f172a;
          border: 1px solid rgba(15, 23, 42, 0.08);
        }
        .dark .miguel-overlay,
        [data-theme="dark"] .miguel-overlay {
          background: rgba(15, 23, 42, 0.95) !important;
          color: #ffffff !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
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
          CASE STUDY · OUTBOUND AI &amp; SALES AUTOMATION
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
          47 Clinics Identified, 34% LinkedIn Connect Rate: Miguel&apos;s AI Lead Generation Tool
        </h1>

        {/* Hero Paragraph */}
        <p
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "17px",
            color: "var(--color-text-muted)",
            lineHeight: 1.7,
            maxWidth: "100%",
            marginBottom: "40px",
            textAlign: "justify",
            textJustify: "inter-word"
          }}
        >
          Finding and contacting clinics across multiple regions manually demands heavy research, personalized writing, follow-ups, qualification, and CRM logging. ScalePods built an integrated <strong>sales automation</strong> and <strong>AI sales tools</strong> workflow for Miguel—combining clinic discovery, data enrichment, human-reviewed LinkedIn outreach via Unipile, automated follow-ups, and sub-60-second AI Concierge qualification connected to Pipedrive CRM and Calendly. This demonstrates how <strong>sales lead automation</strong> manages outreach end to end across new territories.
        </p>

        {/* ── Animated Key Metrics Grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "16px",
            marginBottom: "60px"
          }}
        >
          {/* Stat 1 */}
          <div
            className="premium-card"
            style={{
              padding: "20px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            }}
          >
            <div style={{ fontSize: "36px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
              <AnimatedMetric value={47} duration={1800} />
            </div>
            <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--color-text-bright)", marginBottom: "4px" }}>
              Clinics Found &amp; Processed
            </div>
            <div style={{ fontSize: "11px", color: "var(--color-text-muted)" }}>
              47 of 50 target clinics fully automated
            </div>
          </div>

          {/* Stat 2 */}
          <div
            className="premium-card"
            style={{
              padding: "20px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            }}
          >
            <div style={{ fontSize: "36px", fontWeight: 700, color: "var(--color-green)", marginBottom: "8px" }}>
              <AnimatedMetric value={34} suffix="%" duration={2000} />
            </div>
            <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--color-text-bright)", marginBottom: "4px" }}>
              LinkedIn Connection Rate
            </div>
            <div style={{ fontSize: "11px", color: "var(--color-text-muted)" }}>
              9 clinics actively engaged with hook &amp; VSL
            </div>
          </div>

          {/* Stat 3 */}
          <div
            className="premium-card"
            style={{
              padding: "20px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            }}
          >
            <div style={{ fontSize: "36px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
              <AnimatedMetric value={100} suffix="%" duration={2000} />
            </div>
            <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--color-text-bright)", marginBottom: "4px" }}>
              Verified Information Hooks
            </div>
            <div style={{ fontSize: "11px", color: "var(--color-text-muted)" }}>
              All hooks used real clinic &amp; doctor facts
            </div>
          </div>

          {/* Stat 4 */}
          <div
            className="premium-card"
            style={{
              padding: "20px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            }}
          >
            <div style={{ fontSize: "36px", fontWeight: 700, color: "var(--color-green)", marginBottom: "8px" }}>
              <AnimatedMetric value={0} duration={1200} />
            </div>
            <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--color-text-bright)", marginBottom: "4px" }}>
              Suspended Accounts
            </div>
            <div style={{ fontSize: "11px", color: "var(--color-text-muted)" }}>
              Zero flags via 15–20 daily action pacing
            </div>
          </div>

          {/* Stat 5 */}
          <div
            className="premium-card"
            style={{
              padding: "20px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: "2px", marginBottom: "8px" }}>
              <span style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)" }}>&lt;</span>
              <span style={{ fontSize: "36px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                <AnimatedMetric value={60} suffix="s" duration={1800} />
              </span>
            </div>
            <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--color-text-bright)", marginBottom: "4px" }}>
              AI Concierge Response
            </div>
            <div style={{ fontSize: "11px", color: "var(--color-text-muted)" }}>
              Instant BANT mapping to Pipedrive CRM
            </div>
          </div>
        </div>

        {/* ── Project Overview Card ── */}
        <div className="premium-card" style={{ padding: "32px", marginBottom: "60px" }}>
          <div
            style={{
              fontSize: "12px",
              fontWeight: 700,
              color: "var(--color-blue-mid)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "16px"
            }}
          >
            PROJECT OVERVIEW
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Overview Narrative (6 cols) */}
            <div className="md:col-span-6">
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "var(--color-text-bright)",
                  marginBottom: "12px"
                }}
              >
                About the Client &amp; Outbound Goal
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--color-text-muted)",
                  lineHeight: 1.6,
                  margin: 0,
                  textAlign: "justify",
                  textJustify: "inter-word"
                }}
              >
                Miguel wanted a repeatable process to discover aesthetic clinics and medical wellness providers across multiple geographic areas. Previously, expanding territories meant repeating manual research, website checks, copywriting, and follow-up tracking by hand. ScalePods delivered an <strong>AI sales automation</strong> workflow—putting modern <strong>sales automation software</strong> and{" "}
                <Link href="/solutions/sales-workflow-automation" style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}>
                  Sales Workflow Automation
                </Link>{" "}
                together with Unipile, Pipedrive CRM, and Calendly in one connected pipeline.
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
                    Aesthetic Clinics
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
                    Miguel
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
                  Scope
                </div>
                <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                  Multi-Region Geographic Scaling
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
                  marginBottom: "8px"
                }}
              >
                Core Tech &amp; Workflows
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {[
                  "Geographic Data Scraper",
                  "Licensed Social Enrichment",
                  "AI Personalized Hooks",
                  "Human Reviewer Gate",
                  "Unipile LinkedIn API",
                  "15–20 Action Limits",
                  "Day 3/5/7 Follow-Ups",
                  "Auto-Responder Filter",
                  "AI Concierge BANT",
                  "Pipedrive CRM Sync",
                  "Calendly Booking"
                ].map((tag, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: "11px",
                      fontWeight: 500,
                      padding: "4px 8px",
                      borderRadius: "6px",
                      background: "rgba(var(--color-blue-mid-rgb), 0.08)",
                      border: "1px solid rgba(var(--color-blue-mid-rgb), 0.15)",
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

          {/* ── The Challenge Section ── */}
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
              The Challenges: Why Manual Prospecting Couldn&apos;t Scale
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
                marginBottom: "36px"
              }}
            >
              Outbound clinic sales requires precise positioning and high credibility. Miguel struggled with four fundamental operational bottlenecks that made expanding into new geographic markets cost-prohibitive:
            </p>

            {/* Challenges Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Challenge 1 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ position: "relative", width: "100%", height: "220px", borderRadius: "12px", overflow: "hidden", marginBottom: "20px" }}>
                  <Image
                    src="/images/case-studies/miguel/challenge-manual-geographic-prospecting.webp"
                    alt="A woman pointing at a large desktop monitor that displays a map interface scattered with several blue location drop pins."
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                  <div style={{ padding: "8px", borderRadius: "8px", background: "rgba(var(--color-blue-mid-rgb), 0.1)", color: "var(--color-blue-mid)" }}>
                    <MapPin style={{ width: "20px", height: "20px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    1. Manual Prospecting Across Geographic Areas
                  </h3>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Every time Miguel entered a new territory, reps had to repeat directory searches, list building, website checks, and contact discovery manually. Using <strong>sales prospecting automation</strong> supports structured <strong>sales lead management</strong> as geographic coverage expands.
                </p>
              </div>

              {/* Challenge 2 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ position: "relative", width: "100%", height: "220px", borderRadius: "12px", overflow: "hidden", marginBottom: "20px" }}>
                  <Image
                    src="/images/case-studies/miguel/challenge-generic-outreach.webp"
                    alt="A stressed-looking woman staring at her laptop, surrounded by floating graphics of generic message windows marked with a red 'X' to indicate failure or rejection."
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                  <div style={{ padding: "8px", borderRadius: "8px", background: "rgba(var(--color-green-rgb), 0.1)", color: "var(--color-green)" }}>
                    <MessageSquare style={{ width: "20px", height: "20px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    2. Generic, Template-Driven Outreach
                  </h3>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Generic cold outreach ignored each clinic&apos;s actual treatments, staff, and market focus, so clinic owners spotted templates right away. Pairing <strong>AI for sales prospecting</strong> with <strong>AI-powered sales</strong> research lets teams craft outreach grounded in real clinic context.
                </p>
              </div>

              {/* Challenge 3 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ position: "relative", width: "100%", height: "220px", borderRadius: "12px", overflow: "hidden", marginBottom: "20px" }}>
                  <Image
                    src="/images/case-studies/miguel/challenge-keeping-up-with-followups.webp"
                    alt="A workflow diagram illustrating a process moving from an initial audience and a rejected message to a series of automated, successful calendar and checklist actions."
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                  <div style={{ padding: "8px", borderRadius: "8px", background: "rgba(var(--color-blue-mid-rgb), 0.1)", color: "var(--color-blue-mid)" }}>
                    <Clock style={{ width: "20px", height: "20px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    3. Difficult Keeping Up With Multi-Touch Follow-Ups
                  </h3>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Tracking Day 3 value follow-ups, Day 5 case-study/VSL touches, and Day 7 polite closing notes across dozens of LinkedIn threads led to missed replies. Applying <strong>sales process automation</strong> inside modern <strong>sales automation tools</strong> keeps multi-touch outreach on schedule.
                </p>
              </div>

              {/* Challenge 4 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ position: "relative", width: "100%", height: "220px", borderRadius: "12px", overflow: "hidden", marginBottom: "20px" }}>
                  <Image
                    src="/images/case-studies/miguel/challenge-identify-real-interests.webp"
                    alt="A woman looking thoughtfully at her laptop, with a graphical overlay showing multiple user profile cards being routed into an AI processing system."
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                  <div style={{ padding: "8px", borderRadius: "8px", background: "rgba(var(--color-green-rgb), 0.1)", color: "var(--color-green)" }}>
                    <UserCheck style={{ width: "20px", height: "20px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    4. Identifying Real Intent &amp; Qualification Bottlenecks
                  </h3>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  When clinics replied with interest, reps still had to verify decision-makers, check fit, schedule calls, and log everything by hand. A connected <strong>sales automation CRM</strong> process speeds up replies and syncs lead records automatically without duplicate data entry.
                </p>
              </div>
            </div>
          </div>

          {/* ── The Solution: System Architecture ── */}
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
              The Solution: AI-Powered Lead Generation &amp; Conversion System
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
                marginBottom: "32px",
                textAlign: "justify",
                textJustify: "inter-word"
              }}
            >
              <Link href="/" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                ScalePods
              </Link>{" "}
              built a connected <strong>sales workflow automation</strong> engine—structuring a repeatable{" "}
              <Link href="/resources/blog/how-to-implement-sales-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                sales automation pipeline
              </Link>{" "}
              using modern <strong>sales process automation software</strong> to connect clinic discovery, human-reviewed AI personalization, LinkedIn outreach, automated follow-ups, and Pipedrive CRM qualification across five engines.
            </p>

            {/* Architecture Graphic */}
            <div className="premium-card" style={{ padding: "24px", marginBottom: "40px" }}>
              <div style={{ position: "relative", width: "100%", height: "400px", borderRadius: "16px", overflow: "hidden" }}>
                <Image
                  src="/images/case-studies/miguel/solution-lead-gen-conversion-system.webp"
                  alt="A woman working at a laptop, overlaid with a digital flowchart connecting a LinkedIn profile, messaging icons, an AI robot avatar, and a calendar schedule."
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 1100px"
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>

            {/* ── 5 Engines Deep Dive ── */}
            <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
              
              {/* Engine 01 */}
              <div className="premium-card" style={{ padding: "32px" }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-blue-mid)", padding: "4px 8px", borderRadius: "6px", background: "rgba(var(--color-blue-mid-rgb), 0.1)" }}>
                        ENGINE 01
                      </span>
                      <h3 style={{ fontSize: "22px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                        Find &amp; Enrich Leads
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "16px" }}>
                      Outbound success begins with verified targeting. Using a master control sheet, Miguel sets the target cities and aesthetic verticals. An automated web scraper pulls clinic business data directly from public and commercial directories. Next, a licensed data provider enriches each clinic profile with social links across <strong>Instagram, Facebook, and LinkedIn</strong>, alongside verified practitioner emails and phone numbers.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "var(--color-text-muted)" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Control Sheet Driven:</strong> Instantly pivot targeting across cities without changing technical code.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Multi-Channel Enrichment:</strong> Collects Instagram, Facebook, and LinkedIn footprints for full context.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Automated Validation:</strong> Formats raw data into structured lead objects ready for custom AI hooks.</li>
                    </ul>
                  </div>
                  <div className="lg:col-span-5">
                    <div style={{ position: "relative", width: "100%", height: "240px", borderRadius: "12px", overflow: "hidden" }}>
                      <Image
                        src="/images/case-studies/miguel/engine-01-find-enrich-leads.webp"
                        alt="A technical graphic showing a web crawler spider icon connecting to a central database cylinder, representing lead finding and data enrichment."
                        fill
                        sizes="(max-width: 768px) 100vw, 450px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Engine 02 */}
              <div className="premium-card" style={{ padding: "32px" }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 order-2 lg:order-1">
                    <div style={{ position: "relative", width: "100%", height: "240px", borderRadius: "12px", overflow: "hidden" }}>
                      <Image
                        src="/images/case-studies/miguel/engine-02-personalise-outreach.webp"
                        alt="A graphical workflow showing an AI icon automatically generating a personalised email or text document."
                        fill
                        sizes="(max-width: 768px) 100vw, 450px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-7 order-1 lg:order-2">
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-green)", padding: "4px 8px", borderRadius: "6px", background: "rgba(var(--color-green-rgb), 0.1)" }}>
                        ENGINE 02
                      </span>
                      <h3 style={{ fontSize: "22px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                        Personalize Outreach with Human Review
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "16px" }}>
                      Instead of relying on boilerplate copy, an advanced AI model crawls the clinic&apos;s website and recent social media posts to identify specific treatments offered, patient positioning, and doctor credentials. The model generates hyper-specific outreach hooks referencing genuine clinic information. To guarantee 100% brand safety, every hook is presented in a daily batch approval dashboard where a human reviewer confirms or adjusts it with a single click.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "var(--color-text-muted)" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Contextual Fact Extraction:</strong> AI references actual treatments and clinic achievements.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Human-in-the-Loop Gateway:</strong> Reviewers verify message accuracy before anything is sent.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>High Authenticity:</strong> Prospects feel individually researched rather than mass marketed.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Engine 03 */}
              <div className="premium-card" style={{ padding: "32px" }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-blue-mid)", padding: "4px 8px", borderRadius: "6px", background: "rgba(var(--color-blue-mid-rgb), 0.1)" }}>
                        ENGINE 03
                      </span>
                      <h3 style={{ fontSize: "22px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                        Automated LinkedIn Outreach via Unipile
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "16px" }}>
                      Approved outreach flows through Unipile&apos;s LinkedIn API with randomized intervals and daily caps of <strong>15–20 connection requests and messages per account</strong>. Using structured <strong>outbound sales automation</strong> and practical <strong>sales automation solutions</strong> gives teams consistent control over outreach activity with human oversight—keeping zero accounts restricted during the pilot.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "var(--color-text-muted)" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Unipile API Integration:</strong> Seamlessly dispatches connection requests with custom notes.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Randomized Human Pacing:</strong> Varies dispatch intervals to protect LinkedIn sender reputation.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>100% Account Safety:</strong> Capped action volumes prevent carrier spam triggers.</li>
                    </ul>
                  </div>
                  <div className="lg:col-span-5">
                    <div style={{ position: "relative", width: "100%", height: "240px", borderRadius: "12px", overflow: "hidden" }}>
                      <Image
                        src="/images/case-studies/miguel/engine-03-automated-linkedin-outreach.webp"
                        alt="A woman at a computer with a visual overlay depicting a workflow for automated LinkedIn connections and direct messaging."
                        fill
                        sizes="(max-width: 768px) 100vw, 450px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Engine 04 */}
              <div className="premium-card" style={{ padding: "32px" }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 order-2 lg:order-1">
                    <div style={{ position: "relative", width: "100%", height: "240px", borderRadius: "12px", overflow: "hidden" }}>
                      <Image
                        src="/images/case-studies/miguel/engine-04-automated-follow-up.webp"
                        alt="A workflow diagram illustrating a process moving from an initial audience and a rejected message to a series of automated, successful calendar and checklist actions."
                        fill
                        sizes="(max-width: 768px) 100vw, 450px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-7 order-1 lg:order-2">
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-green)", padding: "4px 8px", borderRadius: "6px", background: "rgba(var(--color-green-rgb), 0.1)" }}>
                        ENGINE 04
                      </span>
                      <h3 style={{ fontSize: "22px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                        Automated Follow-Up &amp; Reply Categorization
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "16px" }}>
                      Unresponsive clinics are immediately enrolled into an automated multi-step nurturing cadence: Day 3 (First follow-up with value add), Day 5 (Second follow-up with case study video/VSL), and Day 7 (Polite breakup message). When replies register, an AI classification model categorizes the intent. Auto-responders and out-of-office notifications are automatically diverted to email to maintain a clean LinkedIn conversation queue.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "var(--color-text-muted)" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Consistent Cadence:</strong> Day 3, 5, and 7 touches without requiring manual sales memory.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Auto-Responder Filtering:</strong> 4 auto-responses diverted to email, preventing bot confusion.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Reply Intent Classification:</strong> Instantly detects genuine positive interest vs. opt-outs.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Engine 05 */}
              <div className="premium-card" style={{ padding: "32px" }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-blue-mid)", padding: "4px 8px", borderRadius: "6px", background: "rgba(var(--color-blue-mid-rgb), 0.1)" }}>
                        ENGINE 05
                      </span>
                      <h3 style={{ fontSize: "22px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                        AI Concierge Qualification &amp; Pipedrive CRM Sync
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "16px" }}>
                      When a prospect shows genuine buying interest, the conversational AI Concierge replies in under 60 seconds, qualifies <strong>BANT (Budget, Authority, Need, Timeline)</strong>, schedules appointments via Calendly, and updates Pipedrive CRM automatically. Combined with{" "}
                      <Link href="/solutions/sales-workflow-automation" style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}>
                        Sales Workflow Automation
                      </Link>
                      , broader <strong>automation in sales</strong> removes manual prospecting and CRM logging across every deal stage.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "var(--color-text-muted)" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Sub-60s Response Speed:</strong> Engages interested clinic owners when their attention is highest.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>BANT Qualification:</strong> Checks authority, budget, needs, and buying timeframe.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Full Pipedrive Sync:</strong> Zero manual CRM data entry for appointments or lead status.</li>
                    </ul>
                  </div>
                  <div className="lg:col-span-5">
                    <div style={{ position: "relative", width: "100%", height: "240px", borderRadius: "12px", overflow: "hidden" }}>
                      <Image
                        src="/images/case-studies/miguel/engine-05-ai-concierge-qualification.webp"
                        alt="A stylized diagram featuring a glowing 3D AI robot face in the center, managing a workflow that routes chat messages into scheduled calendar events."
                        fill
                        sizes="(max-width: 768px) 100vw, 450px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ── Pilot Results Section ── */}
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
              The Results: Proven Pilot Performance
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
                marginBottom: "36px"
              }}
            >
              During the initial 50-clinic pilot run and test evaluations, the automated sales pipeline demonstrated substantial gains across discovery, engagement, and operational compliance:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Result 1 */}
              <div className="premium-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                  47 / 50
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Clinics Fully Found &amp; Enriched
                </h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  47 of the 50 pilot clinics were completely identified, enriched with social data, and processed automatically, with only 3 flagged for human review.
                </p>
              </div>

              {/* Result 2 */}
              <div className="premium-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-green)", marginBottom: "8px" }}>
                  100%
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Verified Personalization
                </h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Every generated hook contained verified business facts extracted directly from clinic websites and social footprints, verified by human review.
                </p>
              </div>

              {/* Result 3 */}
              <div className="premium-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                  ~34%
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  LinkedIn Connection Rate
                </h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  High-intent personalized hooks drove a ~34% connection rate, with 9 clinics actively engaging with the opening message and video sales letter.
                </p>
              </div>

              {/* Result 4 */}
              <div className="premium-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-green)", marginBottom: "8px" }}>
                  0
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Accounts Flagged / Suspended
                </h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  By strictly adhering to 15–20 daily limits and randomized human pacing via Unipile, outreach accounts remained in pristine standing.
                </p>
              </div>

              {/* Result 5 */}
              <div className="premium-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                  4
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Auto-Responders Diverted
                </h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Out-of-office replies were automatically identified and filtered to email, keeping the LinkedIn pipeline clean and preventing bot confusion.
                </p>
              </div>

              {/* Result 6 */}
              <div className="premium-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-green)", marginBottom: "8px" }}>
                  &lt; 60s
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  AI Concierge Response Time
                </h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Warm replies received responses in under 60 seconds, evaluating BANT parameters and mapping appointment bookings into Pipedrive CRM.
                </p>
              </div>
            </div>
          </div>

          {/* ── Why ScalePods ── */}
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
              Why ScalePods: Engineered for Scalable Outbound
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="premium-card" style={{ padding: "32px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(var(--color-blue-mid-rgb), 0.1)", color: "var(--color-blue-mid)" }}>
                    <ShieldCheck style={{ width: "24px", height: "24px" }} />
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    Integrated Sales System with Human Governance
                  </h3>
                </div>
                <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                  Miguel didn&apos;t just need a list of clinics—he needed an interconnected sales engine. ScalePods combined autonomous data harvesting, AI personalization, and automated follow-ups with a daily human approval dashboard, maintaining complete message quality without burdening the internal team.
                </p>
              </div>

              <div className="premium-card" style={{ padding: "32px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <div style={{ padding: "10px", borderRadius: "10px", background: "rgba(var(--color-green-rgb), 0.1)", color: "var(--color-green)" }}>
                    <Sliders style={{ width: "24px", height: "24px" }} />
                  </div>
                  <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    Rapid Geographic &amp; Vertical Expansion
                  </h3>
                </div>
                <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                  Thanks to the centralized control sheet architecture, Miguel can expand outreach to a new city, state, or medical sub-niche simply by adding a row to a spreadsheet. The system dynamically runs scraping, social enrichment, and cadences without technical overhead.
                </p>
              </div>
            </div>
          </div>

          {/* ── Conversion CTA Banner ── */}
          <div
            className="premium-card"
            style={{
              padding: "48px 36px",
              textAlign: "center",
              marginBottom: "80px",
              background: "linear-gradient(135deg, rgba(var(--color-blue-mid-rgb), 0.08) 0%, rgba(var(--color-green-rgb), 0.05) 100%)",
              border: "1px solid rgba(var(--color-blue-mid-rgb), 0.2)"
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(24px, 3.2vw, 34px)",
                fontWeight: 700,
                color: "var(--color-text-bright)",
                marginBottom: "16px"
              }}
            >
              Interested in Creating an AI-Led Lead Generation Tool?
            </h3>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
                maxWidth: "700px",
                margin: "0 auto 28px"
              }}
            >
              Whether targeting aesthetic clinics or other B2B markets, manual research and missed follow-ups slow growth. ScalePods builds <strong>sales automation software</strong> and <strong>sales automation tools</strong> that discover suitable leads, personalize outreach with human approval, qualify intent, and update your CRM automatically.
            </p>
            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                borderRadius: "10px",
                background: "var(--color-blue-mid)",
                color: "#ffffff",
                fontSize: "15px",
                fontWeight: 600,
                textDecoration: "none",
                transition: "all 0.3s ease"
              }}
              className="hover:opacity-90"
            >
              Book A Discovery Call <ArrowUpRight style={{ width: "18px", height: "18px" }} />
            </Link>
          </div>

          {/* ── FAQ Section ── */}
          <div style={{ marginBottom: "60px" }}>
            <h2
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(24px, 3vw, 32px)",
                fontWeight: 700,
                color: "var(--color-text-bright)",
                marginBottom: "24px",
                letterSpacing: "-0.02em"
              }}
            >
              Frequently Asked Questions
            </h2>
            <BlogFaqAccordion faqData={activeFaqs} />
          </div>

        </div>
      </div>
    </>
  );
}


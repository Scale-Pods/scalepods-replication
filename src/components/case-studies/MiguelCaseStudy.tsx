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
    q: "1. What Is an AI-led Clinic Lead Generation Tool?",
    a: "An AI-led clinic lead generation tool helps businesses find and contact potential clinic customers—collecting and reviewing clinic data, finding social media profiles and contact details, creating personal messages, managing follow-ups, and qualifying leads. In Miguel's project, the tool also connected LinkedIn, Pipedrive CRM, and Calendly."
  },
  {
    q: "2. How Were 47 Clinics Identified?",
    a: "A central sheet was used to select the areas and clinic types. An automated scraper collected clinic data from open and commercial directories while licensed data tools added social media profiles and staff contact details. In total, 47 of the 50 target clinics were fully identified and processed, with 3 clinic records marked for manual review."
  },
  {
    q: "3. How Did AI Create Personal Messages for Clinics?",
    a: "The AI reviewed clinic websites and recent social media posts looking for services, how each clinic presents its services, staff profiles and qualifications, and clinic achievements. It used those details to create a personal introductory message, and a staff member then reviewed, approved, or changed each message."
  },
  {
    q: "4. How Was LinkedIn Engagement Managed?",
    a: "Approved messages were sent using Unipile's LinkedIn API with a daily limit of around 15–20 actions per account sent at randomized intervals. While these limits gave the team tighter control over outreach with zero accounts restricted during the pilot, they cannot guarantee that LinkedIn will never restrict an account."
  },
  {
    q: "5. How Did the AI Concierge Qualify Leads Using BANT?",
    a: "When a clinic showed interest, the AI Concierge replied in under 60 seconds and used the BANT method to check Budget, Authority, Need, and Timeline conversationally—sending verified qualification details directly to Pipedrive CRM."
  },
  {
    q: "6. What Tools Were Used in the Lead Generation Tool?",
    a: "The workflow connected Unipile (LinkedIn activity), Pipedrive CRM (lead and qualification storage), Calendly (appointment booking), a central targeting sheet (target areas, clinic types, and input details), and AI models to personalise messages, classify replies, and qualify buyers."
  },
  {
    q: "7. Can This Lead Generation Tool Be Used in More Areas?",
    a: "Yes. Miguel could add new areas and clinic types through the central sheet so the same process could find clinics, enhance their data, create personal messages, and manage outreach. The same approach can also support lead generation across other B2B markets."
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
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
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

          {/* Stat 6 */}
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
              <AnimatedMetric value={4} duration={1400} />
            </div>
            <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--color-text-bright)", marginBottom: "4px" }}>
              Auto-Messages Redirected
            </div>
            <div style={{ fontSize: "11px", color: "var(--color-text-muted)" }}>
              Moved away from LinkedIn stream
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
                Project Summary: Background and Aim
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
              The Problem: Manual Clinic Lead Generation Was Hard to Scale
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
                marginBottom: "36px"
              }}
            >
              Finding a clinic&apos;s name is only the first step—sales teams also need to understand its services, staff, and business focus. Miguel faced four main problems across expanding geographic markets:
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
                    1. Difficulties in Finding Clinics in Different Areas
                  </h3>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Every time Miguel entered a new territory, reps repeated directory searches, list building, website checks, staff reviews, and contact discovery manually. Using <strong>sales prospecting automation</strong> supports structured <strong>sales lead management</strong> without starting from scratch in each new area.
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
                    2. Messages Were Not Personal Enough
                  </h3>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Generic outreach lacked specifics about each clinic&apos;s treatments, staff, or market position, so clinic owners spotted templates right away. Pairing <strong>AI for sales prospecting</strong> with <strong>AI-powered sales</strong> research bases outreach on real clinic details.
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
                    3. Follow-Ups Were Hard to Manage
                  </h3>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Tracking Day 3 useful info, Day 5 case-study or VSL touches, and Day 7 polite final follow-ups across many LinkedIn threads led to missed replies. Applying <strong>sales process automation</strong> inside modern <strong>sales automation tools</strong> keeps multi-touch outreach on schedule.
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
                    4. Leads Needed Faster Qualification
                  </h3>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  When clinics showed interest, reps still had to verify decision-makers, assess fit, arrange meetings, and log notes by hand. A connected <strong>sales automation CRM</strong> process responds rapidly and updates sales records without duplicate manual entry.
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
              The Solution: AI-Led Lead Generation and Sales Tool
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
                        Engine 01: Clinic Lead Identification and Data Enhancement
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "16px" }}>
                      Miguel selected target areas and clinic types via a central sheet. An automated scraper collected clinic records from open and commercial online directories, while licensed data tools enriched each profile with <strong>Instagram, Facebook, and LinkedIn profiles</strong>, staff email addresses, and telephone numbers in one organized format.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "var(--color-text-muted)" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Custom Areas &amp; Clinic Types:</strong> Change target cities and clinic specialties through the central sheet.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>More Complete Data:</strong> Collects Instagram, Facebook, LinkedIn, staff emails, and phone numbers across sources.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Organized Information:</strong> Structures every record consistently for message generation and review.</li>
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
                        Engine 02: Personalised Messages Reviewed by People
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "16px" }}>
                      The AI reviewed clinic websites and recent social posts to extract services offered, how the clinic presents its services, staff profiles and qualifications, and clinic achievements. Rather than auto-sending, it displays every draft in a review dashboard where staff check, approve, or adjust each message before sending.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "var(--color-text-muted)" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Personal Message:</strong> References accurate information about each clinic&apos;s treatments and achievements.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Human Review:</strong> Staff check, edit, or approve every message in the review dashboard prior to dispatch.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Consistent Personalization:</strong> Keeps every outreach hook grounded in the clinic&apos;s real profile.</li>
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
                        Engine 03: LinkedIn Engagement Through Unipile
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "16px" }}>
                      Approved outreach flows through Unipile&apos;s LinkedIn API with randomized intervals and daily caps of <strong>15–20 actions per account</strong>. Using structured <strong>outbound sales automation</strong> and practical <strong>sales automation solutions</strong> gives teams consistent control over outreach activity with human oversight—keeping zero accounts restricted during the pilot.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "var(--color-text-muted)" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Automatic Message Sending:</strong> Eliminates manual copy-and-pasting across approved LinkedIn requests.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Controlled Activity:</strong> Daily caps (15–20 actions) and randomized intervals protect outreach consistency.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Consistent Process:</strong> Connection requests and follow-up messages follow one reliable standard.</li>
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
                        Engine 04: Automated Follow-Ups and Reply Classification
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "16px" }}>
                      Unresponsive leads enter a structured nurture cadence: Day 3 (extra information), Day 5 (case study or video sales letter), and Day 7 (polite final message). Incoming replies are classified by AI, moving four out-of-office auto-responders to email during the pilot to keep the LinkedIn conversation stream clean.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "var(--color-text-muted)" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Automatic Follow-Ups:</strong> Day 3, 5, and 7 touches run on schedule without manual tracking.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Clear Message Stream:</strong> 4 automatic/out-of-office replies redirected to email away from active leads.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Better Response Tracking:</strong> AI classification separates genuine positive replies from automated notices.</li>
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
                        Engine 05: AI Concierge and Pipedrive CRM Lead Qualification
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "16px" }}>
                      When a clinic shows genuine interest, the AI Concierge replies in under 60 seconds, evaluates <strong>BANT (Budget, Authority, Need, Timeline)</strong> conversationally, shares Calendly booking access, and syncs Pipedrive CRM automatically. Combined with{" "}
                      <Link href="/solutions/sales-workflow-automation" style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}>
                        Sales Workflow Automation
                      </Link>
                      , broader <strong>automation in sales</strong> connects prospecting, qualification, and CRM updates cleanly.
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "var(--color-text-muted)" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Fast Replies:</strong> Interested leads receive helpful qualification responses in under one minute.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Clear Lead Qualification:</strong> Collects Budget, Authority, Need, and Timeline details naturally.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Less Manual CRM Work &amp; Easy Booking:</strong> Sends appointments and notes directly to Pipedrive and Calendly.</li>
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
              Key Results: Proven Pilot Performance
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
                marginBottom: "36px"
              }}
            >
              During the initial 50-clinic pilot run, these results show how <strong>sales lead automation</strong> supports the full workflow from finding clinics to updating Pipedrive CRM:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Result 1 */}
              <div className="premium-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                  47 / 50
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  47/50 Clinics Identified and Processed
                </h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  47 of the 50 target clinics were completely identified and processed automatically, with three clinic records marked for manual review.
                </p>
              </div>

              {/* Result 2 */}
              <div className="premium-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-green)", marginBottom: "8px" }}>
                  100%
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  100% Verified Personalization
                </h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Messages used accurate information about each clinic and its staff, and each message was checked by a person before it was sent.
                </p>
              </div>

              {/* Result 3 */}
              <div className="premium-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                  ~34%
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Around 34% LinkedIn Connection Rate
                </h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Around 34% of leads accepted connection requests, with nine clinics engaging with both the first message and the video sales letter.
                </p>
              </div>

              {/* Result 4 */}
              <div className="premium-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-green)", marginBottom: "8px" }}>
                  0
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  No Accounts Flagged or Suspended
                </h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  With 15–20 daily action caps and randomized intervals via Unipile, no accounts were flagged or suspended during the pilot.
                </p>
              </div>

              {/* Result 5 */}
              <div className="premium-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                  4
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Four Automatic Messages Redirected
                </h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Out-of-office replies were automatically recognized and moved away from the LinkedIn message stream to keep lead replies clear.
                </p>
              </div>

              {/* Result 6 */}
              <div className="premium-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-green)", marginBottom: "8px" }}>
                  &lt; 60s
                </div>
                <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  AI Concierge Qualified Leads in Under 60 Seconds
                </h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  When a clinic showed interest, the AI Concierge asked qualification questions in under 60 seconds, shared supporting details, and synced Pipedrive CRM.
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
              Book a Discovery Call <ArrowUpRight style={{ width: "18px", height: "18px" }} />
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
              Commonly Asked Questions
            </h2>
            <BlogFaqAccordion faqData={activeFaqs} />
          </div>

        </div>
      </div>
    </>
  );
}


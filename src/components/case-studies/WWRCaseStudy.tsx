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
  Check,
  Building,
  PhoneCall,
  Flame,
  ArrowRight
} from "lucide-react";
import AnimatedMetric from "@/components/ui/AnimatedMetric";
import BlogFaqAccordion from "@/components/ui/BlogFaqAccordion";

interface WWRCaseStudyProps {
  faqs?: Array<{ q: string; a: string }>;
}

const defaultFaqs = [
  {
    q: "1. What is an AI real estate sales engine?",
    a: "An AI real estate sales engine helps property businesses manage buyer and tenant inquiries end to end—capturing leads from portals, social media, websites, and WhatsApp, qualifying requirements, managing multi-touch follow-ups, syncing records into Zoho CRM in seconds, and routing qualified buyers to sales executives."
  },
  {
    q: "2. How does the system capture leads from Property Finder and Qatar Living?",
    a: "The system collects inquiries across Property Finder, Qatar Living, Meta Ads, website forms, emails, phone calls, and WhatsApp—then organizes and logs each lead record inside Zoho CRM within seconds so no inquiry disappears into third-party chats."
  },
  {
    q: "3. How does the AI sales persona handle different communication channels?",
    a: "ScalePods configured one unified AI sales persona that communicates across WhatsApp, AI voice calls, and email using WWR's approved scripts and persistent conversation history across every touchpoint."
  },
  {
    q: "4. How does the system prioritize WWR's Business Centre inventory?",
    a: "Whenever a commercial inquiry enters the workflow, the routing rules evaluate WWR's internal Business Centre inventory first before considering external broking options—ensuring high-margin internal spaces receive first priority."
  },
  {
    q: "5. How does the 11-touch follow-up process work?",
    a: "Prospects receive structured follow-ups over 30 days across WhatsApp, email, and voice. The moment a buyer shows serious interest or replies with buying intent, the automated cadence halts immediately and transfers the complete thread to a sales executive."
  },
  {
    q: "6. What happened when WWR reactivated its dormant leads?",
    a: "During the initial rollout, the engine processed 3,200 dormant database leads—returning 18% to active conversations and progressing 6% to qualified site visits without additional ad spend."
  },
  {
    q: "7. Does the AI system replace WWR's sales executives?",
    a: "No. Automation handles repetitive intake, sub-45-second responses, 30-day follow-ups, and CRM updates so sales executives spend their time with qualified buyers and closing transactions."
  }
];

export default function WWRCaseStudy({ faqs }: WWRCaseStudyProps) {
  const activeFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  const services = [
    { title: "Broking", desc: "Assisting with buying, selling, and tenant leasing across Qatar." },
    { title: "Sales & Leasing", desc: "Connecting clients to premium residential & commercial properties." },
    { title: "Property Management", desc: "End-to-end residential and commercial portfolio asset management." },
    { title: "Co-operative Management", desc: "Turnkey enterprise asset management solutions." },
    { title: "Maintenance", desc: "Comprehensive scheduled and rapid emergency property maintenance." },
    { title: "Valuation", desc: "Certified market valuations for residential and commercial assets." },
    { title: "Business Centre", desc: "Premium serviced office spaces and corporate business properties in Doha." }
  ];

  const challenges = [
    {
      num: "01",
      title: "1. Leads Came from Different Sources and Had to Be Entered Manually",
      desc: "WWR received enquiries across Property Finder, Qatar Living, Meta Ads, website forms, email, phone calls, and WhatsApp. Sales representatives collected lead details and entered them into Zoho CRM manually—taking time, risking data-entry errors, and delaying team visibility.",
      image: "/images/case-studies/wwr/challenge-multiple-lead-sources-zoho-delays.webp",
      alt: "Diagram showing multiple lead sources causing delays and entry errors in Zoho CRM."
    },
    {
      num: "02",
      title: "2. Some Enquiries Were Handled Through Personal WhatsApp Chats",
      desc: "Some property portal enquiries moved directly into external WhatsApp conversations instead of staying inside WWR's central sales process—creating visibility gaps and spreading customer details across scattered chats.",
      image: "/images/case-studies/wwr/challenge-portal-enquiries-third-party-chats.webp",
      alt: "Illustration of property portal inquiries leaking directly into third-party WhatsApp chats."
    },
    {
      num: "03",
      title: "3. Follow-Ups Were Missed, and Thousands of Old Leads Remained Untouched",
      desc: "Sales representatives could manage only around 5–10 manual calls per day, making consistent follow-up difficult while approximately 3,200–3,500 older database leads sat untouched with no organized re-engagement process.",
      image: "/images/case-studies/wwr/challenge-missed-follow-ups.webp",
      alt: "Graphic illustrating sales representatives overwhelmed by follow-up volume and dormant leads."
    },
    {
      num: "04",
      title: "4. Calls Outside Business Hours Went Unanswered",
      desc: "Real estate buyers frequently enquire outside standard working hours. When calls went unanswered, opportunities cooled down quickly as serious prospects could contact competing agencies instead.",
      image: "/images/case-studies/wwr/challenge-missed-calls-opportunities.webp",
      alt: "Visual of unanswered after-hours inbound property calls and lost opportunities."
    },
    {
      num: "05",
      title: "5. WWR's Own Business Centre Inventory Was Not Getting Priority",
      desc: "When commercial enquiries arrived, requests were sometimes routed to external brokers before WWR's own Business Centre inventory was considered—even though prioritizing internal inventory first offered higher-margin commercial value.",
      image: "/images/case-studies/wwr/challenge-prioritise-wwr-inventory.webp",
      alt: "Comparison diagram showing high-margin Business Centre inventory overlooked without priority routing."
    }
  ];

  const solutionPillars = [
    {
      num: "01",
      title: "Pillar 1: Bring All Lead Sources into One System",
      desc: "The engine collects enquiries from Property Finder, Qatar Living, Meta Ads, website forms, direct emails, phone calls, and WhatsApp—organizing and adding every new lead to Zoho CRM within seconds without manual downloading or entry errors.",
      image: "/images/case-studies/wwr/solution-all-lead-sources-one-system.webp",
      alt: "Unified ingestion capturing leads from property portals, Meta ads, and WhatsApp into Zoho CRM."
    },
    {
      num: "02",
      title: "Pillar 2: One AI Sales Persona Across WhatsApp, Voice, and Email",
      desc: "ScalePods configured one unified AI sales persona to communicate with prospects across WhatsApp, voice calls, and email using WWR's approved scripts and style—maintaining complete conversation history even when dialogue shifts channels.",
      image: "/images/case-studies/wwr/solution-one-ai-persona.webp",
      alt: "Single AI sales representative persona engaging across WhatsApp, voice, and email with persistent memory."
    },
    {
      num: "03",
      title: "Pillar 3: Give WWR's Business Centre Inventory First Priority",
      desc: "When a commercial requirement arrives, the workflow evaluates WWR's own Business Centre inventory against the prospect's needs first—considering external broking options only after checking internal spaces.",
      image: "/images/case-studies/wwr/solution-business-centre-priority.webp",
      alt: "Intelligent commercial routing logic prioritizing internal Business Centre inventory over external broking."
    },
    {
      num: "04",
      title: "Pillar 4: Follow Up Automatically Over 30 Days",
      desc: "An 11-touch follow-up sequence runs across channels over 30 days, sending planned messages and monitoring replies. When a prospect shows strong buying interest, the automated sequence stops and hands the conversation with full history to a sales executive.",
      image: "/images/case-studies/wwr/solution-11-touch-follow-up-30-days.webp",
      alt: "Timeline diagram of an 11-touch, 30-day automated outreach cadence with instant human escalation."
    },
    {
      num: "05",
      title: "Pillar 5: Bring 3,200 Dormant Leads Back into the Sales Process",
      desc: "Older database contacts were segmented into groups with personalised follow-up sequences. During the initial rollout, 3,200 dormant leads were processed, returning 18% to active conversations and progressing 6% to qualified site visits without extra ad spend.",
      image: "/images/case-studies/wwr/solution-thousands-leads-re-engaged.webp",
      alt: "Database reactivation workflow showing 3,200 dormant leads segmented and re-engaged."
    },
    {
      num: "06",
      title: "Pillar 6: Connect All Activities with Zoho CRM and a Live Dashboard",
      desc: "All lead records, conversations, follow-ups, and pipeline updates sync bi-directionally with Zoho CRM while an executive dashboard lets leadership monitor incoming lead volume, daily outreach, conversation volume, follow-up progress, qualified opportunities, and deal movement.",
      image: "/images/case-studies/wwr/solution-zoho-one-source-truth.webp",
      alt: "Centralized Zoho CRM dashboard displaying real-time lead progression and sales conversions."
    }
  ];

  const processSteps = [
    { step: "01", name: "Step 1: Capture the Lead", desc: "Collects enquiries from property portals, Meta Ads, website forms, email, phone calls, and WhatsApp." },
    { step: "02", name: "Step 2: Create the CRM Record", desc: "Creates contact and deal records in Zoho CRM within seconds with zero manual data entry." },
    { step: "03", name: "Step 3: Check Internal Inventory First", desc: "Checks commercial enquiries against WWR's Business Centre inventory before external broking." },
    { step: "04", name: "Step 4: Start the Conversation", desc: "AI sales persona contacts prospects via WhatsApp, voice calls, or email using WWR's approved scripts." },
    { step: "05", name: "Step 5: Follow Up", desc: "Runs an automated 11-touch follow-up sequence over 30 days at planned intervals." },
    { step: "06", name: "Step 6: Identify Buying Interest", desc: "Checks replies for serious buying signals and halts the automated sequence immediately." },
    { step: "07", name: "Step 7: Hand Over to a Sales Executive", desc: "Assigns interested prospects with full conversation history and context to a sales executive." },
    { step: "08", name: "Step 8: Reactivate Old Leads", desc: "Works through WWR's existing database with segmented follow-ups to revive active conversations." },
    { step: "09", name: "Step 9: Track and Report", desc: "Updates Zoho CRM bi-directionally and feeds live sales activity and performance to leadership." }
  ];

  return (
    <>
      <style>{`
        .wwr-workflow-dark {
          display: none !important;
        }
        .wwr-workflow-light {
          display: block !important;
        }
        .dark .wwr-workflow-dark,
        [data-theme="dark"] .wwr-workflow-dark {
          display: block !important;
        }
        .dark .wwr-workflow-light,
        [data-theme="dark"] .wwr-workflow-light {
          display: none !important;
        }
        .wwr-overlay {
          background: rgba(255, 255, 255, 0.95);
          color: #0f172a;
          border: 1px solid rgba(15, 23, 42, 0.08);
        }
        .dark .wwr-overlay,
        [data-theme="dark"] .wwr-overlay {
          background: rgba(15, 23, 42, 0.95) !important;
          color: #ffffff !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
        }
        .wwr-name {
          color: #0f172a;
        }
        .dark .wwr-name,
        [data-theme="dark"] .wwr-name {
          color: #ffffff !important;
        }
        .wwr-title {
          color: #475569;
        }
        .dark .wwr-title,
        [data-theme="dark"] .wwr-title {
          color: #94a3b8 !important;
        }
      `}</style>

      {/* ── Top Section: Title, Stats, Overview (Full Width) ── */}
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
          How WWR Qatar Automated Its Sales Process With an Always-On AI Engine Connected to Zoho CRM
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
            Real estate inquiries arrive across property portals, social campaigns, websites, phone calls, and WhatsApp. For World Wide Real Estate (WWR Qatar), manual Zoho CRM entry, off-platform WhatsApp chats, unanswered after-hours calls, unprioritized Business Centre inquiries, and ~3,200–3,500 dormant leads held back sales velocity.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            ScalePods built an <strong>Always-On AI Sales Engine connected to Zoho CRM</strong>—capturing every multi-channel lead in seconds, prioritizing WWR&apos;s own Business Centre inventory before external broking, automating follow-ups across WhatsApp, voice, and email, and reactivating historical contacts.
          </p>
          <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)", textAlign: "justify", textJustify: "inter-word" }}>
            The result: 140–160 automated daily outreach contacts, under-45-second inbound inquiry response times, 18% dormant lead re-engagement, and a 34% increase in monthly qualified site visits.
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
              <AnimatedMetric value={140} suffix="–160" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Daily outreach contacts (up from &lt;30 manual/day)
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
              Under 45s
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Average response time for new inbound enquiries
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
              <AnimatedMetric value={18} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Of 3,200 dormant leads re-engaged (6% to site visits)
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
              +<AnimatedMetric value={34} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Increase in monthly qualified site visits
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
            {/* Left Column: Brand Box with overlay */}
            <div
              className="md:col-span-5"
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "1.25",
                borderRadius: "16px",
                overflow: "hidden",
                background: "#0c1424",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "24px",
                border: "1px solid rgba(255, 255, 255, 0.08)"
              }}
            >
              <img
                src="/brands/wwr-real-estate-box.svg"
                alt="World Wide Real Estate (WWR Qatar)"
                style={{ width: "90%", height: "auto", objectFit: "contain" }}
              />
              {/* Overlay Badge */}
              <div
                className="wwr-overlay"
                style={{
                  position: "absolute",
                  bottom: "12px",
                  left: "12px",
                  borderRadius: "12px",
                  padding: "10px 14px",
                  backdropFilter: "blur(8px)"
                }}
              >
                <div className="wwr-name" style={{ fontWeight: 700, fontSize: "14px", lineHeight: 1.2, marginBottom: "2px" }}>
                  Rizwan
                </div>
                <div className="wwr-title" style={{ fontSize: "11.5px", fontWeight: 500 }}>
                  Client · World Wide Real Estate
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
                  REAL ESTATE AI SALES AUTOMATION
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
                “As WWR offers many services and multiple sources of leads across Qatar, having an automated sales system ensures our inquiries from Property Finder, Qatar Living, and WhatsApp are captured in real time, high-margin Business Centre inventory is prioritised, and qualified prospects are handed over directly to our sales executives.”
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
                About World Wide Real Estate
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
                <a href="https://wwrqatar.com/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                  WWR Qatar
                </a>{" "}
                is a real estate and property service provider based in Doha. Established in 2016, the firm provides end-to-end residential and commercial real estate solutions across Qatar, including Broking, Sales &amp; Leasing, Property Management, Corporate Maintenance, Valuation, and Serviced Business Centres.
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
                    Real Estate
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
                    Rizwan (WWR)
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
                  <Link href="/" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                    ScalePods Automation
                  </Link>
                </div>
              </div>
            </div>

            {/* Scope / Location (3 cols) */}
            <div className="md:col-span-3" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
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
                  Headquarters
                </div>
                <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                  Doha, Qatar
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
                  Core Stack
                </div>
                <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                  Zoho CRM, WhatsApp, AI Voice
                </div>
              </div>
            </div>
          </div>

          {/* Key Services Tags */}
          <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "20px" }}>
            <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "12px" }}>
              WWR Real Estate Business Verticals
            </div>
            <div className="flex flex-wrap gap-2">
              {services.map((s, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: "12.5px",
                    fontWeight: 500,
                    color: "var(--color-text-bright)",
                    padding: "6px 14px",
                    borderRadius: "20px",
                    background: "rgba(var(--color-blue-mid-rgb), 0.06)",
                    border: "1px solid rgba(var(--color-blue-mid-rgb), 0.15)"
                  }}
                >
                  {s.title}
                </span>
              ))}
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
              letterSpacing: "-0.02em"
            }}
          >
            The Challenges: Five Problems Slowing Down WWR&apos;s Sales Team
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
            WWR received enquiries from several sources, yet managing those leads remained heavily manual—creating five major operational challenges across the sales process:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {challenges.map((c) => (
              <div
                key={c.num}
                className="premium-card"
                style={{
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px"
                }}
              >
                <div style={{ width: "100%", height: "220px", borderRadius: "16px", overflow: "hidden", position: "relative" }}>
                  <img
                    src={c.image}
                    alt={c.alt}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "6px" }}>
                    CHALLENGE {c.num}
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    {c.title}
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    {c.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

        {/* ── The Solution Section ── */}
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
            The Solution: An Always-On AI Sales Engine Connected to Zoho CRM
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
            ScalePods engineered a centralized <Link href="/solutions/sales-workflow-automation" style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}>AI sales software</Link> and <Link href="/solutions/real-estate-workflow-automation" style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}>real estate automation engine</Link> to capture, qualify, engage, and follow up with leads across WWR&apos;s business lines. The system links all lead sources, a unified AI persona, Zoho CRM, and automated outreach sequences together with an executive analytics dashboard—passing valuable, qualified opportunities directly to sales executives:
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
              src="/images/case-studies/wwr/ai-sales-engine-integrated-zoho.webp"
              alt="Conceptual workflow showing WWR AI sales engine integrated with Zoho CRM, coordinating leads across WhatsApp, voice calls, and email"
              style={{ width: "100%", height: "auto", borderRadius: "14px", display: "block" }}
            />
          </div>

          {/* 6 Solution Pillars Alternating */}
          {solutionPillars.map((p, idx) => {
            const isImageLeft = idx % 2 === 1;
            return (
              <div key={p.num} className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  {isImageLeft ? (
                    <>
                      <div className="md:col-span-6 order-2 md:order-1" style={{ borderRadius: "14px", overflow: "hidden" }}>
                        <img
                          src={p.image}
                          alt={p.alt}
                          style={{ width: "100%", height: "auto", display: "block" }}
                        />
                      </div>
                      <div className="md:col-span-6 order-1 md:order-2">
                        <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                          {idx === 1 ? <Bot style={{ width: "32px", height: "32px" }} /> : idx === 3 ? <Clock style={{ width: "32px", height: "32px" }} /> : <Workflow style={{ width: "32px", height: "32px" }} />}
                        </div>
                        <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "4px" }}>
                          PILLAR {p.num}
                        </div>
                        <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                          {p.title}
                        </h3>
                        <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                          {p.desc}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="md:col-span-6">
                        <div style={{ color: "var(--color-blue-mid)", marginBottom: "12px" }}>
                          {idx === 0 ? <Layers style={{ width: "32px", height: "32px" }} /> : idx === 2 ? <Building style={{ width: "32px", height: "32px" }} /> : <Sparkles style={{ width: "32px", height: "32px" }} />}
                        </div>
                        <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "4px" }}>
                          PILLAR {p.num}
                        </div>
                        <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "12px" }}>
                          {p.title}
                        </h3>
                        <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, textAlign: "justify", textJustify: "inter-word" }}>
                          {p.desc}
                        </p>
                      </div>
                      <div className="md:col-span-6" style={{ borderRadius: "14px", overflow: "hidden" }}>
                        <img
                          src={p.image}
                          alt={p.alt}
                          style={{ width: "100%", height: "auto", display: "block" }}
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

        {/* ── The Workflow Section (Light / Dark Mode Diagram) ── */}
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
            The Workflow: A Nine-Step AI-Powered Sales Process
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
            The end-to-end sales progression coordinates lead capture across digital channels, instant Zoho contact creation, Business Centre priority matching, unified AI persona qualification, an 11-touch follow-up cadence, and warm sales executive handoff:
          </p>

          {/* Light / Dark Mode Workflow Preview */}
          <div
            className="premium-card"
            style={{
              width: "100%",
              padding: "24px",
              overflow: "hidden",
              marginBottom: "40px"
            }}
          >
            <img
              src="/images/case-studies/wwr/process-flow-wwr-sales-engine.webp"
              alt="WWR Qatar AI sales engine end-to-end process workflow diagram on a light background"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "16px",
                display: "block"
              }}
              className="wwr-workflow-light"
            />
            <img
              src="/images/case-studies/wwr/process-detailed-workflow-zoho.webp"
              alt="WWR Qatar AI sales engine end-to-end process workflow diagram on a dark background"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "16px",
                display: "block"
              }}
              className="wwr-workflow-dark"
            />
          </div>

          {/* 9-Step Sequential Pipeline Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {processSteps.map((item) => (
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
                  {item.name}
                </div>
                <div style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.5, textAlign: "justify", textJustify: "inter-word" }}>
                  {item.desc}
                </div>
              </div>
            ))}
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
            The Results: Measurable Impact on WWR&apos;s Sales Operations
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
            The Always-On AI Sales Engine helped WWR manage more conversations without relying on manual data entry and follow-ups at every stage—driving measurable gains across outreach capacity, response speed, dormant lead reactivation, and qualified site visits:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Result 1 */}
            <div className="premium-card" style={{ padding: "28px" }}>
              <div style={{ fontSize: "clamp(32px, 3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                140–160
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "6px" }}>
                140–160 Daily Outreach Contacts
              </h3>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                More conversations with less manual work
              </div>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Before automation, the team managed fewer than 30 manual interactions per day. The engine increased capacity to 140–160 daily outreach contacts across WhatsApp, email, and voice without adding workload to sales representatives.
              </p>
            </div>

            {/* Result 2 */}
            <div className="premium-card" style={{ padding: "28px" }}>
              <div style={{ fontSize: "clamp(32px, 3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                Under 45 Seconds
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "6px" }}>
                Under 45 Seconds for New Lead Responses
              </h3>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                Faster responses to buyer enquiries
              </div>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                New enquiries from Property Finder, Qatar Living, WhatsApp, and website forms received an average response in under 45 seconds—connecting WWR with potential buyers while their interest was still active.
              </p>
            </div>

            {/* Result 3 */}
            <div className="premium-card" style={{ padding: "28px" }}>
              <div style={{ fontSize: "clamp(32px, 3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                18% Re-Engaged
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "6px" }}>
                18% of Dormant Leads Re-Engaged
              </h3>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                3,200 existing leads processed
              </div>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                The system processed 3,200 leads from WWR&apos;s existing database, returning 18% to active conversations and creating new opportunities without additional advertising spend for the reactivation campaign.
              </p>
            </div>

            {/* Result 4 */}
            <div className="premium-card" style={{ padding: "28px" }}>
              <div style={{ fontSize: "clamp(32px, 3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                6% to Site Visits
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "6px" }}>
                6% of Dormant Leads Progressed to Qualified Site Visits
              </h3>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                More opportunities from existing customer data
              </div>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Around 6% of dormant contacts progressed directly to active, qualified site visits—showing that WWR&apos;s older database still held strong business potential when supported by a structured follow-up process.
              </p>
            </div>

            {/* Result 5 */}
            <div className="md:col-span-2 premium-card" style={{ padding: "28px" }}>
              <div style={{ fontSize: "clamp(32px, 3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                +34%
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "6px" }}>
                34% More Qualified Site Visits Booked Monthly
              </h3>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-blue-mid)", marginBottom: "8px" }}>
                More serious buyers reaching the sales team
              </div>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                With faster responses, consistent follow-ups, and better lead qualification, monthly qualified site visits for high-margin properties increased by 34%—helping WWR move more prospects from an initial enquiry towards an actual property visit.
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

        {/* ── Why WWR Chose ScalePods ── */}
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
            Why World Wide Real Estate Chose ScalePods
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
            WWR evaluated standard chatbots and generic CRM integrations before choosing ScalePods to build an end-to-end sales operating engine:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="premium-card" style={{ padding: "28px" }}>
              <div style={{ color: "var(--color-blue-mid)", marginBottom: "16px" }}>
                <ShieldCheck style={{ width: "32px", height: "32px" }} />
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                1. Zoho CRM Connected to the Entire Sales Process
              </h3>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Instead of creating a separate database, the system integrates directly with WWR&apos;s existing Zoho CRM—syncing lead details, conversations, follow-up activity, and pipeline changes in both directions.
              </p>
            </div>

            <div className="premium-card" style={{ padding: "28px" }}>
              <div style={{ color: "var(--color-blue-mid)", marginBottom: "16px" }}>
                <Building style={{ width: "32px", height: "32px" }} />
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                2. WWR&apos;s Own Business Centre Inventory Gets Priority
              </h3>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                The system evaluates internal Business Centre spaces before considering external broking options—prioritising suitable high-margin inventory through clear commercial routing rules.
              </p>
            </div>

            <div className="premium-card" style={{ padding: "28px" }}>
              <div style={{ color: "var(--color-blue-mid)", marginBottom: "16px" }}>
                <UserCheck style={{ width: "32px", height: "32px" }} />
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                3. AI Handles Routine Work, People Handle Important Conversations
              </h3>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                The AI manages initial enquiries, routine follow-ups, and dormant lead reactivation, handing warm prospects with full conversation history to sales executives so buyers never repeat themselves. Explore{" "}
                <Link href="/solutions/real-estate-workflow-automation" style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}>
                  ScalePods&apos; AI Automation for Real Estate
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

        {/* ── FAQ Section ── */}
        <div style={{ marginBottom: "80px" }}>
          <h2
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "32px",
              letterSpacing: "-0.02em"
            }}
          >
            Frequently Asked Questions
          </h2>
          <BlogFaqAccordion faqData={activeFaqs} />
        </div>

        {/* ── Bottom CTA ── */}
        <div
          className="premium-card"
          style={{
            padding: "48px 32px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            position: "relative",
            overflow: "hidden"
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(22px, 2.5vw, 28px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              margin: 0
            }}
          >
            Ready to Build an Always-On AI Sales Engine for Your Agency?
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "var(--color-text-muted)",
              maxWidth: "600px",
              lineHeight: 1.6,
              margin: 0
            }}
          >
            Discover how ScalePods connects property portals, AI qualification, multi-channel follow-ups, dormant lead reactivation, and two-way Zoho CRM synchronization around how your agency operates.
          </p>
          <Link
            href="/contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "var(--color-blue-mid)",
              color: "#ffffff",
              padding: "14px 28px",
              borderRadius: "12px",
              fontSize: "14.5px",
              fontWeight: 600,
              textDecoration: "none",
              transition: "opacity 0.2s"
            }}
            className="hover:opacity-90"
          >
            Schedule an Automation Audit
            <ArrowUpRight style={{ width: "16px", height: "16px" }} />
          </Link>
        </div>
      </div>
    </>
  );
}

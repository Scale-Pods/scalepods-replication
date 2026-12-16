"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Workflow,
  UserCheck,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Clock,
  Sparkles,
  Bot,
  Building,
} from "lucide-react";
import AnimatedMetric from "@/components/ui/AnimatedMetric";
import BlogFaqAccordion from "@/components/ui/BlogFaqAccordion";

interface WWRCaseStudyProps {
  faqs?: Array<{ q: string; a: string }>;
}

const defaultFaqs = [
  {
    q: "1. What Is an AI Real Estate Sales Engine?",
    a: "An AI real estate sales engine is a system that helps property businesses manage enquiries and sales conversations. It can capture leads from property portals, social media, websites, and WhatsApp. It can also respond to prospects, qualify their requirements, send follow-ups, and pass interested buyers to sales executives. For WWR Qatar, the system also connected these activities with Zoho CRM.",
  },
  {
    q: "2. How Does the System Capture Leads from Property Finder and Qatar Living?",
    a: "The system collects enquiries from Property Finder, Qatar Living, Meta Ads, website forms, email, phone calls, and WhatsApp. It then organizes the lead information and creates a record in Zoho CRM within seconds. This reduces manual data entry and helps the sales team respond to new enquiries more quickly.",
  },
  {
    q: "3. How Does the AI Sales Persona Handle Different Communication Channels?",
    a: "The AI sales persona communicates through WhatsApp, voice calls, and email. It follows WWR's approved scripts and communication style while maintaining the conversation history for each prospect. This helps the system retain context when a prospect interacts through more than one channel.",
  },
  {
    q: "4. How Does the System Prioritise WWR's Business Centre Inventory?",
    a: "When a commercial enquiry comes in, the system checks WWR's internal Business Centre inventory first. If a suitable internal option is available, it is prioritised before external broking options are considered. This helps WWR give its own commercial spaces priority in the lead-routing process.",
  },
  {
    q: "5. How Does the 11-Touch Follow-Up Process Work?",
    a: "The system follows an 11-touch outreach plan over 30 days. It sends messages at planned intervals across the available communication channels and monitors prospect replies. If a prospect shows strong buying interest, the automated sequence stops. The lead is then handed over to a sales executive with the conversation history.",
  },
  {
    q: "6. What Happened When WWR Reactivated Its Dormant Leads?",
    a: "During the initial rollout, the system processed 3,200 dormant leads. Around 18% returned to active conversations, while 6% progressed to active, qualified site visits. This helped WWR identify new opportunities in its existing database.",
  },
  {
    q: "7. Does the AI System Replace WWR's Sales Executives?",
    a: "No. The system handles routine tasks such as lead capture, initial responses, follow-ups, and lead organization. When a prospect shows serious interest, the system passes the conversation to a sales executive with the relevant history. This allows the team to spend more time with qualified buyers and focus on important sales conversations.",
  },
];

export default function WWRCaseStudy({ faqs }: WWRCaseStudyProps) {
  const activeFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  const servicesList = [
    "Property broking.",
    "Property sales and leasing.",
    "Property management.",
    "Corporate maintenance.",
    "Property valuation.",
    "Serviced Business Centres.",
  ];

  const processSteps = [
    {
      step: "01",
      name: "Step 1: Capture the Lead",
      desc: "The system collects enquiries from property portals, Meta Ads, website forms, email, phone calls, and WhatsApp.",
    },
    {
      step: "02",
      name: "Step 2: Create the CRM Record",
      desc: "A contact and deal record is created in Zoho CRM within seconds. The sales team no longer needs to enter every new enquiry manually.",
    },
    {
      step: "03",
      name: "Step 3: Check Internal Inventory First",
      desc: "Commercial enquiries are checked against WWR's own Business Centre inventory before external broking options are considered.",
    },
    {
      step: "04",
      name: "Step 4: Start the Conversation",
      desc: "The AI sales persona contacts the prospect through WhatsApp, voice calls, or email. It follows WWR's approved scripts and communication style.",
    },
    {
      step: "05",
      name: "Step 5: Follow Up",
      desc: "The system runs an 11-touch follow-up sequence over 30 days. Messages are sent at planned intervals to maintain communication with prospects.",
    },
    {
      step: "06",
      name: "Step 6: Identify Buying Interest",
      desc: "The system checks incoming replies and identifies signs of serious interest. When a strong buying signal appears, the automated sequence stops.",
    },
    {
      step: "07",
      name: "Step 7: Hand Over to a Sales Executive",
      desc: "The interested prospect is assigned to a sales executive. The executive receives the conversation history and relevant lead information, helping them continue the conversation with context.",
    },
    {
      step: "08",
      name: "Step 8: Reactivate Old Leads",
      desc: "The system also works through WWR's existing database. Dormant leads receive segmented follow-up messages designed to bring them back into active conversations.",
    },
    {
      step: "09",
      name: "Step 9: Track and Report",
      desc: "Lead activity, conversations, follow-ups, and deal progress are updated in Zoho CRM. The executive dashboard gives leadership a live view of sales activity and performance.",
    },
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

      {/* ── Top Section: Title, Opening Intro, Stats, Results at a Glance ── */}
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
          How WWR Qatar Automated Its Sales Process With an Always-On AI Engine Connected to Zoho CRM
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
            Real estate enquiries can come from anywhere: property portals, social media campaigns, websites, phone calls, and WhatsApp. The challenge is not simply receiving these leads. It is responding quickly, keeping conversations organized, and following up before potential buyers lose interest.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            For World Wide Real Estate (WWR Qatar), managing enquiries across multiple channels was becoming increasingly difficult.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Sales representatives had to enter leads into Zoho CRM manually. Some WhatsApp conversations happened outside the company&apos;s central process. Calls went unanswered after business hours, and follow-ups were sometimes missed.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            The company also had a database of approx. 3,200–3,500 dormant leads that had not been contacted again. Meanwhile, enquiries for WWR&apos;s own Business Centre spaces were sometimes routed to external brokers before the company&apos;s inventory was considered.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            ScalePods built an <strong>Always-On AI Sales Engine connected to Zoho CRM</strong> to bring these activities into one connected workflow.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            The system captures enquiries from different channels, responds to prospects, manages follow-ups, identifies serious buyers, and keeps CRM records updated. It also checks WWR&apos;s own Business Centre inventory before considering external broking options.
          </p>
          <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)", textAlign: "justify", textJustify: "inter-word" }}>
            The result was a more connected sales process that could manage 140–160 daily outreach contacts, respond to new enquiries in under 45 seconds, and increase monthly qualified site visits by 34%.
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
                letterSpacing: "-0.02em",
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
                letterSpacing: "-0.02em",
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
                letterSpacing: "-0.02em",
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
        <div style={{ height: "1px", background: "var(--color-border)", marginTop: "32px", marginBottom: "40px" }} />

        {/* Results at a Glance Breakdown */}
        <div className="premium-card" style={{ padding: "28px", marginBottom: "48px" }}>
          <h2
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(20px, 2.4vw, 26px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "16px",
              letterSpacing: "-0.015em",
            }}
          >
            Results at a Glance
          </h2>
          <ul
            style={{
              margin: 0,
              paddingLeft: "22px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "10px 24px",
              fontSize: "14.5px",
              color: "var(--color-text-muted)",
              lineHeight: 1.6,
              listStyleType: "disc",
            }}
          >
            <li><strong style={{ color: "var(--color-text-bright)" }}>140–160 daily outreach contacts:</strong> Increased from fewer than 30 manual interactions per day.</li>
            <li><strong style={{ color: "var(--color-text-bright)" }}>Under 45 seconds:</strong> Average response time for new inbound enquiries.</li>
            <li><strong style={{ color: "var(--color-text-bright)" }}>3,200 dormant leads processed:</strong> Existing contacts brought back into the sales process.</li>
            <li><strong style={{ color: "var(--color-text-bright)" }}>18% re-engagement rate:</strong> Dormant leads returned to active conversations.</li>
            <li><strong style={{ color: "var(--color-text-bright)" }}>6% progressed to qualified site visits:</strong> Dormant contacts moved towards active property visits.</li>
            <li><strong style={{ color: "var(--color-text-bright)" }}>34% increase in qualified site visits:</strong> Monthly qualified site visits increased.</li>
          </ul>
        </div>
      </div>

      {/* ── Company Overview Card & Main Container ── */}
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
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <img
                src="/brands/wwr-real-estate-box.svg"
                alt="World Wide Real Estate (WWR Qatar)"
                style={{ width: "90%", height: "auto", objectFit: "contain" }}
              />
              <div
                className="wwr-overlay"
                style={{
                  position: "absolute",
                  bottom: "12px",
                  left: "12px",
                  borderRadius: "12px",
                  padding: "10px 14px",
                  backdropFilter: "blur(8px)",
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
                    color: "var(--color-blue-mid)",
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
                  textJustify: "inter-word",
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
            <div className="md:col-span-6">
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
                <a href="https://wwrqatar.com/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                  WWR Qatar
                </a>{" "}
                is a property services company based in Doha, Qatar. Established in 2016, it provides residential and commercial real estate services in the country—handling enquiries across property portals, social campaigns, website forms, email, calls, and WhatsApp.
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
                    Rizwan, WWR Qatar
                  </div>
                </div>
              </div>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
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
                <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                  Location
                </div>
                <div style={{ fontSize: "14px", fontWeight: 500, color: "var(--color-text-bright)" }}>
                  Doha, Qatar
                </div>
              </div>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>
                  Core Technology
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
              Services Covered
            </div>
            <div className="flex flex-wrap gap-2">
              {servicesList.map((service) => (
                <span
                  key={service}
                  style={{
                    fontSize: "12.5px",
                    fontWeight: 500,
                    color: "var(--color-text-bright)",
                    padding: "6px 14px",
                    borderRadius: "20px",
                    background: "rgba(var(--color-blue-mid-rgb), 0.06)",
                    border: "1px solid rgba(var(--color-blue-mid-rgb), 0.15)",
                  }}
                >
                  {service.replace(/\.$/, "")}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── About World Wide Real Estate (WWR Qatar) & Project details ── */}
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
                About World Wide Real Estate (WWR Qatar)
              </h2>
              <p style={{ fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                World Wide Real Estate is a property services company based in Doha, Qatar. Established in 2016, it provides residential and commercial real estate services in the country.
              </p>
              <p style={{ fontSize: "16px", fontWeight: 600, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                Its services include:
              </p>
              <ul style={{ margin: 0, paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "15.5px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                {servicesList.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
              <p style={{ fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                WWR receives enquiries through property portals, social media campaigns, website forms, email, phone calls, and WhatsApp.
              </p>
              <p style={{ fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Managing these channels manually made it harder to respond quickly, maintain complete conversation histories, and ensure that every prospect received the right follow-up.
              </p>
              <p style={{ fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                ScalePods worked with WWR to build one connected sales system. The objective was to capture every enquiry, manage conversations, follow up consistently, and route qualified opportunities to the right sales executive.
              </p>
            </div>

            <div className="lg:col-span-5 premium-card" style={{ padding: "28px" }}>
              <h3
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "var(--color-text-bright)",
                  marginBottom: "16px",
                  letterSpacing: "-0.015em",
                }}
              >
                Project details
              </h3>
              <div style={{ border: "1px solid var(--color-border)", borderRadius: "10px", overflow: "hidden" }}>
                {[
                  { detail: "Client", info: "Rizwan, WWR Qatar" },
                  { detail: "Company", info: "World Wide Real Estate" },
                  { detail: "Industry", info: "Real Estate" },
                  { detail: "Location", info: "Doha, Qatar" },
                  { detail: "Solution Partner", info: "ScalePods Automation" },
                  { detail: "Core Technology", info: "Zoho CRM, WhatsApp, AI Voice" },
                  { detail: "Project Scope", info: "Lead capture, outreach, follow-ups, lead qualification, and CRM automation" },
                ].map((row, idx, arr) => (
                  <div
                    key={row.detail}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1.35fr",
                      gap: "12px",
                      padding: "11px 14px",
                      borderBottom: idx < arr.length - 1 ? "1px solid var(--color-border)" : "none",
                      background: idx % 2 === 0 ? "var(--color-bg-card-alt)" : "transparent",
                      fontSize: "13.5px",
                    }}
                  >
                    <span style={{ fontWeight: 700, color: "var(--color-text-bright)" }}>{row.detail}</span>
                    <span style={{ color: "var(--color-text-muted)" }}>{row.info}</span>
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
            The Challenges: Five Problems Slowing Down WWR&apos;s Sales Team
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "36px" }}>
            <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
              WWR received enquiries from several sources, but the process of managing those leads remained heavily manual.
            </p>
            <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
              This created five major operational challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Challenge 1 */}
            <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ width: "100%", height: "220px", borderRadius: "16px", overflow: "hidden" }}>
                <img
                  src="/images/case-studies/wwr/challenge-multiple-lead-sources-zoho-delays.webp"
                  alt="Diagram showing multiple lead sources causing delays and entry errors in Zoho CRM."
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                  CHALLENGE 01
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  1. Leads Came from Different Sources and Had to Be Entered Manually
                </h3>
                <p style={{ fontSize: "13.5px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                  WWR received enquiries through:
                </p>
                <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "13px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li>Property Finder.</li>
                  <li>Qatar Living.</li>
                  <li>Meta Ads.</li>
                  <li>Website forms.</li>
                  <li>Email.</li>
                  <li>Phone calls.</li>
                  <li>WhatsApp.</li>
                </ul>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Sales representatives had to collect lead information and enter it into Zoho CRM manually.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This took time and increased the possibility of data-entry errors. It also meant that new enquiries were not always visible to the sales team immediately.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  As the number of incoming leads increased, manual data entry became a bottleneck.
                </p>
              </div>
            </div>

            {/* Challenge 2 */}
            <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ width: "100%", height: "220px", borderRadius: "16px", overflow: "hidden" }}>
                <img
                  src="/images/case-studies/wwr/challenge-portal-enquiries-third-party-chats.webp"
                  alt="Illustration of property portal inquiries leaking directly into third-party WhatsApp chats."
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                  CHALLENGE 02
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  2. Some Enquiries Were Handled Through Personal WhatsApp Chats
                </h3>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Some property portal enquiries moved directly into external WhatsApp conversations instead of remaining within WWR&apos;s central sales process.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This created gaps in visibility.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  The company could not always see the complete conversation history or easily track whether a prospect had received a response or follow-up.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Important customer information was spread across different chats, making it harder for the team to manage conversations consistently.
                </p>
              </div>
            </div>

            {/* Challenge 3 */}
            <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ width: "100%", height: "220px", borderRadius: "16px", overflow: "hidden" }}>
                <img
                  src="/images/case-studies/wwr/challenge-missed-follow-ups.webp"
                  alt="Graphic illustrating sales representatives overwhelmed by follow-up volume and dormant leads."
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                  CHALLENGE 03
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  3. Follow-Ups Were Missed, and Thousands of Old Leads Remained Untouched
                </h3>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Sales representatives could manage only around 5–10 manual calls per day.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  With a steady flow of new enquiries, it became difficult to follow up with every prospect while also handling existing conversations.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  At the same time, WWR had approximately 3,200–3,500 older leads that had not been contacted again.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  These contacts were already in the company&apos;s database, but there was no organized process to re-engage them.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This left potential business opportunities unused.
                </p>
              </div>
            </div>

            {/* Challenge 4 */}
            <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ width: "100%", height: "220px", borderRadius: "16px", overflow: "hidden" }}>
                <img
                  src="/images/case-studies/wwr/challenge-missed-calls-opportunities.webp"
                  alt="Visual of unanswered after-hours inbound property calls and lost opportunities."
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                  CHALLENGE 04
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  4. Calls Outside Business Hours Went Unanswered
                </h3>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Property buyers do not always contact agencies during working hours.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Some enquiries arrived late at night or during busy periods when sales representatives were already occupied.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Without an always-on response process, these calls and enquiries could go unanswered.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Interested buyers might then approach another real estate agency in Doha.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  WWR needed a way to respond even when its sales team was unavailable.
                </p>
              </div>
            </div>

            {/* Challenge 5 */}
            <div className="premium-card md:col-span-2" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5" style={{ width: "100%", height: "240px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/wwr/challenge-prioritise-wwr-inventory.webp"
                    alt="Comparison diagram showing high-margin Business Centre inventory overlooked without priority routing."
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="md:col-span-7 internal-panel" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                    CHALLENGE 05
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    5. WWR&apos;s Own Business Centre Inventory Was Not Getting Priority
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    WWR offers several services, including property broking, property management, and Business Centre spaces.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    However, the existing lead-routing process did not always prioritise the company&apos;s own Business Centre inventory.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Some suitable commercial enquiries were passed to external brokers before WWR&apos;s internal spaces were considered.
                  </p>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    The company needed a clear routing rule: check its own inventory first, then consider external options where necessary.
                  </p>
                </div>
              </div>
            </div>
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
              letterSpacing: "-0.02em",
            }}
          >
            The Solution: An Always-On AI Sales Engine Connected to Zoho CRM
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "36px" }}>
            <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
              ScalePods built a central AI Sales Engine—combining{" "}
              <Link href="/solutions/sales-workflow-automation" style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}>
                AI sales software
              </Link>{" "}
              and a{" "}
              <Link href="/solutions/real-estate-workflow-automation" style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline" }}>
                real estate automation engine
              </Link>
              —to manage WWR&apos;s incoming enquiries, conversations, and follow-ups.
            </p>
            <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
              The system connects lead sources, AI-powered communication, automated outreach, and sales team handovers.
            </p>
            <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
              Zoho CRM remains the central system for customer records, conversations, and pipeline updates. The AI engine works across the connected channels and workflows that feed into it.
            </p>
            <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
              The solution has six main components.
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
              src="/images/case-studies/wwr/ai-sales-engine-integrated-zoho.webp"
              alt="Conceptual workflow showing WWR AI sales engine integrated with Zoho CRM, coordinating leads across WhatsApp, voice calls, and email"
              style={{ width: "100%", height: "auto", borderRadius: "14px", display: "block" }}
            />
          </div>

          {/* Pillar 1 */}
          <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <Layers style={{ width: "32px", height: "32px" }} />
                </div>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                  PILLAR 01
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                  Pillar 1: Bring All Lead Sources into One System
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  The first step was to bring enquiries from different channels into one connected process.
                </p>
                <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                  The system captures leads from:
                </p>
                <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li>Property Finder.</li>
                  <li>Qatar Living.</li>
                  <li>Meta Ads.</li>
                  <li>Website forms.</li>
                  <li>Direct emails.</li>
                  <li>Phone calls.</li>
                  <li>WhatsApp.</li>
                </ul>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Each new lead is organized and added to Zoho CRM within seconds.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This removes the need for sales representatives to download enquiry details and enter them manually.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  It also gives the team a more complete view of incoming leads, regardless of where the enquiry originated.
                </p>
                <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                  What this improved
                </p>
                <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li>Less manual data entry.</li>
                  <li>Faster lead capture.</li>
                  <li>Fewer opportunities for data-entry errors.</li>
                  <li>Better visibility across enquiry sources.</li>
                  <li>A more organized starting point for every sales conversation.</li>
                </ul>
              </div>
              <div className="md:col-span-6" style={{ borderRadius: "14px", overflow: "hidden" }}>
                <img
                  src="/images/case-studies/wwr/solution-all-lead-sources-one-system.webp"
                  alt="Unified ingestion capturing leads from property portals, Meta ads, and WhatsApp into Zoho CRM."
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6 order-2 md:order-1" style={{ borderRadius: "14px", overflow: "hidden" }}>
                <img
                  src="/images/case-studies/wwr/solution-one-ai-persona.webp"
                  alt="Single AI sales representative persona engaging across WhatsApp, voice, and email with persistent memory."
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
              <div className="md:col-span-6 order-1 md:order-2" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <Bot style={{ width: "32px", height: "32px" }} />
                </div>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                  PILLAR 02
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                  Pillar 2: One AI Sales Persona Across WhatsApp, Voice, and Email
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  WWR needed consistent communication across its main sales channels.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  ScalePods configured one AI sales persona to communicate with prospects through WhatsApp, voice calls, and email.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  The AI follows WWR&apos;s approved scripts and communication style. It also maintains conversation history for each prospect.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This helps the system understand what has already been discussed, even when communication moves between channels.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  For example, if a prospect first contacts WWR through WhatsApp and later receives an email follow-up, the system can use the earlier conversation as context.
                </p>
                <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                  What this improved
                </p>
                <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li>More consistent communication.</li>
                  <li>Faster initial responses.</li>
                  <li>Better conversation tracking.</li>
                  <li>Less repetition for prospects.</li>
                  <li>More organized follow-ups across channels.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <Building style={{ width: "32px", height: "32px" }} />
                </div>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                  PILLAR 03
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                  Pillar 3: Give WWR&apos;s Business Centre Inventory First Priority
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Not every commercial enquiry needs to go to an external broker.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  When the system receives a commercial requirement, it checks WWR&apos;s own Business Centre inventory first.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  It compares the prospect&apos;s needs with the company&apos;s available internal options.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Only after checking the internal inventory does the workflow consider external broking options.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This creates a clearer process for handling commercial enquiries and helps WWR prioritise its own suitable spaces.
                </p>
                <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                  What this improved
                </p>
                <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li>Internal Business Centre inventory gets priority.</li>
                  <li>Suitable commercial enquiries are handled through a defined process.</li>
                  <li>Fewer suitable opportunities are passed to external brokers prematurely.</li>
                  <li>Commercial lead routing follows clear rules.</li>
                </ul>
              </div>
              <div className="md:col-span-6" style={{ borderRadius: "14px", overflow: "hidden" }}>
                <img
                  src="/images/case-studies/wwr/solution-business-centre-priority.webp"
                  alt="Intelligent commercial routing logic prioritizing internal Business Centre inventory over external broking."
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6 order-2 md:order-1" style={{ borderRadius: "14px", overflow: "hidden" }}>
                <img
                  src="/images/case-studies/wwr/solution-11-touch-follow-up-30-days.webp"
                  alt="Timeline diagram of an 11-touch, 30-day automated outreach cadence with instant human escalation."
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
              <div className="md:col-span-6 order-1 md:order-2" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <Clock style={{ width: "32px", height: "32px" }} />
                </div>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                  PILLAR 04
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                  Pillar 4: Follow Up Automatically Over 30 Days
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Many prospects do not respond to the first message. Others need more information before they are ready to book a viewing or speak with a sales executive.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  ScalePods introduced an <strong>11-touch follow-up sequence over 30 days</strong>.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  The system sends planned messages across the available communication channels and monitors incoming replies and buying signals.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  When a prospect shows strong interest, the automated follow-up sequence stops. The conversation is then passed to a sales executive along with its history.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This allows the team to focus on interested prospects instead of manually tracking every follow-up date.
                </p>
                <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                  What this improved
                </p>
                <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li>Regular follow-ups without manual reminders.</li>
                  <li>Better tracking of prospect responses.</li>
                  <li>Fewer missed follow-up opportunities.</li>
                  <li>Faster handover of interested buyers.</li>
                  <li>Less repetitive work for sales representatives.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Pillar 5 */}
          <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <Sparkles style={{ width: "32px", height: "32px" }} />
                </div>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                  PILLAR 05
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                  Pillar 5: Bring 3,200 Dormant Leads Back into the Sales Process
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  WWR already had thousands of older leads in its database.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Rather than leaving those contacts untouched, ScalePods created a structured process to reach them again.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  The system divided the dormant leads into groups and prepared personalised follow-up messages for each segment.
                </p>
                <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                  During the initial rollout:
                </p>
                <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li><strong style={{ color: "var(--color-text-bright)" }}>3,200 dormant leads</strong> were processed.</li>
                  <li><strong style={{ color: "var(--color-text-bright)" }}>18%</strong> returned to active conversations.</li>
                  <li><strong style={{ color: "var(--color-text-bright)" }}>6%</strong> progressed to active, qualified site visits.</li>
                </ul>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This gave WWR a way to generate new opportunities from its existing database without additional advertising spend for those reactivation contacts.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  The process also helped the team make better use of customer information it had already collected.
                </p>
              </div>
              <div className="md:col-span-6" style={{ borderRadius: "14px", overflow: "hidden" }}>
                <img
                  src="/images/case-studies/wwr/solution-thousands-leads-re-engaged.webp"
                  alt="Database reactivation workflow showing 3,200 dormant leads segmented and re-engaged."
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>
          </div>

          {/* Pillar 6 */}
          <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6 order-2 md:order-1" style={{ borderRadius: "14px", overflow: "hidden" }}>
                <img
                  src="/images/case-studies/wwr/solution-zoho-one-source-truth.webp"
                  alt="Centralized Zoho CRM dashboard displaying real-time lead progression and sales conversions."
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
              <div className="md:col-span-6 order-1 md:order-2" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <Workflow style={{ width: "32px", height: "32px" }} />
                </div>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                  PILLAR 06
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                  Pillar 6: Connect All Activities with Zoho CRM and a Live Dashboard
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  All lead records, conversations, follow-ups, and pipeline updates sync with Zoho CRM in both directions.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This gives WWR one connected view of its sales activity.
                </p>
                <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                  The executive dashboard helps leadership monitor:
                </p>
                <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li>Incoming lead volume.</li>
                  <li>Daily outreach activity.</li>
                  <li>Conversation volume.</li>
                  <li>Follow-up progress.</li>
                  <li>Qualified opportunities.</li>
                  <li>Deal movement.</li>
                </ul>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  When a lead is handed over, sales executives can also access the conversation history and relevant customer information.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This makes it easier to understand what a prospect needs before starting the next conversation.
                </p>
              </div>
            </div>
          </div>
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
              letterSpacing: "-0.02em",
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
              textJustify: "inter-word",
            }}
          >
            The Always-On AI Sales Engine follows nine steps, from the moment a lead enters WWR&apos;s pipeline to the point where a qualified opportunity reaches the sales team.
          </p>

          {/* Light / Dark Mode Workflow Preview */}
          <div
            className="premium-card"
            style={{
              width: "100%",
              padding: "24px",
              overflow: "hidden",
              marginBottom: "40px",
            }}
          >
            <img
              src="/images/case-studies/wwr/process-flow-wwr-sales-engine.webp"
              alt="WWR Qatar AI sales engine end-to-end process workflow diagram on a light background"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "16px",
                display: "block",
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
                display: "block",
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
                  gap: "8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--color-blue-mid)", letterSpacing: "0.05em" }}>
                    STEP {item.step}
                  </span>
                  <CheckCircle2 style={{ width: "16px", height: "16px", color: "var(--color-blue-mid)" }} />
                </div>
                <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                  {item.name}
                </h3>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  {item.desc}
                </p>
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
              letterSpacing: "-0.02em",
            }}
          >
            The Results: Measurable Impact on WWR&apos;s Sales Operations
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "36px" }}>
            <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
              The new sales engine helped WWR manage more conversations without relying on manual data entry and follow-ups at every stage.
            </p>
            <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
              The main improvements were seen in outreach capacity, response speed, dormant lead reactivation, and qualified site visits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Result 1 */}
            <div className="premium-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "clamp(32px, 3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                140–160
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                140–160 Daily Outreach Contacts
              </h3>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-blue-mid)" }}>
                More conversations with less manual work
              </div>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                Before automation, the team managed fewer than 30 manual interactions per day.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                The new system increased daily outreach capacity to 140–160 contacts across WhatsApp, email, and voice.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                This allowed WWR to manage more sales conversations without placing the same additional workload on its sales representatives.
              </p>
            </div>

            {/* Result 2 */}
            <div className="premium-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "clamp(32px, 3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                Under 45 Seconds
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                Under 45 Seconds for New Lead Responses
              </h3>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-blue-mid)" }}>
                Faster responses to buyer enquiries
              </div>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                New enquiries from Property Finder, Qatar Living, WhatsApp, and website forms received an average response in under 45 seconds.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                This helped WWR connect with potential buyers while their interest was still active.
              </p>
            </div>

            {/* Result 3 */}
            <div className="premium-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "clamp(32px, 3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                18% Re-Engaged
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                18% of Dormant Leads Re-Engaged
              </h3>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-blue-mid)" }}>
                3,200 existing leads processed
              </div>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                The system processed 3,200 leads from WWR&apos;s existing database.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                Of these, 18% returned to active conversations.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                This created new opportunities from contacts the company already had, without additional advertising spend for the reactivation campaign.
              </p>
            </div>

            {/* Result 4 */}
            <div className="premium-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "clamp(32px, 3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                6% to Site Visits
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                6% of Dormant Leads Progressed to Qualified Site Visits
              </h3>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-blue-mid)" }}>
                More opportunities from existing customer data
              </div>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                Around 6% of the dormant contacts progressed to active, qualified site visits.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                This showed that WWR&apos;s older database still held business potential when supported by a structured follow-up process.
              </p>
            </div>

            {/* Result 5 */}
            <div className="md:col-span-2 premium-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "clamp(32px, 3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)" }}>
                +34%
              </div>
              <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                34% More Qualified Site Visits Booked Monthly
              </h3>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-blue-mid)" }}>
                More serious buyers reaching the sales team
              </div>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                With faster responses, regular follow-ups, and better lead qualification, monthly qualified site visits for high-margin properties increased by 34%.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                This helped WWR move more prospects from an initial enquiry towards an actual property visit.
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
              letterSpacing: "-0.02em",
            }}
          >
            Why World Wide Real Estate Chose ScalePods
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "36px" }}>
            <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
              WWR considered standard chatbots and basic CRM integrations before choosing ScalePods.
            </p>
            <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
              The company needed more than an automatic reply tool. It needed a connected sales process that could manage enquiries, conversations, follow-ups, and handovers.
            </p>
            <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
              Three elements made the difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" style={{ marginBottom: "28px" }}>
            <div className="premium-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ color: "var(--color-blue-mid)", marginBottom: "4px" }}>
                <ShieldCheck style={{ width: "32px", height: "32px" }} />
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                1. Zoho CRM Connected to the Entire Sales Process
              </h3>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                The system connects directly with WWR&apos;s existing Zoho CRM setup.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                Lead details, conversations, follow-up activity, and pipeline changes sync in both directions.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                This keeps the CRM connected to the actual sales process instead of creating another separate database.
              </p>
            </div>

            <div className="premium-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ color: "var(--color-blue-mid)", marginBottom: "4px" }}>
                <Building style={{ width: "32px", height: "32px" }} />
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                2. WWR&apos;s Own Business Centre Inventory Gets Priority
              </h3>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                The system checks internal Business Centre spaces before considering external broking options.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                This helps WWR prioritise suitable internal inventory and manage commercial opportunities through a clear routing process.
              </p>
            </div>

            <div className="premium-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ color: "var(--color-blue-mid)", marginBottom: "4px" }}>
                <UserCheck style={{ width: "32px", height: "32px" }} />
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                3. AI Handles Routine Work, People Handle Important Conversations
              </h3>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                The AI manages initial enquiries, routine follow-ups, and dormant lead reactivation.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                When a prospect shows serious interest, the system passes the conversation to a designated sales executive.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                The executive receives the complete conversation history, so the prospect does not need to repeat information already shared.
              </p>
              <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                This keeps the sales team involved where human judgment, negotiation, and relationship-building matter most.
              </p>
            </div>
          </div>

          <p style={{ fontSize: "15.5px", color: "var(--color-text-muted)", lineHeight: 1.65, margin: 0 }}>
            For businesses with similar requirements, <strong>ScalePods&apos; AI Automation for Real Estate</strong> brings together lead capture, multi-channel outreach, lead qualification, and property viewing workflows.
          </p>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

        {/* ── Bottom CTA ── */}
        <div
          className="premium-card"
          style={{
            padding: "48px 32px",
            marginBottom: "80px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "18px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(22px, 2.5vw, 28px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              margin: 0,
            }}
          >
            Ready to Build an Always-On AI Sales Engine for Your Agency?
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "15px", color: "var(--color-text-muted)", maxWidth: "680px", lineHeight: 1.65 }}>
            <p style={{ margin: 0 }}>
              Real estate teams receive enquiries from property portals, social media, websites, phone calls, and WhatsApp.
            </p>
            <p style={{ margin: 0 }}>
              Managing every lead manually can slow down responses, create gaps in follow-ups, and leave valuable opportunities untouched.
            </p>
            <p style={{ margin: 0 }}>
              ScalePods builds connected AI sales systems that capture enquiries, qualify prospects, manage follow-ups, and keep CRM records updated.
            </p>
            <p style={{ margin: 0 }}>
              Whether you want to respond faster, reactivate old leads, or improve your sales team&apos;s daily workflow, we can help design a system around the way your agency operates.
            </p>
            <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
              Schedule an Automation Audit to explore how an always-on AI sales workflow could support your real estate business.
            </p>
          </div>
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
              transition: "opacity 0.2s",
            }}
            className="hover:opacity-90"
          >
            Schedule an Automation Audit
            <ArrowUpRight style={{ width: "16px", height: "16px" }} />
          </Link>
        </div>

        {/* ── FAQ Section ── */}
        <div style={{ marginBottom: "64px" }}>
          <h2
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "32px",
              letterSpacing: "-0.02em",
            }}
          >
            Frequently Asked Questions
          </h2>
          <BlogFaqAccordion faqData={activeFaqs} />
        </div>
      </div>
    </>
  );
}

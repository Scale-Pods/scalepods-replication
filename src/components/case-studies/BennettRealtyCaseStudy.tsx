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
  Info,
  Clock,
  Sparkles,
  Bot,
} from "lucide-react";
import AnimatedMetric from "@/components/ui/AnimatedMetric";
import BlogFaqAccordion from "@/components/ui/BlogFaqAccordion";

interface BennettRealtyProps {
  faqs?: Array<{ q: string; a: string }>;
}

const defaultFaqs = [
  {
    q: "1. What is Bennett Realty Growth OS?",
    a: "ScalePods built a custom automation system for Gregory Bennett. It links client query capture and checks, meeting bookings, property deal management and AI-based agent support.",
  },
  {
    q: "2. How does the system manage queries outside office hours?",
    a: "The system collects client queries from websites, Facebook, Instagram and SMS. It can then send chat and text replies on its own. This lets Bennett Realty speak with clients outside office hours, even when no agents are free.",
  },
  {
    q: "3. Does Bennett Realty Growth OS replace real estate agents?",
    a: "No. The system helps agents by cutting down their admin work. Agents still manage client links, property deals and key business choices.",
  },
  {
    q: "4. How does automated property deal management reduce missed deadlines?",
    a: "The system tracks key tasks in a property deal. These include inspections, appraisals and document signing dates. It sends alerts to keep the right people up to date. It can also flag issues that need action.",
  },
  {
    q: "5. What is the AI-based agent coach?",
    a: "It is an AI tool that helps agents find details about real estate work, contracts and rules. Agents can get answers to common questions without always asking senior staff.",
  },
  {
    q: "6. How does the system improve agent hiring?",
    a: "The system can check candidates, send forms and book interviews. This helps speed up hiring and onboarding while cutting admin work.",
  },
];

const listStyle: React.CSSProperties = {
  margin: 0,
  paddingLeft: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  color: "var(--color-text-muted)",
  fontSize: "15px",
  lineHeight: 1.6,
};

const cardListStyle: React.CSSProperties = {
  margin: 0,
  paddingLeft: "18px",
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  color: "var(--color-text-muted)",
  fontSize: "13px",
  lineHeight: 1.55,
};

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

      {/* ── Top Section: Title, Intro, Stats (Full Width) ── */}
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
          How Bennett Realty Expanded While Reducing Administration
        </h1>

        {/* Opening Intro Paragraphs */}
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
            As real estate brokerages grow, they often face more client queries, property deals, and agent support tasks. They must also handle daily admin work.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Bennett Realty faced these issues as the company grew. It became harder to manage client queries, property deals, and agent support.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            The time spent on admin also took agents away from client work and business growth.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            <Link href="/" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
              ScalePods
            </Link>{" "}
            helped create <strong>Bennett Realty Growth OS</strong>. This system links client queries, property deals, and agent support in one platform. It uses real estate workflow automation to bring key tasks together.
          </p>
          <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)", textAlign: "justify", textJustify: "inter-word" }}>
            This helped Bennett Realty reply to clients faster and cut admin work. It also made daily business tasks easier to manage.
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
            <div style={{ fontSize: "clamp(30px, 3.3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              Under 2 minutes
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "160px" }}>
              Faster response time
            </div>
          </div>

          {/* Metric 2 */}
          <div className="w-[48%] md:w-auto flex flex-col items-end md:items-center text-right md:text-center">
            <div style={{ fontSize: "clamp(30px, 3.3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              +<AnimatedMetric value={35} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "180px" }}>
              Increase in bookings
            </div>
          </div>

          {/* Metric 3 */}
          <div className="w-[48%] md:w-auto flex flex-col items-start md:items-center text-left md:text-center">
            <div style={{ fontSize: "clamp(30px, 3.3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              <AnimatedMetric value={8} suffix="–10 Hours" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "170px" }}>
              Saved per property transaction
            </div>
          </div>

          {/* Metric 4 */}
          <div className="w-[48%] md:w-auto flex flex-col items-end text-right">
            <div style={{ fontSize: "clamp(30px, 3.3vw, 40px)", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", letterSpacing: "-0.02em" }}>
              ~<AnimatedMetric value={90} suffix="%" />
            </div>
            <div style={{ fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.4, maxWidth: "170px" }}>
              Fewer missed transaction deadlines
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)", marginTop: "32px", marginBottom: "48px" }} />
      </div>

      {/* ── Testimonial & Company Metadata Card ── */}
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
                aspectRatio: "1.15",
                borderRadius: "16px",
                overflow: "hidden",
                background: "#ffffff",
              }}
            >
              <img
                src="/reviews/gregory-bennett.webp"
                alt="Gregory Bennett - Founder & Principal Broker, Bennett Realty Solutions"
                style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "center" }}
              />
              <div
                className="bennett-overlay"
                style={{
                  position: "absolute",
                  bottom: "12px",
                  left: "12px",
                  right: "auto",
                  maxWidth: "calc(100% - 24px)",
                  borderRadius: "12px",
                  padding: "12px 16px",
                  backdropFilter: "blur(8px)",
                }}
              >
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
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#ffffff",
                    padding: "8px 16px",
                    borderRadius: "10px",
                    border: "1px solid rgba(0, 0, 0, 0.08)",
                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
                  }}
                >
                  <img
                    src="/brands/bennett-realty.png"
                    alt="Bennett Realty Solutions Logo"
                    style={{
                      height: "24px",
                      width: "auto",
                      objectFit: "contain",
                    }}
                  />
                </div>
                <div style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)" }}>
                  Bennett Realty Solutions
                </div>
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
                “Growing a brokerage usually means hiring more coordinators just to keep up with follow-ups and paperwork. ScalePods gave us an entire growth operating system that connects our leads, transaction deadlines, and agent support. Tasks that used to slip through the cracks now happen automatically in minutes.”
              </blockquote>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)" }} />

          {/* Company Info Footer */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-6">
              <h2
                className="sp-preserve-font"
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
              </h2>
              <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Bennett Realty Solutions is a full-service real estate firm working across Maryland, Washington, D.C., and Virginia, led by Gregory Bennett.
              </p>
            </div>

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
                  Greenbelt, Maryland, USA
                </div>
              </div>
            </div>

            <div className="md:col-span-3">
              <h2
                className="sp-preserve-font"
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "var(--color-text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  marginBottom: "12px",
                }}
              >
                Key Focus Areas
              </h2>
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
                    transition: "all 0.2s ease",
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

          {/* ── About Bennett Realty Solutions Section ── */}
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
              About Bennett Realty Solutions
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65 }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Bennett Realty Solutions is a full-service real estate firm. It works across Maryland, Washington, D.C., and Virginia. The company is led by Gregory Bennett. As the business grew, it began to receive more client queries and handle more property deals.
              </p>
              <p style={{ margin: "4px 0 0 0", color: "var(--color-text-bright)", fontWeight: 500 }}>
                The team had to manage many tasks at the same time, such as:
              </p>
              <ul style={listStyle}>
                <li>Client queries from buyers and sellers.</li>
                <li>Client queries and meeting bookings.</li>
                <li>Property deal dates and deadlines.</li>
                <li>Client updates and document sharing.</li>
                <li>Hiring new agents.</li>
                <li>Ongoing support for agents.</li>
              </ul>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Managing all these tasks added to the team&apos;s admin work. Bennett Realty wanted to grow without adding more admin work. It worked with ScalePods to build one system that could link these tasks.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Challenge Section ── */}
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
              Challenge – Admin work was slowing business growth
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
              As Bennett Realty received more client queries and handled more property deals, it faced several business issues.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1 */}
              <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "100%", height: "180px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/bennett-realty/challenge-leads-waiting-response.jpg"
                    alt="Leads Were Waiting Long for a Response"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    1. Slow Query Resolution
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Real estate firms can get client queries at any time of the day. Many clients do not contact firms only during office hours. Agents may also be busy with property viewings or client meetings. This means they cannot always reply at once.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    By the time an agent responds, the client may have already contacted another real estate firm. It was also hard to make sure that all clients received clear and similar answers.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-bright)", fontWeight: 600, lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    A good real estate lead generation system must do more than bring in new leads. It must also help teams reply fast and follow up with each lead.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    2. Agents Spend Too Much Time on Admin
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                    Agents need to speak with clients, arrange property viewings, and close deals. But they also spend time on admin tasks, such as:
                  </p>
                  <ul style={cardListStyle}>
                    <li>Adding client details.</li>
                    <li>Updating client records in a CRM.</li>
                    <li>Sending reminders.</li>
                    <li>Tracking client queries.</li>
                    <li>Following up on client queries.</li>
                    <li>Handling other daily admin tasks.</li>
                  </ul>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    This left agents with less time to focus on clients and grow the business. CRM for real estate teams can help reduce these tasks. Automated systems can also support real estate lead management and follow-up. This gives agents more time to build client links and move deals forward.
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

              {/* Card 3 */}
              <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "100%", height: "180px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/bennett-realty/challenge-transaction-mistakes.jpg"
                    alt="Managing Transactions Had Many Mistakes"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    3. Property Deal Management Was Hard
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Property deals involve many key steps. These can include property checks, appraisals, loan approval, and document signing. Good communication is key at every stage. When teams manage these tasks by hand, it can be hard to share all the right details on time. Late or missing updates can also slow down a property deal.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-bright)", fontWeight: 600, lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Bennett Realty needed a better way to manage these tasks. Real estate workflow automation can link updates, documents, and key dates. This helps teams keep track of each stage of a property deal.
                  </p>
                </div>
              </div>

              {/* Card 4 */}
              <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    4. Hiring and Agent Support Added More Admin
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    As Bennett Realty grew, it needed to hire and support more agents. The company handled lead checks, candidate reviews, and interview bookings by hand. This made the hiring process take around 3 weeks.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Current agents also needed help with contracts, work rules, and legal matters. Many of these queries had to go to senior staff, leaving them with less time for agent training and business growth. AI for real estate agents can help answer common questions and support daily tasks. This can reduce the load on senior staff.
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

          {/* ── Solution Section ── */}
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
              Solution – Bennett Realty Growth OS
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "40px" }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                ScalePods built Bennett Realty Growth OS to link key parts of the business. The system brings together client queries, bookings, property deals, agent hiring, and agent support. Instead of managing each task on its own, Bennett Realty can now use linked business processes. The system covers four main areas.
              </p>
              <p style={{ margin: 0, fontWeight: 600, color: "var(--color-text-bright)", textAlign: "justify", textJustify: "inter-word" }}>
                This is an example of automation in real estate. It uses connected tools to manage leads, bookings, property deals, and agent support. It also shows how real estate AI can help with routine tasks and client replies.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Solution Card 1 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <Workflow style={{ width: "28px", height: "28px" }} />
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  1. Integrated Business Functions
                </h3>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  Bennett Realty Growth OS brings together several key tasks:
                </p>
                <ul style={cardListStyle}>
                  <li>Client query capture and management.</li>
                  <li>Client query checks.</li>
                  <li>Meeting and viewing bookings.</li>
                  <li>Property deal management.</li>
                  <li>Agent hiring.</li>
                  <li>Agent support.</li>
                </ul>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Each task follows a set process. This helps teams share details and track daily work with more ease. The system also supports real estate CRM lead management. It links key tasks in one place, so teams do not have to switch between separate tools.
                </p>
              </div>

              {/* Solution Card 2 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <Clock style={{ width: "28px", height: "28px" }} />
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  2. Faster Query Resolution
                </h3>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  The system collects client queries from many sources. These include websites, Facebook, Instagram, and SMS. It can then send chat and text replies on its own. This allows Bennett Realty to speak with clients outside office hours.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  The system can also ask questions to find out if a client wants to buy or sell a property. Clients who meet the set needs can then use an online calendar to book a meeting. These tools support{" "}
                  <Link href="/solutions/sales-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    real estate lead generation
                  </Link>
                  , lead checks, and real estate lead nurturing by keeping in touch with buyers and sellers, while AI for real estate leads helps teams reply faster and more often.
                </p>
              </div>

              {/* Solution Card 3 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <ShieldCheck style={{ width: "28px", height: "28px" }} />
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  3. Automated Property Deal Management
                </h3>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Property deals often involve many people and key dates. The system helps buyers, sellers, lenders, and title agents stay in touch, and tracks key parts of a property deal, such as:
                </p>
                <ul style={cardListStyle}>
                  <li>Property inspection dates.</li>
                  <li>Appraisal needs.</li>
                  <li>Loan approval.</li>
                  <li>Document signing.</li>
                  <li>Closing tasks.</li>
                </ul>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  The system sends alerts to keep everyone up to date and flags issues that need action so staff do not have to keep checking for updates by hand. Real estate workflow automation software can help teams track deal stages, key dates, and follow-up tasks.
                </p>
              </div>

              {/* Solution Card 4 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ color: "var(--color-blue-mid)" }}>
                  <Bot style={{ width: "28px", height: "28px" }} />
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  4. 24/7 AI-Based Agent Support
                </h3>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  ScalePods also sets up an AI-based agent coach (a{" "}
                  <Link href="/resources/blog/ai-employees-digital-workforce-guide" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    24/7 AI agent procedural &amp; compliance assistant
                  </Link>
                  ). Agents can use it to find details about real estate work, contracts, and rules without always having to ask senior staff.
                </p>
                <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This gives senior team members more time for agent training and business growth. AI for real estate agents can help teams find answers to common questions. It also makes key work details easier to access.
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── 9-Stage Process Section ── */}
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
              9-Stage Process – From Lead Generation to Deal Completion
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.65,
                marginBottom: "32px",
                maxWidth: "100%",
                textAlign: "justify",
                textJustify: "inter-word",
              }}
            >
              Bennett Realty Growth OS links nine key parts of the business. Each stage helps manage a different task:
            </p>

            {/* 9 Workflow Step Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {[
                {
                  step: "01",
                  title: "STEP 01 – Generate",
                  desc: "The system collects client queries from websites, landing pages, Meta ads, and SMS. These channels form part of a real estate lead generation system that brings leads together in one place.",
                },
                {
                  step: "02",
                  title: "STEP 02 – Resolve",
                  desc: "The system uses chat and text tools to reply to client queries—ideally within 2 minutes, helping the team reach clients while they are still keen to learn more.",
                },
                {
                  step: "03",
                  title: "STEP 03 – Assess",
                  desc: "Asks whether a client wants to buy or sell, their budget, property type needed, and mortgage pre-approval status. Clients meeting set needs move ahead for organized real estate lead management.",
                },
                {
                  step: "04",
                  title: "STEP 04 – Arrange",
                  desc: "Clients can book meetings or property viewings. The built-in calendar helps agents manage these bookings.",
                },
                {
                  step: "05",
                  title: "STEP 05 – Engage",
                  desc: "For clients not ready right away, email and text messages prevent leads from being lost due to missed follow-ups—supporting consistent real estate lead nurturing.",
                },
                {
                  step: "06",
                  title: "STEP 06 – Manage",
                  desc: "The system tracks key parts of each property deal—including inspection dates, appraisals, and closing documents—and sends alerts to keep the right people up to date.",
                },
                {
                  step: "07",
                  title: "STEP 07 – Coach",
                  desc: "Agents can use the AI-based coach at any time. It advises on real estate work, contracts, and rules.",
                },
                {
                  step: "08",
                  title: "STEP 08 – Recruit",
                  desc: "The system also helps with agent hiring. It can check candidates, send forms, and book interviews to speed up hiring and onboarding.",
                },
                {
                  step: "09",
                  title: "STEP 09 – Ensure Uniformity",
                  desc: "The system lets teams reuse and share media across different channels. Live dashboards also help managers track business tasks and spot areas that need action.",
                },
              ].map((item) => (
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
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)" }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.5 }}>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>

            <p style={{ fontSize: "15.5px", color: "var(--color-text-bright)", fontWeight: 600, lineHeight: 1.65, marginBottom: "28px", textAlign: "justify", textJustify: "inter-word" }}>
              Together, these nine stages create one linked business process. The process links real estate lead generation, lead management, property deals, and agent support. It shows how real estate automation can help manage many tasks across a brokerage.
            </p>

            {/* Workflow Diagram */}
            <div className="premium-card" style={{ width: "100%", padding: "24px", overflow: "hidden" }}>
              <img
                src="/images/case-studies/bennett-realty/workflow-light.jpg"
                alt="Bennett Realty Growth OS 9-Stage Architecture Diagram (Light Theme)"
                style={{ width: "100%", height: "auto", borderRadius: "16px", display: "block" }}
                className="bennett-workflow-light"
              />
              <img
                src="/images/case-studies/bennett-realty/workflow-dark.jpg"
                alt="Bennett Realty Growth OS 9-Stage Architecture Diagram (Dark Theme)"
                style={{ width: "100%", height: "auto", borderRadius: "16px", display: "block" }}
                className="bennett-workflow-dark"
              />
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Outcomes Section ── */}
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
              Outcomes – Faster Query Replies and Less Admin
            </h2>

            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.65,
                marginBottom: "32px",
                maxWidth: "100%",
                textAlign: "justify",
                textJustify: "inter-word",
              }}
            >
              Bennett Realty Growth OS helped solve several of the company&apos;s key issues. It made it easier to reply to client queries and manage property deals. It also cut the time spent on admin work. Here are the key results:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Result Card 1 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  &lt; <AnimatedMetric value={2} suffix=" Minutes" />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Under 2 Minutes
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Average query reply times fell from 4 hours to under 2 minutes. This helped Bennett Realty reach clients much sooner—while they were still likely to be keen, making faster replies useful.
                  </p>
                </div>
              </div>

              {/* Result Card 2 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  +<AnimatedMetric value={35} suffix="%" />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    35% Increase in Booking Arrangements
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Faster replies and better client updates helped increase booking arrangements by 35%. Agents could then speak with more buyers and sellers about their property needs.
                  </p>
                </div>
              </div>

              {/* Result Card 3 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  <AnimatedMetric value={8} suffix="–10 Hours" />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    8–10 Hours Saved
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Automation helped Bennett Realty manage property deals with less admin work. The system saved around 8–10 hours of admin time per property deal as agents spent less time checking documents and sending routine updates.
                  </p>
                </div>
              </div>

              {/* Result Card 4 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  ~<AnimatedMetric value={90} suffix="%" />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    Around 90% Fewer Missed Deadlines
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    The system helped Bennett Realty track key dates and tasks. Automatic alerts also helped staff act on time. As a result, missed deadlines fell by around 90%.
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
                  gap: "8px",
                }}
              >
                <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                  Additional Benefits – Agent Training and Hiring
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  The system also helped with agent training and hiring. The AI-based coach could answer around 60% of common agent queries, saving senior staff around 5–7 hours each week. The hiring process also became faster as the system helped check candidates, send forms, and book interviews—reducing onboarding time from 3 weeks to under 10 days.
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
                gap: "12px",
              }}
            >
              <Info style={{ width: "18px", height: "18px", color: "var(--color-blue-mid)", flexShrink: 0, marginTop: "2px" }} />
              <div style={{ fontSize: "12.5px", color: "var(--color-text-muted)", lineHeight: 1.5 }}>
                <strong style={{ color: "var(--color-text-bright)" }}>Note:</strong> These outcome figures are estimates based on similar real estate business projects. Actual results may vary. They depend on business processes, the number of client queries, system setup, and staff use.
              </div>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Why Choose ScalePods Section ── */}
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
              Why Choose ScalePods for Real Estate Business Process Automation?
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.65,
                marginBottom: "36px",
                maxWidth: "100%",
                textAlign: "justify",
                textJustify: "inter-word",
              }}
            >
              Real estate firms need to manage more than client queries and bookings. They must also track property deals, train agents, and keep client updates clear. ScalePods builds automation tools to help manage these tasks. Real estate automation can link lead management, client updates, property deals, and agent tasks. The right setup will depend on how each brokerage works and what it needs to improve.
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
                    Bennett Realty Growth OS was built around the daily needs of a real estate firm. It links client queries, client updates, property deal dates, and agent support, helping teams manage key tasks through one system. Instead of using separate real estate lead generation platforms and tools for each task, firms can bring key work together in one system.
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
                    Automation should help real estate agents, not replace them. People are still needed to build client links, negotiate deals, and make key business choices. The system handles admin and routine tasks, giving agents more time to focus on clients.
                  </p>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="why-scalepods-card">
                <div className="why-scalepods-icon-wrapper">
                  <ShieldCheck style={{ width: "22px", height: "22px" }} />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                    Active Monitoring
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Property deals have many key dates and documents. The system can flag upcoming deadlines and tasks that need action so staff do not have to keep searching for details or checking every task by hand.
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
                    Many firms use separate spreadsheets, CRMs, and tools to manage daily work, splitting key details across many places and making work harder to track. ScalePods links these tasks in one system, giving Bennett Realty a clearer view of client queries, property deals, and other business tasks. When choosing{" "}
                    <Link href="/resources/case-studies/ryan-schwartz-fub-crm-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      CRM tools for real estate
                    </Link>
                    , firms should look at how well each tool links leads, client updates and property deals so a connected system supports real estate CRM lead management and cuts manual work.
                  </p>
                </div>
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
                letterSpacing: "-0.02em",
              }}
            >
              FAQs – Real Estate Business Process Automation
            </h2>
            <BlogFaqAccordion faqData={activeFaqs} />
          </div>

          {/* ── Call to Action Card ── */}
          <div
            className="premium-card"
            style={{
              padding: "48px 36px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "20px",
              marginBottom: "32px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "12px",
                fontWeight: 700,
                color: "var(--color-blue-mid)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              <Sparkles style={{ width: "16px", height: "16px" }} />
              Are you keen to improve your real estate business processes?
            </div>
            <h3
              style={{
                fontSize: "clamp(24px, 3vw, 36px)",
                fontWeight: 700,
                color: "var(--color-text-bright)",
                lineHeight: 1.25,
                maxWidth: "680px",
                margin: 0,
              }}
            >
              Grow Your Real Estate Business Without Adding Admin
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontSize: "15.5px",
                color: "var(--color-text-muted)",
                lineHeight: 1.6,
                maxWidth: "680px",
              }}
            >
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                As a real estate firm grows, it gets more clients and handles more property deals. But growth does not have to mean more admin work. The right tools can help manage client queries, property deals and agent support with less manual effort. From real estate lead generation and{" "}
                <Link href="/resources/case-studies/lotus-manor-real-estate-sales-automation-dubai" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  real estate lead follow-up
                </Link>{" "}
                to property deal management, automation can help firms manage key tasks. Real estate agent automation can also cut repeat admin work, giving agents more time to focus on clients and business growth.
              </p>
              <p style={{ margin: 0 }}>
                ScalePods builds custom automation tools around the way each business works. If your real estate firm needs help with client queries, property deal management or agent support, we can help. Book a Discovery Call to find out how ScalePods can support your real estate business.
              </p>
            </div>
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
                  gap: "8px",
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

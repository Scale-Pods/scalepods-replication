"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Workflow,
  Layers,
  Database,
  Lock,
  CalendarCheck,
} from "lucide-react";
import AnimatedMetric from "@/components/ui/AnimatedMetric";
import BlogFaqAccordion from "@/components/ui/BlogFaqAccordion";

interface MacroMediaProps {
  faqs?: Array<{ q: string; a: string }>;
}

const defaultFaqs = [
  {
    q: "1) What was the key issue with MACRO’s old finance file?",
    a: "Information was stored locally on a user’s computer within an HTML file. Therefore, although a team member could edit a process, other team members were not automatically able to view it. People had to manually share updated files. As a result, this was time-consuming and could cause team members to access outdated information.",
  },
  {
    q: "2) What is Macro Studio?",
    a: "Macro Studio is an online, multi-user application that has been specifically developed for MACRO’s finance and accounting teams. It incorporates a work guide and a monthly close tracker. Staff can therefore access MACRO procedures and define process owners, set deadlines, and monitor process progress.",
  },
  {
    q: "3) How does Macro Studio enable multi-location team coordination?",
    a: "Macro Studio employs a common cloud database. If an authorised team member makes process edits, other current users can then view these in under 2 seconds. This facilitates effective multi-location coordination as team members can all access the same information.",
  },
  {
    q: "4) How does Macro Studio ensure data security?",
    a: "It utilizes Clerk to provide a secure login and RBAC. Only those with an authorised company email address can log in. Furthermore, the Edit and View roles determine who can edit and who can merely review data.",
  },
  {
    q: "5) How was process ownership enhanced following Macro Studio’s implementation?",
    a: "Around 90 MACRO finance processes were allocated defined owners and deadlines. Managers were also able to monitor process progress via Macro Studio. This therefore further facilitated process monitoring and lessened the need to repeatedly request employee updates.",
  },
  {
    q: "6) What was ScalePods’ methodology for enhancing MACRO’s finance function?",
    a: "Initially, ScalePods developed the Macro Studio application and cloud database. It then implemented secure authorisation and roles. Real-time process updates were also introduced. This thus provided a robust foundation for future automated functions including approvals and alerts.",
  },
  {
    q: "7) How did ScalePods assist MACRO?",
    a: "ScalePods converted MACRO’s individual HTML finance file into a multi-user online application – Macro Studio. The system therefore enhanced team coordination, ensured secure authorisation, and clarified process ownership. Coordination time was also reduced by around 30%.",
  },
  {
    q: "8) Can workflow automation support multi-location finance functions?",
    a: "Yes. A common system enables staff in different locations to access common processes, owners, and deadlines. Moreover, real-time updates reduce the need for team members to manually share files and guarantee that everybody has access to the most current process information.",
  },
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

      {/* ── Top section: Title, Introduction, Stats (Full Width) ── */}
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
          How MACRO Improved Finance Processes and Reduced Coordination Time by 30%
        </h1>

        {/* Introduction Section */}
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
          <h2
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(20px, 2.4vw, 26px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              margin: "0 0 4px",
              letterSpacing: "-0.015em",
            }}
          >
            Introduction
          </h2>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            As well as producing financial reports, people working within finance must be able to organize and coordinate, and communicate effectively so that everybody understands what needs to be done.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            MACRO Media used a single HTML file to co-ordinate their finance processes and procedures.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Whilst this initially worked well, there was a key issue – it was created for individual use only.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Team members located in Los Angeles and the Philippines were unable to see each other&apos;s work immediately. People had to physically pass on updated versions of the file, which was time-consuming and affected team coordination.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            MACRO needed to further develop its finance coordination process.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            ScalePods transformed MACRO&apos;s previous finance file into a collaborative online application called Macro Studio. It was specifically designed for MACRO&apos;s finance team.
          </p>
          <p style={{ margin: "4px 0 0", fontWeight: 600, color: "var(--color-text-bright)" }}>
            The new system consolidated:
          </p>
          <ul
            style={{
              margin: "0",
              paddingLeft: "22px",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              listStyleType: "disc",
            }}
          >
            <li>Finance coordination:</li>
            <li>Finance procedures and accounting procedures:</li>
            <li>Task owners and deadlines:</li>
            <li>Plus a collaborative cloud database, login, and real-time updates.</li>
          </ul>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            This is an example of{" "}
            <Link href="/resources/blog/the-future-of-workflows-why-ai-automation-sets-the-standard-in-2026" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
              workflow automation
            </Link>
            , where teams use a shared system to manage tasks and processes more easily.
          </p>
          <p style={{ margin: "4px 0 0", fontWeight: 600, color: "var(--color-text-bright)" }}>
            Benefits included:
          </p>
          <ul
            style={{
              margin: "0",
              paddingLeft: "22px",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
              listStyleType: "disc",
            }}
          >
            <li>Six users being able to work on the system simultaneously:</li>
            <li>Updates being available to other users in less than 2 seconds:</li>
            <li>Around 90 monthly finance tasks having defined owners and deadlines:</li>
            <li>Around 30% reduction in coordination time – as fewer resources were needed to share and communicate about files and updates:</li>
            <li>And no data loss was reported in the first month of operation.</li>
          </ul>
          <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)", textAlign: "justify", textJustify: "inter-word" }}>
            The project therefore successfully transitioned MACRO from a basic file to a collaborative finance application, which enhanced team coordination.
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
          <div className="md:col-span-5" style={{ position: "relative", width: "100%", aspectRatio: "1.15", borderRadius: "16px", overflow: "hidden" }}>
            <img
              src="/reviews/joaquin-cornejo-v2.webp"
              alt="Joaquin Cornejo - Controller at MACRO"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
            />
            <div
              className="joaquin-overlay"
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
              <div className="joaquin-name" style={{ fontWeight: 700, fontSize: "15px", lineHeight: 1.2, marginBottom: "2px" }}>
                Joaquin Cornejo
              </div>
              <div className="joaquin-title" style={{ fontSize: "12px", fontWeight: 500 }}>
                Controller at MACRO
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
                  background: "#0F172A",
                  padding: "6px 14px",
                  borderRadius: "10px",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
                }}
              >
                <img
                  src="/brands/macro-logo.svg"
                  alt="MACRO Logo"
                  style={{
                    height: "36px",
                    width: "auto",
                    objectFit: "contain",
                  }}
                />
              </div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)" }}>
                MACRO (Los Angeles, USA)
              </div>
            </div>

            <blockquote
              style={{
                fontSize: "clamp(16px, 1.8vw, 20px)",
                fontWeight: 500,
                lineHeight: 1.6,
                color: "var(--color-text-bright)",
                fontStyle: "italic",
                margin: 0,
                textAlign: "left",
              }}
            >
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
          {/* Overview Summary (6 cols) */}
          <div className="md:col-span-6">
            <h3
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
            </h3>
            <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
              MACRO is a Los Angeles-based media and entertainment business producing film, television, and digital content. ScalePods developed Macro Studio for MACRO&apos;s finance team—replacing an individual local HTML file with a secure collaborative application across Los Angeles and the Philippines.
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
            <h3
              style={{
                fontSize: "11px",
                fontWeight: 600,
                color: "var(--color-text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: "12px",
              }}
            >
              Core Capabilities
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span
                style={{
                  fontSize: "12px",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  background: "var(--color-bg-card-alt)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text-bright)",
                  fontWeight: 600,
                }}
              >
                Operations Automation
              </span>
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
                  transition: "all 0.2s ease",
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

      {/* ── Main Content Container ── */}
      <div style={{ marginTop: "40px" }}>
        <div style={{ maxWidth: "100%", margin: "0 auto" }} className="px-6 md:px-10">

          {/* ── About MACRO Media and Macro Studio Section ── */}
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
              About MACRO Media and Macro Studio
            </h2>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                color: "var(--color-text-muted)",
                fontSize: "16px",
                lineHeight: 1.65,
              }}
            >
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                MACRO is a Los Angeles-based media and entertainment business. It produces film, television, and digital content and is particularly concerned with increasing the representation of people from more diverse backgrounds within the media sector.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                MACRO&apos;s finance function has numerous monthly processes which require defined owners, along with set deadlines.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                ScalePods worked alongside MACRO&apos;s finance leaders to further develop their finance coordination.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                The aim was to devise a secure location where staff could access procedures and co-ordinate processes. This would also allow managers to monitor progress.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                ScalePods developed Macro Studio for MACRO.
              </p>
              <p style={{ margin: "4px 0 0", fontWeight: 600, color: "var(--color-text-bright)" }}>
                Macro Studio provides:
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
                <li>A common location for finance procedures and MACRO&apos;s chart information:</li>
                <li>Task owners and deadlines:</li>
                <li>Secure login:</li>
                <li>Plus a collaborative cloud database and real-time updates.</li>
              </ul>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                There is also a review procedure so that staff can review completed work.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                This therefore enhanced MACRO&apos;s ability to coordinate processes from various locations.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                The project shows how{" "}
                <Link href="/resources/blog/5-ways-ai-assistants-transforming-operations" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  business process automation tools
                </Link>{" "}
                can help teams manage shared tasks, deadlines, and work updates.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Challenges Section ── */}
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
              The Challenges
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
                MACRO&apos;s finance professionals are constantly involved in a variety of processes, including receiving payments, paying bills, handling salaries, and maintaining and reviewing accounting data. Again, each of these processes should have defined owners, along with deadlines.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Previously, MACRO utilized a basic HTML file to coordinate its finance processes. Although this functioned adequately, it was not suitable for multi-location team coordination.
              </p>
              <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
                Three main issues were causing difficulties.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Challenge Card 1 */}
              <div
                className="premium-card"
                style={{
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/macro-media/challenge-single-html-tracker.png"
                    alt="Monthly close tracker dashboard showing isolated single-user data in local storage"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.35 }}>
                    1) The previous finance file was designed for individual use only
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    The information was stored locally on a user&apos;s computer via an HTML file.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Consequently, only the user could see any updates they had made to the file.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    For example, if a team member completed a process, other members of the team would not automatically see this. People then had to manually share updated files.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    This was both time-consuming and also easily led to members of staff accessing outdated versions of the file.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    MACRO therefore required a common location where team members could access consistent process information.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Using automation tools for business can help teams reduce manual work and keep information in one shared location.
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
                  gap: "16px",
                }}
              >
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/macro-media/challenge-sensitive-information-ownership.png"
                    alt="Monthly close calendar showing missing task owners and unauthenticated access risks"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.35 }}>
                    2) Finance data requires increased security
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Whereas the previous file did not contain a login facility, there were also no well-defined procedures in place to decide who could edit and who could merely review data.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    MACRO&apos;s finance department needed greater security for its data. In addition, it needed processes whereby each finance process had a defined owner, deadline, and method of monitoring progress.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Unfortunately, the earlier file was not equipped to meet these requirements.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Intelligent automation tools can help businesses manage routine processes while keeping access and responsibilities clearly defined.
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
                  gap: "16px",
                }}
              >
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/macro-media/challenge-onshore-offshore-coordination.png"
                    alt="Real-time task synchronization friction between onshore Los Angeles and offshore Philippines finance teams"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.35 }}>
                    3) Multi-location teams require real-time updates
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    MACRO&apos;s finance professionals are based in Los Angeles and the Philippines. As these are in different time zones, it is not always straightforward for these two groups to effectively communicate.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Furthermore, if team members needed to manually share files, they often had to wait for the most recent version. Delays in completing one process could also affect the time taken to complete other finance processes.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    MACRO therefore needed a multi-location application where team members could all see real-time updates.
                  </p>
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
              The Solution – Converting the previous finance file into Macro Studio
            </h2>

            {/* Solution Block 1 (Overview + Work Guide & Monthly Close Tracker) */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ color: "var(--color-blue-mid)" }}>
                    <Workflow style={{ width: "32px", height: "32px" }} />
                  </div>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    ScalePods converted MACRO&apos;s previous finance file into Macro Studio: a multi-user online application.
                  </p>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                    Two key elements were consolidated within this:
                  </p>
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "0 0 4px" }}>
                      1) Work Guide
                    </p>
                    <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                      MACRO&apos;s chart data and procedures can be accessed in one location.
                    </p>
                  </div>
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "0 0 4px" }}>
                      2) Monthly Close Tracker
                    </p>
                    <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                      Processes can be coordinated, owners allocated, and progress monitored. Deadlines can also be set.
                    </p>
                  </div>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Macro Studio was developed using concepts from our{" "}
                    <Link href="/solutions/operations-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      Operations Workflow Automation
                    </Link>{" "}
                    solution and incorporated a cloud database.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    MACRO therefore had a unified system in which to co-ordinate its finance function.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    This is one way to automate business operations and make it easier for teams to manage their daily work.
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
                <div className="md:col-span-6 order-1 md:order-2" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ color: "var(--color-blue-mid)" }}>
                    <Database style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    1) A cloud database was introduced so that team members could access common data
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Previously, information had been held locally on individuals&apos; computers. ScalePods relocated this data to a cloud database. Authorised team members were thereby able to access common data.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    If a user edited a process, other current users could then see the update in less than 2 seconds.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    There was no longer a requirement for team members in Los Angeles and the Philippines to manually share files. Everybody was therefore able to access identical data and see the most up-to-date process information.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    This also provided a stronger foundation for automating MACRO&apos;s finance function and for team coordination.
                  </p>
                </div>
              </div>
            </div>

            {/* Solution Block 3 */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ color: "var(--color-blue-mid)" }}>
                    <Lock style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    2) A secure login facility was introduced to regulate team member access
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    As the previous finance file had not contained a function log, ScalePods implemented Clerk. This enabled authorised access to Macro Studio and introduced role-based access control (RBAC), so that team members only have access that is appropriate for their role.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Just those team members whose email address was recognized by the company were permitted to log in.
                  </p>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                    Two main team roles were introduced:
                  </p>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: "20px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      fontSize: "14px",
                      color: "var(--color-text-muted)",
                      listStyleType: "disc",
                    }}
                  >
                    <li>Edit – for finance professionals who edit processes and data:</li>
                    <li>View – for managers and leaders who can simply review processes.</li>
                  </ul>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    This further enhanced the security of MACRO&apos;s finance data. In addition, it enabled MACRO to better define who could edit and who could only review data.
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
                <div className="md:col-span-6 order-1 md:order-2" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ color: "var(--color-blue-mid)" }}>
                    <CalendarCheck style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    3) Process owners were defined
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    MACRO&apos;s finance department required an improved method to identify process owners.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Macro Studio enabled process owners to be effectively allocated and deadlines set.
                  </p>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                    All of the approximately 90 MACRO finance processes had:
                  </p>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: "20px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                      fontSize: "14px",
                      color: "var(--color-text-muted)",
                      listStyleType: "disc",
                    }}
                  >
                    <li>An identified owner:</li>
                    <li>A defined deadline:</li>
                    <li>Plus an identifiable process status.</li>
                    <li>And a record of when it was completed.</li>
                  </ul>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Macro Studio also introduced a &lsquo;maker-checker&rsquo; procedure. This means that one member of staff can edit a process and then have it reviewed by a manager or controller.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Rather than repeatedly asking team members about process progress, managers were therefore able to effectively monitor this via the common Macro Studio location.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    This further facilitated progress monitoring and highlighted who owned which process.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    These features are part of operations automation, as they help teams organize work and track progress through a shared system.
                  </p>
                </div>
              </div>
            </div>

            {/* Solution Block 5 */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ color: "var(--color-blue-mid)" }}>
                    <Layers style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    4) Gradual automation was introduced
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    ScalePods devised a staged approach to further develop the finance function.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Initially, priority was given to establishing a robust system. Thereafter, real-time updates, enhanced process owners, and progress monitoring were introduced.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    This provided MACRO with a strong foundation upon which to subsequently introduce further automated functions such as approvals and alerts.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Primarily, ScalePods sought to address MACRO&apos;s main coordination issues and ensure that its system was suited to future requirements.
                  </p>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    This approach reflects intelligent process automation, where businesses improve processes in stages instead of changing everything at once.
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
              The Seven Stage Workflow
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
              Macro Studio enables MACRO&apos;s finance function to be coordinated in seven easy stages:
            </p>

            {/* 7 Steps Horizontal/Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-7 gap-3 mb-8">
              {[
                { num: "01", name: "Log in", desc: "Team members log in using their authorised company email address." },
                { num: "02", name: "Access", desc: "Staff then access the common work guide and monthly close tracker." },
                { num: "03", name: "Allocate", desc: "Process owners and deadlines can be defined." },
                { num: "04", name: "Edit", desc: "Members of staff can edit process status and progress." },
                { num: "05", name: "Synchronise", desc: "Other current users can view process edits in less than 2 seconds." },
                { num: "06", name: "Co-ordinate", desc: "Team members in Los Angeles and the Philippines can therefore co-ordinate using common data." },
                { num: "07", name: "Extend", desc: "The system can then be further developed to introduce additional automated functions such as approvals and alerts." },
              ].map((step) => (
                <div key={step.num} className="premium-card" style={{ padding: "16px 12px", textAlign: "center" }}>
                  <span style={{ fontSize: "11px", fontWeight: 800, color: "var(--color-blue-mid)", display: "block", marginBottom: "4px" }}>
                    {step.num}
                  </span>
                  <strong style={{ fontSize: "12px", color: "var(--color-text-bright)", display: "block", marginBottom: "6px", letterSpacing: "0.02em" }}>
                    {step.name}
                  </strong>
                  <p style={{ fontSize: "11.5px", color: "var(--color-text-muted)", lineHeight: 1.4, margin: 0 }}>
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65 }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                This therefore provided MACRO&apos;s finance team with a clear method for defining process owners and deadlines. It additionally facilitated multi-location team coordination.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                The process also shows how workflow automation tools can connect different tasks and help teams work from the same information.
              </p>
            </div>

            {/* Workflow Diagram (Light & Dark) */}
            <div
              className="premium-card"
              style={{
                width: "100%",
                padding: "24px",
                overflow: "hidden",
              }}
            >
              <img
                src="/images/case-studies/macro-media/macro-studio-workflow-light.png"
                alt="ScalePods Macro Studio workflow automation diagram showing verified login to real-time sync (Light)"
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "16px",
                  display: "block",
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
                  display: "block",
                }}
                className="macro-workflow-dark"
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
                letterSpacing: "-0.02em",
              }}
            >
              The Outcomes – Enhanced Finance Function and Reduced Coordination Time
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
                Macro Studio replaced MACRO&apos;s previous finance file with a collaborative online application.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Within the first month of operation, MACRO saw benefits for team coordination, data accessibility, and process monitoring.
              </p>
              <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
                Below are the outcomes.
              </p>
            </div>

            {/* 6 Results Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ marginBottom: "32px" }}>
              {/* Result 1 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ fontSize: "26px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", lineHeight: 1.2 }}>
                  Six users
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Improved multi-location team coordination
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  Six people could work on Macro Studio simultaneously. Members of staff in Los Angeles and the Philippines were thus able to edit the common monthly close tracker. Physical file sharing was no longer necessary.
                </p>
              </div>

              {/* Result 2 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ fontSize: "26px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", lineHeight: 1.2 }}>
                  Under 2 seconds
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Rapid process updates
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  Other logged-in users could view process edits and completions in less than 2 seconds. This ensured that team members were always able to utilize the most up-to-date process information.
                </p>
              </div>

              {/* Result 3 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ fontSize: "24px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", lineHeight: 1.2 }}>
                  100% of process owners defined
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Defined roles and responsibilities
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  Around 90 MACRO finance processes had defined owners and deadlines. This therefore enabled staff to better recognize who was accountable for which process.
                </p>
              </div>

              {/* Result 4 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ fontSize: "24px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", lineHeight: 1.2 }}>
                  Around 30% reduction in coordination time
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Reduced resources dedicated to coordination
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  As team members could all access the same Macro Studio location, there was less need for staff to share files and to email each other in order to ascertain process progress. Approximately 30% fewer resources were therefore devoted to coordination.
                </p>
              </div>

              {/* Result 5 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ fontSize: "26px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", lineHeight: 1.2 }}>
                  No data loss
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Enhanced data security
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  Throughout the first month of operation, there were no data loss issues following transition to the cloud database. MACRO&apos;s finance department hence had a more dependable data management location.
                </p>
              </div>

              {/* Result 6 */}
              <div className="premium-card" style={{ padding: "28px" }}>
                <div style={{ fontSize: "26px", fontWeight: 700, color: "var(--color-blue-mid)", marginBottom: "8px", lineHeight: 1.2 }}>
                  Authorised access
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                  Improved data security
                </h3>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                  Just those team members whose email address was recognized by the company were able to log in to Macro Studio. Furthermore, the Edit and View roles enabled MACRO to better determine who could edit and who could simply review data. This therefore enhanced both data security and process coordination.
                </p>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65 }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                ScalePods therefore effectively addressed MACRO&apos;s finance coordination issues.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                The project also highlights how{" "}
                <Link href="/resources/blog/business-process-automation-ai-replace-manual-workflows" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  <strong>AI business process automation</strong>
                </Link>{" "}
                and connected systems can support better business operations. The right system can help teams manage tasks without adding unnecessary complexity.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Why ScalePods? Developing a Suitable System & Further Automation ── */}
          <div style={{ marginBottom: "80px" }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="premium-card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <h2 style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "clamp(20px, 2.2vw, 24px)", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                  Why ScalePods? Developing a Suitable System
                </h2>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Whilst MACRO did not require additional spreadsheets or an advanced finance file, it did require a collaborative system which could support its multi-location finance function.
                </p>
                <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                  ScalePods concentrated on:
                </p>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                    fontSize: "14px",
                    color: "var(--color-text-muted)",
                    listStyleType: "disc",
                  }}
                >
                  <li>Real-time data sharing:</li>
                  <li>Secure authorisation:</li>
                  <li>Fast process updates:</li>
                  <li>Defining process owners:</li>
                  <li>And enhanced progress monitoring for managers.</li>
                </ul>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  By optimising MACRO&apos;s previous finance file, ScalePods enabled the company to shift away from using individual files and from manually updating processes.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This is the essence of business operations automation. It enables firms to improve existing operations without increasing complexity.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Businesses can use{" "}
                  <Link href="/resources/blog/operations-automation-guide-2026" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    operations automation tools
                  </Link>{" "}
                  to connect tasks, improve visibility, and reduce repeated manual work. These are useful parts of wider operations and automation strategies.
                </p>
              </div>

              <div className="premium-card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <h2 style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "clamp(20px, 2.2vw, 24px)", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                  Develop a Robust System and Then Introduce Further Automation
                </h2>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Initially, ScalePods established the Macro Studio application, cloud database, secure login, and roles. Subsequently, it enhanced process monitoring and introduced real-time updates. This therefore provided a solid basis for later automated functions, including approvals and alerts.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  Primarily, ScalePods aimed to resolve MACRO&apos;s main coordination issues. However, it also ensured that MACRO&apos;s system was appropriately prepared for future requirements.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  This staged approach is also useful when considering automation in operations. Businesses can first improve their existing processes and then add more automation as their needs grow.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                  To see further examples of how inter-linked systems can be used to enhance business operations, you can also review{" "}
                  <Link href="/resources/case-studies/victory-energy-business-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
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
          <div
            className="premium-card"
            style={{
              padding: "48px 36px",
              textAlign: "center",
              marginBottom: "80px",
              background: "radial-gradient(ellipse at top, rgba(56, 189, 248, 0.08) 0%, rgba(15, 23, 42, 0.5) 100%)",
              border: "1px solid rgba(56, 189, 248, 0.2)",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(22px, 2.5vw, 32px)",
                fontWeight: 800,
                color: "var(--color-text-bright)",
                marginBottom: "16px",
              }}
            >
              Are you keen to enhance your team&apos;s daily operations?
            </h2>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                fontSize: "15px",
                color: "var(--color-text-muted)",
                lineHeight: 1.6,
                maxWidth: "740px",
                margin: "0 auto 28px",
              }}
            >
              <p style={{ margin: 0 }}>
                Whilst a basic file may suffice for processes undertaken by an individual, effective multi-person coordination, along with data security, requires a more sophisticated solution than a single file.
              </p>
              <p style={{ margin: 0 }}>
                ScalePods develops bespoke applications and workflows to suit how businesses operate.
              </p>
              <p style={{ margin: 0 }}>
                We support teams to minimise manual labour by providing collaborative environments, secure authorisation, and interlinked systems.
              </p>
              <p style={{ margin: 0 }}>
                Our{" "}
                <Link href="/resources/blog/ai-automation-roi-real-business-impact" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  business AI solutions
                </Link>{" "}
                can help companies improve how they manage daily processes. The aim is to make work easier to organize, track, and complete.
              </p>
              <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
                Would you like to simplify and further structure your team&apos;s operations?
              </p>
            </div>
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
                  transition: "all 0.2s ease",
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
                  transition: "all 0.2s ease",
                }}
                className="hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>Explore All Case Studies</span>
              </Link>
            </div>
          </div>

          {/* ── FAQ Section ── */}
          <div style={{ marginBottom: "60px" }}>
            <h2
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: "clamp(22px, 2.5vw, 30px)",
                fontWeight: 700,
                color: "var(--color-text-bright)",
                marginBottom: "24px",
                letterSpacing: "-0.02em",
              }}
            >
              FAQs
            </h2>
            <BlogFaqAccordion faqData={activeFaqs} />
          </div>

        </div>
      </div>
    </>
  );
}

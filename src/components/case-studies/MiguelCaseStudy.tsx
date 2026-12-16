"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  MapPin,
  MessageSquare,
  Clock,
  UserCheck,
} from "lucide-react";
import AnimatedMetric from "@/components/ui/AnimatedMetric";
import BlogFaqAccordion from "@/components/ui/BlogFaqAccordion";

interface MiguelCaseStudyProps {
  faqs?: Array<{ q: string; a: string }>;
}

const defaultFaqs = [
  {
    q: "1. What Is an AI-led Clinic Lead Generation Tool?",
    a: "An AI-led clinic lead generation tool helps businesses find and contact potential clinic customers. It can collect and review clinic data, find social media profiles, and add contact details. It can also create personal messages, manage follow-ups, and qualify leads. In Miguel's project, the tool also connected LinkedIn, Pipedrive CRM, and Calendly.",
  },
  {
    q: "2. How Were 47 Clinics Identified?",
    a: "A central sheet was used to select the areas and clinic types. An automated scraper collected clinic data from open and commercial directories. Licensed data tools then added social media profiles and staff contact details. In total, 47 of the 50 target clinics were fully identified and processed. Three clinic records were marked for manual review.",
  },
  {
    q: "3. How Did AI Create Personal Messages for Clinics?",
    a: "The AI reviewed clinic websites and recent social media posts. It looked for details such as services, how the clinic presents its services, staff profiles and qualifications, and clinic achievements. The AI used these details to create a personal introductory message for each clinic. A staff member then reviewed, approved, or changed each message.",
  },
  {
    q: "4. How Was LinkedIn Engagement Managed?",
    a: "Approved messages were sent using Unipile's LinkedIn API. Each account had a daily limit of around 15-20 actions. Actions were also sent at different times. These limits gave the team more control over its outreach. However, they cannot guarantee that LinkedIn will never restrict an account.",
  },
  {
    q: "5. How Did the AI Concierge Qualify Leads Using BANT?",
    a: "The AI Concierge used the BANT method to check whether a clinic was a suitable lead. It reviewed four areas: Budget (Did the clinic have the money to use the service?), Authority (Was the person contacted involved in buying decisions?), Need (Did the clinic have a suitable business need?), and Timeline (When did the clinic plan to move forward?). The qualification details were then sent to Pipedrive CRM.",
  },
  {
    q: "6. What Tools Were Used in the Lead Generation Tool?",
    a: "The project used several tools: Unipile (managed LinkedIn activity), Pipedrive CRM (stored lead and qualification details), Calendly (allowed clinics to book appointments), a central sheet (set the areas and clinic types to target and stored input details), and AI models (helped personalise messages, classify replies, and qualify leads). Together, these tools connected lead generation, follow-ups, qualification, and CRM updates.",
  },
  {
    q: "7. Can This Lead Generation Tool Be Used in More Areas?",
    a: "Yes. The tool was built to target clinics in different areas. Miguel could add new areas and clinic types through the central sheet. The same process could then find clinics, improve their data, create personal messages, and manage outreach. The same approach can also support lead generation for other B2B markets. The exact process may change based on the target market and available data.",
  },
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

      {/* ── Top Section: Title, Intro, Key Results, Project Summary ── */}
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
            textAlign: "left",
          }}
        >
          47 Clinics Identified, 34% LinkedIn Connect Rate: Miguel&apos;s AI Lead Generation Tool
        </h1>

        {/* Opening Intro Paragraphs */}
        <div
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontSize: "16.5px",
            color: "var(--color-text-muted)",
            lineHeight: 1.7,
            maxWidth: "100%",
            marginBottom: "48px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Finding clinics in one area can be simple when there are only a few leads to target. However, finding clinics across several areas is much harder.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Sales teams must research clinics, check their services, find key staff, and collect contact details. They must also write personal messages, follow up with leads, reply to responses, and decide which leads are worth pursuing. Finally, they must keep the CRM up to date.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Doing all this by hand takes time. The work also increases as the target market grows.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            ScalePods built an AI lead generation and sales tool for Miguel. The tool covered five main tasks: finding clinics, improving clinic data, writing personal LinkedIn messages, managing follow-ups, and qualifying leads. It also connected with Pipedrive CRM.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            This created a clear and repeatable process for finding sales leads across different areas. It also reduced the amount of manual work.
          </p>
          <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)", textAlign: "justify", textJustify: "inter-word" }}>
            The project shows how sales automation can bring research, outreach, and lead management together. It also shows how AI sales tools can help sales teams manage more leads.
          </p>
        </div>

        {/* ── Key Results Section (Animated Metrics + Full Outcomes) ── */}
        <div style={{ marginBottom: "60px" }}>
          <h2
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(24px, 3vw, 32px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "24px",
              letterSpacing: "-0.02em",
            }}
          >
            Key Results
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ marginBottom: "24px" }}>
            {/* Result 1 */}
            <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "32px", fontWeight: 700, color: "var(--color-blue-mid)", lineHeight: 1.15 }}>
                <AnimatedMetric value={47} duration={1800} /> / 50
              </div>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                47/50 clinics identified and processed
              </h3>
              <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                47 of the 50 target clinics were fully identified and processed. Three clinic records were marked for manual review.
              </p>
            </div>

            {/* Result 2 */}
            <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "32px", fontWeight: 700, color: "var(--color-green)", lineHeight: 1.15 }}>
                ~<AnimatedMetric value={34} suffix="%" duration={2000} />
              </div>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                Around 34% LinkedIn connection rate.
              </h3>
              <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                Around 34% of leads accepted the connection request. Also, nine clinics engaged with both the first message and the video sales letter.
              </p>
            </div>

            {/* Result 3 */}
            <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "32px", fontWeight: 700, color: "var(--color-blue-mid)", lineHeight: 1.15 }}>
                <AnimatedMetric value={100} suffix="%" duration={2000} />
              </div>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                100% verified personalization
              </h3>
              <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                Messages used accurate information about each clinic and its staff. Each message was also checked by a person before it was sent.
              </p>
            </div>

            {/* Result 4 */}
            <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "32px", fontWeight: 700, color: "var(--color-green)", lineHeight: 1.15 }}>
                <AnimatedMetric value={0} duration={1200} />
              </div>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                No accounts flagged or suspended.
              </h3>
              <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                Each account had a daily limit of 15–20 actions. Actions were also sent at different times. No accounts were flagged or suspended during the pilot.
              </p>
              <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                This does not guarantee that LinkedIn will never restrict an account. However, the method gave the team better control over its activity.
              </p>
            </div>

            {/* Result 5 */}
            <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "32px", fontWeight: 700, color: "var(--color-blue-mid)", lineHeight: 1.15 }}>
                <AnimatedMetric value={4} duration={1400} />
              </div>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                Four automatic messages redirected
              </h3>
              <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                The tool recognized automatic replies and moved them away from the LinkedIn message stream. This helped keep the main message stream focused on replies from sales leads.
              </p>
            </div>

            {/* Result 6 */}
            <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "2px", lineHeight: 1.15 }}>
                <span style={{ fontSize: "26px", fontWeight: 700, color: "var(--color-green)" }}>&lt;</span>
                <span style={{ fontSize: "32px", fontWeight: 700, color: "var(--color-green)" }}>
                  <AnimatedMetric value={60} suffix="s" duration={1800} />
                </span>
              </div>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                AI Concierge qualified leads in under 60 seconds.
              </h3>
              <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                When a clinic showed interest, the AI Concierge asked questions to qualify the lead. It also shared useful information to support the sales process and connected with Pipedrive CRM.
              </p>
            </div>
          </div>

          <p style={{ fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
            These results show how sales lead automation can support the full process, from finding clinics to updating the CRM.
          </p>
        </div>

        {/* ── Project Summary Card ── */}
        <div className="premium-card" style={{ padding: "32px", marginBottom: "60px" }}>
          <h2
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: "clamp(20px, 2.5vw, 26px)",
              fontWeight: 700,
              color: "var(--color-text-bright)",
              marginBottom: "20px",
              letterSpacing: "-0.015em",
            }}
          >
            Project Summary: Background and Aim
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Background & Aim Narrative (7 cols) */}
            <div className="md:col-span-7" style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "14.5px", color: "var(--color-text-muted)", lineHeight: 1.65 }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Miguel wanted to win more business from clinics and medical wellness providers in different areas.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                He needed a repeatable way to find clinics, review their services, and start relevant sales conversations.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Before this project, sales staff had to complete many tasks by hand. They researched clinics, collected contact details, reviewed websites, and wrote messages. They also had to manage follow-ups manually.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                As Miguel targeted more areas, the amount of work increased.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                ScalePods built an AI sales automation tool to bring these tasks into one connected process.
              </p>
              <p style={{ margin: "4px 0 0", fontWeight: 600, color: "var(--color-text-bright)" }}>
                The tool:
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  listStyleType: "disc",
                }}
              >
                <li>Found clinics in selected areas and clinic types.</li>
                <li>Improved and added to clinic data.</li>
                <li>Found social media profiles and contact details.</li>
                <li>Wrote personal messages using clinic information.</li>
                <li>Allowed staff to review messages.</li>
                <li>Sent approved messages on LinkedIn.</li>
                <li>Managed follow-up messages.</li>
                <li>Reviewed replies and identified sales leads.</li>
                <li>Qualified leads and updated Pipedrive CRM.</li>
                <li>Allowed leads to book appointments through Calendly.</li>
              </ul>
              <p style={{ margin: "4px 0 0", textAlign: "justify", textJustify: "inter-word" }}>
                This type of sales automation software helps businesses manage sales tasks through one connected process.
              </p>
            </div>

            {/* Project Summary Table (5 cols) */}
            <div className="md:col-span-5" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <h3
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "var(--color-blue-mid)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: "12px",
                  }}
                >
                  Project summary
                </h3>
                <div style={{ border: "1px solid var(--color-border)", borderRadius: "10px", overflow: "hidden" }}>
                  {[
                    { detail: "Client", info: "Miguel" },
                    { detail: "Sector", info: "Clinics and medical wellness" },
                    { detail: "Solution partner", info: "ScalePods Automation" },
                    { detail: "Scope", info: "Growth across multiple areas" },
                    { detail: "CRM", info: "Pipedrive" },
                    { detail: "Outreach", info: "LinkedIn (via Unipile)" },
                    { detail: "Appointment booking", info: "Calendly" },
                  ].map((row, idx, arr) => (
                    <div
                      key={row.detail}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1.2fr",
                        gap: "12px",
                        padding: "10px 14px",
                        borderBottom: idx < arr.length - 1 ? "1px solid var(--color-border)" : "none",
                        background: idx % 2 === 0 ? "var(--color-bg-card-alt)" : "transparent",
                        fontSize: "13px",
                      }}
                    >
                      <span style={{ fontWeight: 600, color: "var(--color-text-muted)" }}>{row.detail}</span>
                      <span style={{ fontWeight: 600, color: "var(--color-text-bright)" }}>{row.info}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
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
                    "Calendly Booking",
                  ].map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: "11px",
                        fontWeight: 500,
                        padding: "4px 8px",
                        borderRadius: "6px",
                        background: "rgba(var(--color-blue-mid-rgb), 0.08)",
                        border: "1px solid rgba(var(--color-blue-mid-rgb), 0.15)",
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
      </div>

      {/* ── Main Content Container ── */}
      <div style={{ marginTop: "40px" }}>
        <div style={{ maxWidth: "100%", margin: "0 auto" }} className="px-6 md:px-10">

          {/* ── The Problem Section ── */}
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
              The Problem: Manual Clinic Lead Generation Was Hard to Scale
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "36px" }}>
              <p style={{ margin: 0 }}>
                Finding a clinic&apos;s name is only the first step. Sales teams also need to understand its services, staff, and business focus.
              </p>
              <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
                Miguel faced four main problems.
              </p>
            </div>

            {/* Challenges Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Challenge 1 */}
              <div className="premium-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ position: "relative", width: "100%", height: "220px", borderRadius: "12px", overflow: "hidden", marginBottom: "8px" }}>
                  <Image
                    src="/images/case-studies/miguel/challenge-manual-geographic-prospecting.webp"
                    alt="A woman pointing at a large desktop monitor that displays a map interface scattered with several blue location drop pins."
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ padding: "8px", borderRadius: "8px", background: "rgba(var(--color-blue-mid-rgb), 0.1)", color: "var(--color-blue-mid)" }}>
                    <MapPin style={{ width: "20px", height: "20px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    1. Difficulties in Finding Clinics in Different Areas
                  </h3>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Sales teams had to search for suitable clinics in each new area. They had to repeat the research process every time they entered a new market.
                </p>
                <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                  The tasks included:
                </p>
                <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li>Searching online directories.</li>
                  <li>Making lists of possible clinics.</li>
                  <li>Finding clinic websites and social media profiles.</li>
                  <li>Reviewing staff profiles.</li>
                  <li>Collecting contact details.</li>
                </ul>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  As Miguel targeted more areas, the amount of manual work increased.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  He needed a repeatable way to find clinics without starting the research process from scratch each time.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Sales prospecting automation can help teams find and organize potential customers across different markets. It can also support better sales lead management processes as the target market grows.
                </p>
              </div>

              {/* Challenge 2 */}
              <div className="premium-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ position: "relative", width: "100%", height: "220px", borderRadius: "12px", overflow: "hidden", marginBottom: "8px" }}>
                  <Image
                    src="/images/case-studies/miguel/challenge-generic-outreach.webp"
                    alt="A stressed-looking woman staring at her laptop, surrounded by floating graphics of generic message windows marked with a red 'X' to indicate failure or rejection."
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ padding: "8px", borderRadius: "8px", background: "rgba(var(--color-green-rgb), 0.1)", color: "var(--color-green)" }}>
                    <MessageSquare style={{ width: "20px", height: "20px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    2. Messages Were Not Personal Enough
                  </h3>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Many standard sales messages do not explain why a service may be useful to a specific prospect.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Previously, the sales team&apos;s messages did not always include details about each clinic&apos;s services, staff, or target market.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Clinic owners could often tell when a message was generic.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Miguel wanted a more personal approach. Messages needed to use proper research about each clinic rather than start with a general statement.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  <Link href="/resources/blog/how-to-automate-your-sdr-workflow-with-ai" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    AI for sales prospecting
                  </Link>{" "}
                  can help teams research businesses and create more relevant messages. With AI-powered sales processes, teams can use business information to make their outreach more personal.
                </p>
              </div>

              {/* Challenge 3 */}
              <div className="premium-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ position: "relative", width: "100%", height: "220px", borderRadius: "12px", overflow: "hidden", marginBottom: "8px" }}>
                  <Image
                    src="/images/case-studies/miguel/challenge-keeping-up-with-followups.webp"
                    alt="A workflow diagram illustrating a process moving from an initial audience and a rejected message to a series of automated, successful calendar and checklist actions."
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ padding: "8px", borderRadius: "8px", background: "rgba(var(--color-blue-mid-rgb), 0.1)", color: "var(--color-blue-mid)" }}>
                    <Clock style={{ width: "20px", height: "20px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    3. Follow-Ups Were Hard to Manage
                  </h3>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Not every clinic replied to the first message. Many sales processes need follow-up messages to keep the conversation going.
                </p>
                <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                  Miguel wanted to use this follow-up plan:
                </p>
                <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                  <li><strong>Day 3:</strong> Share more useful information.</li>
                  <li><strong>Day 5:</strong> Send a case study or video sales letter (VSL).</li>
                  <li><strong>Day 7:</strong> Send a polite final follow-up.</li>
                </ul>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  The sales team had to track these dates across many LinkedIn conversations.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Sometimes, follow-ups were delayed or missed. This made it harder to keep in touch with potential customers.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  <Link href="/resources/blog/sales-workflow-automation-complete-guide-2026" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    Sales process automation
                  </Link>{" "}
                  can help teams send follow-ups at the right time. These features are useful in sales automation tools, especially when teams manage many leads at once.
                </p>
              </div>

              {/* Challenge 4 */}
              <div className="premium-card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ position: "relative", width: "100%", height: "220px", borderRadius: "12px", overflow: "hidden", marginBottom: "8px" }}>
                  <Image
                    src="/images/case-studies/miguel/challenge-identify-real-interests.webp"
                    alt="A woman looking thoughtfully at her laptop, with a graphical overlay showing multiple user profile cards being routed into an AI processing system."
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ padding: "8px", borderRadius: "8px", background: "rgba(var(--color-green-rgb), 0.1)", color: "var(--color-green)" }}>
                    <UserCheck style={{ width: "20px", height: "20px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    4. Leads Needed Faster Qualification
                  </h3>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  When a clinic showed interest, the sales team still had more work to do.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  They needed to understand the clinic&apos;s needs and identify the decision-maker. They also had to check whether the clinic was a suitable lead and arrange a meeting.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  All discussion and lead details also needed to be saved in the CRM.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  Without a connected process, leads could wait for a team member to become available. Miguel needed a tool that could respond quickly, qualify leads, and update the sales records.
                </p>
                <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                  A connected sales automation CRM process can move lead details into the CRM. This reduces the need for staff to enter the same information by hand.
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
                letterSpacing: "-0.02em",
              }}
            >
              The Solution: AI-led Lead Generation and Sales Tool
            </h2>
            <div
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
                marginBottom: "32px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                <Link href="/" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  ScalePods
                </Link>{" "}
                built one connected system for clinic research, lead generation, follow-ups, and lead qualification.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Miguel used a central sheet to select the areas and clinic types he wanted to target. The tool then collected and improved clinic data. It also created personal introductory messages.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                A team member reviewed each message. Once approved, the tool managed LinkedIn outreach and follow-ups.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                If a clinic showed interest, the AI Concierge started the lead qualification process. It then sent the relevant details to Pipedrive CRM.
              </p>
              <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
                The solution had five main parts.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                The system is an example of{" "}
                <Link href="/resources/blog/how-to-implement-sales-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  <strong>sales workflow automation</strong>
                </Link>
                . It connects research, messaging, follow-ups, and lead qualification. This is how sales process automation software can help teams manage the full sales process.
              </p>
            </div>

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
                  <div className="lg:col-span-7" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-blue-mid)", padding: "4px 8px", borderRadius: "6px", background: "rgba(var(--color-blue-mid-rgb), 0.1)" }}>
                        ENGINE 01
                      </span>
                      <h3 style={{ fontSize: "22px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                        Engine 01: Clinic Lead Identification and Data Enhancement
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      The first step was to find clinics that matched Miguel&apos;s chosen areas and clinic types.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      Miguel could select the areas and types of clinics he wanted to target. The tool then used an automated scraper to collect clinic data from open and commercial online directories.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      Licensed data tools were also used to add more information.
                    </p>
                    <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                      The data included:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                      <li>Instagram profiles.</li>
                      <li>Facebook profiles.</li>
                      <li>LinkedIn profiles.</li>
                      <li>Staff email addresses from the data enhancement tool.</li>
                      <li>Telephone numbers.</li>
                    </ul>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      The tool collected and organized this information in one format. This made it easier to create and review sales messages.
                    </p>
                    <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                      Advantages
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Custom areas and clinic types:</strong> Miguel could change the areas and clinic types through the central sheet.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>More complete data:</strong> The tool used different sources to collect more details about each clinic.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Organized information:</strong> The data was stored in a clear format. This made it easier to create and review messages.</li>
                    </ul>
                  </div>
                  <div className="lg:col-span-5">
                    <div style={{ position: "relative", width: "100%", height: "260px", borderRadius: "12px", overflow: "hidden" }}>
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
                    <div style={{ position: "relative", width: "100%", height: "260px", borderRadius: "12px", overflow: "hidden" }}>
                      <Image
                        src="/images/case-studies/miguel/engine-02-personalise-outreach.webp"
                        alt="A graphical workflow showing an AI icon automatically generating a personalised email or text document."
                        fill
                        sizes="(max-width: 768px) 100vw, 450px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-7 order-1 lg:order-2" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-green)", padding: "4px 8px", borderRadius: "6px", background: "rgba(var(--color-green-rgb), 0.1)" }}>
                        ENGINE 02
                      </span>
                      <h3 style={{ fontSize: "22px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                        Engine 02: Personalised Messages Reviewed by People
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      The tool used clinic data to create personal messages.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      It reviewed clinic websites and recent social media posts to find useful details, such as:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                      <li>Services offered.</li>
                      <li>How the clinic presents its services.</li>
                      <li>Staff profiles and qualifications.</li>
                      <li>Clinic achievements and other useful details.</li>
                    </ul>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      The AI used this information to write an introductory message for each clinic.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      However, the tool did not send messages automatically. It first showed them on a review dashboard.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      A staff member could check, approve, or change each message before it was sent.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      This human review helped improve message quality. It also allowed staff to stay in control of the messages sent to clinics.
                    </p>
                    <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                      Advantages
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Personal message:</strong> Messages used accurate information about each clinic.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Human review:</strong> Staff checked messages before they were sent.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Consistent personalization:</strong> Each message was based on the clinic&apos;s services and profile.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Engine 03 */}
              <div className="premium-card" style={{ padding: "32px" }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-blue-mid)", padding: "4px 8px", borderRadius: "6px", background: "rgba(var(--color-blue-mid-rgb), 0.1)" }}>
                        ENGINE 03
                      </span>
                      <h3 style={{ fontSize: "22px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                        Engine 03: LinkedIn Engagement Through Unipile
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      After messages were approved, the tool used Unipile&apos;s LinkedIn API to manage connection requests and messages.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      Each account had a daily limit of around 15-20 actions. Actions were also sent at different times, with random gaps between them.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      These limits gave the team more control over its outreach activity.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      This cannot guarantee that LinkedIn will never restrict an account. However, the pilot showed a more controlled way to manage activity.
                    </p>
                    <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                      Advantages
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Automatic message sending:</strong> Staff did not need to copy and paste each message by hand.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Controlled activity:</strong> Daily limits helped keep outreach activity within the planned level.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Consistent process:</strong> Connection requests and messages followed the same process.</li>
                    </ul>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      This type of outbound sales automation helps teams manage outreach across different accounts. It also shows how sales automation solutions can combine automated tasks with human review.
                    </p>
                  </div>
                  <div className="lg:col-span-5">
                    <div style={{ position: "relative", width: "100%", height: "260px", borderRadius: "12px", overflow: "hidden" }}>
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
                    <div style={{ position: "relative", width: "100%", height: "260px", borderRadius: "12px", overflow: "hidden" }}>
                      <Image
                        src="/images/case-studies/miguel/engine-04-automated-follow-up.webp"
                        alt="A workflow diagram illustrating a process moving from an initial audience and a rejected message to a series of automated, successful calendar and checklist actions."
                        fill
                        sizes="(max-width: 768px) 100vw, 450px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-7 order-1 lg:order-2" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-green)", padding: "4px 8px", borderRadius: "6px", background: "rgba(var(--color-green-rgb), 0.1)" }}>
                        ENGINE 04
                      </span>
                      <h3 style={{ fontSize: "22px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                        Engine 04 Automated Follow-Ups and Reply Classification
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      Not every clinic replied to the first message. So, the tool followed a set schedule for leads that did not respond.
                    </p>
                    <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                      The follow-ups were sent on:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                      <li><strong>Day 3:</strong> With extra information.</li>
                      <li><strong>Day 5:</strong> With a case study or video sales letter (VSL).</li>
                      <li><strong>Day 7:</strong> With a polite final message.</li>
                    </ul>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      When a clinic replied, the AI reviewed and classified the response.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      The tool also recognized automatic and out-of-office replies. It moved these replies to email so they did not fill the main LinkedIn message stream.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      During the pilot, four automatic replies were redirected.
                    </p>
                    <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                      Advantages
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Automatic follow-ups:</strong> Messages were sent according to the planned schedule.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Clear message stream:</strong> Automatic and out-of-office replies were kept separate from genuine sales lead responses.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Better response tracking:</strong> The tool helped identify positive replies and other responses.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Engine 05 */}
              <div className="premium-card" style={{ padding: "32px" }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-blue-mid)", padding: "4px 8px", borderRadius: "6px", background: "rgba(var(--color-blue-mid-rgb), 0.1)" }}>
                        ENGINE 05
                      </span>
                      <h3 style={{ fontSize: "22px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                        Engine 05: AI Concierge and Pipedrive CRM Lead Qualification
                      </h3>
                    </div>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      When a clinic showed genuine interest, the AI Concierge replied in less than one minute.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      It then used the BANT method to check whether the clinic was a suitable lead.
                    </p>
                    <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-bright)", margin: 0 }}>
                      BANT covers four areas:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Budget:</strong> Does the clinic have the money to use the service?</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Authority:</strong> Is the person contacted involved in making buying decisions?</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Need:</strong> Does the clinic have a business need for the service?</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Timeline:</strong> When does the clinic plan to move forward?</li>
                    </ul>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      The AI Concierge collected this information through the conversation.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      After qualifying a lead, the tool allowed the clinic to book an appointment through Calendly. It also updated Pipedrive CRM with the lead&apos;s details, appointment, and discussion information.
                    </p>
                    <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: 1.7, margin: 0 }}>
                      This connected LinkedIn outreach with the next steps in the sales process.
                    </p>
                    <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-bright)", margin: "4px 0 0" }}>
                      Advantages
                    </p>
                    <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", color: "var(--color-text-muted)", listStyleType: "disc" }}>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Fast replies:</strong> Leads received a response in less than one minute.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Clear lead qualification:</strong> The BANT method helped collect useful details about each lead.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Less manual CRM work:</strong> Lead and appointment details were sent to Pipedrive.</li>
                      <li><strong style={{ color: "var(--color-text-bright)" }}>Easy appointment booking:</strong> Suitable leads could book meetings through Calendly.</li>
                    </ul>
                  </div>
                  <div className="lg:col-span-5">
                    <div style={{ position: "relative", width: "100%", height: "260px", borderRadius: "12px", overflow: "hidden" }}>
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

            {/* Closing Solution Summary & Internal Link */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "36px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.7 }}>
              <p style={{ margin: 0 }}>
                ScalePods also provides{" "}
                <Link href="/solutions/sales-workflow-automation" style={{ color: "var(--color-blue-mid)", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  Sales Workflow Automation
                </Link>
                . This can connect sales research, lead generation, qualification, and CRM tasks.
              </p>
              <p style={{ margin: 0 }}>
                This wider approach to automation in sales can help businesses reduce repeated manual work. It also helps connect prospecting, lead management, and CRM updates.
              </p>
            </div>
          </div>

          {/* ── Conversion CTA Banner ── */}
          <div
            className="premium-card"
            style={{
              padding: "48px 36px",
              marginBottom: "80px",
              background: "linear-gradient(135deg, rgba(var(--color-blue-mid-rgb), 0.08) 0%, rgba(var(--color-green-rgb), 0.05) 100%)",
              border: "1px solid rgba(var(--color-blue-mid-rgb), 0.2)",
            }}
          >
            <div style={{ maxWidth: "780px", margin: "0 auto", textAlign: "center" }}>
              <h2
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "clamp(24px, 3.2vw, 34px)",
                  fontWeight: 700,
                  color: "var(--color-text-bright)",
                  marginBottom: "18px",
                }}
              >
                Interested in Creating an AI-led Lead Generation Tool?
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "15.5px", color: "var(--color-text-muted)", lineHeight: 1.7, marginBottom: "28px" }}>
                <p style={{ margin: 0 }}>
                  Manual lead research, generic messages, and missed follow-ups can make sales growth harder.
                </p>
                <p style={{ margin: 0, fontWeight: 600, color: "var(--color-text-bright)" }}>
                  ScalePods builds AI-led sales workflow tools that help businesses:
                </p>
                <ul
                  style={{
                    margin: "0 auto",
                    paddingLeft: "20px",
                    display: "inline-flex",
                    flexDirection: "column",
                    gap: "4px",
                    textAlign: "left",
                    listStyleType: "disc",
                  }}
                >
                  <li>Find suitable sales leads.</li>
                  <li>Add useful details to lead data.</li>
                  <li>Create personal messages.</li>
                  <li>Qualify leads.</li>
                  <li>Update CRM records.</li>
                </ul>
                <p style={{ margin: 0 }}>
                  A business may want to reach clinics, professional services firms, or other B2B markets. In each case, the aim is to reduce manual work while keeping people involved in important decisions.
                </p>
                <p style={{ margin: 0 }}>
                  Businesses looking at{" "}
                  <Link href="/resources/blog/best-sales-automation-software-2026" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    sales automation software
                  </Link>{" "}
                  can explore how connected workflows support lead generation, outreach, and CRM updates. The right sales automation tools should support the sales team and allow people to review important actions.
                </p>
                <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)" }}>
                  Book a Discovery Call to explore how an automated sales lead generation workflow might help your sales team.
                </p>
              </div>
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
                  transition: "all 0.3s ease",
                }}
                className="hover:opacity-90"
              >
                Book a Discovery Call <ArrowUpRight style={{ width: "18px", height: "18px" }} />
              </Link>
            </div>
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
                letterSpacing: "-0.02em",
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

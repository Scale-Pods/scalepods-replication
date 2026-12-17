"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Workflow,
  BarChart3,
  Info,
  CheckCircle2,
  FileCheck,
  AlertTriangle,
  Lock,
  History,
} from "lucide-react";
import AnimatedMetric from "@/components/ui/AnimatedMetric";
import BlogFaqAccordion from "@/components/ui/BlogFaqAccordion";

interface LootahProps {
  faqs?: Array<{ q: string; a: string }>;
}

const defaultFaqs = [
  {
    q: "1. What is procurement automation?",
    a: "Procurement automation employs technology to automate and manage procurement procedures. These can include purchase order processing, supplier data handling, price analysis, reporting, and auditing. It can therefore help organizations further minimize manual effort and better manage procurement data.",
  },
  {
    q: "2. How did ScalePods achieve a 95% time saving on Lootah’s purchase order processing?",
    a: "ScalePods deployed a 3-stage ‘Smart Import’ procedure. Staff can paste original purchase order data into the platform. Columns and data are then automatically aligned, and data is subsequently categorized as new, updated, and/or aligned. Batches can be processed in under 2 minutes, as opposed to the former 30–45 minutes.",
  },
  {
    q: "3. How does automated supplier pricing analysis work?",
    a: "New supplier pricing is compared with existing procurement data. Analysis can then highlight materials and/or line items for which supplier pricing has been altered on more than one occasion or has risen substantially. Staff can then further analyze such data.",
  },
  {
    q: "4. What is a procurement management system?",
    a: "A procurement management system can be used by businesses to effectively manage procurement data and procedures. Depending on its features, it can provide functionality in relation to purchase order handling, supplier data, supplier pricing analysis, reporting and access controls, alongside auditing.",
  },
  {
    q: "5. How does procurement automation improve data visibility?",
    a: "A centralized procurement dashboard is utilized to collate key procurement data. Senior management can then analyze statistics such as total procurement expenditure, current suppliers, and purchase order line items. Unlike previously, they no longer have to await manually generated reports to obtain this information.",
  },
  {
    q: "6. Why is an audit function important?",
    a: "It assists organizations in monitoring data governance. By recording who made data amendments and when, it further promotes staff accountability. It also facilitates the analysis of data variation.",
  },
  {
    q: "7. Is it possible to automate procurement workflows for construction and manufacturing businesses?",
    a: "Yes. Typically, such businesses process high volumes of purchase orders, supplier pricing, and materials data. Automation can be used within manufacturing and purchase to help gather data. It can also assist in recognizing supplier pricing changes and improving reporting. Workflow automation fits your team's real buying steps and data needs. For more information, explore our AI Automation for Manufacturing solution.",
  },
  {
    q: "8. How can a business begin to automate procurement workflows?",
    a: "Initially, establish which procurement processes consume the greatest amount of time. Consider how purchase orders are handled, where supplier data is held, how supplier pricing is analyzed, and how reports are compiled. This will then enable a business to determine which workflows to automate.",
  },
];

const listStyle: React.CSSProperties = {
  margin: "0",
  paddingLeft: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  color: "var(--color-text-muted)",
  fontSize: "15px",
  lineHeight: 1.6,
};

const cardListStyle: React.CSSProperties = {
  margin: "0",
  paddingLeft: "18px",
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  color: "var(--color-text-muted)",
  fontSize: "13px",
  lineHeight: 1.55,
};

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
          Lootah Group Automated Their Purchase Process and Cut the Time to Process Purchase Orders by 95%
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
              margin: "0 0 4px 0",
              letterSpacing: "-0.01em",
            }}
          >
            Introduction
          </h2>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Many organizations deal with purchase data. Staff need to process POs, analyze pricing, and maintain purchasing data. For the Lootah Group of Companies, as they grew, staff felt that the manual processes were taking time. This involved analyzing and reporting purchase data, which was contained within different spreadsheets.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            There was a backlog, and it became harder to monitor purchase expenditure.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            They wished to automate their order processes, but in a manner that lessens manual effort.
          </p>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            ScalePods delivered a centralized procurement automation solution. The processes included PO processing, pricing analysis, reporting, and auditing.
          </p>
          <p style={{ margin: "4px 0 0 0", fontWeight: 600, color: "var(--color-text-bright)" }}>
            Benefits included:
          </p>
          <ul style={listStyle}>
            <li>Previously, batches of purchase orders were being processed in 30–45 minutes. This is now completed in under 2 minutes.</li>
            <li>Those with estimated unapproved price rises between 2 and 5% were marked for analysis.</li>
            <li>Senior staff members were able to refer to one dashboard for current buying data.</li>
            <li>Staff could be set at different levels of access to buying data. There was an audit function to show who had made what alterations to the data.</li>
          </ul>
          <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
            Staff were thus better enabled to manage procurement data. Senior management also had increased clarity around expenditure.
          </p>
          <p style={{ margin: 0, fontWeight: 500, color: "var(--color-text-bright)", textAlign: "justify", textJustify: "inter-word" }}>
            This shows automation in procurement, where linked steps cut manual work and made data easier to reach.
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
              Estimated supplier price rises flagged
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
              src="/reviews/TASLIM.webp"
              alt="Taslim Kausar Attar - Property Manager at Lootah Group of Companies"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
            />
            <div
              className="taslim-overlay"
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
              <div className="taslim-name" style={{ fontWeight: 700, fontSize: "15px", lineHeight: 1.2, marginBottom: "2px" }}>
                Taslim Kausar Attar
              </div>
              <div className="taslim-title" style={{ fontSize: "12px", fontWeight: 500 }}>
                Property Manager at Lootah Group of Companies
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
                  src="/brands/lootah-group.png"
                  alt="Lootah Group of Companies Logo"
                  style={{
                    height: "36px",
                    width: "auto",
                    objectFit: "contain",
                  }}
                />
              </div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)" }}>
                Lootah Group of Companies
              </div>
            </div>

            <blockquote
              style={{
                fontSize: "clamp(15px, 1.7vw, 18.5px)",
                fontWeight: 400,
                lineHeight: 1.6,
                color: "var(--color-text-bright)",
                fontStyle: "normal",
                margin: 0,
                textAlign: "justify",
                textJustify: "inter-word",
              }}
            >
              “I have been trying to find a solution to create a procurement website that matches my vision and requirements, and is a step up from e-learning with current AI automation. Scalepods has fulfilled all the requirements...It was a great experience working with everyone at Scalepods. Would like to especially thank Mr. Adnan Shaikh and Mr. Raunak Kumar for listening to all my requirements and assuring me that they would be fulfilled, and Mr. Viraj Goswami and Mr. Mithul are the brains behind creating a fantastic website that not only fulfills the procurement need, dashboard, and comparison of price with new and previous data, but also provides WhatsApp as well as email connectivity to get new quotations. Thank you so much, everyone, at Scalepods.”
            </blockquote>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "var(--color-border)" }} />

        {/* Company Metadata Footer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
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
              Client Profile
            </h3>
            <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
              Based in Dubai, UAE, the Lootah Group of Companies is a multi-sector organization across construction, procurement, real estate, and industrial trading—requiring structured handling of supplier pricing, materials, purchase orders, and automated procurement oversight.
            </p>
          </div>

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
              {["PO Automation", "Smart PO Import", "Price Variance Tracking", "Spend Dashboard", "RBAC", "AI Audit Trail"].map((tag) => (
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

          {/* ── About Lootah Group of Companies Section ── */}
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
              About Lootah Group of Companies
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65 }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Based in Dubai, UAE, the Lootah Group of Companies is a multi-sector organization. It includes construction, procurement, real estate, and industrial trading.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Each sector involves significant procurement. Staff analyze and report on supplier pricing, materials, and purchase orders.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                As organizations grow, there is a need for accurate and accessible data.
              </p>
              <p style={{ margin: "4px 0 0 0", color: "var(--color-text-bright)", fontWeight: 500 }}>
                They sought a centralized purchase system that would allow staff to:
              </p>
              <ul style={listStyle}>
                <li>Process purchase orders.</li>
                <li>Compare supplier pricing.</li>
                <li>Recognize unusual material pricing.</li>
                <li>Monitor and analyze procurement and expenditure.</li>
                <li>Provide differing levels of access to data.</li>
                <li>Maintain an accurate audit of data alterations.</li>
              </ul>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                ScalePods devised a procurement automation solution that fulfilled these requirements.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                A centralized system supports automated procurement by putting together buying and supplier records.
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
              Challenge
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "40px" }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Prior to automation, Excel was largely used within Lootah for procurement. Staff also had to manually input data.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Data had to then be transferred between spreadsheets. Comparisons also had to be carried out manually. Reports additionally had to be compiled. There were therefore four primary issues with the procurement process.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Challenge Card 1 */}
              <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/lootah/challenge-po-batch-time.png"
                    alt="Manual procurement process with 30-45 minute PO batch processing latency"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    1. Processing batches of purchase orders was time-consuming
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                    Often, purchase order data was received in differing formats. Staff had to:
                  </p>
                  <ul style={cardListStyle}>
                    <li>Transfer data between spreadsheets.</li>
                    <li>Ensure column and material headings were aligned.</li>
                    <li>Compare fresh data with historic information.</li>
                    <li>Identify both new and altered data.</li>
                    <li>Validate data.</li>
                  </ul>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Up to 45 minutes could be spent processing a batch of purchase orders. Such time-consuming procedures hampered procurement processes and reduced the time available for staff to analyze procurement data.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Lootah sought an automated purchase order process. The system automatically collects and organizes data, removing the need to enter it manually. Automated data processing can help businesses manage large volumes while decreasing manual tasks.
                  </p>
                </div>
              </div>

              {/* Challenge Card 2 */}
              <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    2. Identifying supplier pricing alterations was challenging
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Thousands of different materials exist for which supplier pricing may be altered. Even a small increase in the price of commonly used materials can raise overall buying costs.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Yet it was not always easy to recognize pricing alterations within extensive spreadsheets. Without an automated comparison tool, staff risked not identifying supplier pricing changes and could spend considerable time attempting to do so.
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Lootah needed an easy way to find big changes in supplier prices and alert the team. This kind of supply chain workflow automation helps the team track orders and spot shifts.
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
              <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "100%", height: "200px", borderRadius: "16px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/lootah/challenge-executive-waiting.png"
                    alt="Construction procurement team reviewing spreadsheets and manual reports before procurement process automation"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    3. Senior management had to wait several days for procurement reports
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0 }}>
                    Senior members of staff wanted to access key procurement data, such as:
                  </p>
                  <ul style={cardListStyle}>
                    <li>Total procurement expenditure.</li>
                    <li>Current suppliers.</li>
                    <li>Purchase order line items.</li>
                    <li>Material pricing.</li>
                  </ul>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    However, this data was held across different spreadsheets. Compiling an integrated report could take around 2–3 days. By then, some data may already have changed. So they wanted one central report view to make buying data easier to access.
                  </p>
                </div>
              </div>

              {/* Challenge Card 4 */}
              <div className="premium-card" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div className="internal-panel" style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0, lineHeight: 1.3 }}>
                    4. Data governance and staff accountability were challenging
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Various staff had access to and could alter shared spreadsheets. It was therefore sometimes hard to effectively monitor data governance. Staff wanted to know:
                  </p>
                  <ul style={cardListStyle}>
                    <li>Who altered supplier pricing?</li>
                    <li>When was procurement data amended?</li>
                    <li>What data was altered?</li>
                    <li>Who implemented the amendment?</li>
                  </ul>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Controlled access and an accurate audit function were required. The new buying system needed to provide effective data governance and staff accountability.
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
              Solution
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "40px" }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                ScalePods built a central buying automation system that fit how the company already worked. Moving past Excel was not just about shifting data into another database. Rather, the new system aimed to create an integrated procurement function. This would allow staff to collate data and further minimize manual effort. It would also enhance data visibility.
              </p>
              <p style={{ margin: 0, color: "var(--color-text-bright)", fontWeight: 500 }}>
                The platform provided:
              </p>
              <ul style={listStyle}>
                <li>Procurement data.</li>
                <li>Supplier and material data.</li>
                <li>Automated data alignment and categorization.</li>
                <li>Procurement analysis.</li>
                <li>Executive reporting.</li>
                <li>Access controls.</li>
                <li>Auditing and validation.</li>
              </ul>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                We used business process automation to link routine tasks with reporting and executive tools. We also applied AI principles from manufacturing process automation. Industry uses structured data and system integration to help companies manage complex workflows.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                These ideas also apply to manufacturing process automation. There, connected data and systems help manage complex operations. You can learn more about{" "}
                <Link href="/solutions/manufacturing-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  AI automation for manufacturing
                </Link>
                .
              </p>
            </div>

            {/* Solution Block 1: Centralized data */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "2px" }}>
                    <Workflow style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    1. Centralized data
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Staff can open one central place for buying data. Instead of switching between many spreadsheets, staff can check all data in one place. Standardization was implemented for:
                  </p>
                  <ul style={cardListStyle}>
                    <li>The input of purchase order data.</li>
                    <li>The alignment of new data with existing information.</li>
                    <li>Identification of supplier pricing alterations.</li>
                    <li>Procurement data analysis.</li>
                    <li>Staff access and data amendment.</li>
                  </ul>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    These clear rules make it easy to compare and check data. It also builds a strong base for buying and workflow automation. A central{" "}
                    <Link href="/resources/blog/the-future-of-workflows-why-ai-automation-sets-the-standard-in-2026" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      workflow automation platform
                    </Link>{" "}
                    can also help with operations automation by linking info and daily tasks across teams.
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

            {/* Solution Block 2: 3 Stage Smart Import Procedure */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 order-2 md:order-1" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/lootah/solution-smart-import-workflow.png"
                    alt="ScalePods purchase order import workflow for importing, matching, and classifying procurement data"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </div>
                <div className="md:col-span-6 order-1 md:order-2" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "2px" }}>
                    <FileCheck style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    2. 3 Stage Smart Import Procedure
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 }}>
                    Entering buying data used to be one of Lootah&apos;s biggest bottlenecks. Staff had to manually move data between spreadsheets, align columns, and compare data. ScalePods therefore deployed a 3-stage Smart Import procedure:
                  </p>
                  <ul style={{ listStyle: "none", padding: 0, margin: "4px 0", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <li style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.5 }}>
                      <strong style={{ color: "var(--color-text-bright)" }}>Stage 1 – Paste:</strong> Staff paste raw purchase order data directly instead of manually moving data between sheets, lining up columns, and comparing figures by hand. This limits the necessity for staff to continually input data.
                    </li>
                    <li style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.5 }}>
                      <strong style={{ color: "var(--color-text-bright)" }}>Stage 2 – Smart Align:</strong> Columns and data are automatically aligned with relevant existing data. New data is also compared against historic procurement data. This assists staff to recognize data modifications and enables better data governance.
                    </li>
                    <li style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.5 }}>
                      <strong style={{ color: "var(--color-text-bright)" }}>Stage 3 – Categorize:</strong> New data is categorized as either <strong>New</strong> (it has not been seen previously), <strong>Updated</strong> (existing data has been altered), or <strong>Aligned</strong> (it corresponds to existing data).
                    </li>
                  </ul>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Overall, batches can be processed in under 2 minutes. This equates to an approximate 95% time saving on the former 30–45 minute procedure. Less manual effort is required, and staff can more readily access well-structured procurement data. This is one example of intelligent process automation—where technology helps organize information and reduce repetitive work—alongside{" "}
                    <Link href="/resources/blog/business-process-automation-ai-replace-manual-workflows" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      AI business process automation
                    </Link>{" "}
                    and business process automation tools supporting day-to-day procurement activities.
                  </p>
                </div>
              </div>
            </div>

            {/* Solution Block 3: Automatic supplier pricing analysis */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "2px" }}>
                    <AlertTriangle style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    3. Automatic supplier pricing analysis
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Checking supplier prices across thousands of bought materials can be tricky. The platform includes two tools to help staff spot supplier price changes:
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div className="internal-panel" style={{ padding: "12px 16px", borderRadius: "10px" }}>
                      <div style={{ fontSize: "13.5px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "4px" }}>
                        Multi-Change Item Analysis
                      </div>
                      <div style={{ fontSize: "12.5px", color: "var(--color-text-muted)" }}>
                        This flags materials whose prices changed more than once during buying runs. Instead of digging through old spreadsheets by hand, staff can quickly spot items that need a closer look.
                      </div>
                    </div>
                    <div className="internal-panel" style={{ padding: "12px 16px", borderRadius: "10px" }}>
                      <div style={{ fontSize: "13.5px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "4px" }}>
                        High Price Variance Analysis
                      </div>
                      <div style={{ fontSize: "12.5px", color: "var(--color-text-muted)" }}>
                        This identifies instances of significant supplier pricing increases. Buyers can review estimated 2% to 5% unapproved price hikes before spending more. Not every flagged price change is an error, so staff review them and decide what to do next.
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Automated price checks help staff review key spending numbers faster and more accurately. These tools support supply chain automation by making supplier and item details easier to check.
                  </p>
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

            {/* Solution Block 4: Live procurement data visibility */}
            <div className="premium-card" style={{ padding: "32px", marginBottom: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 order-2 md:order-1" style={{ borderRadius: "14px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/lootah/solution-live-spend-dashboard.png"
                    alt="Procurement analytics dashboard showing purchase quote data, material costs, and procurement spend"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </div>
                <div className="md:col-span-6 order-1 md:order-2" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ color: "var(--color-blue-mid)", marginBottom: "2px" }}>
                    <BarChart3 style={{ width: "32px", height: "32px" }} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                    4. Live procurement data visibility
                  </h3>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Previously, senior staff had to wait 2–3 days for integrated procurement reports. With the new PR Quote Data Dashboard, leaders check buying data in one place. Here, they can analyze key statistics, such as:
                  </p>
                  <ul style={cardListStyle}>
                    <li>Total expenditure.</li>
                    <li>Current suppliers.</li>
                    <li>Purchase order line items.</li>
                  </ul>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Daily, monthly, and annual data are also shown. Staff see live buying data right away instead of waiting for manual reports. Further, this assists discussion around supplier behavior, procurement, and material pricing. Fast visibility like this is a major win for supply chain and report automation and demonstrates how{" "}
                    <Link href="/resources/blog/5-ways-ai-assistants-transforming-operations" style={{ color: "var(--color-blue-mid)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      business AI solutions
                    </Link>{" "}
                    and AI and manufacturing data connectivity improve visibility across production and supply lines while supporting reporting and management oversight.
                  </p>
                </div>
              </div>
            </div>

            {/* Solution Block 5 & 6: RBAC & Audit Function Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Access controls Card */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "100%", height: "180px", borderRadius: "12px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/lootah/solution-role-based-access.png"
                    alt="ScalePods procurement system with role-based access control and user permission management"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--color-blue-mid)" }}>
                    <Lock style={{ width: "20px", height: "20px" }} />
                    <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                      5. Access controls
                    </h3>
                  </div>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Different staff members do not always require identical data access. Three types of staff access have been defined:
                  </p>
                  <div style={{ fontSize: "12.5px", color: "var(--color-text-muted)", lineHeight: 1.55, display: "flex", flexDirection: "column", gap: "4px" }}>
                    <div><strong style={{ color: "var(--color-text-bright)" }}>Admin:</strong> Full system access</div>
                    <div><strong style={{ color: "var(--color-text-bright)" }}>Editor:</strong> Procurement data input and alignment</div>
                    <div><strong style={{ color: "var(--color-text-bright)" }}>Viewer:</strong> Read-only access</div>
                  </div>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    This assists in further controlling data governance. Clearly defining staff roles also ensures that individuals are granted appropriate access.
                  </p>
                </div>
              </div>

              {/* Audit function Card */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ width: "100%", height: "180px", borderRadius: "12px", overflow: "hidden" }}>
                  <img
                    src="/images/case-studies/lootah/solution-ai-audit-history.png"
                    alt="Procurement workflow dashboard illustrating purchase quote records and tracked data changes"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--color-blue-mid)" }}>
                    <History style={{ width: "20px", height: "20px" }} />
                    <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                      6. Audit function
                    </h3>
                  </div>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Procurement data is frequently amended—such as supplier pricing, purchase orders, or materials data. Without an accurate audit function, it can be difficult to analyze why data may differ. Within the platform, an AI-based audit function monitors and logs data and alignment amendments. Staff can thereby establish:
                  </p>
                  <ul style={cardListStyle}>
                    <li>What data was amended.</li>
                    <li>When this occurred.</li>
                    <li>Who effected the amendment.</li>
                    <li>How procurement data was altered.</li>
                  </ul>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Alongside access controls, this therefore further enhances data governance.
                  </p>
                </div>
              </div>
            </div>

            {/* Source of Truth Visual Banner */}
            <div className="premium-card" style={{ padding: "28px", marginTop: "32px" }}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8">
                  <h3 style={{ fontSize: "17px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
                    Procurement Data Becomes a Source of Truth
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    PO information, supplier pricing, inventory connectivity, dashboards, user permissions, and audit records all operate within the same platform—giving Lootah one reliable source of truth across procurement operations.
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

          {/* ── Workflow Section ── */}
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
              How the procurement automation workflow operates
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
              Various elements of procurement data handling have been integrated into a structured workflow. Nine stages are involved:
            </p>

            {/* 9 Workflow Step Badges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                { step: "01", title: "1. Input", desc: "Original data on purchase orders, suppliers, and materials is input." },
                { step: "02", title: "2. Align", desc: "New columns and data are aligned with extant data." },
                { step: "03", title: "3. Categorize", desc: "Data is labeled as new, updated, or aligned." },
                { step: "04", title: "4. Analyze", desc: "Supplier pricing and procurement data are analyzed to recognize any alterations." },
                { step: "05", title: "5. Highlight", desc: "Multi-Change Item and High Price Variance Analysis identify data that may require further analysis." },
                { step: "06", title: "6. Report", desc: "Key procurement data – including total expenditure, current suppliers and purchase order line items – is shown on the executive dashboard." },
                { step: "07", title: "7. Access control", desc: "Access to, and amendment of, procurement data is determined via the Role-Based Access Control function." },
                { step: "08", title: "8. Audit", desc: "As indicated above, the audit function logs data and alignment amendments." },
                { step: "09", title: "9. Decide", desc: "Staff analyze data variations and utilize this to inform procurement decision-making." },
              ].map((item) => (
                <div
                  key={item.step}
                  className="internal-panel"
                  style={{
                    padding: "18px",
                    borderRadius: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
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

            <p style={{ fontSize: "15.5px", color: "var(--color-text-muted)", lineHeight: 1.65, marginBottom: "28px", textAlign: "justify", textJustify: "inter-word" }}>
              By integrating data handling elements, disparate data can be cohesively structured. This connected approach is an example of automation in operations, where different processes work together to support business activities.
            </p>

            {/* Workflow Diagram (Light & Dark) */}
            <div className="premium-card" style={{ width: "100%", padding: "24px", overflow: "hidden" }}>
              <img
                src="/images/case-studies/lootah/lootah-procurement-workflow.png"
                alt="ScalePods procurement automation workflow diagram showing PO ingestion, price variance, and reporting (Light)"
                style={{ width: "100%", height: "auto", borderRadius: "16px", display: "block" }}
                className="lootah-workflow-light"
              />
              <img
                src="/images/case-studies/lootah/lootah-procurement-workflow-2.png"
                alt="ScalePods procurement automation workflow diagram showing PO ingestion, price variance, and reporting (Dark)"
                style={{ width: "100%", height: "auto", borderRadius: "16px", display: "block" }}
                className="lootah-workflow-dark"
              />
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Results Section ── */}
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
              Results
            </h2>

            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.65,
                marginBottom: "16px",
                maxWidth: "100%",
                textAlign: "justify",
                textJustify: "inter-word",
              }}
            >
              Implementing a centralized procurement automation solution in place of individual spreadsheets enabled the Lootah Group of Companies to both enhance and increase the visibility of their procurement functioning.
            </p>
            <p style={{ fontSize: "16px", fontWeight: 600, color: "var(--color-text-bright)", marginBottom: "24px" }}>
              Benefits included:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Result 1 */}
              <div className="premium-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--color-blue-mid)", fontFamily: "var(--font-inter), sans-serif" }}>
                  ~<AnimatedMetric value={95} suffix="%" />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px", lineHeight: 1.3 }}>
                    A 95% time saving on batch purchase order processing
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    From 30–45 minutes down to under 2 minutes per batch.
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
                    Identification of estimated 2–5% supplier pricing increases
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Highlighted automatically for further analysis before additional spend occurs.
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
                    Live visibility &amp; instant access to procurement data
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Live data visibility on procurement expenditure, suppliers and line items via the dashboard—senior staff no longer have to await manually generated reports.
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
                    Improved data governance
                  </h3>
                  <p style={{ fontSize: "13.5px", color: "var(--color-text-muted)", lineHeight: 1.55, margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                    Enhanced via Admin/Editor/Viewer access controls and the audit function. While faster data input was a major benefit, staff were also better enabled to collate, recognize data variations, and control data access for the correct personnel.
                  </p>
                </div>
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
              <div style={{ fontSize: "12.5px", color: "var(--color-text-muted)", lineHeight: 1.55 }}>
                The 95% time saving figure is in relation to the previous manual batch processing time (of 30–45 minutes) and the new under 2-minute batch processing time. The 2–5% figure relates to the estimated supplier pricing increases which were highlighted for further analysis. It is not a definite cost-saving figure.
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
              Why Choose ScalePods for Procurement Automation?
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "16px", color: "var(--color-text-muted)", lineHeight: 1.65 }}>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Although spreadsheets can be a good way of structuring data, as organizations develop, it can become increasingly difficult to effectively manage extensive procurement data contained within separate spreadsheets.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                ScalePods designs workflows according to how businesses operate. In the Lootah Group of Companies’ case, this involved integration of purchase order input, supplier pricing analysis, procurement analysis, reporting, and auditing within a centralized platform. Value was added by resolving genuine business issues, rather than simply adding new software.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                For organizations looking to improve other business processes, automation tools for business can help connect routine tasks and information. ScalePods provides solutions for businesses looking to automate business operations and improve the way their teams work.
              </p>
              <p style={{ margin: 0, textAlign: "justify", textJustify: "inter-word" }}>
                Further information regarding how to automate document validation and operational auditing, alongside associated workflows, can be obtained via our{" "}
                <Link href="/solutions/operations-workflow-automation" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                  ScalePods Operations Workflow Automation solution page
                </Link>
                . Our{" "}
                <Link href="/resources/blog/operations-automation-guide-2026" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                  Operations Automation Guide for 2026
                </Link>{" "}
                also provides a wealth of information on how best to automate business workflows.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Frequently Asked Questions Section ── */}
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
              Frequently Asked Questions
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-muted)",
                lineHeight: 1.6,
                marginBottom: "32px",
                maxWidth: "100%",
              }}
            >
              Common questions about procurement automation, batch PO processing, supplier pricing analysis, and data governance.
            </p>

            <BlogFaqAccordion faqData={activeFaqs} />
          </div>

          {/* Divider */}
          <div style={{ height: "1px", background: "var(--color-border)", marginBottom: "80px" }} />

          {/* ── Conversion CTA Section ── */}
          <div style={{ marginBottom: "0px" }}>
            <div
              className="premium-card"
              style={{
                borderWidth: "1px 1px 1px 4px",
                borderStyle: "solid",
                borderColor: "var(--color-glass-border) var(--color-glass-border) var(--color-glass-border) var(--color-blue-mid)",
                padding: "48px 32px",
                textAlign: "center",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: "clamp(24px, 3.5vw, 36px)",
                  fontWeight: 700,
                  color: "var(--color-text-bright)",
                  marginBottom: "16px",
                  letterSpacing: "-0.02em",
                }}
              >
                Make Procurement More Efficient
              </h3>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  fontSize: "15.5px",
                  color: "var(--color-text-muted)",
                  lineHeight: 1.65,
                  marginBottom: "32px",
                  maxWidth: "720px",
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                <p style={{ margin: 0 }}>
                  Handling buying data by hand slows down decisions and makes it hard to find key facts. Like them, a central buying system cuts manual work, tracks prices, and makes data easy to find.
                </p>
                <p style={{ margin: 0 }}>
                  ScalePods collaborates with organizations to identify business issues and to design workflows accordingly. If your team spends too much time on purchase orders, price checks, or reports, it is time to upgrade your buying process. Explore how{" "}
                  <Link href="/" style={{ color: "var(--color-blue-mid)", textDecoration: "underline" }}>
                    ScalePods
                  </Link>{" "}
                  can help streamline your operations, or contact our ScalePods team.
                </p>
              </div>

              <div style={{ display: "inline-block" }}>
                <Link href="/contact" style={{ textDecoration: "none" }}>
                  <div
                    className="group text-[#0f172a]"
                    style={{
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
                      boxShadow: "0 4px 12px rgba(109, 182, 255, 0.25)",
                    }}
                  >
                    <span>Contact Our ScalePods Team</span>
                    <ArrowUpRight style={{ width: "16px", height: "16px" }} />
                  </div>
                </Link>
              </div>

              <p
                style={{
                  fontSize: "13px",
                  color: "var(--color-text-faint)",
                  marginTop: "16px",
                  marginBottom: "8px",
                }}
              >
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

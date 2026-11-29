"use client";

import Image from "next/image";
import Link from "next/link";
import { useMobile } from "@/lib/hooks";

const platformLinks = [
  { label: "About Us", href: "/about" },
  { label: "Resources", href: "/resources" },
  { label: "AI Masterclass", href: "/ai-business-automation-webinar" },
  { label: "Blog & Insights", href: "/resources/blog" },
  { label: "Contact Us", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "AI & LLM Docs", href: "/llms.txt" },
];

const solutionLinks = [
  { label: "Sales Automation", href: "/solutions/sales-workflow-automation" },
  { label: "Ops Automation", href: "/solutions/operations-workflow-automation" },
  { label: "Manufacturing AI", href: "/solutions/manufacturing-workflow-automation" },
  { label: "Real Estate AI", href: "/solutions/real-estate-workflow-automation" },
  { label: "HR Automation", href: "/solutions/hr-workflow-automation" },
  { label: "Marketing Automation", href: "/solutions/marketing-workflow-automation" },
];

const caseStudyLinks = [
  { label: "Lotus Manor Dubai", href: "/resources/case-studies/lotus-manor-real-estate-sales-automation-dubai" },
  { label: "ZV Steels India", href: "/resources/case-studies/zv-steels-recruitment-automation-tool" },
  { label: "A Squared Dubai", href: "/resources/case-studies/asquared-real-estate-sales-automation-dubai" },
  { label: "Lootah Group Dubai", href: "/resources/case-studies/lootah-group-procurement-workflow-automation" },
  { label: "Macro Media USA", href: "/resources/case-studies/macro-media-finance-workflow-automation" },
  { label: "Bennett Realty USA", href: "/resources/case-studies/bennett-realty-real-estate-workflow-automation" },
  { label: "Victory Energy USA", href: "/resources/case-studies/victory-energy-business-automation" },
  { label: "Ryan Schwartz USA", href: "/resources/case-studies/ryan-schwartz-fub-crm-automation" },
  { label: "Miguel Clinic Lead Gen", href: "/resources/case-studies/miguel-clinic-lead-generation-automation" },
  { label: "WWR Qatar", href: "/resources/case-studies/wwr-real-estate-sales-automation-qatar" },
];

import { useTheme } from "@/components/providers/ThemeProvider";
import { usePathname } from "next/navigation";

export default function Footer() {
  const isMobile = useMobile(1024);
  const { resolvedTheme } = useTheme();
  const pathname = usePathname();
  
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/ai-business-automation-webinar")) return null;
  
  return (
    <footer
      style={{
        background: "var(--color-bg-page)",
        borderTop: "1px solid var(--color-border)",
        padding: isMobile ? "48px 16px 40px" : "80px 32px 40px",
        fontFamily: "var(--font-inter), sans-serif",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Cinematic Ambient Light */}
      <div style={{
        position: "absolute",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "60%",
        height: "1px",
        background: "linear-gradient(90deg, transparent, var(--color-green), transparent)",
        boxShadow: resolvedTheme === 'dark' ? "0 0 30px 1px var(--color-green)" : "none",
        zIndex: 1,
        opacity: resolvedTheme === 'dark' ? 0.2 : 0.05
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 2 }}>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(200px, 1fr))", 
          gap: isMobile ? "36px" : "60px",
          marginBottom: isMobile ? "40px" : "60px" 
        }}>
          {/* Brand Column */}
          <div style={{ flex: 1 }}>
            <Link href="/" style={{ display: "inline-block", marginBottom: "24px" }}>
              {/* Cropped logo: 2193×377 ≈ 5.8:1 ratio */}
              <div style={{ position: "relative", width: isMobile ? "210px" : "260px", height: isMobile ? "36px" : "45px" }}>
                <Image
                  src="/scalepods-navbar-logo.webp"
                  alt="ScalePods"
                  fill
                  sizes="260px"
                  style={{
                    objectFit: "contain",
                    objectPosition: "left center",
                    filter: resolvedTheme === "dark" ? "invert(1)" : "none",
                    transition: "filter 0.3s ease",
                  }}
                />
              </div>
            </Link>
            <p style={{ 
              fontSize: "14px", 
              color: "var(--color-text-body)", 
              lineHeight: 1.6, 
              maxWidth: "320px",
              marginBottom: "24px"
            }}>
              Architecting the future of enterprise operations through autonomous Agentic AI ecosystems, enterprise process automation, and intelligent automation.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              {/* Social links with glass styling */}
              {[
                { 
                  label: "ScalePods Instagram",
                  href: "https://www.instagram.com/scalepods.co/", 
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  )
                },
                { 
                  label: "ScalePods LinkedIn",
                  href: "https://www.linkedin.com/company/scalepods-co", 
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
                    </svg>
                  )
                },
                { 
                  label: "Chat with ScalePods on WhatsApp",
                  href: "https://wa.me/919867271848?text=Hi%20ScalePods!%20I'm%20interested%20in%20discussing%20custom%20workflow%20automation%20solutions%20for%20my%20business.", 
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.5A8.5 8.5 0 0 1 13.5 20c-1.3 0-2.6-.3-3.8-.9L4 21l2-5.5A8.5 8.5 0 1 1 22 11.5z" />
                      <path d="M9 8.5c.2-.4.6-.7 1.1-.5l1.5.6c.3.1.4.5.3.8l-.5.9c.7.8 1.4 1.5 2.2 2.2l.9-.5c.3-.1.7 0 .8.3l.6 1.5c.2.5-.1.9-.5 1.1-.9.4-2.1.2-3.3-.6S9 11.2 9 8.5z" />
                    </svg>
                  )
                }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel={social.href.includes("wa.me") ? "nofollow noopener noreferrer" : "noopener noreferrer"}
                  style={{
                    width: "40px", height: "40px", borderRadius: "12px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--color-text-bright)", 
                    background: resolvedTheme === 'dark' ? "rgba(15, 23, 42, 0.6)" : "var(--color-bg-card-alt)",
                    border: resolvedTheme === 'dark' ? "1px solid rgba(255, 255, 255, 0.16)" : "1px solid rgba(15, 23, 42, 0.12)",
                    textDecoration: "none", transition: "border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease",
                    boxShadow: resolvedTheme === 'dark' ? "0 4px 12px rgba(0,0,0,0.2)" : "0 4px 12px rgba(15,23,42,0.02)",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = "var(--color-border)";
                    e.currentTarget.style.borderColor = "var(--color-green)";
                    e.currentTarget.style.color = "var(--color-green)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = "var(--color-bg-card-alt)";
                    e.currentTarget.style.borderColor = "var(--color-border)";
                    e.currentTarget.style.color = "var(--color-text-bright)";
                  }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(auto-fit, minmax(140px, 1fr))", gap: isMobile ? "28px 16px" : "32px", flex: 2 }}>
            <div>
              <h3 style={{ color: "var(--color-text-bright)", fontSize: "14px", fontWeight: 700, marginBottom: "20px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Solutions</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {solutionLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    style={{ fontSize: "13px", color: "var(--color-text-body)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-green)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "var(--color-text-body)"; }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ color: "var(--color-text-bright)", fontSize: "14px", fontWeight: 700, marginBottom: "20px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Case Studies</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {caseStudyLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    style={{ fontSize: "13px", color: "var(--color-text-body)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-green)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "var(--color-text-body)"; }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ color: "var(--color-text-bright)", fontSize: "14px", fontWeight: 700, marginBottom: "20px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Company</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {platformLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    style={{ fontSize: "13px", color: "var(--color-text-body)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-green)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "var(--color-text-body)"; }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ color: "var(--color-text-bright)", fontSize: "14px", fontWeight: 700, marginBottom: "20px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Legal &amp; AI</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {legalLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    style={{ fontSize: "13px", color: "var(--color-text-body)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = "var(--color-green)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = "var(--color-text-body)"; }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h3 style={{ color: "var(--color-text-bright)", fontSize: "14px", fontWeight: 700, marginBottom: "24px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Connect</h3>
            <a
              href="mailto:info@scalepods.co"
              style={{ 
                display: "block", 
                fontSize: "15px", 
                color: "var(--color-text-bright)", 
                fontWeight: 600, 
                textDecoration: "none",
                marginBottom: "8px"
              }}
            >
              info@scalepods.co
            </a>

          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            borderTop: "1px solid var(--color-border)",
            paddingTop: "32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <span style={{ fontSize: "13px", color: "var(--color-text-muted)" }}>
            © 2026 ScalePods AI Infrastructure. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: "24px" }}>
             <span style={{ fontSize: "11px", color: "var(--color-text-muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em" }}>Built for the future</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { 
  ChevronDown, 
  ChevronUp,
  Loader2, 
  CheckCircle2, 
  Check,
  TrendingUp,
  Building,
  Target,
  Zap,
  Download,
  ArrowRight,
  Phone,
  FileText,
  AlertTriangle,
  Play,
  RotateCcw
} from "lucide-react";
import { submitLead } from "@/lib/leadService";
import { useCountryDetection } from "@/lib/country";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMobile } from "@/lib/hooks";
import Link from "next/link";
import { BeamsBackground } from "@/components/ui/beams-background";
import dynamic from "next/dynamic";

const DownloadModal = dynamic(() => import("@/components/ui/DownloadModal"), { ssr: false });
const AuditModal = dynamic(() => import("@/components/ui/AuditModal"), { ssr: false });
const TestimonialCarousel = dynamic(() => import("@/components/ui/TestimonialCarousel"), { ssr: false });
import { BrandsMarquee } from "@/components/sections/BrandsMarquee";
import ClaudePartnership from "@/components/sections/ClaudePartnership";
import OpenAIPartnership from "@/components/sections/OpenAIPartnership";
import { FloatingPreviewCarouselWrapper } from "@/components/ui/FloatingPreviewCarouselWrapper";
import "./realestatepod.css";

// Country codes list
const countries = [
  { name: "UAE", code: "+971", flag: "🇦🇪" },
  { name: "USA", code: "+1", flag: "🇺🇸" },
  { name: "UK", code: "+44", flag: "🇬🇧" },
  { name: "India", code: "+91", flag: "🇮🇳" },
  { name: "Saudi Arabia", code: "+966", flag: "🇸🇦" },
  { name: "Qatar", code: "+974", flag: "🇶🇦" },
  { name: "Canada", code: "+1", flag: "🇨🇦" },
  { name: "Australia", code: "+61", flag: "🇦🇺" },
  { name: "Germany", code: "+49", flag: "🇩🇪" },
  { name: "France", code: "+33", flag: "🇫🇷" },
  { name: "Japan", code: "+81", flag: "🇯🇵" },
  { name: "Other", code: "Custom", flag: "🌐" },
];

const realEstateGoals = [
  "Sales Pod (Outreach & CRM)",
  "Marketing Pod (Strategy & Content)",
  "Exhibition Pod (Event Lead Capture)",
  "All Pods (Full Platform Deployment)"
];



const salesCarouselImages = [
  { id: 1, title: "Sales Intelligence Hub", heading: "Pipeline Performance Center", description: "Real-time deal flow and conversion tracking.", imageUrl: "/images/showcase/sales/Sales tool 1.png", systemLabel: "REVENUE OS" },
  { id: 2, title: "Outreach Orchestrator", heading: "Multi-Channel Outreach Pod", description: "Autonomous engagement across WhatsApp, LinkedIn and Email.", imageUrl: "/images/showcase/sales/Sales tool 2.png", systemLabel: "OUTREACH ENGINE" },
  { id: 3, title: "Conversion Analytics", heading: "Growth Analytics Engine", description: "Funnel velocity and performance monitoring.", imageUrl: "/images/showcase/sales/Sales tool 3.png", systemLabel: "ANALYTICS HUB" },
  { id: 4, title: "Lead Scoring Center", heading: "Intelligent Lead Prioritization", description: "AI-driven scoring and routing architecture.", imageUrl: "/images/showcase/sales/Sales tool 4.png", systemLabel: "GROWTH INTELLIGENCE" },
  { id: 5, title: "Agent Performance", heading: "Sales Force Command Center", description: "Monitor AI agent efficacy and viewing volume.", imageUrl: "/images/showcase/sales/Sales tool 5.png", systemLabel: "SALES OPS" },
];

const marketingCarouselImages = [
  { id: 1, title: "Campaign Intelligence", heading: "Marketing Command Center", description: "Monitor ad spend, conversion metrics, and content performance across all channels.", imageUrl: "/images/showcase/marketing/marketing-1.png", systemLabel: "MARKETING OS" },
  { id: 2, title: "Content Engine", heading: "AI Content Generation Pod", description: "Draft ad copy, social posts, and property listing descriptions automatically.", imageUrl: "/images/showcase/marketing/marketing-2.png", systemLabel: "CONTENT ENGINE" },
  { id: 3, title: "Ad Performance", heading: "Paid Ads Optimization", description: "Optimize ad creative and budget allocations automatically based on conversion data.", imageUrl: "/images/showcase/marketing/marketing-3.png", systemLabel: "ADS ANALYTICS" },
  { id: 4, title: "Lead Nurturing", heading: "Drip Campaign Engine", description: "Deliver relevant datasheets, case studies, and follow-ups to keep leads engaged.", imageUrl: "/images/showcase/marketing/marketing-4.png", systemLabel: "NURTURE LOOP" },
  { id: 5, title: "Approval Portal", heading: "Maker-Checker Workflow", description: "Review and approve AI-generated content before it goes live across channels.", imageUrl: "/images/showcase/marketing/marketing-5.png", systemLabel: "APPROVAL PORTAL" },
];

const exhibitionCarouselImages = [
  { id: 1, title: "Event Lead Capture", heading: "Exhibition Intelligence Hub", description: "OCR badge scanning and instant lead qualification at trade shows.", imageUrl: "/images/showcase/hr/shills-growth-1.png", systemLabel: "EXPO INTEL" },
  { id: 2, title: "Attendee Qualification", heading: "Smart Routing Engine", description: "Score attendee intent in real-time and alert booth teams.", imageUrl: "/images/showcase/hr/shills-growth-2.png", systemLabel: "QUALIFICATION POD" },
  { id: 3, title: "Instant Follow-Up", heading: "Automated WhatsApp & Email Dispatch", description: "Send personalized project datasheets within minutes of contact.", imageUrl: "/images/showcase/hr/shills-growth-3.png", systemLabel: "ENGAGEMENT ENGINE" },
  { id: 4, title: "Exhibition Analytics", heading: "Live Performance Dashboard", description: "Track and measure real-time visitor interactions and engagement rates at the booth.", imageUrl: "/images/showcase/hr/shills-growth-4.png", systemLabel: "BOOTH ANALYTICS" },
  { id: 5, title: "Follow-Up Orchestration", heading: "Omnichannel Engagement Hub", description: "Automatically nurture leads via WhatsApp and email based on qualifying metrics.", imageUrl: "/images/showcase/hr/shills-growth-5.png", systemLabel: "NURTURING POD" },
];

// Framer motion variants
const fadeUp = (delay = 0, isMobile = false) => ({
  initial: { opacity: 0, y: isMobile ? 12 : 20, filter: isMobile ? "blur(1px)" : "blur(4px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
});

// Interactive Real Estate Sales Workflow Simulator
function RealEstateSalesFlowViz() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 5);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="sp-form-card w-full p-6 relative overflow-hidden" style={{ minHeight: "380px" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.02, backgroundImage: "radial-gradient(var(--sp-accent) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
      
      <div className="flex justify-between items-center mb-4 border-b border-[var(--color-border-faint)] pb-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[var(--sp-accent)] animate-ping" />
          <span className="text-xs font-bold tracking-wider text-[var(--color-text-bright)] uppercase text-[var(--sp-accent)]">Sales Pod Simulation</span>
        </div>
        <button onClick={() => setStep(0)} className="text-xs text-[var(--sp-accent)] flex items-center gap-1 hover:underline">
          <RotateCcw size={10} /> Reset
        </button>
      </div>

      <div className="space-y-4">
        {/* Step 1: Portal Lead */}
        <div className={`p-3 rounded-lg border transition-all duration-300 ${step === 0 ? "border-[var(--sp-accent)] bg-[rgba(var(--sp-accent-rgb),0.06)]" : "border-[var(--color-border-faint)] opacity-60"}`}>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-text-bright)]">1. Portal Lead Ingested</span>
            {step > 0 && <CheckCircle2 size={14} className="text-[var(--sp-accent)]" />}
          </div>
          <p className="text-xs text-[var(--color-text-body)] mt-1">
            New Lead: "Alex Sollork interested in Palm Jumeirah 3BR Penthouse." (Source: Property Finder)
          </p>
        </div>

        {/* Step 2: Instant WhatsApp Init */}
        <div className={`p-3 rounded-lg border transition-all duration-300 ${step === 1 ? "border-[var(--sp-accent)] bg-[rgba(var(--sp-accent-rgb),0.06)]" : "border-[var(--color-border-faint)] opacity-60"}`}>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-text-bright)]">2. WhatsApp AI Conversation</span>
            {step > 1 ? <CheckCircle2 size={14} className="text-[var(--sp-accent)]" /> : step === 1 && <Loader2 size={12} className="animate-spin text-[var(--sp-accent)]" />}
          </div>
          <p className="text-xs text-[var(--color-text-body)] mt-1">
            {step < 1 ? "Awaiting lead..." : "AI: 'Hi Alex! Saw you wanted details on the Palm penthouse. Are you looking for investment or self-use?'"}
          </p>
        </div>

        {/* Step 3: Sentiment & Intent Scored */}
        <div className={`p-3 rounded-lg border transition-all duration-300 ${step === 2 ? "border-[var(--sp-accent)] bg-[rgba(var(--sp-accent-rgb),0.06)]" : "border-[var(--color-border-faint)] opacity-60"}`}>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-text-bright)]">3. AI Intent Scoring</span>
            {step > 2 ? <CheckCircle2 size={14} className="text-[var(--sp-accent)]" /> : step === 2 && <Loader2 size={12} className="animate-spin text-[var(--sp-accent)]" />}
          </div>
          <p className="text-xs text-[var(--color-text-body)] mt-1">
            {step < 2 ? "Awaiting response..." : "Alex: 'Self-use. Moving next quarter.' -> Intent Score: 96% HOT (Self-Use, Fast Timeline)"}
          </p>
        </div>

        {/* Step 4: Brochure & Calendly Links Dispatch */}
        <div className={`p-3 rounded-lg border transition-all duration-300 ${step === 3 ? "border-[var(--sp-accent)] bg-[rgba(var(--sp-accent-rgb),0.06)]" : "border-[var(--color-border-faint)] opacity-60"}`}>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-text-bright)]">4. Automated Viewing Booking</span>
            {step > 3 ? <CheckCircle2 size={14} className="text-[var(--sp-accent)]" /> : step === 3 && <Loader2 size={12} className="animate-spin text-[var(--sp-accent)]" />}
          </div>
          <p className="text-xs text-[var(--color-text-body)] mt-1">
            {step < 3 ? "Awaiting scoring..." : "AI delivers Penthouse PDF Brochure & schedules viewing slots on Saturday."}
          </p>
        </div>

        {/* Step 5: Finished Loop */}
        <div className={`p-3 rounded-lg border transition-all duration-300 ${step === 4 ? "border-[var(--sp-accent)] bg-[rgba(var(--sp-accent-rgb),0.06)]" : "border-[var(--color-border-faint)] opacity-60"}`}>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-text-bright)]">5. Human Agent Handoff</span>
            {step === 4 && <CheckCircle2 size={14} className="text-[var(--sp-accent)] animate-bounce" />}
          </div>
          <p className="text-xs text-[var(--color-text-body)] mt-1">
            {step < 4 ? "Awaiting booking..." : "Viewing booked for Saturday 2:00 PM. Lead synced to CRM & assigned to Senior Broker."}
          </p>
        </div>
      </div>
    </div>
  );
}

// Interactive Real Estate Marketing Campaign Optimizer Simulator
function RealEstateMarketingCampaignViz() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="sp-form-card w-full p-6 relative overflow-hidden" style={{ minHeight: "380px" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.02, backgroundImage: "radial-gradient(var(--sp-accent) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
      
      <div className="flex justify-between items-center mb-4 border-b border-[var(--color-border-faint)] pb-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[var(--sp-accent)] animate-ping" />
          <span className="text-xs font-bold tracking-wider text-[var(--color-text-bright)] uppercase text-[var(--sp-accent)]">Marketing Pod Simulation</span>
        </div>
        <button onClick={() => setStep(0)} className="text-xs text-[var(--sp-accent)] flex items-center gap-1 hover:underline">
          <RotateCcw size={10} /> Reset
        </button>
      </div>

      <div className="space-y-4">
        {/* Step 1: Insight */}
        <div className={`p-3 rounded-lg border transition-all duration-300 ${step === 0 ? "border-[var(--sp-accent)] bg-[rgba(var(--sp-accent-rgb),0.06)]" : "border-[var(--color-border-faint)] opacity-60"}`}>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-text-bright)]">1. Intelligence Audit</span>
            {step > 0 && <CheckCircle2 size={14} className="text-[var(--sp-accent)]" />}
          </div>
          <p className="text-xs text-[var(--color-text-body)] mt-1">
            Performance Analyst: "Meta ad group 'Premium Villas' CPC spiked to $1.20. ROI declining."
          </p>
        </div>

        {/* Step 2: Content Generation */}
        <div className={`p-3 rounded-lg border transition-all duration-300 ${step === 1 ? "border-[var(--sp-accent)] bg-[rgba(var(--sp-accent-rgb),0.06)]" : "border-[var(--color-border-faint)] opacity-60"}`}>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-text-bright)]">2. AI Creative Generator</span>
            {step > 1 ? <CheckCircle2 size={14} className="text-[var(--sp-accent)]" /> : step === 1 && <Loader2 size={12} className="animate-spin text-[var(--sp-accent)]" />}
          </div>
          <div className="text-[11px] text-[var(--color-text-muted)] mt-1 space-y-1">
            {step < 1 ? "Creating creatives..." : (
              <>
                <p className="text-xs text-[var(--color-text-body)]">AI drafted new copy & visual option:</p>
                <div className="p-1 rounded bg-black/30 text-[10px] italic">
                  "Luxury 3BR Villa in Palm Jumeirah. 5-year post-handover payment plan. Direct beach access."
                </div>
              </>
            )}
          </div>
        </div>

        {/* Step 3: Maker Checker Approval */}
        <div className={`p-3 rounded-lg border transition-all duration-300 ${step === 2 ? "border-[var(--sp-accent)] bg-[rgba(var(--sp-accent-rgb),0.06)]" : "border-[var(--color-border-faint)] opacity-60"}`}>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-text-bright)]">3. Maker-Checker Workflow</span>
            {step > 2 ? <CheckCircle2 size={14} className="text-[var(--sp-accent)]" /> : step === 2 && <Loader2 size={12} className="animate-spin text-[var(--sp-accent)]" />}
          </div>
          <p className="text-xs text-[var(--color-text-body)] mt-1">
            {step < 2 ? "Awaiting review..." : "Approval alert sent to Manager. Status: APPROVED (Single-click activation)"}
          </p>
        </div>

        {/* Step 4: Auto posting */}
        <div className={`p-3 rounded-lg border transition-all duration-300 ${step === 3 ? "border-[var(--sp-accent)] bg-[rgba(var(--sp-accent-rgb),0.06)]" : "border-[var(--color-border-faint)] opacity-60"}`}>
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-text-bright)]">4. Automated Multichannel Dispatch</span>
            {step === 3 && <CheckCircle2 size={14} className="text-[var(--sp-accent)] animate-bounce" />}
          </div>
          <p className="text-xs text-[var(--color-text-body)] mt-1">
            {step < 3 ? "Awaiting publish..." : "Campaign activated on Meta Ads and auto-posted across Instagram, Facebook & LinkedIn."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RealEstateWorkflowAutomationPage() {
  const isMobile = useMobile();
  const { resolvedTheme } = useTheme();

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    goal: "All Pods (Full Platform Deployment)",
    phone: "",
    countryCode: "+91",
    customCode: "",
    website: "", // Honeypot
  });

  const [loading, setLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState("Initializing...");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [showGoalPicker, setShowGoalPicker] = useState(false);
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);

  const countryPickerRef = useRef<HTMLDivElement>(null);
  const goalPickerRef = useRef<HTMLDivElement>(null);

  useCountryDetection(
    countries,
    useCallback((code: string) => setForm(prev => ({ ...prev, countryCode: code })), []),
    useCallback((code: string) => setForm(prev => ({ ...prev, customCode: code })), [])
  );

  // Click Outside hook for dropdown selectors
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (countryPickerRef.current && !countryPickerRef.current.contains(e.target as Node)) {
        setShowCountryPicker(false);
      }
      if (goalPickerRef.current && !goalPickerRef.current.contains(e.target as Node)) {
        setShowGoalPicker(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const selectGoal = (g: string) => {
    setForm(prev => ({ ...prev, goal: g }));
    setShowGoalPicker(false);
  };

  const selectCountry = (code: string) => {
    setForm(prev => ({ ...prev, countryCode: code }));
    setShowCountryPicker(false);
  };

  const runStatusUpdates = async () => {
    const statuses = [
      "Configuring Real Estate Pod settings...",
      "Analyzing CRM & lead routing channels...",
      "Syncing with n8n workflow engine...",
      "Finalizing webhook submission..."
    ];
    for (const status of statuses) {
      setLoadingStatus(status);
      await new Promise(resolve => setTimeout(resolve, 800));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!form.name || !form.email || !form.company) {
      setError("Please fill in all required fields (Name, Email, and Company).");
      setLoading(false);
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(form.email)) {
      setError("Please provide a valid work email address.");
      setLoading(false);
      return;
    }

    const dialCode = form.countryCode === "Custom" ? form.customCode : form.countryCode;
    const statusPromise = runStatusUpdates();

    const apiPromise = submitLead({
      formType: "contact_sales",
      workflowType: "operations_workflow", // maps to operations/sales pipeline
      sourcePage: "/solutions/real-estate-workflow-automation",
      name: form.name,
      email: form.email,
      phone: form.phone ? `${dialCode} ${form.phone}` : undefined,
      company: form.company,
      message: `Real Estate Goal: ${form.goal}`,
      website: form.website,
      metadata: {
        goal: form.goal,
        platform: "Real Estate Workflow Automation Page",
        workflow: "operations_workflow"
      }
    });

    const [, apiResult] = await Promise.all([statusPromise, apiPromise]);
    setLoading(false);

    if (!apiResult.success) {
      setError(apiResult.error || "Submission failed. Please verify connection and try again.");
    } else {
      localStorage.setItem("scalepods_cooldown_realestate", Date.now().toString());
      setSubmitted(true);
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      const gtmEvent = { event: "lead_form_success", event_id: apiResult.eventId, form_type: "contact_sales", source_page: "/solutions/real-estate-workflow-automation" };
      console.log("[GTM] lead_form_success →", gtmEvent);
      w.dataLayer.push(gtmEvent);
    }
  };

  const handleDownloadClick = () => {
    setIsDownloadModalOpen(true);
  };

  const handleAuditClick = () => {
    setIsAuditModalOpen(true);
  };

  const selectedCountryObj = countries.find(c => c.code === form.countryCode) || countries[0];

  return (
    <BeamsBackground className="realestatepod-container" hues={[210, 185]}>
      {/* Ambient background glow */}
      <div className="sp-ambient-bg-glow" />

      {/* Fold 1: Hero Section + Lead Gen Form */}
      <section className="sp-hero-wrapper">
        <div className="sp-hero-grid">
          {/* Hero Left Content */}
          <motion.div 
            className="sp-hero-left"
            {...fadeUp(0.1, isMobile)}
          >
            <div className="sp-hero-eyebrow" style={{ display: "flex", justifyContent: "center", width: "100%", transform: "translateY(-0.5px)" }}>
              <span style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--sp-accent)",
              }}>
                <span style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <motion.span
                    animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      background: "var(--sp-accent)",
                      boxShadow: "0 0 8px var(--sp-accent)",
                      flexShrink: 0,
                    }}
                  />
                </span>
                AI-Powered Real Estate Engine
              </span>
            </div>

            <h1 className="sp-hero-title" style={{ width: "100%", transform: "translateY(-0.5px)" }}>
              <span style={{ color: "var(--sp-accent)" }}>AI Automation for Real Estate:</span>{" "}
              <br className="sp-hero-desk-br" />
              Convert Buyers Faster, Streamline Viewing Bookings, <br className="sp-hero-br" />
              and Reduce Lost Sales Opportunities.
            </h1>

            <div className="sp-hero-desc" style={{ marginBottom: isMobile ? "20px" : "24px", textAlign: "center", marginInline: "auto" }}>
              <p style={{ margin: 0 }}>
                Property developers, brokerages, and real estate agencies face growing pressure to respond quickly to buyers. Slow replies, scattered client data, and missed follow-ups can lead to lost sales. AI for real estate helps property teams manage these challenges. It can find potential buyers, qualify inquiries, schedule property viewings, and keep sales information organized.
              </p>
              <p style={{ margin: "12px 0 0 0", opacity: 0.9 }}>
                <Link href="/" style={{ color: "var(--sp-accent)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  ScalePods
                </Link>{" "}
                builds practical real estate AI solutions for property businesses. Our AI-powered workflow pods help teams manage buyer inquiries, marketing activities, and event leads. They connect your sales processes and help your team focus on closing deals. Our modular solutions can be deployed in under 30 days.
              </p>
            </div>
            
            {/* Supporting feature bullets */}
            <div style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
              gap: isMobile ? "10px" : "12px 24px",
              marginBottom: "28px",
              width: "100%",
              maxWidth: "540px",
              marginInline: "auto"
            }}>
              {[
                "Autonomous Buyer Lead Sourcing",
                "Instant WhatsApp AI Qualification",
                "Multi-Channel Property Viewing Bookings",
                "Real-Time CRM Updates"
              ].map((bullet, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <CheckCircle2 size={15} style={{ color: "var(--sp-accent)", flexShrink: 0 }} />
                  <span style={{ fontSize: "13px", fontWeight: 500, color: "var(--color-text-bright)" }}>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mt-2 justify-center w-full">
              <motion.button 
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAuditClick} 
                className="sp-hero-cta-btn"
                style={{ cursor: "pointer" }}
              >
                Book a Free Workflow Audit <ArrowRight size={16} />
              </motion.button>
            </div>
          </motion.div>

          {/* Hero Right Lead Gen Form */}
          <motion.div 
            className="flex justify-center"
            {...fadeUp(0.3, isMobile)}
            id="deployment-form"
          >
            <div className="sp-form-card">
              {/* Dynamic Inset Shadow for Depth */}
              <div 
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "inherit",
                  boxShadow: "var(--card-shadow-inset)",
                  pointerEvents: "none"
                }} 
              />

              {submitted ? (
                // Rich Success State — matches manufacturing page
                <div id="lead-form-success" style={{ textAlign: "center", padding: "20px 0" }}>
                  <div 
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      background: "rgba(var(--sp-accent-rgb), 0.05)",
                      border: "1px solid var(--sp-accent)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 20px",
                    }}
                  >
                    <CheckCircle2 style={{ width: "24px", height: "24px", color: "var(--sp-accent)" }} />
                  </div>
                  <h2
                    className="sp-preserve-font"
                    style={{
                      fontFamily: "var(--font-sans), sans-serif",
                      fontSize: "18px",
                      fontWeight: 700,
                      color: "var(--color-text-bright)",
                      marginBottom: "12px"
                    }}
                  >
                    Workflow Audit Scheduled
                  </h2>
                  <p 
                    style={{ 
                      fontSize: "13.5px", 
                      color: "var(--color-text-muted)", 
                      lineHeight: 1.5,
                      marginBottom: "20px"
                    }}
                  >
                    Our Solutions Engineering team will reach out within 24 hours with your preliminary automation roadmap.
                  </p>
                  <div 
                    style={{ 
                      display: "inline-block", 
                      padding: "8px 16px", 
                      background: "rgba(var(--sp-accent-rgb), 0.06)", 
                      border: "1px solid rgba(var(--sp-accent-rgb), 0.2)", 
                      borderRadius: "8px", 
                      fontSize: "12px", 
                      color: "var(--sp-accent)",
                      fontWeight: 600
                    }}
                  >
                    Check your inbox for confirmation
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="sp-form-row">
                  {/* Card Title Header */}
                  <div style={{ borderBottom: "1px solid var(--color-border)", paddingBottom: "8px", marginBottom: "0px" }}>
                    <h2 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-text-bright)", margin: 0 }}>
                      Book a Free Workflow Audit
                    </h2>
                    <p style={{ fontSize: "12px", color: "var(--color-text-muted)", marginTop: "4px" }}>
                      Choose your pod below, and we&apos;ll help map your automation plan.
                    </p>
                  </div>

                  {/* Honeypot field */}
                  <div style={{ display: "none", position: "absolute", left: "-9999px", top: "-9999px" }} aria-hidden="true">
                    <input
                      type="text"
                      name="website"
                      value={form.website}
                      onChange={handleInputChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* Full Name */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <label className="sp-form-label">Full Name *</label>
                    <input 
                      type="text" 
                      name="name" 
                      required 
                      placeholder="e.g. Alex Sollork" 
                      value={form.name} 
                      onChange={handleInputChange} 
                      className="sp-input-field" 
                    />
                  </div>

                  {/* Company Name */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <label className="sp-form-label">Company Name *</label>
                    <input 
                      type="text" 
                      name="company" 
                      required 
                      placeholder="e.g. Sollork Developments" 
                      value={form.company} 
                      onChange={handleInputChange} 
                      className="sp-input-field" 
                    />
                  </div>

                  {/* Work Email */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <label className="sp-form-label">Work Email *</label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      placeholder="e.g. alex@sollork.com" 
                      value={form.email} 
                      onChange={handleInputChange} 
                      className="sp-input-field" 
                    />
                  </div>

                  {/* Target Workflow Pod Dropdown */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px", position: "relative" }} ref={goalPickerRef}>
                    <label className="sp-form-label">Target Workflow Pod *</label>
                    <button 
                      type="button" 
                      onClick={() => setShowGoalPicker(!showGoalPicker)} 
                      className="sp-dropdown-btn"
                    >
                      <span>{form.goal}</span>
                      <ChevronDown size={14} style={{ opacity: 0.6 }} />
                    </button>

                    <AnimatePresence>
                      {showGoalPicker && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.15, ease: "easeOut" }}
                          style={{
                            position: "absolute",
                            top: "100%",
                            left: 0,
                            right: 0,
                            marginTop: "6px",
                            background: "var(--color-bg-card)",
                            border: "1px solid var(--color-border)",
                            borderRadius: "10px",
                            zIndex: 100,
                            padding: "6px",
                            boxShadow: "var(--shadow-md)",
                            boxSizing: "border-box",
                            backdropFilter: "blur(16px)",
                            WebkitBackdropFilter: "blur(16px)"
                          }}
                        >
                          {realEstateGoals.map((goal, idx) => (
                            <div
                              key={idx}
                              onClick={() => selectGoal(goal)}
                              style={{
                                padding: "10px 12px",
                                borderRadius: "6px",
                                cursor: "pointer",
                                fontSize: "13px",
                                color: form.goal === goal ? "var(--sp-accent)" : "var(--color-text-body)",
                                background: form.goal === goal ? "rgba(var(--sp-accent-rgb), 0.05)" : "transparent",
                                transition: "background 0.2s"
                              }}
                              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(var(--sp-accent-rgb), 0.04)")}
                              onMouseLeave={(e) => (e.currentTarget.style.background = form.goal === goal ? "rgba(var(--sp-accent-rgb), 0.05)" : "transparent")}
                            >
                              {goal}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Phone Number with Country Picker */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <label className="sp-form-label">Work Phone / WhatsApp (Optional)</label>
                    <div style={{ display: "flex", gap: "8px", position: "relative" }}>
                      
                      {/* Country Flag Picker */}
                      <div ref={countryPickerRef} style={{ position: "relative" }}>
                        <button
                          type="button"
                          onClick={() => setShowCountryPicker(!showCountryPicker)}
                          className="sp-dropdown-btn"
                          style={{ width: "auto", minWidth: "90px", gap: "6px" }}
                        >
                          <span style={{ fontSize: "15px" }}>
                            {selectedCountryObj.flag}
                          </span>
                          <span style={{ fontSize: "13px" }}>
                            {form.countryCode === "Custom" ? "..." : form.countryCode}
                          </span>
                          <ChevronDown size={12} style={{ opacity: 0.6 }} />
                        </button>

                        <AnimatePresence>
                          {showCountryPicker && (
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 6 }}
                              transition={{ duration: 0.15, ease: "easeOut" }}
                              style={{
                                position: "absolute",
                                top: "100%",
                                left: 0,
                                marginTop: "6px",
                                background: "var(--color-bg-card)",
                                border: "1px solid var(--color-border)",
                                borderRadius: "10px",
                                width: "180px",
                                maxHeight: "180px",
                                overflowY: "auto",
                                zIndex: 100,
                                padding: "6px",
                                boxShadow: "var(--shadow-md)",
                                boxSizing: "border-box",
                                backdropFilter: "blur(16px)",
                                WebkitBackdropFilter: "blur(16px)"
                              }}
                            >
                              {countries.map((c, idx) => (
                                <div
                                  key={idx}
                                  onClick={() => selectCountry(c.code)}
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    padding: "8px 10px",
                                    borderRadius: "6px",
                                    cursor: "pointer",
                                    fontSize: "12.5px",
                                    color: form.countryCode === c.code ? "var(--sp-accent)" : "var(--color-text-body)",
                                    background: form.countryCode === c.code ? "rgba(var(--sp-accent-rgb), 0.05)" : "transparent",
                                    transition: "background 0.2s"
                                  }}
                                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(var(--sp-accent-rgb), 0.04)")}
                                  onMouseLeave={(e) => (e.currentTarget.style.background = form.countryCode === c.code ? "rgba(var(--sp-accent-rgb), 0.05)" : "transparent")}
                                >
                                  <span>{c.flag}</span>
                                  <span>{c.name} ({c.code})</span>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {form.countryCode === "Custom" && (
                        <input
                          type="text"
                          name="customCode"
                          placeholder="+..."
                          value={form.customCode}
                          onChange={handleInputChange}
                          className="sp-input-field"
                          style={{ width: "70px", padding: "0 8px", textAlign: "center" }}
                          required
                        />
                      )}

                      <input 
                        type="tel" 
                        name="phone" 
                        placeholder="Phone number" 
                        value={form.phone} 
                        onChange={handleInputChange} 
                        className="sp-input-field"
                        style={{ flex: 1 }}
                      />
                    </div>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div 
                      style={{
                        fontFamily: "var(--font-sans), sans-serif",
                        fontSize: "12px",
                        color: "var(--color-error)",
                        padding: "8px 12px",
                        background: "rgba(var(--color-error-rgb), 0.05)",
                        border: "1px solid rgba(var(--color-error-rgb), 0.2)",
                        borderRadius: "8px",
                        marginTop: "4px"
                      }}
                    >
                      {error}
                    </div>
                  )}

                  {/* Loading Telemetry Status */}
                  {loading && (
                    <div 
                      style={{ 
                        fontSize: "11.5px", 
                        color: "var(--color-text-muted)", 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "6px",
                        marginTop: "2px" 
                      }}
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--sp-accent)] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--sp-accent)]"></span>
                      </span>
                      <span>{loadingStatus}</span>
                    </div>
                  )}

                  {/* Premium Submit Button */}
                  <div style={{ position: "relative", marginTop: "4px" }}>
                    <motion.button
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      type="submit"
                      disabled={loading}
                      className="sp-submit-btn"
                      style={{
                        cursor: loading ? "not-allowed" : "pointer",
                        opacity: loading ? 0.75 : 1,
                      }}
                    >
                      {loading ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : null}
                      <span>{loading ? "Transmitting Requirements..." : "Book Free Audit"}</span>
                    </motion.button>
                    <p style={{ fontSize: "11px", color: "var(--color-text-muted)", textAlign: "center", marginTop: "8px", marginBottom: 0 }}>
                      Your data is secure. No spam. Ever.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brands Marquee */}
      <BrandsMarquee />

      {/* Claude & OpenAI Partnership */}
      <ClaudePartnership />
      <OpenAIPartnership />

      {/* Fold 2: Benchmark Metrics Section */}
      <section className="sp-section-wrapper">
        <div className="sp-section-title-wrap">
          <div className="sp-section-eyebrow">Industry Benchmark Metrics</div>
          <h2 className="sp-section-heading">Strategic Impact Across Every <span style={{ color: "var(--sp-accent)" }}>Real Estate Function</span></h2>
          <p className="sp-section-subheading">
            Using AI and real estate technology can help turn manual agency tasks into a more connected sales process. With real estate workflow automation, agencies can respond to inquiries faster, qualify buyers around the clock, and reduce routine work for sales teams.
          </p>
          <p className="sp-section-subheading" style={{ marginTop: "8px", marginBottom: 0 }}>
            The following industry benchmark figures are presented on this page:
          </p>
        </div>

        <div className="sp-telemetry-grid">
          {/* Card 1 */}
          <div className="sp-telemetry-card">
            <div className="sp-telemetry-icon-box">
              <TrendingUp size={20} />
            </div>
            <div className="sp-telemetry-stat">$4.5B</div>
            <div className="sp-telemetry-label">Market Growth</div>
            <p className="sp-telemetry-desc">Projected annual investment in AI in real estate industry deployments globally.</p>
          </div>

          {/* Card 2 */}
          <div className="sp-telemetry-card">
            <div className="sp-telemetry-icon-box">
              <Building size={20} />
            </div>
            <div className="sp-telemetry-stat">76%</div>
            <div className="sp-telemetry-label">Industry Adoption</div>
            <p className="sp-telemetry-desc">Leading firms using automation in real estate for client acquisition, buyer profiling, and sales systems.</p>
          </div>

          {/* Card 3 */}
          <div className="sp-telemetry-card">
            <div className="sp-telemetry-icon-box">
              <Target size={20} />
            </div>
            <div className="sp-telemetry-stat">4.8×</div>
            <div className="sp-telemetry-label">Lead Conversion</div>
            <p className="sp-telemetry-desc">Higher conversion rates achieved through structured, multi-channel lead nurturing workflows.</p>
          </div>

          {/* Card 4 */}
          <div className="sp-telemetry-card">
            <div className="sp-telemetry-icon-box">
              <Zap size={20} />
            </div>
            <div className="sp-telemetry-stat">65%</div>
            <div className="sp-telemetry-label">Sales Velocity</div>
            <p className="sp-telemetry-desc">Faster deal turnaround using automated outreach across WhatsApp, email, and phone.</p>
          </div>
        </div>
      </section>

      {/* Fold 3: Pilot Outcomes Table */}
      <section className="sp-section-wrapper border-t border-[var(--color-border-faint)]">
        <div className="sp-section-title-wrap">
          <div className="sp-section-eyebrow">Measurable Performance Framework</div>
          <h2 className="sp-section-heading">Clear Performance Tracking Across <span style={{ color: "var(--sp-accent)" }}>Broker Pipelines & Property Expos</span></h2>
          <p className="sp-section-subheading">
            Using AI in real estate workflows helps businesses track performance across marketing campaigns, broker pipelines, and property exhibitions:
          </p>
        </div>

        <div className="sp-table-wrapper">
          <table className="sp-impact-table">
            <thead>
              <tr>
                <th>Performance Metric</th>
                <th>Typical Result</th>
                <th>Primary Growth Driver</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="sp-table-metric">Sales Velocity</td>
                <td className="sp-table-result">3× More Meetings</td>
                <td>
                  Automated outreach and direct calendar scheduling using a tailored{" "}
                  <Link href="/solutions/sales-workflow-automation" style={{ color: "var(--sp-accent)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                    real estate sales CRM
                  </Link>
                  .
                </td>
              </tr>
              <tr>
                <td className="sp-table-metric">Lead Quality</td>
                <td className="sp-table-result">3× Higher Intent Leads</td>
                <td>Buyer profile matching and sentiment-scored real estate lead generation.</td>
              </tr>
              <tr>
                <td className="sp-table-metric">Event Pipeline</td>
                <td className="sp-table-result">50% Higher Conversion</td>
                <td>Real-time lead scoring and same-day property brochure delivery.</td>
              </tr>
              <tr>
                <td className="sp-table-metric">Marketing Output</td>
                <td className="sp-table-result">80% Less Manual Work</td>
                <td>AI-assisted property content, campaign scheduling, and multi-platform content reuse.</td>
              </tr>
              <tr>
                <td className="sp-table-metric">Data Integrity</td>
                <td className="sp-table-result">Near-100% CRM Accuracy</td>
                <td>Real-time data updates across property portals, messaging platforms, and CRM tools for real estate.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="text-center">
          <a href="#audit-form-section" className="sp-stats-cta-btn">
            Discover the Impact for Your Real Estate Business <ArrowRight size={14} />
          </a>
        </div>
      </section>

      {/* Fold 4: Pods Overview Section */}
      <section className="sp-section-wrapper border-t border-[var(--color-border-faint)]">
        <div className="sp-section-title-wrap">
          <div className="sp-section-eyebrow">Specialized Real Estate AI Pods</div>
          <h2 className="sp-section-heading">Three Engines Built for <span style={{ color: "var(--sp-accent)" }}>Smoother Growth</span></h2>
          <p className="sp-section-subheading">
            ScalePods provides modular workflow engines designed around the real estate sales cycle. Each pod works as an independent real estate lead generation platform while connecting with your existing CRM systems. Check how ScalePods created a real estate lead generation platform for{" "}
            <Link href="/resources/case-studies/asquared-real-estate-sales-automation-dubai" style={{ color: "var(--sp-accent)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
              ASquared Real Estate
            </Link>.
          </p>
        </div>

        <div className="sp-pods-overview-grid">
          {/* Card 1 */}
          <div className="sp-pod-overview-card">
            <div className="relative w-full h-44 mb-5 rounded-xl overflow-hidden border border-[var(--color-border-faint)] bg-white/50 dark:bg-black/20">
              <Image src="/images/Sales.svg" alt="Real Estate Sales Pod Interface" fill className="object-contain p-4" />
              <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full border border-[var(--sp-accent)]/40 text-[10px] font-bold text-[var(--sp-accent)] uppercase tracking-wider">
                Sales Pod
              </div>
            </div>
            <h3 className="sp-pod-card-title">Real Estate Sales Pod</h3>
            <div className="sp-pod-card-subtitle">Autonomous Lead Sourcing and Engagement</div>
            <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.5, margin: "0 0 12px 0" }}>
              Find potential buyers, start conversations, and manage early sales activities.
            </p>
            <div className="sp-pod-card-list">
              <div className="sp-pod-card-item">
                <Check size={16} className="sp-pod-card-icon" />
                <span><strong>Precision Lead Discovery:</strong> Match buyer profiles and extract property buyer lists.</span>
              </div>
              <div className="sp-pod-card-item">
                <Check size={16} className="sp-pod-card-icon" />
                <span><strong>Omnichannel Outreach:</strong> Automate contact across LinkedIn, email, and WhatsApp.</span>
              </div>
              <div className="sp-pod-card-item">
                <Check size={16} className="sp-pod-card-icon" />
                <span><strong>Intent-Driven Nurturing:</strong> Schedule viewings and send project information based on buyer interest.</span>
              </div>
              <div className="sp-pod-card-item">
                <Check size={16} className="sp-pod-card-icon" />
                <span><strong>Sentiment-Based Scoring:</strong> Track buyer interest and timelines directly in your CRM.</span>
              </div>
            </div>
            <button onClick={handleDownloadClick} className="sp-feature-dl-btn">
              <Download size={14} /> Download Feature Guide
            </button>
          </div>

          {/* Card 2 */}
          <div className="sp-pod-overview-card">
            <div className="relative w-full h-44 mb-5 rounded-xl overflow-hidden border border-[var(--color-border-faint)] bg-white/50 dark:bg-black/20">
              <Image src="/images/Marketing.svg" alt="Real Estate Marketing Automation Pod Interface" fill className="object-contain p-4" />
              <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full border border-[var(--sp-accent)]/40 text-[10px] font-bold text-[var(--sp-accent)] uppercase tracking-wider">
                Marketing Pod
              </div>
            </div>
            <h3 className="sp-pod-card-title">Real Estate Marketing Automation Pod</h3>
            <div className="sp-pod-card-subtitle">Grow Your Digital Reach with Less Manual Work</div>
            <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.5, margin: "0 0 12px 0" }}>
              Plan and manage property marketing campaigns across digital channels.
            </p>
            <div className="sp-pod-card-list">
              <div className="sp-pod-card-item">
                <Check size={16} className="sp-pod-card-icon" />
                <span><strong>Full-Funnel Intelligence:</strong> Analyze competitors and research local market keywords.</span>
              </div>
              <div className="sp-pod-card-item">
                <Check size={16} className="sp-pod-card-icon" />
                <span><strong>AI Content and Visuals:</strong> Create property listings, blogs, and advertising creatives.</span>
              </div>
              <div className="sp-pod-card-item">
                <Check size={16} className="sp-pod-card-icon" />
                <span><strong>Maker-Checker Workflow:</strong> Review and approve content with a single click.</span>
              </div>
              <div className="sp-pod-card-item">
                <Check size={16} className="sp-pod-card-icon" />
                <span><strong>Performance Analytics:</strong> Connect Meta Ads, Google Ads, GA4, and Clarity to track campaign performance.</span>
              </div>
            </div>
            <button onClick={handleDownloadClick} className="sp-feature-dl-btn">
              <Download size={14} /> Download Feature Guide
            </button>
          </div>

          {/* Card 3 */}
          <div className="sp-pod-overview-card">
            <div className="relative w-full h-44 mb-5 rounded-xl overflow-hidden border border-[var(--color-border-faint)] bg-white/50 dark:bg-black/20">
              <Image src="/images/Exhibition.svg" alt="Exhibition & Event Intelligence Pod Interface" fill className="object-contain p-4" />
              <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full border border-[var(--sp-accent)]/40 text-[10px] font-bold text-[var(--sp-accent)] uppercase tracking-wider">
                Exhibition Pod
              </div>
            </div>
            <h3 className="sp-pod-card-title">Exhibition and Event Pod</h3>
            <div className="sp-pod-card-subtitle">Turn Property Events into Sales Opportunities</div>
            <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: 1.5, margin: "0 0 12px 0" }}>
              Capture visitor details, identify potential buyers, and follow up after events.
            </p>
            <div className="sp-pod-card-list">
              <div className="sp-pod-card-item">
                <Check size={16} className="sp-pod-card-icon" />
                <span><strong>Attendee Intelligence:</strong> Compare visitor lists with investor and buyer profiles.</span>
              </div>
              <div className="sp-pod-card-item">
                <Check size={16} className="sp-pod-card-icon" />
                <span><strong>Smart Lead Capture:</strong> Digitize badges and business cards using OCR scanning.</span>
              </div>
              <div className="sp-pod-card-item">
                <Check size={16} className="sp-pod-card-icon" />
                <span><strong>Automated Follow-Up:</strong> Send thank-you messages and floor plans within hours.</span>
              </div>
              <div className="sp-pod-card-item">
                <Check size={16} className="sp-pod-card-icon" />
                <span><strong>Interactive Event Dashboard:</strong> Track qualified leads and booked viewings from one place.</span>
              </div>
            </div>
            <button onClick={handleDownloadClick} className="sp-feature-dl-btn">
              <Download size={14} /> Download Feature Guide
            </button>
          </div>
        </div>
      </section>

      {/* Fold 5: Sales Pod (Deep-Dive) */}
      <section className="sp-section-wrapper border-t border-[var(--color-border-faint)]">
        <div className="sp-deep-dive-row">
          <div className="flex justify-center w-full">
            <FloatingPreviewCarouselWrapper items={salesCarouselImages} autoRotate={true} />
          </div>

          <div className="flex flex-col">
            <div className="sp-section-eyebrow">Real Estate Sales Pod</div>
            <h2 className="sp-section-heading">Autonomous Lead Sourcing and <span style={{ color: "var(--sp-accent)" }}>Engagement</span></h2>
            <div style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
              Automate Prospect Sourcing. Let Your Team Focus on Closing Deals.
            </div>
            <p className="sp-section-subheading">
              Your brokers should spend more time on property viewings and contract negotiations. The Sales Pod automates lead generation and early-stage sales activities. It identifies potential buyers and helps manage initial conversations.
            </p>

            <div className="sp-capability-block">
              <div className="sp-cap-item">
                <div className="sp-cap-num-box">01</div>
                <div className="sp-cap-text">
                  <span className="sp-cap-title">Precision Lead Discovery</span>
                  <span className="sp-cap-desc">Define your ideal buyer profile and find property buyer lists across selected locations. Use specific real estate lead gen criteria to identify relevant prospects.</span>
                </div>
              </div>

              <div className="sp-cap-item">
                <div className="sp-cap-num-box">02</div>
                <div className="sp-cap-text">
                  <span className="sp-cap-title">Omnichannel AI Outreach</span>
                  <span className="sp-cap-desc">
                    Reach active property buyers through LinkedIn, email, and WhatsApp. Our{" "}
                    <Link href="/resources/case-studies/wwr-real-estate-sales-automation-qatar" style={{ color: "var(--sp-accent)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      AI for real estate leads
                    </Link>{" "}
                    workflows help keep messages relevant and aligned with your brand voice.
                  </span>
                </div>
              </div>

              <div className="sp-cap-item">
                <div className="sp-cap-num-box">03</div>
                <div className="sp-cap-text">
                  <span className="sp-cap-title">Intent-Driven Nurturing</span>
                  <span className="sp-cap-desc">Answer buyer questions, share project information, and schedule property viewings. Automated follow-ups support real estate lead nurturing and help keep potential buyers engaged.</span>
                </div>
              </div>

              <div className="sp-cap-item">
                <div className="sp-cap-num-box">04</div>
                <div className="sp-cap-text">
                  <span className="sp-cap-title">Sentiment-Based Lead Scoring</span>
                  <span className="sp-cap-desc">
                    Assess buyer interest, budgets, and purchasing timelines. The system ranks contacts and updates your{" "}
                    <Link href="/resources/case-studies/ryan-schwartz-fub-crm-automation" style={{ color: "var(--sp-accent)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      real estate lead CRM
                    </Link>{" "}
                    with relevant information.
                  </span>
                </div>
              </div>
            </div>

            <div style={{
              marginTop: "20px",
              padding: "14px 18px",
              background: "rgba(var(--sp-accent-rgb), 0.06)",
              border: "1px solid rgba(var(--sp-accent-rgb), 0.2)",
              borderRadius: "10px",
              fontSize: "13px",
              color: "var(--color-text-bright)",
              lineHeight: 1.5
            }}>
              <strong>Support for Broker Teams:</strong> Give your team{" "}
              <Link href="/resources/case-studies/bennett-realty-real-estate-workflow-automation" style={{ color: "var(--sp-accent)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                AI for real estate agents
              </Link>{" "}
              to manage routine inquiries and identify high-intent buyers. More complex inquiries can be passed to senior brokers.
            </div>

            <div className="mt-8">
              <a href="#audit-form-section" className="sp-stats-cta-btn">
                Automate Your Real Estate Sales Pipeline — Book a Free Audit
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Fold 6: Marketing Automation Pod (Deep-Dive) */}
      <section className="sp-section-wrapper border-t border-[var(--color-border-faint)]">
        <div className="sp-deep-dive-row reversed">
          <div className="flex flex-col">
            <div className="sp-section-eyebrow">Real Estate Marketing Automation Pod</div>
            <h2 className="sp-section-heading">Grow Your Digital Reach with <span style={{ color: "var(--sp-accent)" }}>Less Manual Work</span></h2>
            <div style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
              Publish Campaigns from Planning to Final Post
            </div>
            <p className="sp-section-subheading">
              Build your digital presence across search engines, social media, and paid advertising channels. Use AI for real estate marketing to reduce content delays and manual campaign work.
            </p>

            <div className="sp-capability-block">
              <div className="sp-cap-item">
                <div className="sp-cap-num-box">01</div>
                <div className="sp-cap-text">
                  <span className="sp-cap-title">
                    <Link href="/resources/blog/marketing-automation-complete-guide-2026" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      Full-Funnel Market Intelligence
                    </Link>
                  </span>
                  <span className="sp-cap-desc">Review competitors and research local property markets. Use specialized real estate marketing systems to support campaign planning and identify relevant search terms.</span>
                </div>
              </div>

              <div className="sp-cap-item">
                <div className="sp-cap-num-box">02</div>
                <div className="sp-cap-text">
                  <span className="sp-cap-title">AI Content and Visual Generation</span>
                  <span className="sp-cap-desc">Create property descriptions, blog posts, and advertising visuals. Use the best AI for real estate tools and workflows to support content production.</span>
                </div>
              </div>

              <div className="sp-cap-item">
                <div className="sp-cap-num-box">03</div>
                <div className="sp-cap-text">
                  <span className="sp-cap-title">Maker-Checker Approval Workflow</span>
                  <span className="sp-cap-desc">Maintain control over your campaigns with a simple review portal. Campaign managers can check and approve drafted content with one click.</span>
                </div>
              </div>

              <div className="sp-cap-item">
                <div className="sp-cap-num-box">04</div>
                <div className="sp-cap-text">
                  <span className="sp-cap-title">
                    <Link href="/resources/blog/advertising-automation-ai-campaigns-budget-performance" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      AI Performance Analytics
                    </Link>
                  </span>
                  <span className="sp-cap-desc">Connect Meta Ads, Google Ads, GA4, and Clarity. Track advertising spend and conversion data through full-funnel marketing automation for real estate.</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a href="#audit-form-section" className="sp-stats-cta-btn">
                See the Marketing Pod in Action — Book a Free Audit
              </a>
            </div>
          </div>

          <div className="flex justify-center w-full">
            <FloatingPreviewCarouselWrapper items={marketingCarouselImages} autoRotate={true} />
          </div>
        </div>
      </section>

      {/* Fold 7: Exhibition & Event Revenue Intelligence Suite (Deep-Dive) */}
      <section className="sp-section-wrapper border-t border-[var(--color-border-faint)]">
        <div className="sp-deep-dive-row">
          <div className="flex justify-center w-full">
            <FloatingPreviewCarouselWrapper items={exhibitionCarouselImages} autoRotate={true} />
          </div>

          <div className="flex flex-col">
            <div className="sp-section-eyebrow">Exhibition and Event Intelligence Pod</div>
            <h2 className="sp-section-heading">Turn Expos into <span style={{ color: "var(--sp-accent)" }}>Sales Opportunities</span></h2>
            <div style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text-bright)", marginBottom: "8px" }}>
              Capture Every High-Intent Visitor Before They Leave Your Booth
            </div>
            <p className="sp-section-subheading">
              Property expos, international launches, and roadshows can generate valuable sales opportunities. Make sure visitor details are captured, organized, and followed up.
            </p>

            <div className="sp-capability-block">
              <div className="sp-cap-item">
                <div className="sp-cap-num-box">01</div>
                <div className="sp-cap-text">
                  <span className="sp-cap-title">Attendee Intelligence and Targeting</span>
                  <span className="sp-cap-desc">Compare registered visitor lists with developer and investor directories. Identify and qualify potential buyers before the event begins.</span>
                </div>
              </div>

              <div className="sp-cap-item">
                <div className="sp-cap-num-box">02</div>
                <div className="sp-cap-text">
                  <span className="sp-cap-title">Smart Expo Lead Capture</span>
                  <span className="sp-cap-desc">Digitize business cards and event badges using OCR scanning. Send the captured details directly to your real estate CRM lead management database.</span>
                </div>
              </div>

              <div className="sp-cap-item">
                <div className="sp-cap-num-box">03</div>
                <div className="sp-cap-text">
                  <span className="sp-cap-title">Automated Follow-Up Loops</span>
                  <span className="sp-cap-desc">
                    Send personalized thank-you messages, digital floor plans, and property information through WhatsApp or email. Use automated{" "}
                    <Link href="/resources/case-studies/lotus-manor-real-estate-sales-automation-dubai" style={{ color: "var(--sp-accent)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      real estate lead follow-up
                    </Link>{" "}
                    to contact visitors within hours.
                  </span>
                </div>
              </div>

              <div className="sp-cap-item">
                <div className="sp-cap-num-box">04</div>
                <div className="sp-cap-text">
                  <span className="sp-cap-title">Interactive Event Dashboard</span>
                  <span className="sp-cap-desc">Track total leads, qualified buyers, and booked property viewings from one dashboard.</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a href="#audit-form-section" className="sp-stats-cta-btn">
                Turn Your Next Event into Pipeline — Book a Free Audit
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Fold 8: Sales Intelligence & Marketing OS Architecture */}
      <section className="sp-section-wrapper border-t border-[var(--color-border-faint)]">
        <div className="sp-section-title-wrap">
          <div className="sp-section-eyebrow">Enterprise Architecture</div>
          <h2 className="sp-section-heading">Sales Intelligence and <span style={{ color: "var(--sp-accent)" }}>Marketing OS Architecture</span></h2>
          <p className="sp-section-subheading">
            Real estate businesses need reliable connections between marketing channels, sales teams, and property databases. ScalePods brings these systems together through secure real estate workflow automation software.
          </p>
        </div>

        <div className="sp-advantage-grid">
          <div className="sp-advantage-card">
            <h3 className="sp-advantage-title">
              <CheckCircle2 size={16} className="text-[var(--sp-accent)]" />
              Pipeline Performance Center
            </h3>
            <p className="sp-advantage-desc">
              Track deal progress, buyer interest, and conversion rates across active developments. Monitor your real estate sales pipeline in real time.
            </p>
          </div>

          <div className="sp-advantage-card">
            <h3 className="sp-advantage-title">
              <CheckCircle2 size={16} className="text-[var(--sp-accent)]" />
              Dynamic CRM Synchronization
            </h3>
            <p className="sp-advantage-desc">
              Connect with platforms such as Salesforce, HubSpot, Zoho, and Property Finder. Custom MLS systems can also be connected through secure integrations, supporting your real estate CRM workflow.
            </p>
          </div>

          <div className="sp-advantage-card">
            <h3 className="sp-advantage-title">
              <CheckCircle2 size={16} className="text-[var(--sp-accent)]" />
              Automated Drip Campaigns
            </h3>
            <p className="sp-advantage-desc">
              Keep potential buyers engaged with relevant market reports, updated property images, and price changes. Structured follow-ups help maintain communication with prospects.
            </p>
          </div>

          <div className="sp-advantage-card">
            <h3 className="sp-advantage-title">
              <CheckCircle2 size={16} className="text-[var(--sp-accent)]" />
              Agentic Automation Systems
            </h3>
            <p className="sp-advantage-desc">
              Use{" "}
              <Link href="/resources/blog/ai-employees-digital-workforce-guide" style={{ color: "var(--sp-accent)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                real estate agent automation
              </Link>{" "}
              to manage multi-step tasks. These can include initial lead capture, data entry, and property viewing coordination.
            </p>
          </div>
        </div>
      </section>

      {/* Fold 9: The ScalePods Advantage */}
      <section className="sp-section-wrapper border-t border-[var(--color-border-faint)]">
        <div className="sp-section-title-wrap">
          <div className="sp-section-eyebrow">The ScalePods Advantage</div>
          <h2 className="sp-section-heading">Built for High-Growth <span style={{ color: "var(--sp-accent)" }}>Property Teams</span></h2>
        </div>

        <div className="sp-advantage-grid">
          <div className="sp-advantage-card">
            <h3 className="sp-advantage-title">
              <CheckCircle2 size={16} className="text-[var(--sp-accent)]" />
              End-to-End Platform
            </h3>
            <p className="sp-advantage-desc">
              Bring sales outreach, property listings, and event lead capture into one connected system. Reduce the need to manage separate tools.
            </p>
          </div>

          <div className="sp-advantage-card">
            <h3 className="sp-advantage-title">
              <CheckCircle2 size={16} className="text-[var(--sp-accent)]" />
              Custom-Mapped Operations
            </h3>
            <p className="sp-advantage-desc">
              We build workflows around your agency&apos;s processes. These can cover everything from initial site-visit bookings to buyer document verification.
            </p>
          </div>

          <div className="sp-advantage-card">
            <h3 className="sp-advantage-title">
              <CheckCircle2 size={16} className="text-[var(--sp-accent)]" />
              30-Day Go-Live
            </h3>
            <p className="sp-advantage-desc">
              Our systems can be deployed within weeks, without interrupting your ongoing broker operations.
            </p>
          </div>

          <div className="sp-advantage-card">
            <h3 className="sp-advantage-title">
              <CheckCircle2 size={16} className="text-[var(--sp-accent)]" />
              Human + AI Precision
            </h3>
            <p className="sp-advantage-desc">
              Our operations teams work alongside automated agents. They help verify buyer qualifications and coordinate viewing schedules.
            </p>
          </div>

          <div className="sp-advantage-card">
            <h3 className="sp-advantage-title">
              <CheckCircle2 size={16} className="text-[var(--sp-accent)]" />
              Flexible Modular Pods
            </h3>
            <p className="sp-advantage-desc">
              Start with the pods your business needs. Add more as your property portfolio and sales teams grow.
            </p>
          </div>
        </div>
      </section>

      {/* Fold 10: Client Success Story */}
      <section className="sp-section-wrapper border-t border-[var(--color-border-faint)]">
        <div className="sp-section-title-wrap">
          <div className="sp-section-eyebrow">Client Success Story</div>
          <h2 className="sp-section-heading">Luxury Agency Expansion: <span style={{ color: "var(--sp-accent)" }}>Lotus Manor Real Estate</span></h2>
          <p className="sp-section-subheading">
            Dubai, United Arab Emirates
          </p>
        </div>

        <div style={{
          maxWidth: "840px",
          margin: "0 auto 40px",
          padding: "36px 32px",
          background: "var(--sp-card-bg)",
          border: "var(--sp-card-border)",
          borderRadius: "16px",
          boxShadow: "var(--sp-card-shadow)",
          textAlign: "center"
        }}>
          <p style={{
            fontSize: "17px",
            lineHeight: 1.7,
            fontStyle: "italic",
            color: "var(--color-text-bright)",
            marginBottom: "20px"
          }}>
            “We needed an AI agent that wouldn't embarrass us in front of investors. Scalepods delivered it — and made the process easy. They were quick to respond, quick to iterate, and treated our launch deadline like their own. The kind of partner you want when the work has to be right, and the timeline is tight.”
          </p>
          <div style={{
            fontSize: "14px",
            fontWeight: 700,
            color: "var(--sp-accent)",
            textTransform: "uppercase",
            letterSpacing: "0.08em"
          }}>
            — Executive Leadership, Lotus Manor Real Estate (Dubai, UAE)
          </div>
        </div>

        <TestimonialCarousel />
      </section>

      {/* Fold 11: Frequently Asked Questions Accordion */}
      <section className="sp-section-wrapper border-t border-[var(--color-border-faint)]">
        <div className="sp-section-title-wrap">
          <div className="sp-section-eyebrow">FAQ</div>
          <h2 className="sp-section-heading">Frequently Asked Questions</h2>
        </div>

        <div className="sp-faq-list">
          {[
            {
              q: "What are the main AI use cases in real estate?",
              a: "Common AI use cases in real estate include automated lead capture, 24/7 buyer qualification through WhatsApp, property recommendations, site-visit bookings, and advertising campaign optimization. AI can also help capture and process leads during property exhibitions and trade shows."
            },
            {
              q: "How does AI for real estate leads improve conversion rates?",
              a: "AI can respond to inquiries in under 60 seconds, qualify buyer budgets and purchasing timelines, and route serious prospects to brokers. This helps real estate lead generation platforms reduce missed follow-ups and support more property viewing bookings."
            },
            {
              q: "Can an AI chatbot for real estate connect with our current systems?",
              a: "Yes. An AI chatbot real estate solution can connect with existing CRM platforms such as Salesforce, HubSpot, Zoho, and Property Finder. These connections use secure APIs and Model Context Protocol (MCP)."
            },
            {
              q: "How does real estate agent automation support sales brokers?",
              a: "Automation can handle repetitive tasks such as entering contact details, scheduling viewings, sending brochures, and managing follow-ups. This gives brokers more time to focus on buyer conversations and closing deals."
            },
            {
              q: "What role do AI tools for real estate play in property marketing?",
              a: "AI tools can help create property descriptions, schedule social media content, optimize advertising budgets, and manage audience retargeting. These activities support a consistent real estate marketing CRM acquisition pipeline."
            }
          ].map((faq, idx) => {
            const isExpanded = expandedFaq === idx;
            return (
              <div key={idx} className="sp-faq-item">
                <h3 style={{ margin: 0, fontSize: "inherit", fontWeight: "inherit", lineHeight: "inherit" }}>
                  <button
                    className="sp-faq-question-btn"
                    onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                  >
                    <span className="sp-faq-question-text">{faq.q}</span>
                    <svg
                      className="sp-faq-icon"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)" }}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                </h3>
                <div
                  className="sp-faq-answer-wrapper"
                  style={{
                    maxHeight: isExpanded ? "500px" : "0px",
                  }}
                >
                  <div className="sp-faq-answer-content">
                    <p style={{ margin: 0 }}>{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Fold 12: Final CTA - Bottom of Page */}
      <section id="audit-form-section" className="sp-section-wrapper border-t border-[var(--color-border-faint)]">
        <div className="sp-final-card">
          <h2 className="sp-section-heading">Schedule Your Free <span style={{ color: "var(--sp-accent)" }}>Real Estate Workflow Audit</span></h2>
          <p className="sp-section-subheading max-w-[760px] mx-auto text-center" style={{ textAlign: "center" }}>
            Turn your agency&apos;s sales pipeline into a more organized and scalable growth system. Book a 30-minute workflow audit with ScalePods. We&apos;ll review your current processes and help create a custom real estate and AI automation roadmap with projected operational returns.
          </p>

          <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "24px",
            marginTop: "24px",
            fontSize: "13px",
            color: "var(--color-text-muted)"
          }}>
            <span>Email Inquiries: <strong style={{ color: "var(--color-text-bright)" }}>info@scalepods.co</strong></span>
            <span>•</span>
            <span>Global Implementation: Enterprise-ready solutions for property developers, brokerages & property management firms worldwide.</span>
          </div>

          <div className="flex justify-center mt-8">
            <a href="#audit-form-section" onClick={handleAuditClick} className="sp-final-cta-btn">
              Book My Free Workflow Audit <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* Dynamic Modals */}
      <DownloadModal 
        isOpen={isDownloadModalOpen}
        onClose={() => setIsDownloadModalOpen(false)}
        sourceType="Real Estate Feature Guide"
        sourceName="Real Estate Landing Page"
      />

      <AuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
        title="Schedule Your Real Estate Audit"
        sourceName="Real Estate Landing Page"
      />
    </BeamsBackground>
  );
}

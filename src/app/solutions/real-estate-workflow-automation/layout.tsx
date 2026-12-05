import React from "react";
import { Metadata } from "next";
import JsonLd from "@/components/SEO/JsonLd";
import { buildSolutionSchemaGraph } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "AI Automation for Real Estate & Sales Pipelines | ScalePods",
  description:
    "Deploy practical AI for real estate solutions. Automate client discovery, accelerate site viewing schedules, and build a unified buyer engagement pipeline in under 30 days.",
  keywords: [
    "AI for real estate",
    "real estate AI tools",
    "AI for real estate marketing",
    "real estate workflow automation",
    "automation in real estate",
    "AI in real estate industry",
    "real estate sales crm",
    "real estate lead generation",
    "CRM tools for real estate",
    "real estate lead gen",
    "AI for real estate leads",
    "real estate lead nurturing",
    "real estate lead crm",
    "AI for real estate agents",
    "real estate marketing systems",
    "best AI for real estate",
    "marketing automation for real estate",
    "real estate crm lead management",
    "real estate lead follow-up",
    "IT in real estate",
    "real estate workflow automation software",
    "real estate sales pipeline",
    "real estate CRM workflow",
    "real estate agent automation",
    "AI use cases in real estate",
    "AI chatbot real estate",
    "crm for real estate",
    "real estate drip campaigns",
    "AI tools for real estate",
    "real estate marketing CRM",
    "real estate and AI"
  ],
  alternates: {
    canonical: "https://www.scalepods.co/solutions/real-estate-workflow-automation",
  },
  openGraph: {
    title: "AI Automation for Real Estate | ScalePods",
    description:
      "Deploy practical AI for real estate solutions. Automate client discovery, accelerate site viewing schedules, and build a unified buyer engagement pipeline in under 30 days.",
    url: "https://www.scalepods.co/solutions/real-estate-workflow-automation",
    siteName: "ScalePods",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation for Real Estate | ScalePods",
    description:
      "Deploy practical AI for real estate solutions. Automate client discovery, accelerate site viewing schedules, and build a unified buyer engagement pipeline in under 30 days.",
  },
};

const realEstateSchema = buildSolutionSchemaGraph({
  url: "https://www.scalepods.co/solutions/real-estate-workflow-automation",
  pageName: "AI Automation for Real Estate | ScalePods",
  description:
    "Deploy practical AI for real estate solutions. Automate client discovery, accelerate site viewing schedules, and build a unified buyer engagement pipeline in under 30 days.",
  breadcrumbLabel: "Real Estate Workflow Automation",
  serviceName: "Real Estate AI Workflow Automation Pods",
  serviceDescription:
    "Enterprise AI workflow automation for real estate developers, brokerages, and agencies — including sales outreach, marketing content generation, and exhibition lead capture.",
  serviceType: "AI Workflow Automation",
  faqs: [
    {
      q: "What are the main AI use cases in real estate?",
      a: "Common AI use cases in real estate include automated lead capture, 24/7 buyer qualification through WhatsApp, property recommendations, site-visit bookings, and advertising campaign optimization. AI can also help capture and process leads during property exhibitions and trade shows.",
    },
    {
      q: "How does AI for real estate leads improve conversion rates?",
      a: "AI can respond to inquiries in under 60 seconds, qualify buyer budgets and purchasing timelines, and route serious prospects to brokers. This helps real estate lead generation platforms reduce missed follow-ups and support more property viewing bookings.",
    },
    {
      q: "Can an AI chatbot for real estate connect with our current systems?",
      a: "Yes. An AI chatbot real estate solution can connect with existing CRM platforms such as Salesforce, HubSpot, Zoho, and Property Finder. These connections use secure APIs and Model Context Protocol (MCP).",
    },
    {
      q: "How does real estate agent automation support sales brokers?",
      a: "Automation can handle repetitive tasks such as entering contact details, scheduling viewings, sending brochures, and managing follow-ups. This gives brokers more time to focus on buyer conversations and closing deals.",
    },
    {
      q: "What role do AI tools for real estate play in property marketing?",
      a: "AI tools can help create property descriptions, schedule social media content, optimize advertising budgets, and manage audience retargeting. These activities support a consistent real estate marketing CRM acquisition pipeline.",
    },
  ],
});

export default function RealEstateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="real-estate-solution-jsonld" data={realEstateSchema} />
      {children}
    </>
  );
}

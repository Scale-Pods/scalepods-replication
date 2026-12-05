import type { Metadata } from "next";
import JsonLd from "@/components/SEO/JsonLd";
import { buildSolutionSchemaGraph } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "AI Automation for Manufacturing | ScalePods",
  description: "ScalePods automates manufacturing sales pipelines, operations audits, HR recruitment, and exhibition lead capture with AI. Book a free workflow audit.",
  alternates: {
    canonical: "https://www.scalepods.co/solutions/manufacturing-workflow-automation",
  },
  openGraph: {
    title: "AI Automation for Manufacturing | ScalePods",
    description: "ScalePods automates manufacturing sales pipelines, operations audits, HR recruitment, and exhibition lead capture with AI. Book a free workflow audit.",
    url: "https://www.scalepods.co/solutions/manufacturing-workflow-automation",
    siteName: "ScalePods",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation for Manufacturing | ScalePods",
    description: "ScalePods automates manufacturing sales pipelines, operations audits, HR recruitment, and exhibition lead capture with AI. Book a free workflow audit.",
  },
};

const manufacturingSchema = buildSolutionSchemaGraph({
  url: "https://www.scalepods.co/solutions/manufacturing-workflow-automation",
  pageName: "AI Automation for Manufacturing | ScalePods",
  description:
    "ScalePods automates manufacturing sales pipelines, operations audits, HR recruitment, and exhibition lead capture with AI. Book a free workflow audit.",
  breadcrumbLabel: "Manufacturing AI Automation for Industrial Leaders & Growing Teams",
  serviceName: "Manufacturing Workflow Automation Pods",
  serviceCategory: "Manufacturing Workflow Automation",
  faqs: [
    {
      q: "What are the top AI use cases in manufacturing?",
      a: "The top use cases include sales pipeline automation, automated document verification (checking purchase orders/invoices), HR recruitment for manufacturing plant staff, real-time stock monitoring, and exhibition lead capture pipeline creation.",
    },
    {
      q: "How does AI improve manufacturing quality control?",
      a: "AI automates quality verification by scanning specification parameters, material grades, dimensions, batch references, and certificates against original customer requirements, flagging variances instantly.",
    },
    {
      q: "What is agentic AI in manufacturing?",
      a: "Agentic AI shifts from static reactive scripts to goal-oriented agents. In manufacturing, an agentic system doesn't just log stock values; it actively detects low inventories, checks prices, gathers supplier quotes, and prepares recommendations.",
    },
    {
      q: "How do I integrate AI with legacy manufacturing systems?",
      a: "ScalePods layers on top of your existing ERPs and WMS systems using standard secure APIs or real-time sync systems. There is no need to rip-and-replace legacy databases.",
    },
    {
      q: "What is the role of AI in manufacturing automation?",
      a: "AI operates as a continuous orchestrator across sales pipelines, operations auditing, recruitment pipelines, and inventory systems, driving growth without adding manual operational complexity.",
    },
  ],
});

export default function ManufacturingWorkflowLayout({
  children,
  }: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="manufacturing-solution-jsonld" data={manufacturingSchema} />
      {children}
    </>
  );
}

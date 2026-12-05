import type { Metadata } from "next";
import JsonLd from "@/components/SEO/JsonLd";

export const metadata: Metadata = {
  title: "Enterprise Operations & Process Workflow Automation | ScalePods",
  description:
    "Scale enterprise operations with modern workflow automation. Deploy intelligent process automation to eliminate manual data entry, streamline cross-departmental workflows, and automate IT infrastructure.",
  keywords: [
    "enterprise workflow automation",
    "intelligent process automation",
    "document workflow automation",
    "automated data processing",
    "business process automation tools",
    "AI business process automation",
    "Ops automation",
    "automation tools for business",
    "intelligent automation tools",
    "business AI solutions",
    "automation in IT operations",
    "enterprise operations automation",
    "operations automation",
    "automated business operations",
    "operations and automation",
    "ScalePods operations pod",
    "document audit automation",
    "optical document parsing",
    "cross departmental task routing",
    "predictive demand forecasting",
    "IT operations automation",
    "enterprise process optimization",
    "ERP workflow automation",
    "SLA enforcement automation",
    "business process management AI",
    "operations intelligence OS",
    "enterprise resource execution",
    "automated exception routing",
    "workflow orchestration engine",
    "operational efficiency software",
    "ScalePods",
  ],
  alternates: {
    canonical: "https://www.scalepods.co/solutions/operations-workflow-automation",
  },
  openGraph: {
    title: "Enterprise Operations & Process Workflow Automation | ScalePods",
    description:
      "Scale enterprise operations with modern workflow automation. Deploy intelligent process automation to eliminate manual data entry, streamline cross-departmental workflows, and automate IT infrastructure.",
    url: "https://www.scalepods.co/solutions/operations-workflow-automation",
    siteName: "ScalePods",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Operations & Process Workflow Automation | ScalePods",
    description:
      "Scale enterprise operations with modern workflow automation. Deploy intelligent process automation to eliminate manual data entry, streamline cross-departmental workflows, and automate IT infrastructure.",
  },
};

const opsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.scalepods.co/solutions/operations-workflow-automation/#webpage",
      "url": "https://www.scalepods.co/solutions/operations-workflow-automation",
      "name": "Enterprise Operations & Process Workflow Automation | ScalePods",
      "description":
        "Scale enterprise operations with modern workflow automation. Deploy intelligent process automation to eliminate manual data entry, streamline cross-departmental workflows, and automate IT infrastructure.",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.scalepods.co"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Solutions",
            "item": "https://www.scalepods.co/#solutions"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Operations Workflow Automation",
            "item": "https://www.scalepods.co/solutions/operations-workflow-automation"
          }
        ]
      }
    },
    {
      "@type": "Service",
      "@id": "https://www.scalepods.co/solutions/operations-workflow-automation/#service",
      "name": "Enterprise Operations & Process Workflow Automation Pod",
      "provider": {
        "@type": "Organization",
        "name": "ScalePods",
        "url": "https://www.scalepods.co",
        "logo": "https://www.scalepods.co/scalepods-logo.png"
      },
      "description":
        "Scale enterprise operations with modern workflow automation. Deploy intelligent process automation to eliminate manual data entry, streamline cross-departmental workflows, and automate IT infrastructure.",
      "areaServed": "Worldwide",
      "category": "Operations and Enterprise Process Automation Software"
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.scalepods.co/solutions/operations-workflow-automation/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is document audit automation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Document audit automation uses technology and AI to check, validate, and compare business records such as supplier invoices, E-Way Bills, Lorry Receipts (LR), and Goods Received Notes (GRN). The system extracts information from each document, checks it against other records while handling varying date formats and supplier name variations, and highlights issues like GSTIN mismatches and missing details. Unlike manual spot-checking, automated checks cover every transaction."
          }
        },
        {
          "@type": "Question",
          "name": "What are the benefits of audit automation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Audit automation helps businesses reduce compliance risks and speed up operational work. It reduces manual data entry, checks documents across every transaction, verifies more than 14 fields including HSN codes, weight, and tax details, completes checks in under 60 seconds per transaction, reduces manual document comparison time by up to 90%, and identifies errors before they affect operations."
          }
        },
        {
          "@type": "Question",
          "name": "How secure is my data when using AI automation tools?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Data security is an important part of enterprise automation. AI automation tools can use encryption, role-based access controls, and isolated data processing environments to protect business information. ScalePods uses secure workflows and access controls to support the audit process and ensures proprietary records are never used to train public AI models."
          }
        },
        {
          "@type": "Question",
          "name": "Can Operations Pod work for businesses outside steel and manufacturing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Operations Pod can support businesses that handle large volumes of logistics, procurement, and supply chain documents—comparing quantities, dates, and supplier information across industries including FMCG, retail distribution, logistics, pharmaceuticals, and manufacturing."
          }
        },
        {
          "@type": "Question",
          "name": "How does the approval and audit trail system work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The approval system gives decision-makers a central place to review audit results. When a transaction is checked, users can view a summary alongside underlying records, then approve or reject with one click. The system records each decision with a timestamp and user details, creating a searchable history for every shipment."
          }
        }
      ]
    }
  ]
};

export default function OperationsWorkflowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={opsJsonLd} />
      {children}
    </>
  );
}

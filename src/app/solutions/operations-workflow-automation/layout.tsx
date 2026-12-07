import type { Metadata } from "next";
import JsonLd from "@/components/SEO/JsonLd";
import { buildSolutionSchemaGraph } from "@/lib/seoSchema";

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

const opsJsonLd = buildSolutionSchemaGraph({
  url: "https://www.scalepods.co/solutions/operations-workflow-automation",
  pageName: "Enterprise Operations & Process Workflow Automation | ScalePods",
  description:
    "Scale enterprise operations with modern workflow automation. Deploy intelligent process automation to eliminate manual data entry, streamline cross-departmental workflows, and automate IT infrastructure.",
  breadcrumbLabel: "Operations Workflow Automation",
  serviceName: "Enterprise Operations & Process Workflow Automation Pod",
  serviceCategory: "Operations and Enterprise Process Automation Software",
  faqs: [
    {
      q: "What is document audit automation?",
      a: "Document audit automation uses technology and AI to check, validate, and compare business records such as supplier invoices, E-Way Bills, Lorry Receipts (LR), and Goods Received Notes (GRN). The system extracts information from each document, checks it against other records while handling different date formats and supplier name variations, and highlights issues such as GSTIN mismatches and missing information. Unlike manual spot-checking, automated checks can cover every transaction.",
    },
    {
      q: "What are the benefits of audit automation?",
      a: "Audit automation helps businesses reduce compliance risks and speed up operational work. It reduces manual data entry, checks documents across every transaction, verifies more than 14 fields including HSN codes, weight, and tax details, completes checks in under 60 seconds per transaction, reduces manual document comparison time by up to 90%, and identifies errors before they affect operations.",
    },
    {
      q: "How secure is my data when using AI automation tools?",
      a: "Data security is an important part of enterprise automation. AI automation tools can use encryption, role-based access controls, and isolated data processing environments to protect business information. Businesses should check how their provider handles uploaded data and whether it is used to train public AI models. ScalePods uses secure workflows and access controls to support the audit process.",
    },
    {
      q: "Can Operations Pod work for businesses outside steel and manufacturing?",
      a: "Yes. Operations Pod can support businesses that handle large volumes of logistics, procurement, and supply chain documents. It is not limited to steel or manufacturing. The system can compare information across multiple files and check details such as quantities, dates, and supplier information across industries including FMCG, retail distribution, logistics, pharmaceuticals, and manufacturing.",
    },
    {
      q: "How does the approval and audit trail system work?",
      a: "The approval system gives decision-makers a central place to review audit results. When a transaction is checked, users can view a summary and the underlying data, then approve or reject with one click. The system records each decision with a timestamp and user details, creating a searchable history for every shipment and supporting clear accountability.",
    },
  ],
});

export default function OperationsWorkflowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="operations-solution-jsonld" data={opsJsonLd} />
      {children}
    </>
  );
}

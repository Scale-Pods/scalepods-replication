import type { Metadata } from "next";
import JsonLd from "@/components/SEO/JsonLd";
import { buildSolutionSchemaGraph } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Sales Workflow Automation Software & AI Sales Engine | ScalePods",
  description:
    "Transform manual sales drag into high-velocity revenue with intelligent sales automation software. Automate B2B prospecting, sales pipeline automation, and bidirectional CRM sync.",
  keywords: [
    "sales workflow automation",
    "sales automation software",
    "AI for sales prospecting",
    "best AI sales tools",
    "sales pipeline automation",
    "crm and sales automation",
    "best AI for sales",
    "AI sales tools",
    "best sales automation software",
    "AI sales engine",
    "autonomous outbound",
    "ScalePods",
  ],
  alternates: {
    canonical: "https://www.scalepods.co/solutions/sales-workflow-automation",
  },
  openGraph: {
    title: "Sales Workflow Automation Software & AI Sales Engine | ScalePods",
    description: "Transform manual sales drag into high-velocity revenue with intelligent sales automation software.",
    url: "https://www.scalepods.co/solutions/sales-workflow-automation",
    siteName: "ScalePods",
    type: "website",
  },
};

const salesSchema = buildSolutionSchemaGraph({
  url: "https://www.scalepods.co/solutions/sales-workflow-automation",
  pageName: "Sales Workflow Automation Software & AI Sales Engine | ScalePods",
  description:
    "Transform manual sales drag into high-velocity revenue with intelligent sales automation software. Automate B2B prospecting, sales pipeline automation, and bidirectional CRM sync.",
  breadcrumbLabel: "Sales Workflow Automation Software",
  serviceName: "Sales Workflow Automation Software",
  serviceCategory: "B2B Sales Automation Software",
  faqs: [
    {
      q: "What is AI sales automation software?",
      a: "Traditional sales automation software often uses fixed email sequences and automatic contact updates. ScalePods takes a broader approach—SalesPod supports an automated sales system that manages multiple stages of the sales process. It can: Find potential customers using live web data and identify suitable prospects; Run outreach across email, LinkedIn, WhatsApp, and voice; Follow up based on prospect responses and update CRM records and lead scores. These features combine AI sales automation with everyday sales workflows and support sales process automation software for teams reducing manual work.",
    },
    {
      q: "What is the difference between sales automation and CRM?",
      a: "A CRM such as HubSpot or Salesforce stores customer information and tracks deal stages. SalesPod executes sales activities using that information—finding new leads, running outreach, analyzing prospect replies, and updating CRM records. This makes it an execution engine rather than passive storage, while supporting Salesforce workflow management by connecting sales activity with CRM processes.",
    },
    {
      q: "What is the difference between sales automation and marketing automation?",
      a: "Marketing automation focuses on broad campaigns like newsletters and social media posts, whereas sales automation focuses on direct communication with individual prospects and decision-makers. Both connect seamlessly through marketing and sales automation, using integrated sales and marketing automation tools, sales and marketing automation software (and marketing and sales automation software), or a unified sales and marketing automation platform.",
    },
    {
      q: "Will AI replace sales professionals?",
      a: "No. AI sales tools are designed to reduce administrative work, not replace human relationships. Sales still depends on trust, communication, and negotiation. SalesPod automates prospect research, outreach, follow-up, and CRM updates—so reps spend more time in meaningful conversations while using AI sales tools and AI sales software to support decisions.",
    },
    {
      q: "What are the benefits of using AI in sales?",
      a: "Using AI in sales reduces repetitive work and helps teams respond faster—supporting lead discovery and qualification, personalized outreach, follow-up scheduling, buyer intent analysis, CRM updates, and sales reporting. Organizations using AI for sales combine AI-powered sales with human expertise to manage pipelines more effectively.",
    },
    {
      q: "What types of sales automation tools are available?",
      a: "Depending on your sales process, options include lead generation and prospecting tools, email outreach systems, CRM automation tools, call and meeting automation, pipeline management tools, and sales analytics platforms. Some teams use separate sales automation apps for each task, while others prefer a connected sales automation system that brings workflows together.",
    },
    {
      q: "How can businesses choose the best AI for sales?",
      a: "The best AI for sales depends on the workflows you want to automate. Look for tools supporting accurate lead discovery, personalized outreach, multi-channel communication, CRM integration, follow-up automation, and clear performance reporting—and compare both the best AI sales tools and the best sales automation tools for your team size and goals.",
    },
    {
      q: "What is outbound sales automation?",
      a: "Outbound sales automation helps teams find prospects and contact them through structured outreach sequences—covering prospect research, contact enrichment, email outreach, LinkedIn messaging, follow-up reminders, and meeting scheduling to handle larger prospect lists with less manual effort.",
    },
    {
      q: "Can AI support sales calls and email outreach?",
      a: "Yes. Sales call automation supports call-related workflows, while sales email automation software helps teams prepare and manage email sequences—reducing repetitive communication tasks for sales representatives.",
    },
    {
      q: "What is the role of AI in sales prospecting?",
      a: "Sales prospecting automation helps teams find suitable prospects, enrich contact records, and identify buying interest. An AI sales rep supports these steps by preparing context and managing parts of outreach, while sales automation services and sales automation companies help design and implement the workflows.",
    },
    {
      q: "Can sales automation support real estate businesses?",
      a: "Yes. Real estate sales automation helps property teams manage inquiries, follow-ups, and buyer conversations—connecting lead information with CRM workflows so agents respond consistently.",
    },
    {
      q: "What is the difference between sales automation and sales process automation?",
      a: "Sales process automation focuses on automating specific steps in the sales journey, while a broader sales automation system connects prospecting, outreach, lead nurturing, CRM updates, and reporting. Using connected sales process automation tools reduces manual work across the funnel.",
    },
    {
      q: "How do sales and marketing automation work together?",
      a: "Sales & marketing automation connects marketing campaigns with sales follow-ups—allowing teams to share lead data, track engagement, close gaps between teams, and measure which activities drive conversions across the wider customer journey using connected sales & marketing automation solutions.",
    },
    {
      q: "Which tools support an automated sales pipeline?",
      a: "An automated sales pipeline combines prospecting, CRM, outreach, and reporting tools across every deal stage. Choosing the right sales automation platform keeps these activities connected and gives teams clear visibility into pipeline progress.",
    },
  ],
});

export default function SalesWorkflowAutomationLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <JsonLd id="sales-solution-jsonld" data={salesSchema} />
      {children}
    </>
  );
}

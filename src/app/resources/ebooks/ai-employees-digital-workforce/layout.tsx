import type { Metadata } from "next";
import JsonLd from "@/components/SEO/JsonLd";
import { SITE_URL, buildWebPageGraph } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "AI Employees & Workflow Automation eBook | ScalePods",
  description:
    "Download the free ScalePods eBook to explore AI employees, AI workflow automation, and business workflow automation for sales, marketing, HR, and operations.",
  alternates: {
    canonical: "https://www.scalepods.co/resources/ebooks/ai-employees-digital-workforce",
  },
  openGraph: {
    title: "AI Employees & Workflow Automation eBook | ScalePods",
    description:
      "Download the free ScalePods eBook to explore AI employees, AI workflow automation, and business workflow automation for sales, marketing, HR, and operations.",
    url: "https://www.scalepods.co/resources/ebooks/ai-employees-digital-workforce",
    siteName: "ScalePods",
    type: "article",
  },
};

const ebookSchema = buildWebPageGraph({
  url: `${SITE_URL}/resources/ebooks/ai-employees-digital-workforce`,
  type: "WebPage",
  name: "AI Employees & Workflow Automation eBook | ScalePods",
  description:
    "Download the free ScalePods eBook to explore AI employees, AI workflow automation, and business workflow automation for sales, marketing, HR, and operations.",
  breadcrumbs: [
    { name: "Homepage", url: `${SITE_URL}/` },
    { name: "Resources", url: `${SITE_URL}/resources` },
    {
      name: "AI Employees & Workflow Automation eBook",
      url: `${SITE_URL}/resources/ebooks/ai-employees-digital-workforce`,
    },
  ],
});

export default function AIEmployeesEbookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="ebook-ai-employees-jsonld" data={ebookSchema} />
      {children}
    </>
  );
}

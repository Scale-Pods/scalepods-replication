import type { Metadata } from "next";
import JsonLd from "@/components/SEO/JsonLd";
import { SITE_URL, buildWebPageGraph } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "HR Automation: AI in HR Executive Playbook | ScalePods",
  description:
    "Download the free ScalePods AI in HR Executive Playbook. Explore HR automation, recruitment workflows, AI maturity, and a practical 90-day implementation blueprint.",
  alternates: {
    canonical: "https://www.scalepods.co/resources/ebooks/ai-in-hr-executive-playbook",
  },
  openGraph: {
    title: "HR Automation: AI in HR Executive Playbook | ScalePods",
    description:
      "Download the free ScalePods AI in HR Executive Playbook. Explore HR automation, recruitment workflows, AI maturity, and a practical 90-day implementation blueprint.",
    url: "https://www.scalepods.co/resources/ebooks/ai-in-hr-executive-playbook",
    siteName: "ScalePods",
    type: "article",
  },
};

const hrEbookSchema = buildWebPageGraph({
  url: `${SITE_URL}/resources/ebooks/ai-in-hr-executive-playbook`,
  type: "WebPage",
  name: "HR Automation: AI in HR Executive Playbook | ScalePods",
  description:
    "Download the free ScalePods AI in HR Executive Playbook. Explore HR automation, recruitment workflows, AI maturity, and a practical 90-day implementation blueprint.",
  breadcrumbs: [
    { name: "Homepage", url: `${SITE_URL}/` },
    { name: "Resources", url: `${SITE_URL}/resources` },
    {
      name: "AI in HR Executive Playbook",
      url: `${SITE_URL}/resources/ebooks/ai-in-hr-executive-playbook`,
    },
  ],
});

export default function AIInHREbookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="ebook-hr-playbook-jsonld" data={hrEbookSchema} />
      {children}
    </>
  );
}

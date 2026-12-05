import type { Metadata } from "next";
import JsonLd from "@/components/SEO/JsonLd";
import { SITE_URL, buildWebPageGraph } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Contact ScalePods | Book an AI Workflow Audit",
  description:
    "Get in touch with ScalePods. Book a 1-on-1 workflow audit with our engineering team to design, deploy, and scale custom AI agent pods for your business.",
  alternates: {
    canonical: "https://www.scalepods.co/contact",
  },
  openGraph: {
    title: "Contact ScalePods | Book an AI Workflow Audit",
    description:
      "Get in touch with ScalePods. Book a 1-on-1 workflow audit with our engineering team to design, deploy, and scale custom AI agent pods for your business.",
    url: "https://www.scalepods.co/contact",
    siteName: "ScalePods",
    type: "website",
  },
};

const contactSchema = buildWebPageGraph({
  url: `${SITE_URL}/contact`,
  type: "ContactPage",
  name: "Contact ScalePods | Book an AI Workflow Audit",
  description:
    "Get in touch with ScalePods. Book a 1-on-1 workflow audit with our engineering team to design, deploy, and scale custom AI agent pods for your business.",
  breadcrumbs: [
    { name: "Homepage", url: `${SITE_URL}/` },
    { name: "Contact", url: `${SITE_URL}/contact` },
  ],
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="contact-page-jsonld" data={contactSchema} />
      {children}
    </>
  );
}

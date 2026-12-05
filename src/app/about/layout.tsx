import type { Metadata } from "next";
import JsonLd from "@/components/SEO/JsonLd";
import { SITE_URL, buildWebPageGraph } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "About Us | ScalePods",
  description:
    "We help businesses grow without adding the weight that usually comes with growth. Meet the co-founders, explore our timeline of milestones, and learn the values that drive our AI workflow automation pods.",
  alternates: {
    canonical: "https://www.scalepods.co/about",
  },
  openGraph: {
    title: "About Us | ScalePods",
    description:
      "We help businesses grow without adding the weight that usually comes with growth. Meet the co-founders, explore our timeline of milestones, and learn the values that drive our AI workflow automation pods.",
    url: "https://www.scalepods.co/about",
    siteName: "ScalePods",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | ScalePods",
    description:
      "We help businesses grow without adding the weight that usually comes with growth. Meet the co-founders, explore our timeline of milestones, and learn the values that drive our AI workflow automation pods.",
  },
};

const aboutPageSchema = buildWebPageGraph({
  url: `${SITE_URL}/about`,
  type: "AboutPage",
  name: "About Us | ScalePods",
  description:
    "We help businesses grow without adding the weight that usually comes with growth. Meet the co-founders, explore our timeline of milestones, and learn the values that drive our AI workflow automation pods.",
  breadcrumbs: [
    { name: "Homepage", url: `${SITE_URL}/` },
    { name: "About Us", url: `${SITE_URL}/about` },
  ],
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="about-page-jsonld" data={aboutPageSchema} />
      {children}
    </>
  );
}

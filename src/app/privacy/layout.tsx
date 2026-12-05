import type { Metadata } from "next";
import JsonLd from "@/components/SEO/JsonLd";
import { SITE_URL, buildWebPageGraph } from "@/lib/seoSchema";

export const metadata: Metadata = {
  title: "Privacy Policy | ScalePods",
  description:
    "Read the ScalePods Privacy Policy. Learn how we collect, protect, and handle data across our website and automated AI workflow platforms.",
  alternates: {
    canonical: "https://www.scalepods.co/privacy",
  },
  openGraph: {
    title: "Privacy Policy | ScalePods",
    description:
      "Read the ScalePods Privacy Policy. Learn how we collect, protect, and handle data across our website and automated AI workflow platforms.",
    url: "https://www.scalepods.co/privacy",
    siteName: "ScalePods",
    type: "website",
  },
};

const privacySchema = buildWebPageGraph({
  url: `${SITE_URL}/privacy`,
  type: "WebPage",
  name: "Privacy Policy | ScalePods",
  description:
    "Read the ScalePods Privacy Policy. Learn how we collect, protect, and handle data across our website and automated AI workflow platforms.",
  breadcrumbs: [
    { name: "Homepage", url: `${SITE_URL}/` },
    { name: "Privacy Policy", url: `${SITE_URL}/privacy` },
  ],
});

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="privacy-page-jsonld" data={privacySchema} />
      {children}
    </>
  );
}

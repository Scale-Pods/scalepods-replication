import type { Metadata } from "next";
import React from "react";
import { getAllResources } from "@/lib/resources";
import ResourcesClient from "../ResourcesClient";
import JsonLd from "@/components/SEO/JsonLd";
import { SITE_URL, buildWebPageGraph, toAbsoluteUrl } from "@/lib/seoSchema";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "Enterprise Case Studies | AI Automation in Action | ScalePods",
  description:
    "Explore real-world case studies of enterprise AI workflows, recruitment automation, procurement reconciliation, and sales pipelines engineered by ScalePods.",
  alternates: {
    canonical: "https://www.scalepods.co/resources/case-studies",
  },
  openGraph: {
    title: "Enterprise Case Studies | AI Automation in Action | ScalePods",
    description:
      "Explore real-world case studies of enterprise AI workflows, recruitment automation, procurement reconciliation, and sales pipelines engineered by ScalePods.",
    url: "https://www.scalepods.co/resources/case-studies",
    siteName: "ScalePods",
    type: "website",
  },
};

export default async function ResourcesCaseStudiesPage() {
  const allItems = await getAllResources();
  const caseStudyItems = allItems.filter((item) => item.format === "case-study");
  const collectionSchema = buildWebPageGraph({
    url: `${SITE_URL}/resources/case-studies`,
    type: "CollectionPage",
    name: "Enterprise Case Studies | AI Automation in Action | ScalePods",
    description:
      "Explore real-world case studies of enterprise AI workflows, recruitment automation, procurement reconciliation, and sales pipelines engineered by ScalePods.",
    breadcrumbs: [
      { name: "Homepage", url: `${SITE_URL}/` },
      { name: "Resources", url: `${SITE_URL}/resources` },
      { name: "Case Studies", url: `${SITE_URL}/resources/case-studies` },
    ],
    extraNodes: [
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/resources/case-studies/#itemlist`,
        numberOfItems: caseStudyItems.length,
        itemListElement: caseStudyItems.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.title,
          url: toAbsoluteUrl(item.href),
        })),
      },
    ],
  });

  return (
    <>
      <JsonLd id="case-studies-collection-jsonld" data={collectionSchema} />
      <ResourcesClient items={allItems} activeFormat="case-study" />
    </>
  );
}


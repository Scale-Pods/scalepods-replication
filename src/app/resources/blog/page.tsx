import type { Metadata } from "next";
import React from "react";
import { getAllResources } from "@/lib/resources";
import ResourcesClient from "../ResourcesClient";
import JsonLd from "@/components/SEO/JsonLd";
import { SITE_URL, buildWebPageGraph, toAbsoluteUrl } from "@/lib/seoSchema";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "Blog & Articles | AI Automation & Workflows | ScalePods",
  description:
    "Latest articles, architecture guides, and practical playbooks from ScalePods on AI automation, digital workforces, and enterprise workflows.",
  alternates: {
    canonical: "https://www.scalepods.co/resources/blog",
  },
  openGraph: {
    title: "Blog & Articles | AI Automation & Workflows | ScalePods",
    description:
      "Latest articles, architecture guides, and practical playbooks from ScalePods on AI automation, digital workforces, and enterprise workflows.",
    url: "https://www.scalepods.co/resources/blog",
    siteName: "ScalePods",
    type: "website",
  },
};

export default async function ResourcesBlogPage() {
  const allItems = await getAllResources();
  const blogItems = allItems.filter((item) => item.format === "blog");
  const collectionSchema = buildWebPageGraph({
    url: `${SITE_URL}/resources/blog`,
    type: "CollectionPage",
    name: "Blog & Articles | AI Automation & Workflows | ScalePods",
    description:
      "Latest articles, architecture guides, and practical playbooks from ScalePods on AI automation, digital workforces, and enterprise workflows.",
    breadcrumbs: [
      { name: "Homepage", url: `${SITE_URL}/` },
      { name: "Resources", url: `${SITE_URL}/resources` },
      { name: "Blog", url: `${SITE_URL}/resources/blog` },
    ],
    extraNodes: [
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/resources/blog/#itemlist`,
        numberOfItems: blogItems.length,
        itemListElement: blogItems.map((item, idx) => ({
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
      <JsonLd id="blog-collection-jsonld" data={collectionSchema} />
      <ResourcesClient items={allItems} activeFormat="blog" />
    </>
  );
}


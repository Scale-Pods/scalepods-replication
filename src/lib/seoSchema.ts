/**
 * Centralized Schema.org JSON-LD builders and canonical asset helpers.
 * Keeps structured data consistent across solution pages, articles, case studies, and static routes.
 */

export const SITE_URL = "https://www.scalepods.co";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const SCALEPODS_AUTHOR = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "ScalePods",
  url: SITE_URL,
} as const;

export const SCALEPODS_PUBLISHER = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "ScalePods",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/scalepods-logo.png`,
  },
} as const;

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface SchemaFaqItem {
  q: string;
  a: string;
}

/** Curated image lists for custom React case studies whose diagrams live inside TSX components. */
export const CASE_STUDY_IMAGES: Record<string, string[]> = {
  "asquared-real-estate-sales-automation-dubai": [
    "/reviews/Akarsh Arora.webp",
    "/images/case-studies/asquared/challenge-22k-leads-30-hot.webp",
    "/images/case-studies/asquared/challenge-hot-lead-could-go-cold.webp",
    "/images/case-studies/asquared/challenge-followup-left-to-memory.webp",
    "/images/case-studies/asquared/challenge-different-leads-workflows.webp",
    "/images/case-studies/asquared/solution-followup-runs-automatically.webp",
    "/images/case-studies/asquared/solution-first-call-ai-sales-rep.webp",
    "/images/case-studies/asquared/solution-sentiment-response-workflow.webp",
    "/images/case-studies/asquared/solution-dashboard-sales-pipeline.webp",
    "/images/case-studies/asquared/workflow-dark.webp",
  ],
  "lotus-manor-real-estate-sales-automation-dubai": [
    "/images/blog/vinay-kumar.webp",
    "/images/case-studies/challenge-followup.webp",
    "/images/case-studies/challenge-crm.webp",
    "/images/case-studies/challenge-coverage.webp",
    "/images/case-studies/challenge-leakage.webp",
    "/brands/workflow-preview-dark.webp",
  ],
  "zv-steels-recruitment-automation-tool": [
    "/images/case-studies/zv-steels/zameer-lokhandwala-framed.webp",
    "/images/case-studies/zv-steels/challenge-hiring-latency.webp",
    "/images/case-studies/zv-steels/challenge-freight-audit.webp",
    "/images/case-studies/zv-steels/challenge-pipeline-stagnation.webp",
    "/images/case-studies/zv-steels/challenge-reconciliation-errors.webp",
    "/images/case-studies/zv-steels/system-1-hr-eval.webp",
    "/images/case-studies/zv-steels/system-1-whatsapp-booking.webp",
    "/images/case-studies/zv-steels/system-2.jpeg",
    "/images/case-studies/zv-steels/system-3-cadence.webp",
    "/images/case-studies/zv-steels/system-3-flow.webp",
  ],
  "lootah-group-procurement-workflow-automation": [
    "/reviews/TASLIM.webp",
    "/images/case-studies/lootah/challenge-po-batch-time.png",
    "/images/case-studies/lootah/challenge-price-increases.png",
    "/images/case-studies/lootah/challenge-executive-waiting.png",
    "/images/case-studies/lootah/challenge-audit-accountability.png",
    "/images/case-studies/lootah/solution-built-for-teams.png",
    "/images/case-studies/lootah/solution-smart-import-workflow.png",
    "/images/case-studies/lootah/solution-price-variance-flagging.png",
    "/images/case-studies/lootah/solution-live-spend-dashboard.png",
    "/images/case-studies/lootah/solution-role-based-access.png",
    "/images/case-studies/lootah/solution-ai-audit-history.png",
    "/images/case-studies/lootah/solution-source-of-truth.png",
    "/images/case-studies/lootah/lootah-procurement-workflow-2.png",
  ],
  "macro-media-finance-workflow-automation": [
    "/reviews/joaquin-cornejo-v2.webp",
    "/images/case-studies/macro-media/challenge-single-html-tracker.png",
    "/images/case-studies/macro-media/challenge-sensitive-information-ownership.png",
    "/images/case-studies/macro-media/challenge-onshore-offshore-coordination.png",
    "/images/case-studies/macro-media/solution-prototype-to-macro-studio.png",
    "/images/case-studies/macro-media/solution-centralized-database.png",
    "/images/case-studies/macro-media/solution-clerk-authentication-roles.png",
    "/images/case-studies/macro-media/solution-monthly-close-tasks.png",
    "/images/case-studies/macro-media/solution-phased-automation-steps.png",
    "/images/case-studies/macro-media/macro-studio-workflow-dark.png",
  ],
  "bennett-realty-real-estate-workflow-automation": [
    "/reviews/gregory-bennett.webp",
    "/images/case-studies/bennett-realty/challenge-leads-waiting-response.jpg",
    "/images/case-studies/bennett-realty/challenge-agents-simple-tasks.jpg",
    "/images/case-studies/bennett-realty/challenge-transaction-mistakes.jpg",
    "/images/case-studies/bennett-realty/challenge-hiring-agents-hard.jpg",
    "/images/case-studies/bennett-realty/workflow-dark.jpg",
  ],
  "victory-energy-business-automation": [
    "/new logos/VE-Logo-Color.svg",
    "/images/case-studies/victory-energy/challenge-hiring-eating-recruiting.webp",
    "/images/case-studies/victory-energy/challenge-sales-followup-slow.webp",
    "/images/case-studies/victory-energy/challenge-promotion-lagging.webp",
    "/images/case-studies/victory-energy/challenge-17-entities-finance-workload.webp",
    "/images/case-studies/victory-energy/solution-overview-banner.webp",
    "/images/case-studies/victory-energy/solution-talent-os.webp",
    "/images/case-studies/victory-energy/solution-growth-os-sales.webp",
    "/images/case-studies/victory-energy/solution-growth-os-marketing.webp",
    "/images/case-studies/victory-energy/solution-financial-os.webp",
    "/images/case-studies/victory-energy/workflow-dark.webp",
  ],
  "ryan-schwartz-fub-crm-automation": [
    "/images/case-studies/ryan-schwartz/challenge-too-many-leads.png",
    "/images/case-studies/ryan-schwartz/solution-overview-architecture.png",
    "/images/case-studies/ryan-schwartz/feature-faster-responses.png",
    "/images/case-studies/ryan-schwartz/feature-custom-follow-up.png",
    "/images/case-studies/ryan-schwartz/feature-connected-conversations.png",
    "/images/case-studies/ryan-schwartz/feature-calendar-booking.png",
    "/images/case-studies/ryan-schwartz/feature-automated-calls-crm.png",
  ],
  "miguel-clinic-lead-generation-automation": [
    "/images/case-studies/miguel/challenge-manual-geographic-prospecting.webp",
    "/images/case-studies/miguel/challenge-generic-outreach.webp",
    "/images/case-studies/miguel/challenge-keeping-up-with-followups.webp",
    "/images/case-studies/miguel/challenge-identify-real-interests.webp",
    "/images/case-studies/miguel/solution-lead-gen-conversion-system.webp",
    "/images/case-studies/miguel/engine-01-find-enrich-leads.webp",
    "/images/case-studies/miguel/engine-02-personalise-outreach.webp",
    "/images/case-studies/miguel/engine-03-automated-linkedin-outreach.webp",
    "/images/case-studies/miguel/engine-04-automated-follow-up.webp",
    "/images/case-studies/miguel/engine-05-ai-concierge-qualification.webp",
  ],
  "wwr-real-estate-sales-automation-qatar": [
    "/brands/wwr-real-estate-box.svg",
    "/images/case-studies/wwr/challenge-multiple-lead-sources-zoho-delays.webp",
    "/images/case-studies/wwr/challenge-portal-enquiries-third-party-chats.webp",
    "/images/case-studies/wwr/challenge-missed-follow-ups.webp",
    "/images/case-studies/wwr/challenge-missed-calls-opportunities.webp",
    "/images/case-studies/wwr/challenge-prioritise-wwr-inventory.webp",
    "/images/case-studies/wwr/ai-sales-engine-integrated-zoho.webp",
    "/images/case-studies/wwr/solution-all-lead-sources-one-system.webp",
    "/images/case-studies/wwr/solution-one-ai-persona.webp",
    "/images/case-studies/wwr/solution-business-centre-priority.webp",
    "/images/case-studies/wwr/solution-11-touch-follow-up-30-days.webp",
    "/images/case-studies/wwr/solution-thousands-leads-re-engaged.webp",
    "/images/case-studies/wwr/solution-zoho-one-source-truth.webp",
    "/images/case-studies/wwr/process-detailed-workflow-zoho.webp",
  ],
};

/** Latest verified content/linking revision dates by canonical article/case-study slug. */
export const ARTICLE_DATE_MODIFIED: Record<string, string> = {
  "asquared-real-estate-sales-automation-dubai": "2026-12-05",
  "lotus-manor-real-estate-sales-automation-dubai": "2026-12-05",
  "zv-steels-recruitment-automation-tool": "2026-12-05",
  "lootah-group-procurement-workflow-automation": "2026-12-05",
  "macro-media-finance-workflow-automation": "2026-12-05",
  "bennett-realty-real-estate-workflow-automation": "2026-12-05",
  "victory-energy-business-automation": "2026-11-27",
  "ryan-schwartz-fub-crm-automation": "2026-11-27",
  "miguel-clinic-lead-generation-automation": "2026-12-05",
  "wwr-real-estate-sales-automation-qatar": "2026-11-27",
  "hr-operations-automation-10-repetitive-tasks": "2026-12-05",
  "business-process-automation-ai-replace-manual-workflows": "2026-12-05",
  "advertising-automation-ai-campaigns-budget-performance": "2026-12-05",
  "best-sales-automation-software-2026": "2026-12-05",
  "ai-employees-digital-workforce-guide": "2026-12-05",
  "how-to-automate-your-sdr-workflow-with-ai": "2026-12-05",
  "sales-workflow-automation-complete-guide-2026": "2026-12-05",
  "marketing-automation-complete-guide-2026": "2026-12-05",
  "how-to-implement-sales-workflow-automation": "2026-12-05",
  "hr-automation-complete-guide-2026": "2026-12-05",
  "5-ways-ai-assistants-transforming-operations": "2026-12-05",
  "scaling-smarter-automation-startups": "2026-12-05",
  "beyond-bots-real-business-impact-from-ai-integration": "2026-12-05",
  "how-ai-is-reshaping-marketing-in-2026": "2026-12-05",
  "future-of-workflows-ai-automation": "2026-11-27",
  "the-future-of-workflows-why-ai-automation-sets-the-standard-in-2026": "2026-11-27",
  "ai-automation-roi-real-business-impact": "2026-11-11",
};

const MONTH_INDEX: Record<string, string> = {
  january: "01", jan: "01",
  february: "02", feb: "02",
  march: "03", mar: "03",
  april: "04", apr: "04",
  may: "05",
  june: "06", jun: "06",
  july: "07", jul: "07",
  august: "08", aug: "08",
  september: "09", sep: "09", sept: "09",
  october: "10", oct: "10",
  november: "11", nov: "11",
  december: "12", dec: "12",
};

/** Converts local paths or bare scalepods.co URLs into canonical https://www.scalepods.co URLs. */
export function toAbsoluteUrl(pathOrUrl: string): string {
  const raw = pathOrUrl.trim();
  if (!raw) return SITE_URL;
  if (/^https?:\/\//i.test(raw)) {
    return raw
      .replace(/^https?:\/\/scalepods\.co(\/|$)/i, `${SITE_URL}$1`)
      .replace(/ /g, "%20");
  }
  const normalized = raw.startsWith("/") ? raw : `/${raw}`;
  return `${SITE_URL}${normalized.replace(/ /g, "%20")}`;
}

/** Strips Markdown syntax and extra line breaks so JSON-LD strings contain clean plain text. */
export function stripMarkdownForSchema(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/[\r\n•]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** Formats human dates ("November 29, 2026") or timestamps to timezone-safe YYYY-MM-DD strings. */
export function toIsoDate(input?: string | null): string | undefined {
  if (!input) return undefined;
  const trimmed = input.trim();
  if (!trimmed) return undefined;

  const isoPrefix = trimmed.match(/^(\d{4}-\d{2}-\d{2})/);
  if (isoPrefix) return isoPrefix[1];

  const human = trimmed.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (human) {
    const mm = MONTH_INDEX[human[1].toLowerCase()];
    if (mm) {
      return `${human[3]}-${mm}-${human[2].padStart(2, "0")}`;
    }
  }

  const parsed = new Date(trimmed);
  return isNaN(parsed.getTime()) ? undefined : parsed.toISOString().slice(0, 10);
}

/** Builds a BreadcrumbList node with canonical absolute URLs. */
export function buildBreadcrumbList(items: BreadcrumbItem[], id?: string) {
  return {
    "@type": "BreadcrumbList",
    ...(id ? { "@id": id } : {}),
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.url),
    })),
  };
}

/** Builds a FAQPage node with Markdown stripped from answers. */
export function buildFaqPage(faqs: SchemaFaqItem[], id?: string) {
  const validFaqs = faqs.filter((f) => f.q?.trim() && f.a?.trim());
  return {
    "@type": "FAQPage",
    ...(id ? { "@id": id } : {}),
    mainEntity: validFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q.trim(),
      acceptedAnswer: {
        "@type": "Answer",
        text: stripMarkdownForSchema(faq.a),
      },
    })),
  };
}

export interface SolutionSchemaOptions {
  url: string;
  pageName: string;
  description: string;
  breadcrumbLabel: string;
  serviceName: string;
  serviceDescription?: string;
  serviceCategory?: string;
  serviceType?: string;
  faqs?: SchemaFaqItem[];
}

/** Builds a complete WebPage + BreadcrumbList + Service (+ FAQPage) graph for solution pages. */
export function buildSolutionSchemaGraph({
  url,
  pageName,
  description,
  breadcrumbLabel,
  serviceName,
  serviceDescription,
  serviceCategory,
  serviceType,
  faqs = [],
}: SolutionSchemaOptions) {
  const canonical = toAbsoluteUrl(url);
  const breadcrumbId = `${canonical}/#breadcrumb`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${canonical}/#webpage`,
      url: canonical,
      name: pageName,
      description,
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORG_ID },
      breadcrumb: { "@id": breadcrumbId },
    },
    buildBreadcrumbList(
      [
        { name: "Homepage", url: `${SITE_URL}/` },
        { name: breadcrumbLabel, url: canonical },
      ],
      breadcrumbId
    ),
    {
      "@type": "Service",
      "@id": `${canonical}/#service`,
      name: serviceName,
      provider: SCALEPODS_PUBLISHER,
      description: serviceDescription || description,
      areaServed: "Worldwide",
      ...(serviceCategory ? { category: serviceCategory } : {}),
      ...(serviceType ? { serviceType } : {}),
    },
  ];

  if (faqs.length > 0) {
    graph.push(buildFaqPage(faqs, `${canonical}/#faq`));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export interface WebPageGraphOptions {
  url: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  extraNodes?: Record<string, unknown>[];
}

/** Builds a standardized page graph with WebPage/subtype + BreadcrumbList. */
export function buildWebPageGraph({
  url,
  type = "WebPage",
  name,
  description,
  breadcrumbs,
  extraNodes = [],
}: WebPageGraphOptions) {
  const canonical = toAbsoluteUrl(url);
  const breadcrumbId = `${canonical}/#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${canonical}/#webpage`,
        url: canonical,
        name,
        description,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
        breadcrumb: { "@id": breadcrumbId },
      },
      buildBreadcrumbList(breadcrumbs, breadcrumbId),
      ...extraNodes,
    ],
  };
}

export interface ArticleSchemaGraphOptions {
  canonicalUrl: string;
  isCaseStudy: boolean;
  title: string;
  description: string;
  images: string[];
  datePublished?: string;
  dateModified?: string;
  faqs?: SchemaFaqItem[];
}

/** Builds a BreadcrumbList + Article/BlogPosting (+ FAQPage) graph for blog posts and case studies. */
export function buildArticleSchemaGraph({
  canonicalUrl,
  isCaseStudy,
  title,
  description,
  images,
  datePublished,
  dateModified,
  faqs = [],
}: ArticleSchemaGraphOptions) {
  const canonical = toAbsoluteUrl(canonicalUrl);
  const breadcrumbId = `${canonical}/#breadcrumb`;
  const cleanImages = Array.from(
    new Set(images.filter((im) => im && !im.includes("_next/image")).map(toAbsoluteUrl))
  );
  if (cleanImages.length === 0) {
    cleanImages.push(`${SITE_URL}/scalepods-logo.png`);
  }

  const graph: Record<string, unknown>[] = [
    buildBreadcrumbList(
      [
        { name: "Homepage", url: `${SITE_URL}/` },
        {
          name: isCaseStudy ? "Case Studies" : "Blog",
          url: `${SITE_URL}${isCaseStudy ? "/resources/case-studies" : "/resources/blog"}`,
        },
        { name: title, url: canonical },
      ],
      breadcrumbId
    ),
    {
      "@type": isCaseStudy ? "Article" : "BlogPosting",
      "@id": `${canonical}/#${isCaseStudy ? "article" : "blogposting"}`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonical,
      },
      isPartOf: { "@id": WEBSITE_ID },
      headline: title,
      description: stripMarkdownForSchema(description),
      image: cleanImages.length === 1 ? cleanImages[0] : cleanImages,
      author: SCALEPODS_AUTHOR,
      publisher: SCALEPODS_PUBLISHER,
      ...(datePublished ? { datePublished } : {}),
      ...(dateModified || datePublished ? { dateModified: dateModified || datePublished } : {}),
    },
  ];

  if (faqs.length > 0) {
    graph.push(buildFaqPage(faqs, `${canonical}/#faq`));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

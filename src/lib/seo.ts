import type { Metadata } from "next";

/**
 * Canonical base URL for PhotoBhai.
 * Note: photobhai.in is not yet purchased/verified; update only this constant if the domain changes.
 */
export const SITE_URL = "https://photobhai.in";
export const SITE_NAME = "PhotoBhai";
export const DEFAULT_TITLE = "PhotoBhai — Exam Photo & Signature Resizer";
export const DEFAULT_DESCRIPTION =
  "Free exam photo and signature resizer for SSC, RRB, IBPS, UPSC and NEET forms. Exact KB and pixels, no signup, files never leave your browser. Try it now.";

export const MAX_TITLE_LENGTH = 60;
export const META_DESC_MIN_LENGTH = 150;
export const META_DESC_MAX_LENGTH = 160;

export interface ToolMetadataInput {
  title: string;
  description: string;
  slug: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface HowToStep {
  name: string;
  text: string;
}

export function normalizeSlug(slug: string): string {
  if (!slug || slug === "/") return "/";
  return slug.startsWith("/") ? slug : `/${slug}`;
}

export function canonicalUrl(slug: string): string {
  const path = normalizeSlug(slug);
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/**
 * Builds Next.js Metadata for every tool and content page using the Metadata API.
 */
export function toolMetadata({ title, description, slug }: ToolMetadataInput): Metadata {
  const url = canonicalUrl(slug);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url,
      siteName: SITE_NAME,
    },
  };
}

export function articleMetadata({
  title,
  description,
  slug,
  publishedAt,
}: ToolMetadataInput & { publishedAt: string }): Metadata {
  const url = canonicalUrl(slug);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: publishedAt,
      authors: ["Kohinoor"],
      url,
      siteName: SITE_NAME,
    },
  };
}

export function faqJsonLd(faqs: FaqItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function howToJsonLd({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: HowToStep[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

export function articleJsonLd({
  headline,
  description,
  slug,
  datePublished,
  dateModified,
  authorName = "Kohinoor",
}: {
  headline: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
}): Record<string, unknown> {
  const url = canonicalUrl(slug);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    datePublished,
    dateModified: dateModified ?? datePublished,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
  };
}

export function serializeJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

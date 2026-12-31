import { useEffect } from "react";

export const SITE_URL = "https://greenviewagrotech.in";
export const SITE_NAME = "Green View Agro Tech";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/logo.jpg`;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
  keywords?: string;
  ogType?: "website" | "article";
  ogImage?: string;
  publishedTime?: string;
  modifiedTime?: string;
  articleSection?: string;
  jsonLd?: Record<string, unknown>[];
}

function toAbsoluteUrl(urlOrPath?: string): string {
  if (!urlOrPath) return DEFAULT_OG_IMAGE;
  const trimmed = urlOrPath.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `${SITE_URL}${trimmed.startsWith("/") ? "" : "/"}${trimmed}`;
}

export function normalizeCanonical(path: string): string {
  const clean = path.split("?")[0].split("#")[0];
  if (!clean || clean === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${clean.startsWith("/") ? "" : "/"}${clean.replace(/\/+$/, "")}`;
}

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.jpg`,
    image: `${SITE_URL}/logo.jpg`,
    description:
      "Sustainable agriculture, PM Surya Ghar rooftop solar, PM-KUSUM solar pumping, micro-irrigation, and polyhouse engineering firm serving West Bengal.",
    telephone: "+91-7384854555",
    email: "contact@greenviewagrotech.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Old Amlouka Road, Khandra",
      addressLocality: "Paschim Bardhaman",
      addressRegion: "West Bengal",
      postalCode: "713363",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "State",
      name: "West Bengal",
    },
    openingHours: "Mo-Sa 09:00-19:00",
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: normalizeCanonical(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]): Record<string, unknown> {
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

export function parseDateToIso(dateStr: string): string | undefined {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString().split("T")[0];
}

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
}

function removeMeta(selector: string) {
  const el = document.head.querySelector(selector);
  if (el) el.remove();
}

export default function SeoHead({
  title,
  description,
  canonicalPath,
  robots = "index, follow",
  keywords,
  ogType = "website",
  ogImage,
  publishedTime,
  modifiedTime,
  articleSection,
  jsonLd = [],
}: SeoHeadProps) {
  useEffect(() => {
    const canonicalUrl = normalizeCanonical(canonicalPath);
    const absImage = toAbsoluteUrl(ogImage);

    document.title = title;

    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('meta[name="robots"]', { name: "robots", content: robots });

    if (keywords) {
      upsertMeta('meta[name="keywords"]', { name: "keywords", content: keywords });
    } else {
      removeMeta('meta[name="keywords"]');
    }

    let canonicalEl = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", canonicalUrl);

    // OpenGraph tags
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: ogType });
    upsertMeta('meta[property="og:site_name"]', { property: "og:site_name", content: SITE_NAME });
    upsertMeta('meta[property="og:locale"]', { property: "og:locale", content: "en_IN" });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: title });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: description });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: canonicalUrl });
    upsertMeta('meta[property="og:image"]', { property: "og:image", content: absImage });

    if (ogType === "article" && publishedTime) {
      upsertMeta('meta[property="article:published_time"]', {
        property: "article:published_time",
        content: publishedTime,
      });
    } else {
      removeMeta('meta[property="article:published_time"]');
    }
    if (ogType === "article" && modifiedTime) {
      upsertMeta('meta[property="article:modified_time"]', {
        property: "article:modified_time",
        content: modifiedTime,
      });
    } else {
      removeMeta('meta[property="article:modified_time"]');
    }
    if (ogType === "article" && articleSection) {
      upsertMeta('meta[property="article:section"]', {
        property: "article:section",
        content: articleSection,
      });
    } else {
      removeMeta('meta[property="article:section"]');
    }

    // Twitter tags
    upsertMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });
    upsertMeta('meta[name="twitter:image"]', { name: "twitter:image", content: absImage });

    // Route-specific JSON-LD (clean replacement, no duplicates)
    document.head
      .querySelectorAll('script[type="application/ld+json"][data-seo-managed="true"]')
      .forEach((node) => node.remove());

    if (jsonLd.length > 0) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-managed", "true");
      script.textContent = JSON.stringify(
        jsonLd.length === 1 ? jsonLd[0] : { "@context": "https://schema.org", "@graph": jsonLd.map(({ "@context": _, ...rest }) => rest) }
      );
      document.head.appendChild(script);
    }
  }, [title, description, canonicalPath, robots, keywords, ogType, ogImage, publishedTime, modifiedTime, articleSection, jsonLd]);

  return null;
}

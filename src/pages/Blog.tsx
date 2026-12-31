import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Calendar,
  User,
  ArrowRight,
  ArrowLeft,
  Search,
  X,
  BookOpen,
  Clock,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  HelpCircle,
} from "lucide-react";
import { blogPosts, getBlogSlug, type BlogPost } from "../data/blogsData";
import { blogSeoEnhancements, type InternalLinkItem } from "../data/blogSeoEnhancements";
import SeoHead, {
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbSchema,
  buildFaqSchema,
  normalizeCanonical,
  parseDateToIso,
} from "../components/SeoHead";

function trimImg(url: string): string {
  return url.trim();
}

function toAbsoluteImageUrl(url: string): string {
  const cleaned = trimImg(url);
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  return `${SITE_URL}${cleaned.startsWith("/") ? "" : "/"}${cleaned}`;
}

function getDefaultInternalLinks(post: BlogPost): InternalLinkItem[] {
  if (post.category === "Micro Irrigation") {
    return [
      {
        label: "Drip & Micro Irrigation Services",
        to: "/services?tab=irrigation",
        description: "Custom hydraulic design and installation across West Bengal.",
      },
      {
        label: "Completed Irrigation Projects",
        to: "/projects",
        description: "Explore real drip, sprinkler, and raingun installations.",
      },
      {
        label: "Request a Farm Site Visit",
        to: "/contact",
        description: "Talk to our irrigation specialists about your crop and acreage.",
      },
    ];
  }
  if (post.category === "Solar Pumping") {
    return [
      {
        label: "Solar Pumping Systems",
        to: "/services?tab=solar",
        description: "2HP to 7.5HP surface and submersible solar pump solutions.",
      },
      {
        label: "Completed Solar Pump Projects",
        to: "/projects",
        description: "View solar pumps installed in Birbhum, Paschim Bardhaman & Purba Medinipur.",
      },
      {
        label: "Contact Our Field Team",
        to: "/contact",
        description: "Get honest pump sizing guidance for your borewell or open well.",
      },
    ];
  }
  if (post.category === "Protective Cultivation") {
    return [
      {
        label: "Polyhouse & Protected Cultivation",
        to: "/services?tab=polyhouse",
        description: "Turnkey greenhouse structures with integrated irrigation.",
      },
      {
        label: "Completed Polyhouse Projects",
        to: "/projects",
        description: "See completed polyhouses across Birbhum and Bankura.",
      },
      {
        label: "Book a Polyhouse Consultation",
        to: "/contact",
        description: "Discuss structure options, crop plans, and scheme documentation.",
      },
    ];
  }
  return [
    {
      label: "PM Surya Ghar Solar Service",
      to: "/services?tab=pmsuryaghar",
      description: "Registered rooftop solar installation for WBSEDCL & CESC homes.",
    },
    {
      label: "Completed Projects Portfolio",
      to: "/projects",
      description: "See real agricultural and solar installations across West Bengal.",
    },
    {
      label: "Book a Free Site Survey",
      to: "/contact",
      description: "Request an electricity bill review and honest solar quotation.",
    },
  ];
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong key={idx} className="font-bold text-gray-900">
          {token.slice(2, -2)}
        </strong>
      );
    }
    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (href.startsWith("/")) {
        return (
          <Link
            key={idx}
            to={href}
            className="font-semibold text-[#184B2A] underline decoration-[#9FE870] decoration-2 underline-offset-2 hover:text-emerald-700 transition-colors"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#184B2A] underline decoration-[#9FE870] decoration-2 underline-offset-2 hover:text-emerald-700 transition-colors"
        >
          {label}
        </a>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

function GreenViewCtaCard() {
  return (
    <div
      className="mt-12 bg-gradient-to-br from-[#184B2A] to-[#1e5c33] text-white p-8 rounded-[28px] shadow-xl border border-emerald-500/30 space-y-4 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />
      <span className="text-[#9FE870] font-black uppercase text-xs tracking-widest block">
        Green View Agro Tech • Engineering & Subsidy Support
      </span>
      <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
        Book a Free Site Survey & Feasibility Assessment
      </h3>
      <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
        Serving residential rooftops, agricultural farms, polyhouses, and irrigation schemes across all districts of West Bengal.
      </p>
      <div className="pt-2 flex flex-wrap items-center gap-4">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-[#9FE870] hover:bg-[#8fd860] text-[#184B2A] font-black text-sm px-6 py-3.5 rounded-full transition-all shadow-md hover:shadow-lg"
        >
          <span>Book a Free Site Survey</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <a
          href="tel:7477716297"
          className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-5 py-3.5 rounded-full border border-white/20 transition-colors"
        >
          <span>Call 7477716297</span>
        </a>
        <a
          href="mailto:office@gvat.co.in"
          className="text-xs text-emerald-200 hover:text-white underline transition-colors"
        >
          office@gvat.co.in
        </a>
      </div>
    </div>
  );
}

export default function Blog() {
  const { slug } = useParams<{ slug?: string }>();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const selectedPost = useMemo(() => {
    if (!slug) return null;
    return blogPosts.find((post) => getBlogSlug(post) === slug || String(post.id) === slug) ?? null;
  }, [slug]);

  const categories = useMemo(() => {
    const list = ["All"];
    blogPosts.forEach((post) => {
      if (!list.includes(post.category)) {
        list.push(post.category);
      }
    });
    return list;
  }, []);

  const getCategoryCount = (category: string) => {
    if (category === "All") return blogPosts.length;
    return blogPosts.filter((post) => post.category === category).length;
  };

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Render markdown-like content into clean semantic JSX
  const renderBlogContent = (text: string, postTitle: string) => {
    const lines = text.split("\n");
    let inList = false;
    let listItems: string[] = [];
    const elements: React.ReactNode[] = [];
    let hasBrandCta = false;
    let skipLegacyNextReading = false;
    let skippedDuplicateTitle = false;

    const flushList = (key: string | number) => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`list-${key}`} className="list-disc pl-6 space-y-2 my-6 text-gray-700 text-lg leading-relaxed">
            {listItems.map((item, i) => (
              <li key={i}>{renderInlineFormatting(item)}</li>
            ))}
          </ul>
        );
        listItems = [];
        inList = false;
      }
    };

    let tableHeaders: string[] = [];
    let tableRows: string[][] = [];
    let inTable = false;

    const flushTable = (key: string | number) => {
      if (tableRows.length > 0) {
        elements.push(
          <div key={`table-wrapper-${key}`} className="my-8 overflow-x-auto border border-[#D8E6D5] rounded-2xl shadow-sm">
            <table className="w-full text-left border-collapse bg-white">
              <thead>
                <tr className="bg-[#184B2A] text-white border-b border-[#D8E6D5]">
                  {tableHeaders.map((h, i) => (
                    <th
                      key={i}
                      className="px-6 py-4 font-bold uppercase text-xs tracking-wider border-r border-[#1a512d] last:border-r-0"
                    >
                      {renderInlineFormatting(h.trim())}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBF2EA] text-gray-700">
                {tableRows.map((row, i) => (
                  <tr key={i} className="hover:bg-[#F7F9F7] transition-colors last:border-b-0">
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className="px-6 py-4 text-base border-r border-[#EBF2EA] last:border-r-0"
                      >
                        {renderInlineFormatting(cell.trim())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableHeaders = [];
        tableRows = [];
        inTable = false;
      }
    };

    lines.forEach((line, index) => {
      const trimmed = line.trim();

      // Suppress legacy unlinked "Recommended Next Reading & Services" placeholder block
      if (trimmed.startsWith("**Recommended Next Reading & Services:**")) {
        flushList(index);
        skipLegacyNextReading = true;
        return;
      }
      if (skipLegacyNextReading) {
        if (trimmed.startsWith("* ") || trimmed.startsWith("- ") || trimmed === "") {
          if (trimmed === "") skipLegacyNextReading = false;
          return;
        }
        skipLegacyNextReading = false;
      }

      // Table handler
      if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
        flushList(index);
        const parts = trimmed
          .split("|")
          .slice(1, -1)
          .map((p) => p.trim());
        if (parts.every((p) => p.startsWith(":") || p.startsWith("-"))) {
          return;
        }
        if (!inTable) {
          tableHeaders = parts;
          inTable = true;
        } else {
          tableRows.push(parts);
        }
        return;
      } else if (inTable) {
        flushTable(index);
      }

      // Headings
      if (trimmed.startsWith("### ")) {
        flushList(index);
        const headingText = trimmed.replace("### ", "").trim();
        if (!skippedDuplicateTitle && headingText.toLowerCase() === postTitle.trim().toLowerCase()) {
          skippedDuplicateTitle = true;
          return;
        }
        elements.push(
          <h2
            key={index}
            className="text-2xl sm:text-3xl font-extrabold text-[#184B2A] mt-10 mb-4 tracking-tight border-b border-gray-100 pb-2"
          >
            {headingText}
          </h2>
        );
      } else if (trimmed.startsWith("#### ")) {
        flushList(index);
        elements.push(
          <h2 key={index} className="text-xl sm:text-2xl font-bold text-[#184B2A] mt-8 mb-3 tracking-tight">
            {trimmed.replace("#### ", "")}
          </h2>
        );
      }
      // Bullet & numbered lists
      else if (trimmed.startsWith("* ") || trimmed.startsWith("- ") || (/^\d+\.\s/.test(trimmed) && !inList)) {
        inList = true;
        const itemText = trimmed.replace(/^(\*\s|-\s|\d+\.\s)/, "");
        listItems.push(itemText);
      }
      // Call to action / branding sections (matches both plain and bold markers)
      else if (trimmed === "GREEN VIEW AGRO TECH" || trimmed === "**GREEN VIEW AGRO TECH**") {
        flushList(index);
        hasBrandCta = true;
        elements.push(<GreenViewCtaCard key={`cta-card-${index}`} />);
      }
      // Paragraphs
      else if (trimmed.length > 0) {
        flushList(index);

        if (
          trimmed.startsWith("We size every system") ||
          trimmed.startsWith("We're registered vendors") ||
          trimmed.startsWith("Documentation accuracy is") ||
          trimmed.startsWith("Whether you looked") ||
          trimmed.startsWith("Every panel we install") ||
          trimmed.startsWith("We design your drip") ||
          trimmed.startsWith("We'll walk your") ||
          trimmed.startsWith("We help you check") ||
          trimmed.startsWith("We'll calculate your") ||
          trimmed.startsWith("We assess your") ||
          trimmed.startsWith("We handle your") ||
          trimmed.startsWith("We build the complete") ||
          trimmed.startsWith("We sequence every") ||
          trimmed.startsWith("We don't disappear") ||
          trimmed.startsWith("We provide certified turnkey")
        ) {
          elements.push(
            <div key={`cta-${index}`} className="my-6 bg-emerald-50 border-l-4 border-[#184B2A] p-5 rounded-r-2xl">
              <p className="text-[#184B2A] text-base sm:text-lg font-semibold leading-relaxed">
                {renderInlineFormatting(trimmed)}
              </p>
            </div>
          );
        } else {
          elements.push(
            <p key={index} className="text-gray-700 text-lg leading-relaxed my-4 font-normal">
              {renderInlineFormatting(trimmed)}
            </p>
          );
        }
      } else {
        flushList(index);
      }
    });

    flushList("final");
    flushTable("final");

    return { elements, hasBrandCta };
  };

  // Invalid blog slug -> clean not-found page with noindex to prevent soft 404 indexing
  if (slug && !selectedPost) {
    return (
      <div className="pt-20 min-h-screen bg-[#FAFBF9] flex items-center justify-center px-4">
        <SeoHead
          title="Article Not Found | Green View Agro Tech"
          description="The requested article could not be found. Browse all solar, micro-irrigation, and polyhouse guides from Green View Agro Tech."
          canonicalPath={`/blog/${slug}`}
          robots="noindex, follow"
        />
        <div className="max-w-xl w-full bg-white border border-[#E3ECE1] rounded-[32px] p-10 text-center space-y-5 shadow-sm">
          <BookOpen className="w-14 h-14 text-[#184B2A]/40 mx-auto" />
          <h1 className="text-3xl font-black text-gray-900">Article Not Found</h1>
          <p className="text-gray-600 text-base leading-relaxed">
            The blog link you opened may have moved or does not exist. Browse our complete Knowledge Hub for guides on PM Surya Ghar solar, solar pumps, drip irrigation, and polyhouses in West Bengal.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/blog"
              className="px-6 py-3 bg-[#184B2A] text-white font-bold text-sm rounded-full hover:bg-opacity-95 transition-colors inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Browse All Articles</span>
            </Link>
            <Link
              to="/"
              className="px-6 py-3 bg-[#F3F6F2] text-[#184B2A] font-bold text-sm rounded-full border border-[#D8E6D5] hover:bg-[#EBF2EA] transition-colors"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Dedicated standalone Article Page for /blog/:slug (single H1, unique DOM, crawlable HTML)
  if (selectedPost) {
    const postSlug = getBlogSlug(selectedPost);
    const enhancement = blogSeoEnhancements[selectedPost.id];
    const canonicalPath = `/blog/${postSlug}`;
    const seoTitle = enhancement?.seoTitle ?? `${selectedPost.title} | ${SITE_NAME}`;
    const seoDescription =
      enhancement?.metaDescription ?? selectedPost.metaDescription ?? selectedPost.excerpt;
    const seoKeywords =
      enhancement?.keywords ?? selectedPost.primaryKeyword ?? `${selectedPost.category}, West Bengal, ${SITE_NAME}`;
    const imageUrl = trimImg(selectedPost.img);
    const imgAlt = enhancement?.imgAlt ?? selectedPost.title;
    const isoDate = parseDateToIso(selectedPost.date);
    const combinedContent = enhancement?.expandedContent
      ? enhancement.expandedContent
      : enhancement?.additionalSection
      ? `${selectedPost.content}\n\n${enhancement.additionalSection}`
      : selectedPost.content;

    const { elements: articleBody, hasBrandCta } = renderBlogContent(combinedContent, selectedPost.title);
    const faqs = enhancement?.faqs ?? [];
    const internalLinks = enhancement?.internalLinks ?? getDefaultInternalLinks(selectedPost);

    const relatedPosts = blogPosts
      .filter((p) => p.id !== selectedPost.id && p.category === selectedPost.category)
      .slice(0, 3);

    const wordCount = combinedContent.trim().split(/\s+/).length;

    const jsonLd: Record<string, unknown>[] = [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: selectedPost.title,
        description: seoDescription,
        image: [toAbsoluteImageUrl(imageUrl)],
        author: {
          "@type": "Organization",
          name: selectedPost.author || SITE_NAME,
          url: `${SITE_URL}/`,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: SITE_NAME,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/logo.jpg`,
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": normalizeCanonical(canonicalPath),
        },
        articleSection: selectedPost.category,
        keywords: seoKeywords,
        wordCount,
        inLanguage: "en-IN",
        ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: selectedPost.title, path: canonicalPath },
      ]),
    ];

    if (faqs.length > 0) {
      jsonLd.push(buildFaqSchema(faqs));
    }

    return (
      <div className="pt-20 min-h-screen bg-[#FAFBF9]">
        <SeoHead
          title={seoTitle}
          description={seoDescription}
          canonicalPath={canonicalPath}
          keywords={seoKeywords}
          ogType="article"
          ogImage={imageUrl}
          publishedTime={isoDate}
          modifiedTime={isoDate}
          articleSection={selectedPost.category}
          jsonLd={jsonLd}
        />

        {/* Standalone Article Hero */}
        <article className="pb-16">
          <div className="relative h-72 sm:h-[420px] w-full bg-[#11351E]">
            <img
              src={imageUrl}
              alt={imgAlt}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/25" />
            <div className="absolute inset-x-0 bottom-0">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 text-white space-y-4">
                {/* Breadcrumb trail */}
                <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-emerald-200 font-medium flex flex-wrap items-center gap-1.5">
                  <Link to="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                  <Link to="/blog" className="hover:text-white transition-colors">
                    Blog
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                  <span className="text-white/90 line-clamp-1">{selectedPost.category}</span>
                </nav>

                <span className="inline-block bg-[#9FE870] text-[#184B2A] font-black text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm">
                  {selectedPost.category}
                </span>

                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight text-white">
                  {selectedPost.title}
                </h1>

                <div className="flex flex-wrap gap-4 items-center text-xs sm:text-sm text-gray-200 font-medium pt-1">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#9FE870]" />
                    <span>{selectedPost.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#9FE870]" />
                    <span>{selectedPost.readTime}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[#9FE870]" />
                    <span>{selectedPost.author}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Container */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
            <div className="bg-white rounded-[28px] shadow-sm border border-[#E3ECE1] p-6 sm:p-10 md:p-12">
              <div className="mb-6 pb-4 border-b border-[#EBF2EA] flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#184B2A] hover:text-emerald-700 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to All Articles</span>
                </Link>
                <span className="text-xs font-semibold text-gray-500">
                  {selectedPost.excerpt.length > 0 ? "West Bengal Practical Guide" : ""}
                </span>
              </div>

              {enhancement?.distinctFocusNote && (
                <div className="mb-6 bg-[#F7F9F7] border border-[#D8E6D5] rounded-2xl px-5 py-3.5 text-sm text-gray-700 leading-relaxed">
                  <strong className="text-[#184B2A]">Guide focus: </strong>
                  {enhancement.distinctFocusNote}
                </div>
              )}

              <div className="prose max-w-none">{articleBody}</div>

              {/* Visible FAQs matching FAQPage JSON-LD */}
              {faqs.length > 0 && (
                <section className="mt-12 pt-8 border-t border-[#E3ECE1]" aria-labelledby="article-faq-heading">
                  <div className="flex items-center gap-2.5 mb-5">
                    <HelpCircle className="w-6 h-6 text-[#184B2A]" />
                    <h2 id="article-faq-heading" className="text-2xl sm:text-3xl font-extrabold text-[#184B2A] tracking-tight">
                      Frequently Asked Questions
                    </h2>
                  </div>
                  <div className="space-y-3">
                    {faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="border border-[#D8E6D5] rounded-2xl overflow-hidden bg-[#FAFBF9]"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-gray-900 text-sm sm:text-base hover:bg-[#F3F6F2] transition-colors cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          {openFaqIdx === idx ? (
                            <ChevronUp className="w-5 h-5 text-[#184B2A] shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                          )}
                        </button>
                        {openFaqIdx === idx && (
                          <div className="px-5 pb-4 pt-1 text-gray-700 text-sm sm:text-base leading-relaxed bg-white border-t border-[#EBF2EA]">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Auto-append enquiry CTA card for articles that didn't include one */}
              {!hasBrandCta && <GreenViewCtaCard />}

              {/* Contextual Internal Linking Panel */}
              <section className="mt-12 pt-8 border-t border-[#E3ECE1]">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#184B2A] mb-5 tracking-tight">
                  Related Services & Practical Guides
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {internalLinks.map((item) => (
                    <Link
                      key={item.to + item.label}
                      to={item.to}
                      className="group p-4 rounded-2xl border border-[#D8E6D5] bg-[#FAFBF9] hover:bg-emerald-50/70 hover:border-[#184B2A]/40 transition-all flex flex-col gap-1"
                    >
                      <span className="font-bold text-[#184B2A] text-sm sm:text-base flex items-center justify-between gap-2">
                        <span>{item.label}</span>
                        <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                      </span>
                      <span className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {item.description}
                      </span>
                    </Link>
                  ))}
                </div>
              </section>

              {/* Sticky/Inline Bottom Bar */}
              <div className="mt-10 bg-[#F7F9F7] px-6 py-5 rounded-2xl border border-[#E3ECE1] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Interested in these solutions?</p>
                  <p className="text-gray-900 text-sm font-extrabold">Let Green View custom size your system today.</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                  <Link
                    to="/blog"
                    className="flex-1 sm:flex-initial px-6 py-3 bg-white text-[#184B2A] font-bold text-sm rounded-full border border-[#D8E6D5] text-center hover:bg-gray-50 transition-colors"
                  >
                    All Articles
                  </Link>
                  <a
                    href="https://wa.me/919477020020"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-initial px-6 py-3 bg-[#184B2A] text-white font-bold text-sm rounded-full text-center hover:bg-opacity-95 shadow-md shadow-green-900/10 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Related Articles in Same Category */}
            {relatedPosts.length > 0 && (
              <section className="mt-12">
                <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">
                  More in {selectedPost.category}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {relatedPosts.map((rp) => (
                    <Link
                      key={rp.id}
                      to={`/blog/${getBlogSlug(rp)}`}
                      className="bg-white rounded-2xl overflow-hidden border border-[#D8E6D5] hover:shadow-md transition-all group flex flex-col"
                    >
                      <div className="h-36 overflow-hidden">
                        <img
                          src={trimImg(rp.img)}
                          alt={blogSeoEnhancements[rp.id]?.imgAlt ?? rp.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-4 flex flex-col flex-1">
                        <span className="text-[11px] font-bold text-gray-500 mb-1.5">{rp.readTime}</span>
                        <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#184B2A] transition-colors line-clamp-2 mb-2">
                          {rp.title}
                        </h3>
                        <span className="mt-auto text-xs font-extrabold text-[#184B2A] inline-flex items-center gap-1">
                          Read Guide <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
      </div>
    );
  }

  // Knowledge Hub listing page (/blog) with real crawlable <Link> cards
  return (
    <div className="pt-20 min-h-screen bg-[#FAFBF9]">
      <SeoHead
        title="Agri-Solar & Irrigation Blog | Green View Agro Tech"
        description="Read practical West Bengal guides on PM Surya Ghar rooftop solar, WBSEDCL net metering, solar water pumps, drip irrigation, and polyhouse cultivation."
        canonicalPath="/blog"
        keywords="PM Surya Ghar blog West Bengal, solar water pump guides, drip irrigation articles, polyhouse guides"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />

      {/* Hero section */}
      <section className="bg-gradient-to-b from-[#184B2A] to-[#11351E] text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(40,167,69,0.15),transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-green-400 font-black uppercase text-sm tracking-widest block mb-3">
            Green View Agro Tech Content Bank
          </span>
          <h1 className="text-4xl sm:text-6xl font-black mb-6 tracking-tight uppercase leading-tight">
            Knowledge Hub & <br />
            <span className="text-[#9FE870]">Agri-Solar Insights</span>
          </h1>
          <p className="text-lg sm:text-xl text-green-100 max-w-2xl mx-auto font-medium leading-relaxed">
            Research-backed, West Bengal-specific analysis on PM Surya Ghar solar, micro-irrigation systems, solar pumping, and modern polyhouse cultivation.
          </p>
        </div>
      </section>

      {/* Search and Filter controls */}
      <section className="py-12 bg-white border-b border-[#E3ECE1] sticky top-20 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="flex flex-wrap gap-2 w-full lg:w-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-3 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer flex items-center gap-2 border ${
                    selectedCategory === category
                      ? "bg-[#184B2A] text-[#9FE870] border-[#184B2A] shadow-md shadow-green-900/10"
                      : "bg-[#F3F6F2] text-[#444444] hover:bg-[#EBF2EA] border-[#E3ECE1]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      selectedCategory === category
                        ? "bg-[#256f3f] text-[#9FE870]"
                        : "bg-[#DFE7DD] text-gray-600"
                    }`}
                  >
                    {getCategoryCount(category)}
                  </span>
                </button>
              ))}
            </div>

            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-10 py-3.5 bg-[#F7F9F7] rounded-full text-gray-900 placeholder-gray-400 border border-[#D8E6D5] focus:outline-none focus:ring-2 focus:ring-[#184B2A] focus:bg-white text-sm transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Blog List Grid with crawlable <Link> cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">All Articles</h2>
          {filteredPosts.length === 0 ? (
            <div className="text-center py-24 bg-white border border-[#E3ECE1] rounded-[32px] space-y-4">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto" />
              <h3 className="text-2xl font-bold text-gray-800">No articles found</h3>
              <p className="text-gray-500 max-w-sm mx-auto">
                We couldn't find any articles matching your search query or selected category. Try clearing your filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="px-6 py-2.5 bg-[#184B2A] text-white rounded-full font-bold text-sm cursor-pointer hover:bg-opacity-90"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, idx) => {
                const postSlug = getBlogSlug(post);
                return (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: Math.min(idx * 0.03, 0.3) }}
                    className="h-full"
                  >
                    <Link
                      to={`/blog/${postSlug}`}
                      className="bg-white rounded-[24px] overflow-hidden border border-[#D8E6D5] shadow-sm hover:shadow-[0_12px_40px_rgba(24,75,42,0.06)] transition-all duration-300 group flex flex-col h-full"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={trimImg(post.img)}
                          alt={blogSeoEnhancements[post.id]?.imgAlt ?? post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-[#184B2A] text-[#9FE870] font-black text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full shadow-sm">
                            {post.category}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 sm:p-8 flex flex-col flex-1">
                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-3 font-medium">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{post.date}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-gray-950 mb-3 group-hover:text-[#184B2A] transition-colors leading-snug line-clamp-3">
                          {post.title}
                        </h3>

                        <p className="text-gray-600 text-sm sm:text-base mb-6 leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>

                        <div className="mt-auto pt-4 border-t border-[#F0F5EF] flex items-center justify-between text-sm text-[#184B2A] font-extrabold group-hover:translate-x-1 transition-transform duration-300">
                          <span>Read Complete Article</span>
                          <ChevronRight className="w-5 h-5 text-[#184B2A]" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

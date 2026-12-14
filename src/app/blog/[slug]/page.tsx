import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { SiteNav } from "@/components/SiteNav";
import { mdxComponents } from "@/components/blog/MdxComponents";
import { FaqAccordion } from "@/components/blog/FaqAccordion";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";
import {
  getAllPostSlugs,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Download,
  ChevronRight,
  List,
} from "lucide-react";

import { AUTHOR_PERSON, RELEASES_LATEST_URL, SITE_NAME, SITE_URL } from "@/lib/site-config";

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found — Ryno Music" };
  }

  const canonical = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: `${post.title} — Ryno Music`,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: post.author }],
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: canonical,
      publishedTime: post.date,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      tags: post.tags,
      siteName: SITE_NAME,
      images: [
        {
          url: "/assets/app-icon.png",
          width: 512,
          height: 512,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/assets/app-icon.png"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 4);
  const canonical = `${SITE_URL}/blog/${post.slug}`;

  const postGraph: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      "@id": `${canonical}/#article`,
      headline: post.title,
      description: post.description,
      image: `${SITE_URL}/assets/app-icon.png`,
      datePublished: post.date,
      dateModified: post.updatedAt,
      author: {
        ...AUTHOR_PERSON,
        name: post.author,
      },
      publisher: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/assets/app-icon.png`,
        },
      },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonical,
      },
      keywords: post.keywords.join(", "),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: canonical },
      ],
    },
  ];

  if (post.faqs.length > 0) {
    postGraph.push({
      "@type": "FAQPage",
      "@id": `${canonical}/#faq`,
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    });
  }

  const blogPostJsonLd = {
    "@context": "https://schema.org",
    "@graph": postGraph,
  };

  return (
    <>
      <SiteNav />
      <div
        className="lg-glass-scope neo-pastel-scope cool-ambient-wrap"
        style={{
          minHeight: "100vh",
          paddingTop: "110px",
          paddingBottom: "84px",
          paddingLeft: "20px",
          paddingRight: "20px",
        }}
      >
        <ReadingProgressBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostJsonLd) }}
        />

        <div className="np-container">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "8px",
              marginBottom: "22px",
              fontSize: "0.86rem",
              fontWeight: 600,
              color: "#64748B",
            }}
          >
            <Link href="/" className="cool-link" style={{ color: "#0F172A" }}>
              Home
            </Link>
            <ChevronRight size={14} strokeWidth={2.2} />
            <Link href="/blog" className="cool-link" style={{ color: "#0F172A" }}>
              Blog
            </Link>
            <ChevronRight size={14} strokeWidth={2.2} />
            <span>{post.category}</span>
          </nav>

          {/* Article Header Card */}
          <header
            className="np-card np-card--major np-card--glass cool-dot-grid"
            style={{ padding: "clamp(24px, 4vw, 44px)", marginBottom: "32px" }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "16px" }}>
              <span className="np-pill np-pill--sky">{post.category}</span>
              <span className="np-pill np-pill--mint">
                <Clock size={13} strokeWidth={2.2} />
                {post.readingTime}
              </span>
            </div>

            <h1 className="np-title" style={{ marginBottom: "14px" }}>
              {post.title}
            </h1>
            <p className="np-subtitle" style={{ marginBottom: "20px", maxWidth: "780px" }}>
              {post.description}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "18px",
                fontSize: "0.88rem",
                fontWeight: 600,
                color: "#0F172A",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <User size={15} strokeWidth={2.2} style={{ color: "#4F46E5" }} />
                {post.author}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#475569" }}>
                <Calendar size={15} strokeWidth={2.2} style={{ color: "#4F46E5" }} />
                Published {post.date}
              </span>
              {post.updatedAt && post.updatedAt !== post.date && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#64748B" }}>
                  Updated {post.updatedAt}
                </span>
              )}
            </div>
          </header>

          {/* 2-Column Article + Sticky TOC Layout */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr)",
              gap: "28px",
            }}
            className="lg:grid-cols-[minmax(0,1fr)_300px]"
          >
            {/* Main Prose */}
            <article className="np-card np-card--white" style={{ padding: "clamp(22px, 4vw, 42px)" }}>
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings],
                  },
                }}
              />

              <FaqAccordion faqs={post.faqs} />

              {/* Subtle App CTA */}
              <div
                className="np-card np-card--mint"
                style={{
                  marginTop: "40px",
                  padding: "24px",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                }}
              >
                <div style={{ maxWidth: "460px" }}>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 700, margin: "0 0 6px 0", color: "#0F172A" }}>
                    Listen ad-free with Ryno Music
                  </h3>
                  <p style={{ fontSize: "0.9rem", fontWeight: 400, margin: 0, color: "#475569" }}>
                    Open-source Android music player with offline playback, synced lyrics, and zero trackers.
                  </p>
                </div>
                <a
                  href={RELEASES_LATEST_URL}
                  data-download-apk
                  className="np-btn"
                  style={{ padding: "11px 22px", fontSize: "0.92rem" }}
                >
                  <Download size={16} strokeWidth={2.2} className="btn-icon-bounce" />
                  Download App
                </a>
              </div>
            </article>

            {/* Sticky Sidebar TOC */}
            <aside style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {post.headings.length > 0 && (
                <div
                  className="np-card np-card--glass np-card--sky"
                  style={{ padding: "20px", position: "sticky", top: "100px" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700, fontSize: "0.95rem", marginBottom: "12px", color: "#0F172A" }}>
                    <List size={16} strokeWidth={2.2} style={{ color: "#4F46E5" }} />
                    On This Page
                  </div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                    {post.headings
                      .filter((h) => h.level === 2)
                      .map((h) => (
                        <li key={h.id}>
                          <a
                            href={`#${h.id}`}
                            className="cool-link"
                            style={{
                              fontSize: "0.86rem",
                              fontWeight: 600,
                              color: "#475569",
                              lineHeight: 1.4,
                              display: "inline-block",
                            }}
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
              )}

              <Link href="/blog" className="np-btn np-btn--white" style={{ width: "100%" }}>
                <ArrowLeft size={16} strokeWidth={2.4} />
                All Blog Guides
              </Link>
            </aside>
          </div>

          {/* Related Posts */}
          {related.length > 0 && (
            <section style={{ marginTop: "48px" }} aria-label="Related Articles">
              <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "18px", color: "#0F172A" }}>
                Related Guides
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: "18px",
                }}
              >
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="np-card np-card--interactive np-card--white"
                    style={{ padding: "20px", textDecoration: "none", color: "#0F172A" }}
                  >
                    <span className="np-pill np-pill--lavender" style={{ padding: "3px 10px", fontSize: "0.7rem", marginBottom: "10px" }}>
                      {rel.category}
                    </span>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 700, lineHeight: 1.35, margin: "0 0 6px 0" }}>
                      {rel.title}
                    </h3>
                    <span style={{ fontSize: "0.78rem", fontWeight: 500, color: "#64748B" }}>
                      {rel.readingTime}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { getAllPostsMeta, getAllCategories } from "@/lib/blog";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";
import { BookOpen, ArrowLeft } from "lucide-react";

const BLOG_URL = `${SITE_URL}/blog`;

export const metadata: Metadata = {
  title: "Ryno Music Blog — Android Audio & Offline Music Guides",
  description:
    "Practical Android audio guides on offline music playback, synced lyrics, Listen Together rooms, battery optimization, and VirusTotal APK verification.",
  alternates: {
    canonical: BLOG_URL,
  },
  openGraph: {
    type: "website",
    url: BLOG_URL,
    title: "Ryno Music Blog — Android Audio & Offline Music Guides",
    description:
      "Practical Android audio guides on offline music playback, synced lyrics, Listen Together rooms, battery optimization, and VirusTotal APK verification.",
    siteName: SITE_NAME,
    images: [
      {
        url: "/assets/app-icon.png",
        width: 512,
        height: 512,
        alt: "Ryno Music Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryno Music Blog — Android Audio & Offline Music Guides",
    description:
      "Practical Android audio guides on offline music playback, synced lyrics, Listen Together rooms, battery optimization, and VirusTotal APK verification.",
    images: ["/assets/app-icon.png"],
  },
};

export default function BlogIndexPage() {
  const posts = getAllPostsMeta();
  const categories = getAllCategories();

  const blogIndexJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${BLOG_URL}/#webpage`,
        url: BLOG_URL,
        name: "Ryno Music Blog — Android Audio & Offline Music Guides",
        description:
          "Practical Android audio guides on offline music playback, synced lyrics, Listen Together rooms, battery optimization, and VirusTotal APK verification.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: posts.map((post, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: `${BLOG_URL}/${post.slug}`,
            name: post.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${BLOG_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: BLOG_URL },
        ],
      },
    ],
  };

  return (
    <>
      <SiteNav />
      <main
        className="notype-editorial-scope"
        style={{
          minHeight: "100vh",
          paddingTop: "110px",
          paddingBottom: "84px",
          paddingLeft: "20px",
          paddingRight: "20px",
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogIndexJsonLd) }}
        />
        <div className="nt-container">
          <div style={{ marginBottom: "22px" }}>
            <Link href="/" prefetch={true} className="nt-btn-secondary" style={{ height: "38px", minHeight: "38px", padding: "0 16px", fontSize: "13.5px" }}>
              <ArrowLeft size={15} strokeWidth={2.1} />
              Back to Home
            </Link>
          </div>

          {/* Editorial Blog Hero Banner */}
          <div
            className="nt-card nt-card--fjord"
            style={{
              padding: "clamp(24px, 4vw, 44px)",
              marginBottom: "32px",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <span className="nt-pill">
                <BookOpen size={13} strokeWidth={2.1} />
                Ryno Music Editorial
              </span>
              <span className="nt-pill nt-pill--fjord">{posts.length} Guides</span>
            </div>
            <h1 className="nt-headline-lg" style={{ marginBottom: "10px" }}>
              The Android Audio &amp; Offline Music Library
            </h1>
            <p className="nt-body-lg" style={{ color: "#4a4742", maxWidth: "700px" }}>
              Step-by-step guides on offline Android playback, synced karaoke lyrics, Listen Together rooms, battery fixes, and VirusTotal APK verification.
            </p>
          </div>

          <BlogIndexClient posts={posts} categories={categories} />
        </div>
      </main>
    </>
  );
}

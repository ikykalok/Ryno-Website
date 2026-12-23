"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, Clock, Calendar, ArrowRight, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import type { BlogPostMeta } from "@/lib/blog";

const POSTS_PER_PAGE = 12;

export function BlogIndexClient({
  posts,
  categories,
}: {
  posts: BlogPostMeta[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get("q");
    if (qParam) setQuery(qParam);
  }, []);

  const featuredPosts = useMemo(
    () => posts.filter((p) => p.featured).slice(0, 3),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [posts, query, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setPage(1);
  };

  const handleSearchChange = (val: string) => {
    setQuery(val);
    setPage(1);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
      {/* Search & Category Filter Bar */}
      <div className="nt-card" style={{ padding: "22px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "18px",
          }}
        >
          <div style={{ position: "relative", flex: 1, display: "flex", alignItems: "center" }}>
            <Search
              size={17}
              strokeWidth={2}
              style={{ position: "absolute", left: "14px", color: "#7c7c74", pointerEvents: "none" }}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={`Search ${posts.length} guides, codecs, Android fixes...`}
              aria-label="Search blog posts"
              className="nt-input"
              style={{ paddingLeft: "40px" }}
            />
          </div>
          {query.trim() && (
            <button
              type="button"
              onClick={() => handleSearchChange("")}
              aria-label="Clear search"
              className="nt-btn-secondary nt-btn-icon"
              style={{ flexShrink: 0 }}
            >
              ×
            </button>
          )}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <button
            type="button"
            onClick={() => handleCategoryChange("All")}
            className={`nt-btn-secondary ${selectedCategory === "All" ? "nt-btn-secondary--active" : ""}`}
            style={{ height: "34px", minHeight: "34px", padding: "0 14px", fontSize: "13px" }}
          >
            All ({posts.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`nt-btn-secondary ${selectedCategory === cat ? "nt-btn-secondary--active" : ""}`}
              style={{ height: "34px", minHeight: "34px", padding: "0 14px", fontSize: "13px" }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Strip */}
      {selectedCategory === "All" && !query.trim() && safePage === 1 && featuredPosts.length > 0 && (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
            <span className="nt-pill nt-pill--fjord-soft">
              <Sparkles size={13} strokeWidth={2.1} />
              Featured Guides
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {featuredPosts.map((post, idx) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={`nt-card nt-card--interactive ${idx === 0 ? "nt-card--fjord" : "nt-card--paper"}`}
                style={{
                  padding: "24px",
                  textDecoration: "none",
                  color: "#2a2825",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "16px",
                }}
              >
                <div>
                  <span className="nt-pill" style={{ padding: "4px 10px", fontSize: "11px", marginBottom: "12px" }}>
                    {post.category}
                  </span>
                  <h2 style={{ fontSize: "19px", fontWeight: 700, lineHeight: 1.35, margin: "0 0 8px 0", color: "#2a2825" }}>
                    {post.title}
                  </h2>
                  <p className="nt-body-sm" style={{ color: "#4a4742", lineHeight: 1.55 }}>
                    {post.description}
                  </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "13px", fontWeight: 700, color: "#034f46" }}>
                  <span>{post.readingTime}</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    Read Guide <ArrowRight size={14} strokeWidth={2.2} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Results Count */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="nt-body-sm" style={{ fontWeight: 700 }}>
          Showing {paginatedPosts.length} of {filteredPosts.length} articles
        </span>
        <span className="nt-body-sm">
          Page {safePage} of {totalPages}
        </span>
      </div>

      {/* Main Post Grid */}
      {paginatedPosts.length === 0 ? (
        <div className="nt-card" style={{ padding: "40px", textAlign: "center" }}>
          <p className="nt-body-lg" style={{ fontWeight: 700, marginBottom: "16px" }}>
            No articles matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
              setPage(1);
            }}
            className="nt-btn-primary"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
            gap: "20px",
          }}
        >
          {paginatedPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="nt-card nt-card--interactive"
              style={{
                padding: "22px",
                textDecoration: "none",
                color: "#2a2825",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "14px",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                  <span className="nt-pill nt-pill--fjord-soft" style={{ padding: "3px 10px", fontSize: "11px" }}>
                    {post.category}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "12px", fontWeight: 700, color: "#7c7c74" }}>
                    <Clock size={12} strokeWidth={2.1} />
                    {post.readingTime}
                  </span>
                </div>
                <h2 style={{ fontSize: "18px", fontWeight: 700, lineHeight: 1.35, margin: "0 0 8px 0", color: "#2a2825" }}>
                  {post.title}
                </h2>
                <p className="nt-body-sm" style={{ color: "#4a4742", lineHeight: 1.55 }}>
                  {post.description}
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "12px", borderTop: "1px solid rgba(124, 124, 116, 0.28)", fontSize: "12.5px", fontWeight: 700, color: "#7c7c74" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                  <Calendar size={12} strokeWidth={2.1} />
                  {post.date}
                </span>
                <span style={{ color: "#034f46", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                  Read <ArrowRight size={13} strokeWidth={2.2} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", paddingTop: "8px" }}>
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="nt-btn-secondary"
            style={{ opacity: safePage <= 1 ? 0.5 : 1 }}
          >
            <ChevronLeft size={16} strokeWidth={2.2} />
            Prev
          </button>

          <span className="nt-pill nt-pill--fjord">
            {safePage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="nt-btn-secondary"
            style={{ opacity: safePage >= totalPages ? 0.5 : 1 }}
          >
            Next
            <ChevronRight size={16} strokeWidth={2.2} />
          </button>
        </div>
      )}
    </div>
  );
}

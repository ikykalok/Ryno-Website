"use client";

import Link from "next/link";

export function GlobalFooter() {
  return (
    <footer
      className="liquid-glass-scope"
      role="contentinfo"
      style={{
        background: "linear-gradient(180deg, rgba(255, 255, 255, 0.52) 0%, rgba(240, 248, 255, 0.78) 100%)",
        backdropFilter: "blur(20px) saturate(165%)",
        WebkitBackdropFilter: "blur(20px) saturate(165%)",
        borderTop: "1px solid rgba(255, 255, 255, 0.85)",
        boxShadow: "inset 0 1px 0 rgba(147, 197, 253, 0.3)",
        padding: "28px 24px",
        width: "100%",
      }}
    >
      <div
        className="np-container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <p
          suppressHydrationWarning
          style={{
            margin: 0,
            fontSize: "0.9rem",
            fontWeight: 600,
            color: "#1E293B",
          }}
        >
          © {new Date().getFullYear()} Ryno Music. All rights reserved.
        </p>

        <nav
          aria-label="Footer Navigation"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <Link
            href="/blog"
            prefetch={true}
            className="np-btn"
            style={{ padding: "8px 18px", fontSize: "0.86rem" }}
          >
            Blog
          </Link>
          <Link
            href="/virustotal"
            prefetch={true}
            className="np-btn np-btn--white"
            style={{ padding: "8px 16px", fontSize: "0.86rem" }}
          >
            VirusTotal
          </Link>
          <Link
            href="/privacy"
            prefetch={true}
            className="np-btn np-btn--white"
            style={{ padding: "8px 16px", fontSize: "0.86rem" }}
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            prefetch={true}
            className="np-btn np-btn--white"
            style={{ padding: "8px 16px", fontSize: "0.86rem" }}
          >
            Terms &amp; Conditions
          </Link>
        </nav>
      </div>
    </footer>
  );
}

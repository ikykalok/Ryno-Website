"use client";

import Link from "next/link";

export function GlobalFooter() {
  return (
    <footer
      className="notype-editorial-scope"
      role="contentinfo"
      style={{
        backgroundColor: "#efeadf",
        borderTop: "1px solid rgba(124, 124, 116, 0.4)",
        padding: "28px 24px",
        width: "100%",
      }}
    >
      <div
        className="nt-container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <p
          className="nt-label-md"
          style={{
            margin: 0,
            color: "#7c7c74",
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
            className="nt-btn-secondary"
            style={{ height: "38px", minHeight: "38px", padding: "0 16px", fontSize: "13.5px" }}
          >
            Blog
          </Link>
          <Link
            href="/privacy"
            prefetch={true}
            className="nt-btn-secondary"
            style={{ height: "38px", minHeight: "38px", padding: "0 16px", fontSize: "13.5px" }}
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            prefetch={true}
            className="nt-btn-secondary"
            style={{ height: "38px", minHeight: "38px", padding: "0 16px", fontSize: "13.5px" }}
          >
            Terms &amp; Conditions
          </Link>
        </nav>
      </div>
    </footer>
  );
}

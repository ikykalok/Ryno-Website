import React from "react";
import Link from "next/link";

export const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      {...props}
      style={{
        fontSize: "clamp(1.45rem, 2.5vw, 1.85rem)",
        fontWeight: 700,
        letterSpacing: "-0.025em",
        color: "#0F172A",
        marginTop: "38px",
        marginBottom: "14px",
        lineHeight: 1.25,
        scrollMarginTop: "100px",
      }}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      {...props}
      style={{
        fontSize: "clamp(1.15rem, 2vw, 1.35rem)",
        fontWeight: 700,
        color: "#0F172A",
        marginTop: "26px",
        marginBottom: "10px",
        lineHeight: 1.3,
        scrollMarginTop: "100px",
      }}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      {...props}
      style={{
        fontSize: "1.02rem",
        fontWeight: 400,
        lineHeight: 1.75,
        color: "#475569",
        marginTop: 0,
        marginBottom: "18px",
      }}
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      {...props}
      style={{
        paddingLeft: "22px",
        marginTop: 0,
        marginBottom: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        fontSize: "1rem",
        lineHeight: 1.68,
        color: "#475569",
      }}
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      {...props}
      style={{
        paddingLeft: "22px",
        marginTop: 0,
        marginBottom: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        fontSize: "1rem",
        lineHeight: 1.68,
        color: "#475569",
      }}
    />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      {...props}
      style={{
        margin: "24px 0",
        padding: "18px 22px",
        backgroundColor: "rgba(240, 249, 255, 0.85)",
        border: "1px solid rgba(147, 197, 253, 0.45)",
        borderLeft: "3px solid #2563EB",
        borderRadius: "14px",
        color: "#0F172A",
        fontWeight: 500,
      }}
    />
  ),
  table: (props: React.HTMLAttributes<HTMLTableElement>) => (
    <div style={{ overflowX: "auto", margin: "24px 0" }}>
      <table
        {...props}
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "#FFFFFF",
          border: "1px solid rgba(15, 23, 42, 0.1)",
          borderRadius: "14px",
          overflow: "hidden",
          fontSize: "0.92rem",
        }}
      />
    </div>
  ),
  th: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th
      {...props}
      style={{
        textAlign: "left",
        padding: "12px 14px",
        backgroundColor: "rgba(239, 246, 255, 0.9)",
        borderBottom: "1px solid rgba(147, 197, 253, 0.35)",
        borderRight: "1px solid rgba(147, 197, 253, 0.2)",
        fontWeight: 700,
        color: "#0F172A",
      }}
    />
  ),
  td: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      {...props}
      style={{
        padding: "11px 14px",
        borderBottom: "1px solid rgba(15, 23, 42, 0.06)",
        borderRight: "1px solid rgba(15, 23, 42, 0.05)",
        color: "#475569",
        fontWeight: 400,
      }}
    />
  ),
  a: ({ href = "", children, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    if (href.startsWith("/")) {
      return (
        <Link
          href={href}
          {...rest}
          className="cool-link"
          style={{
            color: "#2563EB",
            fontWeight: 600,
          }}
        >
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
        className="cool-link"
        style={{
          color: "#4F46E5",
          fontWeight: 600,
        }}
      >
        {children}
      </a>
    );
  },
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      {...props}
      className="np-mono"
      style={{
        backgroundColor: "#F1F5F9",
        border: "1px solid rgba(15, 23, 42, 0.08)",
        borderRadius: "6px",
        padding: "2px 6px",
        fontSize: "0.86em",
        color: "#0F172A",
      }}
    />
  ),
};

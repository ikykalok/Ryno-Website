import React from "react";
import Link from "next/link";

export const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      {...props}
      className="nt-headline-md"
      style={{
        fontSize: "clamp(22px, 2.5vw, 28px)",
        color: "#034f46",
        marginTop: "38px",
        marginBottom: "14px",
        lineHeight: 1.3,
        scrollMarginTop: "100px",
      }}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      {...props}
      style={{
        fontSize: "clamp(18px, 2vw, 21px)",
        fontWeight: 700,
        color: "#2a2825",
        marginTop: "26px",
        marginBottom: "10px",
        lineHeight: 1.35,
        scrollMarginTop: "100px",
      }}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      {...props}
      style={{
        fontSize: "15.5px",
        fontWeight: 400,
        lineHeight: 1.72,
        color: "#2a2825",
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
        fontSize: "15.5px",
        lineHeight: 1.65,
        color: "#2a2825",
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
        fontSize: "15.5px",
        lineHeight: 1.65,
        color: "#2a2825",
      }}
    />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      {...props}
      style={{
        margin: "24px 0",
        padding: "16px 20px",
        backgroundColor: "#f7f4ec",
        border: "1px solid rgba(124, 124, 116, 0.35)",
        borderLeft: "3px solid #034f46",
        borderRadius: "12px",
        color: "#2a2825",
        fontWeight: 400,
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
          backgroundColor: "#ffffff",
          border: "1px solid rgba(124, 124, 116, 0.35)",
          borderRadius: "12px",
          overflow: "hidden",
          fontSize: "14px",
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
        backgroundColor: "#e8ece9",
        borderBottom: "1px solid rgba(124, 124, 116, 0.35)",
        borderRight: "1px solid rgba(124, 124, 116, 0.2)",
        fontWeight: 700,
        color: "#034f46",
      }}
    />
  ),
  td: (props: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      {...props}
      style={{
        padding: "11px 14px",
        borderBottom: "1px solid rgba(124, 124, 116, 0.25)",
        borderRight: "1px solid rgba(124, 124, 116, 0.16)",
        color: "#2a2825",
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
          style={{
            color: "#034f46",
            fontWeight: 700,
            textDecoration: "underline",
            textUnderlineOffset: "3px",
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
        style={{
          color: "#034f46",
          fontWeight: 700,
          textDecoration: "underline",
          textUnderlineOffset: "3px",
        }}
      >
        {children}
      </a>
    );
  },
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      {...props}
      className="nt-mono"
      style={{
        backgroundColor: "#f7f4ec",
        border: "1px solid rgba(124, 124, 116, 0.35)",
        borderRadius: "6px",
        padding: "2px 6px",
        fontSize: "0.88em",
        color: "#034f46",
      }}
    />
  ),
};

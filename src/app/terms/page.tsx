import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Scale, ArrowLeft, ShieldCheck, Code2, FileCheck2 } from "lucide-react";
import { APP_REPO_URL, RELEASES_LATEST_URL, SITE_NAME, SITE_URL } from "@/lib/site-config";

const TERMS_URL = `${SITE_URL}/terms`;
const EFFECTIVE_DATE = "December 14, 2026";
const EFFECTIVE_DATE_ISO = "2026-12-14";

export const metadata: Metadata = {
  title: "Terms & Conditions — Open-Source License | Ryno Music",
  description:
    "Review the Terms & Conditions for Ryno Music: personal non-commercial audio streaming, official GitHub Releases APK distribution, and open-source notice.",
  alternates: {
    canonical: TERMS_URL,
  },
  openGraph: {
    type: "website",
    url: TERMS_URL,
    title: "Terms & Conditions — Open-Source License | Ryno Music",
    description:
      "Review the Terms & Conditions for Ryno Music: personal non-commercial audio streaming, official GitHub Releases APK distribution, and open-source notice.",
    siteName: SITE_NAME,
    images: [{ url: "/assets/app-icon.png", width: 512, height: 512, alt: "Ryno Music Terms & Conditions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions — Open-Source License | Ryno Music",
    description:
      "Review the Terms & Conditions for Ryno Music: personal non-commercial audio streaming, official GitHub Releases APK distribution, and open-source notice.",
    images: ["/assets/app-icon.png"],
  },
};

const QUICK_HIGHLIGHTS = [
  {
    title: "Free & Open Source",
    desc: "Licensed for personal, non-commercial listening with zero subscriptions or paywalls.",
    tone: "np-card--mint",
    icon: <Code2 size={20} strokeWidth={2.2} />,
  },
  {
    title: "Official APK Only",
    desc: "Only builds from ikykalok/Ryno-App and music.itsalok.in are verified by us.",
    tone: "np-card--sky",
    icon: <ShieldCheck size={20} strokeWidth={2.2} />,
  },
  {
    title: "Client-Side Player",
    desc: "Independent third-party player; all media rights stay with their respective owners.",
    tone: "np-card--peach",
    icon: <FileCheck2 size={20} strokeWidth={2.2} />,
  },
];

const TERMS_SECTIONS = [
  {
    num: "01",
    title: "Acceptance of Terms",
    body: "By accessing https://music.itsalok.in, downloading any Ryno Music APK, or using the Ryno Music Android application, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please discontinue using the website and application.",
    bullets: [
      "Applies to all official Ryno Music APK releases and the music.itsalok.in website.",
      "Intended strictly for personal, non-commercial audio listening.",
    ],
  },
  {
    num: "02",
    title: "License & Permitted Use",
    body: "Ryno Music is provided free of charge as open-source software. You are permitted to download, install, and use the application on your personal Android devices for private, non-commercial audio playback and offline caching.",
    bullets: [
      "Free forever with zero paid tiers or subscription fees.",
      "Do not sell, sublicense, or commercially bundle official builds without permission.",
    ],
  },
  {
    num: "03",
    title: "Official APK Distribution & Updates",
    body: "Official Ryno Music APK releases are distributed exclusively through https://github.com/ikykalok/Ryno-App/releases and linked directly from https://music.itsalok.in. We cannot verify the integrity or safety of APK files downloaded from third-party mirrors, Telegram channels, or unofficial mod sites.",
    bullets: [
      "Always download APKs directly via music.itsalok.in or ikykalok/Ryno-App on GitHub.",
      "Check our VirusTotal page before installing to confirm build integrity.",
    ],
  },
  {
    num: "04",
    title: "Intellectual Property & Open-Source Notice",
    body: "The Ryno Music name, website design, and original application source code belong to their respective open-source contributors and author (Alok). All third-party trademarks, artist names, album artwork, lyrics, and audio streams remain the exclusive property of their respective copyright holders.",
    bullets: [
      "Ryno Music is an independent client and is not affiliated with or endorsed by Google LLC or YouTube.",
      "Open-source contributions are governed by the repository's license.",
    ],
  },
  {
    num: "05",
    title: "Third-Party Content & Streaming Disclaimer",
    body: "Ryno Music functions as a client-side media player that connects directly to public upstream audio and lyrics endpoints. We do not host, upload, or control third-party audio streams, and users are solely responsible for ensuring their use of streamed or offline-cached content complies with applicable local laws and copyright regulations.",
    bullets: [
      "Content availability depends on public upstream endpoints.",
      "Keep offline-cached tracks strictly for personal listening.",
    ],
  },
  {
    num: "06",
    title: "Acceptable Use & Restrictions",
    body: "You agree to use Ryno Music and https://music.itsalok.in lawfully and respectfully. You must not tamper with official APK signatures to distribute malware, impersonate the developer, or perform abusive automated scraping against our website or API endpoints.",
    bullets: [
      "Do not redistribute modified APKs containing trackers or malicious code.",
      "Do not overload /api/latest-apk or site endpoints with automated abuse.",
    ],
  },
  {
    num: "07",
    title: "Disclaimer of Warranties",
    body: "Ryno Music and its website are provided on an \"AS IS\" and \"AS AVAILABLE\" basis without warranties of any kind, whether express, implied, or statutory, including implied warranties of merchantability, fitness for a particular purpose, uninterrupted availability, or non-infringement.",
    bullets: [
      "Every official APK is scanned on VirusTotal prior to release.",
      "No guarantee is made regarding continuous availability of external upstream streams.",
    ],
  },
  {
    num: "08",
    title: "Limitation of Liability",
    body: "To the fullest extent permitted by applicable law, the developer (Alok) and contributors of Ryno Music shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of data or device functionality arising out of your use or inability to use the app or website.",
    bullets: [
      "You install and run third-party Android APKs at your own discretion.",
      "Back up important local playlists if you clear app data or switch devices.",
    ],
  },
  {
    num: "09",
    title: "Updates to Terms & Contact Details",
    body: "These Terms & Conditions may be revised periodically to reflect new app features, repository updates, or legal requirements. Continued use of Ryno Music after updates are posted constitutes acceptance of the revised terms. Questions may be directed to Alok via https://github.com/ikykalok/Ryno-App.",
    bullets: [
      "Official App Repository: https://github.com/ikykalok/Ryno-App",
      "Official Website: https://music.itsalok.in",
    ],
  },
];

export default function TermsPage() {
  const termsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${TERMS_URL}/#webpage`,
        url: TERMS_URL,
        name: "Terms & Conditions — Open-Source License | Ryno Music",
        description:
          "Terms of use, official APK distribution policy, third-party client disclaimer, and open-source guidelines for Ryno Music.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        dateModified: EFFECTIVE_DATE_ISO,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${TERMS_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Terms & Conditions", item: TERMS_URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsJsonLd) }}
      />
      <SiteNav />
      <main
        className="neo-pastel-scope"
        style={{
          minHeight: "100vh",
          paddingTop: "110px",
          paddingBottom: "84px",
          paddingLeft: "16px",
          paddingRight: "16px",
        }}
      >
        <div className="np-container np-container--narrow">
          <div style={{ marginBottom: "24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <Link href="/" prefetch={true} className="np-btn np-btn--white" style={{ padding: "8px 16px", fontSize: "0.86rem" }}>
              <ArrowLeft size={16} strokeWidth={2.4} />
              Back to Home
            </Link>
            <nav aria-label="Breadcrumb" style={{ fontSize: "0.84rem", fontWeight: 700, color: "#3F3F46" }}>
              <Link href="/" style={{ color: "#111111", textDecoration: "none" }}>Home</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <span>Terms &amp; Conditions</span>
            </nav>
          </div>

          {/* Pastel Sky Blue Hero Banner */}
          <div
            className="np-card np-card--major np-card--sky"
            style={{ padding: "clamp(22px, 4vw, 44px)", marginBottom: "28px" }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
              <div className="np-icon-box" aria-hidden="true">
                <Scale size={22} strokeWidth={2.2} />
              </div>
              <span className="np-pill np-pill--yellow">TERMS OF USE</span>
              <span className="np-pill np-pill--white">Effective / Last Updated: {EFFECTIVE_DATE}</span>
            </div>
            <h1 className="np-title" style={{ marginBottom: "12px" }}>
              Terms &amp; Conditions
            </h1>
            <p className="np-subtitle">
              Clear, straightforward terms governing the use of Ryno Music on Android and https://music.itsalok.in.
            </p>
          </div>

          {/* Quick-Glance Summary Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
              marginBottom: "28px",
            }}
          >
            {QUICK_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className={`np-card ${item.tone}`}
                style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}
              >
                <div className="np-icon-box" style={{ width: "40px", height: "40px" }}>
                  {item.icon}
                </div>
                <div>
                  <h2 style={{ fontSize: "1.02rem", fontWeight: 800, margin: "0 0 4px 0", color: "#111111" }}>
                    {item.title}
                  </h2>
                  <p style={{ fontSize: "0.88rem", fontWeight: 500, lineHeight: 1.5, margin: 0, color: "#27272A" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Jump-to-Section Table of Contents */}
          <nav
            aria-label="Terms & Conditions Sections"
            className="np-card np-card--white"
            style={{ padding: "18px 22px", marginBottom: "24px" }}
          >
            <div style={{ fontSize: "0.78rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4A5848", marginBottom: "12px" }}>
              Jump to Section
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {TERMS_SECTIONS.map((sec) => (
                <a
                  key={sec.num}
                  href={`#section-${sec.num}`}
                  className="np-pill np-pill--white"
                  style={{
                    textDecoration: "none",
                    fontSize: "0.74rem",
                    padding: "6px 12px",
                    textTransform: "none",
                    letterSpacing: "0.01em",
                  }}
                >
                  {sec.num}. {sec.title}
                </a>
              ))}
            </div>
          </nav>

          {/* Legal Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px", marginBottom: "28px" }}>
            {TERMS_SECTIONS.map((sec) => (
              <section
                key={sec.num}
                id={`section-${sec.num}`}
                className="np-card np-card--white"
                style={{ padding: "clamp(20px, 3vw, 28px)" }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
                  <span className="np-pill np-pill--mint" style={{ padding: "4px 12px", fontSize: "0.75rem" }}>
                    {sec.num}
                  </span>
                  <h2 style={{ fontSize: "clamp(1.08rem, 2vw, 1.24rem)", fontWeight: 800, margin: 0, color: "#111111" }}>
                    {sec.title}
                  </h2>
                </div>
                <p style={{ fontSize: "0.96rem", fontWeight: 500, lineHeight: 1.7, margin: "0 0 14px 0", color: "#27272A" }}>
                  {sec.body}
                </p>
                <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  {sec.bullets.map((b) => (
                    <li key={b} style={{ fontSize: "0.92rem", fontWeight: 600, lineHeight: 1.55, color: "#111111" }}>
                      {b}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* Helpful Action Footer Card */}
          <div
            className="np-card np-card--mint"
            style={{
              padding: "22px 24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "14px",
            }}
          >
            <div>
              <h2 style={{ fontSize: "1.08rem", fontWeight: 800, margin: "0 0 4px 0", color: "#111111" }}>
                Questions or APK verification?
              </h2>
              <p style={{ fontSize: "0.9rem", fontWeight: 500, margin: 0, color: "#27272A" }}>
                Review our Privacy Policy or inspect the official GitHub Releases repository.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Link href="/privacy" prefetch={true} className="np-btn np-btn--white" style={{ padding: "10px 18px", fontSize: "0.88rem" }}>
                Privacy Policy
              </Link>
              <a href={RELEASES_LATEST_URL} target="_blank" rel="noopener noreferrer" className="np-btn np-btn--mint" style={{ padding: "10px 18px", fontSize: "0.88rem" }}>
                GitHub Releases
              </a>
              <a href={APP_REPO_URL} target="_blank" rel="noopener noreferrer" className="np-btn np-btn--white" style={{ padding: "10px 18px", fontSize: "0.88rem" }}>
                Source Repo
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

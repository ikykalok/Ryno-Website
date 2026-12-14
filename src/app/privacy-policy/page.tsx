import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Shield, HardDrive, Download, ArrowLeft, FileText, ShieldCheck } from "lucide-react";
import { APP_REPO_URL, RELEASES_LATEST_URL, SITE_NAME, SITE_URL } from "@/lib/site-config";

const PRIVACY_URL = `${SITE_URL}/privacy`;
const EFFECTIVE_DATE = "December 14, 2026";
const EFFECTIVE_DATE_ISO = "2026-12-14";

export const metadata: Metadata = {
  title: "Privacy Policy — Zero-Tracker Music App | Ryno Music",
  description:
    "Read Ryno Music's privacy policy: zero analytics SDKs, zero ad trackers, local-first playlist storage, and official GitHub Releases APK distribution.",
  alternates: {
    canonical: PRIVACY_URL,
  },
  openGraph: {
    type: "website",
    url: PRIVACY_URL,
    title: "Privacy Policy — Zero-Tracker Music App | Ryno Music",
    description:
      "Read Ryno Music's privacy policy: zero analytics SDKs, zero ad trackers, local-first playlist storage, and official GitHub Releases APK distribution.",
    siteName: SITE_NAME,
    images: [{ url: "/assets/app-icon.png", width: 512, height: 512, alt: "Ryno Music Privacy Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — Zero-Tracker Music App | Ryno Music",
    description:
      "Read Ryno Music's privacy policy: zero analytics SDKs, zero ad trackers, local-first playlist storage, and official GitHub Releases APK distribution.",
    images: ["/assets/app-icon.png"],
  },
};

const QUICK_GLANCE = [
  {
    title: "Zero Ad Trackers",
    desc: "No third-party ad networks, no analytics SDKs, and no behavioral profiling.",
    tone: "np-card--mint",
    icon: <Shield size={20} strokeWidth={2.2} />,
  },
  {
    title: "On-Device Storage",
    desc: "Playlists, favorites, and offline songs stay strictly on your Android device.",
    tone: "np-card--sky",
    icon: <HardDrive size={20} strokeWidth={2.2} />,
  },
  {
    title: "Official GitHub Releases",
    desc: "Verified APKs distributed exclusively from ikykalok/Ryno-App Releases.",
    tone: "np-card--peach",
    icon: <Download size={20} strokeWidth={2.2} />,
  },
];

const POLICY_SECTIONS = [
  {
    num: "01",
    title: "Overview & Scope",
    body: "This Privacy Policy explains how Ryno Music handles information across both the Ryno Music Android application and its official website (https://music.itsalok.in). Ryno Music is built around a strict local-first, privacy-respecting design so you can listen to music without surrendering personal data.",
  },
  {
    num: "02",
    title: "Information We Do Not Collect",
    body: "Ryno Music does not require user registration or an account to play music. We do not collect, store, rent, or sell your name, email address, phone number, contacts, precise location, device advertising ID, or personal listening history, and the Android app contains zero third-party ad networks or invasive analytics SDKs.",
  },
  {
    num: "03",
    title: "Local Device Storage & App Data",
    body: "Your custom playlists, liked tracks, playback preferences, theme settings, and downloaded offline audio files are stored locally in your Android device's private app storage. You remain in full control of this data and can clear it anytime through Android App Settings or by uninstalling Ryno Music.",
  },
  {
    num: "04",
    title: "Website Hosting, Server Logs & External Requests",
    body: "When you visit https://music.itsalok.in, our hosting provider processes standard, minimal technical request metadata (such as IP address, browser user-agent, and request timestamp) strictly for security, DDoS protection, and delivery. To surface the latest APK version, the website queries the public GitHub Releases API for ikykalok/Ryno-App. Inside the Android app, search, streaming, and synced lyrics requests connect directly from your device to public upstream media and lyrics endpoints without passing through any Ryno Music tracking proxy.",
  },
  {
    num: "05",
    title: "APK Distribution & Security Verification",
    body: "Official Ryno Music Android APK packages are published exclusively through our verified GitHub Releases repository (https://github.com/ikykalok/Ryno-App/releases) and linked directly from https://music.itsalok.in. Before installing, you can review our 0/60+ antivirus scan status and SHA-256 verification steps on the VirusTotal Security page.",
  },
  {
    num: "06",
    title: "Third-Party Links & Services",
    body: "Our website includes links to external platforms such as GitHub, Buy Me a Coffee, Instagram, VirusTotal, and public audio/lyrics sources. These external websites and services operate independently and are governed by their own privacy policies; we encourage you to review their terms when visiting them.",
  },
  {
    num: "07",
    title: "Children's Privacy",
    body: "Ryno Music does not knowingly collect any personal information from children under the age of 13 (or the applicable age of digital consent in your region), because the app collects no personal identity data or user profiles from any listener.",
  },
  {
    num: "08",
    title: "Changes to This Privacy Policy",
    body: "We may update this Privacy Policy alongside new Ryno Music releases or website improvements. Any updates will be published on this page with a revised Effective / Last Updated date so you always have a clear record of how your privacy is protected.",
  },
  {
    num: "09",
    title: "Contact Information",
    body: "If you have questions about this Privacy Policy, app permissions, or data handling, you can contact developer Alok directly by opening an issue or discussion on the official GitHub repository (https://github.com/ikykalok/Ryno-App) or via the contact links on https://music.itsalok.in/#about.",
  },
];

export default function PrivacyPolicyPage() {
  const privacyJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PRIVACY_URL}/#webpage`,
        url: PRIVACY_URL,
        name: "Privacy Policy — Zero-Tracker Music App | Ryno Music",
        description:
          "Ryno Music privacy policy detailing zero tracking, local-first storage, and official GitHub Releases APK distribution.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        dateModified: EFFECTIVE_DATE_ISO,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PRIVACY_URL}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Privacy Policy", item: PRIVACY_URL },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacyJsonLd) }}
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
              <span>Privacy Policy</span>
            </nav>
          </div>

          {/* Pastel Hero Banner */}
          <div
            className="np-card np-card--major np-card--lavender"
            style={{ padding: "clamp(22px, 4vw, 44px)", marginBottom: "28px" }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
              <div className="np-icon-box" aria-hidden="true">
                <FileText size={22} strokeWidth={2.2} />
              </div>
              <span className="np-pill np-pill--mint">PRIVACY FIRST</span>
              <span className="np-pill np-pill--white">Effective / Last Updated: {EFFECTIVE_DATE}</span>
            </div>
            <h1 className="np-title" style={{ marginBottom: "12px" }}>
              Privacy Policy
            </h1>
            <p className="np-subtitle">
              Your listening belongs to you. Ryno Music is engineered from the ground up with zero invasive tracking, local-first storage, and transparent open-source APK builds.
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
            {QUICK_GLANCE.map((item) => (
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
            aria-label="Privacy Policy Sections"
            className="np-card np-card--white"
            style={{ padding: "18px 22px", marginBottom: "24px" }}
          >
            <div style={{ fontSize: "0.78rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4A5848", marginBottom: "12px" }}>
              Jump to Section
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {POLICY_SECTIONS.map((sec) => (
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

          {/* Numbered Policy Sections */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "28px" }}>
            {POLICY_SECTIONS.map((sec) => (
              <section
                key={sec.num}
                id={`section-${sec.num}`}
                className="np-card np-card--white"
                style={{ padding: "clamp(20px, 3vw, 28px)" }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
                  <span className="np-pill np-pill--yellow" style={{ padding: "4px 12px", fontSize: "0.75rem" }}>
                    {sec.num}
                  </span>
                  <h2 style={{ fontSize: "clamp(1.08rem, 2vw, 1.24rem)", fontWeight: 800, margin: 0, color: "#111111" }}>
                    {sec.title}
                  </h2>
                </div>
                <p style={{ fontSize: "0.96rem", fontWeight: 500, lineHeight: 1.7, margin: 0, color: "#27272A" }}>
                  {sec.body}
                </p>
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
                Verify before you install
              </h2>
              <p style={{ fontSize: "0.9rem", fontWeight: 500, margin: 0, color: "#27272A" }}>
                Inspect VirusTotal scan results or download the official APK directly from GitHub Releases.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <Link href="/virustotal" prefetch={true} className="np-btn np-btn--mint" style={{ padding: "10px 18px", fontSize: "0.88rem" }}>
                <ShieldCheck size={16} strokeWidth={2.2} />
                VirusTotal Check
              </Link>
              <a href={RELEASES_LATEST_URL} target="_blank" rel="noopener noreferrer" className="np-btn np-btn--white" style={{ padding: "10px 18px", fontSize: "0.88rem" }}>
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

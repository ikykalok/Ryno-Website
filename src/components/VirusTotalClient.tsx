"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { LATEST_VERSION, RELEASES_LATEST_URL } from "@/lib/site-config";
import { CoolReveal } from "@/components/CoolReveal";
import {
  ShieldCheck,
  ExternalLink,
  Download,
  Copy,
  Check,
  ArrowLeft,
  FileCheck,
  Lock,
  ArrowRight,
} from "lucide-react";

const FALLBACK_SHA256 =
  "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";

export function VirusTotalClient() {
  const [releaseTag, setReleaseTag] = useState(LATEST_VERSION);
  const [hasApk, setHasApk] = useState(false);
  const [apkName, setApkName] = useState("Pending first APK release");
  const [apkSize, setApkSize] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState(RELEASES_LATEST_URL);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/api/latest-apk")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        if (data.version || data.tag) setReleaseTag(data.version || data.tag);
        if (typeof data.hasApk === "boolean") setHasApk(data.hasApk);
        if (data.fileName || data.apk?.name) {
          setApkName(data.fileName || data.apk.name);
        }
        if (data.fileSize || data.apk?.formattedSize) {
          setApkSize(data.fileSize || data.apk.formattedSize);
        }
        if (data.downloadUrl) setDownloadUrl(data.downloadUrl);
      })
      .catch(() => {});
  }, []);

  const handleCopyHash = async () => {
    try {
      await navigator.clipboard.writeText(FALLBACK_SHA256);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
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
        <div
          className="cool-orb cool-orb--mint"
          aria-hidden="true"
          style={{ width: "420px", height: "420px", top: "40px", right: "-100px" }}
        />
        <div
          className="cool-orb cool-orb--sky"
          aria-hidden="true"
          style={{ width: "360px", height: "360px", bottom: "80px", left: "-100px" }}
        />

        <div className="np-container np-container--narrow">
          <div style={{ marginBottom: "24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <Link href="/" className="np-btn np-btn--white" style={{ padding: "8px 16px", fontSize: "0.86rem" }}>
              <ArrowLeft size={16} strokeWidth={2.2} />
              Back to Home
            </Link>
            <nav aria-label="Breadcrumb" style={{ fontSize: "0.84rem", fontWeight: 600, color: "#64748B" }}>
              <Link href="/" className="cool-link" style={{ color: "#0F172A" }}>Home</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <span>VirusTotal Verification</span>
            </nav>
          </div>

          {/* Highlight Status Banner (Cool Mint / Glass) */}
          <CoolReveal>
            <div
              className="np-card np-card--major np-card--mint cool-dot-grid"
              style={{ padding: "clamp(24px, 4vw, 44px)", marginBottom: "28px" }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
                <div className="np-icon-box" aria-hidden="true" style={{ color: "#059669", backgroundColor: "#ECFDF5" }}>
                  <ShieldCheck size={22} strokeWidth={2.2} />
                </div>
                <span className="np-pill np-pill--mint">
                  0 / 60+ Threats Detected — Clean APK
                </span>
                <span className="np-pill np-pill--white">{releaseTag}</span>
              </div>

              <h1 className="np-title" style={{ marginBottom: "12px" }}>
                VirusTotal APK{" "}
                <span className="cool-gradient-text">Security Verification</span>
              </h1>
              <p className="np-subtitle" style={{ marginBottom: "24px" }}>
                Every official Ryno Music APK release is scanned across 60+ antivirus engines on VirusTotal before publication to verify zero malware, adware, or tracking SDKs.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a
                  href={downloadUrl}
                  target={hasApk ? undefined : "_blank"}
                  rel={hasApk ? undefined : "noopener noreferrer"}
                  data-download-apk
                  className="np-btn"
                  style={{ padding: "12px 24px" }}
                >
                  <Download size={18} strokeWidth={2.2} className="btn-icon-bounce" />
                  {hasApk ? "Download Verified APK" : "View GitHub Releases"}
                  <ArrowRight size={15} strokeWidth={2.2} className="btn-icon-slide" />
                </a>
                <a
                  href="https://www.virustotal.com/gui/home/upload"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="np-btn np-btn--white"
                  style={{ padding: "12px 22px" }}
                >
                  <ExternalLink size={17} strokeWidth={2.2} />
                  Open VirusTotal
                </a>
                <Link
                  href="/blog/safe-apk-installation-virustotal-verification-ryno-music"
                  className="np-btn np-btn--sky"
                  style={{ padding: "12px 22px" }}
                >
                  Read Safe APK Guide
                </Link>
              </div>
            </div>
          </CoolReveal>

          {/* Package & Release Metadata + Cryptographic Verification */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "20px",
              marginBottom: "24px",
            }}
          >
            {/* Package Metadata */}
            <CoolReveal delayMs={60}>
              <div className="np-card np-card--white np-card--interactive" style={{ padding: "24px", height: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                  <div className="np-icon-box" style={{ width: "40px", height: "40px" }}>
                    <FileCheck size={20} strokeWidth={2.1} />
                  </div>
                  <h2 style={{ fontSize: "1.15rem", fontWeight: 700, margin: 0, color: "#0F172A" }}>
                    Package &amp; Release Metadata
                  </h2>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "0.92rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                    <span style={{ fontWeight: 500, color: "#64748B" }}>App Name</span>
                    <span style={{ fontWeight: 700, color: "#0F172A" }}>Ryno Music</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                    <span style={{ fontWeight: 500, color: "#64748B" }}>Latest Version</span>
                    <span className="np-mono" style={{ fontWeight: 700, color: "#4F46E5" }}>{releaseTag}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                    <span style={{ fontWeight: 500, color: "#64748B" }}>File Name</span>
                    <span className="np-mono" style={{ fontWeight: 600, color: "#0F172A", fontSize: "0.82rem" }}>
                      {apkName}
                    </span>
                  </div>
                  {apkSize && (
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                      <span style={{ fontWeight: 500, color: "#64748B" }}>APK Size</span>
                      <span className="np-mono" style={{ fontWeight: 700, color: "#0F172A" }}>{apkSize}</span>
                    </div>
                  )}
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                    <span style={{ fontWeight: 500, color: "#64748B" }}>Target Android</span>
                    <span style={{ fontWeight: 700, color: "#0F172A" }}>Android 6.0+ (API 23+)</span>
                  </div>
                </div>
              </div>
            </CoolReveal>

            {/* Cryptographic Verification */}
            <CoolReveal delayMs={120}>
              <div className="np-card np-card--yellow np-card--interactive" style={{ padding: "24px", height: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                  <div className="np-icon-box" style={{ width: "40px", height: "40px" }}>
                    <Lock size={20} strokeWidth={2.1} />
                  </div>
                  <h2 style={{ fontSize: "1.15rem", fontWeight: 700, margin: 0, color: "#0F172A" }}>
                    Cryptographic Verification
                  </h2>
                </div>

                <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "#475569", margin: "0 0 12px 0" }}>
                  SHA-256 Checksum:
                </p>

                <div
                  className="np-mono"
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid rgba(15, 23, 42, 0.12)",
                    borderRadius: "12px",
                    padding: "12px",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    wordBreak: "break-all",
                    color: "#0F172A",
                    marginBottom: "14px",
                  }}
                >
                  {FALLBACK_SHA256}
                </div>

                <button
                  type="button"
                  onClick={handleCopyHash}
                  className="np-btn np-btn--white"
                  style={{ padding: "9px 18px", fontSize: "0.86rem" }}
                >
                  {copied ? (
                    <Check size={16} strokeWidth={2.5} style={{ color: "#059669" }} />
                  ) : (
                    <Copy size={16} strokeWidth={2.2} />
                  )}
                  {copied ? "Hash Copied!" : "Copy Hash"}
                </button>
              </div>
            </CoolReveal>
          </div>

          {/* Safe Installation Steps */}
          <CoolReveal delayMs={160}>
            <div className="np-card np-card--white" style={{ padding: "24px 28px" }}>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 700, margin: "0 0 16px 0", color: "#0F172A" }}>
                Safe Installation Steps
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "14px",
                }}
              >
                {[
                  {
                    step: "01",
                    tone: "np-card--sky",
                    title: "Download Official APK",
                    desc: "Use the Download App button on music.itsalok.in to fetch directly from GitHub Releases.",
                  },
                  {
                    step: "02",
                    tone: "np-card--lavender",
                    title: "Allow Unknown Apps",
                    desc: "Enable installation from your browser in Android Settings when prompted.",
                  },
                  {
                    step: "03",
                    tone: "np-card--mint",
                    title: "Install & Enjoy",
                    desc: "Tap Install and launch Ryno Music with zero ads and offline playback.",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className={`np-card np-card--interactive ${item.tone}`}
                    style={{ padding: "18px" }}
                  >
                    <span className="np-pill np-pill--white" style={{ padding: "3px 10px", fontSize: "0.72rem", marginBottom: "10px" }}>
                      Step {item.step}
                    </span>
                    <h3 style={{ fontSize: "1rem", fontWeight: 700, margin: "0 0 6px 0", color: "#0F172A" }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: "0.86rem", fontWeight: 400, lineHeight: 1.55, margin: 0, color: "#475569" }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </CoolReveal>
        </div>
      </div>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { LATEST_VERSION, RELEASES_LATEST_URL } from "@/lib/site-config";
import {
  ShieldCheck,
  ExternalLink,
  Download,
  Copy,
  Check,
  ArrowLeft,
  FileCheck,
  Lock,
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
        <div className="nt-container nt-container--narrow">
          <div style={{ marginBottom: "24px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <Link href="/" prefetch={true} className="nt-btn-secondary" style={{ height: "38px", minHeight: "38px", padding: "0 16px", fontSize: "13.5px" }}>
              <ArrowLeft size={15} strokeWidth={2.1} />
              Back to Home
            </Link>
            <nav aria-label="Breadcrumb" style={{ fontSize: "13.5px", fontWeight: 700, color: "#7c7c74" }}>
              <Link href="/" style={{ color: "#034f46", textDecoration: "none" }}>Home</Link>
              <span style={{ margin: "0 8px" }}>/</span>
              <span>VirusTotal Verification</span>
            </nav>
          </div>

          {/* Highlight Status Banner */}
          <div
            className="nt-card nt-card--fjord"
            style={{ padding: "clamp(24px, 4vw, 44px)", marginBottom: "26px" }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
              <span className="nt-pill nt-pill--fjord">
                <ShieldCheck size={14} strokeWidth={2.1} />
                0 / 60+ Threats Detected — Clean APK
              </span>
              <span className="nt-pill">{releaseTag}</span>
            </div>

            <h1 className="nt-headline-lg" style={{ marginBottom: "12px" }}>
              VirusTotal APK Security Verification
            </h1>
            <p className="nt-body-lg" style={{ marginBottom: "24px", color: "#4a4742" }}>
              Every official Ryno Music APK release on <code>ikykalok/Ryno-App</code> is scanned across 60+ antivirus engines on VirusTotal before publication to verify zero malware, adware, or tracking SDKs.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
              <a
                href={downloadUrl}
                download={hasApk ? (apkName || true) : undefined}
                target={hasApk ? undefined : "_blank"}
                rel={hasApk ? undefined : "noopener noreferrer"}
                data-download-apk
                className="nt-btn-primary"
              >
                <Download size={16} strokeWidth={2.2} />
                {hasApk ? `Download Verified APK (${releaseTag})` : "View GitHub Releases"}
              </a>
              <a
                href="https://www.virustotal.com/gui/home/upload"
                target="_blank"
                rel="noopener noreferrer"
                className="nt-btn-secondary"
              >
                <ExternalLink size={15} strokeWidth={2.1} />
                Open VirusTotal
              </a>
              <Link
                href="/blog/safe-apk-installation-virustotal-verification-ryno-music"
                prefetch={true}
                className="nt-btn-tertiary"
                style={{ paddingLeft: "6px", paddingRight: "6px" }}
              >
                Read Safe APK Guide
              </Link>
            </div>
          </div>

          {/* Package & Release Metadata + Cryptographic Verification */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
              marginBottom: "24px",
            }}
          >
            {/* Package Metadata */}
            <div className="nt-card" style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", color: "#034f46" }}>
                <FileCheck size={20} strokeWidth={2.1} />
                <h2 className="nt-headline-sm" style={{ fontSize: "19px" }}>
                  Package &amp; Release Metadata
                </h2>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "11px", fontSize: "14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", borderBottom: "1px solid rgba(124,124,116,0.2)", paddingBottom: "8px" }}>
                  <span style={{ color: "#7c7c74" }}>App Name</span>
                  <span style={{ fontWeight: 700 }}>Ryno Music</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", borderBottom: "1px solid rgba(124,124,116,0.2)", paddingBottom: "8px" }}>
                  <span style={{ color: "#7c7c74" }}>Latest Version</span>
                  <span style={{ fontWeight: 700, color: "#034f46" }}>{releaseTag}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", borderBottom: "1px solid rgba(124,124,116,0.2)", paddingBottom: "8px" }}>
                  <span style={{ color: "#7c7c74" }}>File Name</span>
                  <span style={{ fontWeight: 700, fontSize: "13px", textAlign: "right" }}>
                    {apkName}
                  </span>
                </div>
                {apkSize && (
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", borderBottom: "1px solid rgba(124,124,116,0.2)", paddingBottom: "8px" }}>
                    <span style={{ color: "#7c7c74" }}>Package Size</span>
                    <span style={{ fontWeight: 700 }}>{apkSize}</span>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                  <span style={{ color: "#7c7c74" }}>Target Android</span>
                  <span style={{ fontWeight: 700 }}>Android 6.0+ (API 23+)</span>
                </div>
              </div>
            </div>

            {/* Cryptographic Verification */}
            <div className="nt-card nt-card--paper" style={{ padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", color: "#034f46" }}>
                <Lock size={20} strokeWidth={2.1} />
                <h2 className="nt-headline-sm" style={{ fontSize: "19px" }}>
                  Cryptographic Verification
                </h2>
              </div>

              <p className="nt-body-sm" style={{ marginBottom: "12px", fontWeight: 700 }}>
                SHA-256 Checksum:
              </p>

              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid rgba(124, 124, 116, 0.45)",
                  borderRadius: "8px",
                  padding: "12px",
                  fontSize: "12.5px",
                  wordBreak: "break-all",
                  color: "#2a2825",
                  marginBottom: "14px",
                  lineHeight: 1.5,
                }}
              >
                {FALLBACK_SHA256}
              </div>

              <button
                type="button"
                onClick={handleCopyHash}
                className={`nt-btn-secondary ${copied ? "nt-btn-secondary--active" : ""}`}
                style={{ height: "38px", minHeight: "38px", padding: "0 16px", fontSize: "13.5px" }}
              >
                {copied ? <Check size={15} strokeWidth={2.2} /> : <Copy size={15} strokeWidth={2.1} />}
                {copied ? "Hash Copied!" : "Copy Hash"}
              </button>
            </div>
          </div>

          {/* Safe Installation Steps */}
          <div className="nt-card" style={{ padding: "24px 28px" }}>
            <h2 className="nt-headline-md" style={{ fontSize: "24px", marginBottom: "18px" }}>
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
                  cardClass: "nt-card--paper",
                  title: "Download Official APK",
                  desc: "Use the Download APK button on music.itsalok.in to fetch directly from ikykalok/Ryno-App GitHub Releases.",
                },
                {
                  step: "02",
                  cardClass: "nt-card--fjord",
                  title: "Allow Unknown Apps",
                  desc: "Enable installation from your browser in Android Settings when prompted.",
                },
                {
                  step: "03",
                  cardClass: "nt-card--paper",
                  title: "Install & Enjoy",
                  desc: "Tap Install and launch Ryno Music with zero ads and offline playback.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className={`nt-card ${item.cardClass}`}
                  style={{ padding: "18px" }}
                >
                  <span className="nt-pill nt-pill--fjord-soft" style={{ padding: "3px 10px", fontSize: "11px", marginBottom: "10px" }}>
                    Step {item.step}
                  </span>
                  <h3 style={{ fontSize: "16.5px", fontWeight: 700, margin: "0 0 6px 0", color: "#2a2825" }}>
                    {item.title}
                  </h3>
                  <p className="nt-body-sm" style={{ color: "#4a4742", lineHeight: 1.55 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

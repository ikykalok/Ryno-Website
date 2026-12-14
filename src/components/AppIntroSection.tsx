"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, ShieldCheck, Sparkles, Ban, Headphones, Mic2, Code2, ArrowRight } from "lucide-react";
import { LATEST_VERSION, RELEASES_LATEST_URL } from "@/lib/site-config";

export function AppIntroSection() {
  const [latestTag, setLatestTag] = useState<string>(LATEST_VERSION);
  const [hasApk, setHasApk] = useState<boolean>(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string>(RELEASES_LATEST_URL);

  useEffect(() => {
    fetch("/api/latest-apk")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        if (data.version || data.tag) setLatestTag(data.version || data.tag);
        if (typeof data.hasApk === "boolean") setHasApk(data.hasApk);
        if (data.fileName || data.apk?.name) setFileName(data.fileName || data.apk.name);
        if (data.downloadUrl) setDownloadUrl(data.downloadUrl);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="np-section np-section--first" aria-label="Ryno Music Introduction">
      <div className="np-container">
        <div
          className="np-card np-card--major np-card--yellow np-dots-bg"
          style={{
            padding: "clamp(24px, 4.5vw, 52px)",
          }}
        >
          <div className="np-intro-grid">
            {/* LEFT COLUMN: Eyebrow, Brand Badge, Headline, Description, CTAs */}
            <div className="np-intro-left" style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div
                  style={{
                    width: "68px",
                    height: "68px",
                    borderRadius: "18px",
                    border: "2px solid #111111",
                    boxShadow: "2px 3px 0px #111111",
                    overflow: "hidden",
                    backgroundColor: "#FFFFFF",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src="/assets/app-icon.png"
                    alt="Ryno Music App Logo"
                    width={68}
                    height={68}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
                <div>
                  <span className="sage-eyebrow" style={{ marginBottom: "6px" }}>
                    Open-Source Android Client
                  </span>
                  <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#111111", marginTop: "4px" }}>
                    Ryno Music · Zero Ads · Offline Ready
                  </div>
                </div>
              </div>

              <div>
                <h2 className="np-title" style={{ marginBottom: "14px" }}>
                  Listen to every song <span className="np-coral-accent">without ads</span> or subscriptions.
                </h2>
                <p className="np-subtitle" style={{ fontSize: "1.02rem" }}>
                  Ryno Music is a free, open-source Android music player with offline downloads, real-time synced lyrics, and live listening rooms.
                </p>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }}>
                <a
                  href={downloadUrl}
                  data-download-apk
                  download={hasApk ? (fileName || true) : undefined}
                  target={hasApk ? undefined : "_blank"}
                  rel={hasApk ? undefined : "noopener noreferrer"}
                  className="np-btn np-btn--dark"
                  style={{
                    fontSize: "0.96rem",
                    padding: "12px 24px",
                  }}
                >
                  <Download size={17} strokeWidth={2.3} />
                  {hasApk ? `Download APK (${latestTag})` : "Download App"}
                  <ArrowRight size={15} strokeWidth={2.3} />
                </a>

                <Link
                  href="/virustotal"
                  className="np-btn np-btn--mint"
                  style={{ fontSize: "0.94rem", padding: "11px 20px" }}
                >
                  <ShieldCheck size={17} strokeWidth={2.3} />
                  VirusTotal Verified
                </Link>

                <Link
                  href="/blog/complete-ryno-music-android-setup-guide"
                  className="np-btn np-btn--white"
                  style={{ fontSize: "0.94rem", padding: "11px 20px" }}
                >
                  Setup Guide
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN: Pill + 2x2 Neo-Brutalist Pastel Highlights Cluster */}
            <div className="np-intro-right" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                <span className="np-geo-plus" aria-hidden="true" />
                <span className="np-pill np-pill--dark">
                  <Sparkles size={12} strokeWidth={2.3} />
                  Android 6.0+ · Free Forever
                </span>
              </div>

              <div className="np-bento-2x2">
                <div className="np-bento-mini" style={{ backgroundColor: "#E5F9EE" }}>
                  <div className="np-icon-box" style={{ width: "38px", height: "38px", marginBottom: "10px" }}>
                    <Ban size={17} strokeWidth={2.2} />
                  </div>
                  <div style={{ fontSize: "1.05rem", fontWeight: 800, color: "#111111", marginBottom: "2px" }}>
                    0% Ads
                  </div>
                  <div style={{ fontSize: "0.82rem", fontWeight: 500, color: "#3A3A40", lineHeight: 1.4 }}>
                    Forever free, zero trackers
                  </div>
                </div>

                <div className="np-bento-mini" style={{ backgroundColor: "#F1ECFF" }}>
                  <div className="np-icon-box" style={{ width: "38px", height: "38px", marginBottom: "10px" }}>
                    <Headphones size={17} strokeWidth={2.2} />
                  </div>
                  <div style={{ fontSize: "1.05rem", fontWeight: 800, color: "#111111", marginBottom: "2px" }}>
                    Lossless
                  </div>
                  <div style={{ fontSize: "0.82rem", fontWeight: 500, color: "#3A3A40", lineHeight: 1.4 }}>
                    High-bitrate &amp; offline caching
                  </div>
                </div>

                <div className="np-bento-mini" style={{ backgroundColor: "#FFEBF2" }}>
                  <div className="np-icon-box" style={{ width: "38px", height: "38px", marginBottom: "10px" }}>
                    <Mic2 size={17} strokeWidth={2.2} />
                  </div>
                  <div style={{ fontSize: "1.05rem", fontWeight: 800, color: "#111111", marginBottom: "2px" }}>
                    Live Lyrics
                  </div>
                  <div style={{ fontSize: "0.82rem", fontWeight: 500, color: "#3A3A40", lineHeight: 1.4 }}>
                    Real-time synced scrolling
                  </div>
                </div>

                <div className="np-bento-mini" style={{ backgroundColor: "#FFFFFF" }}>
                  <div className="np-icon-box" style={{ width: "38px", height: "38px", marginBottom: "10px" }}>
                    <Code2 size={17} strokeWidth={2.2} />
                  </div>
                  <div style={{ fontSize: "1.05rem", fontWeight: 800, color: "#111111", marginBottom: "2px" }}>
                    Open Source
                  </div>
                  <div style={{ fontSize: "0.82rem", fontWeight: 500, color: "#3A3A40", lineHeight: 1.4 }}>
                    {hasApk ? `Release ${latestTag} APK` : "GitHub Releases APK"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

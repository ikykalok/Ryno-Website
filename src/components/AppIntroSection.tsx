"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Download,
  ShieldCheck,
  CloudDownload,
  Mic2,
  Ban,
  Users,
  Headphones,
  Disc3,
  ListMusic,
  Code2,
} from "lucide-react";
import { APP_REPO_URL, LATEST_VERSION, RELEASES_LATEST_URL } from "@/lib/site-config";

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

const ARC_FEATURES = [
  {
    label: "Offline Downloads",
    tone: "nt-arc-tile--fjord",
    y: "34px",
    r: "-14deg",
    icon: <CloudDownload size={19} strokeWidth={2} />,
  },
  {
    label: "Synced Lyrics",
    tone: "nt-arc-tile--lacquer",
    y: "16px",
    r: "-9deg",
    icon: <Mic2 size={19} strokeWidth={2} />,
  },
  {
    label: "Zero Ads",
    tone: "nt-arc-tile--paper",
    y: "4px",
    r: "-5deg",
    icon: <Ban size={19} strokeWidth={2} />,
  },
  {
    label: "Listen Together",
    tone: "nt-arc-tile--charcoal",
    y: "0px",
    r: "-2deg",
    icon: <Users size={19} strokeWidth={2} />,
  },
  {
    label: "Lossless Audio",
    tone: "nt-arc-tile--paper",
    y: "0px",
    r: "2deg",
    icon: <Headphones size={19} strokeWidth={2} />,
  },
  {
    label: "Background Play",
    tone: "nt-arc-tile--fjord",
    y: "4px",
    r: "5deg",
    icon: <Disc3 size={19} strokeWidth={2} />,
  },
  {
    label: "Smart Queue",
    tone: "nt-arc-tile--lacquer",
    y: "16px",
    r: "9deg",
    icon: <ListMusic size={19} strokeWidth={2} />,
  },
  {
    label: "Open Source",
    tone: "nt-arc-tile--charcoal",
    y: "34px",
    r: "14deg",
    icon: <Code2 size={19} strokeWidth={2} />,
  },
];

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

  const handleKeycapTap = () => {
    const target = document.getElementById("screenshots");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="nt-section nt-section--hero" aria-label="Ryno Music Editorial Introduction">
      <div className="nt-container nt-hero-frame">
        {/* 1. Top Eyebrow */}
        <p
          className="nt-label-md"
          style={{
            color: "#7c7c74",
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            margin: "0 0 6px 0",
          }}
        >
          MEET
        </p>

        {/* 2. Oversized Architectural Wordmark with Blueprint Hairlines */}
        <div className="nt-wordmark-stage">
          <span className="nt-guide-h nt-guide-h--top" aria-hidden="true" />
          <span className="nt-guide-h nt-guide-h--bottom" aria-hidden="true" />
          <span className="nt-guide-v nt-guide-v--left" aria-hidden="true" />
          <span className="nt-guide-v nt-guide-v--right" aria-hidden="true" />
          <span className="nt-corner-dot" style={{ top: "10px", left: "18px" }} aria-hidden="true" />
          <span className="nt-corner-dot" style={{ top: "10px", right: "18px" }} aria-hidden="true" />
          <span className="nt-corner-dot" style={{ bottom: "10px", left: "18px" }} aria-hidden="true" />
          <span className="nt-corner-dot" style={{ bottom: "10px", right: "18px" }} aria-hidden="true" />

          {/* Small framed Fjord Green waveform stamp tile at upper-right */}
          <div className="nt-stamp-tile" aria-hidden="true">
            <div className="nt-stamp-tile-inner">
              <svg width="16" height="14" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <line x1="3" y1="10" x2="3" y2="10" />
                <line x1="7.5" y1="5" x2="7.5" y2="15" />
                <line x1="12" y1="2" x2="12" y2="18" />
                <line x1="16.5" y1="6" x2="16.5" y2="14" />
                <line x1="21" y1="10" x2="21" y2="10" />
              </svg>
            </div>
          </div>

          <div className="nt-wordmark-text" aria-label="Ryno Music">
            <span>R</span>
            <span>Y</span>
            <span>N</span>
            <span className="nt-wordmark-o" aria-hidden="true">
              <svg width="52%" height="52%" viewBox="0 0 32 32" fill="none">
                <rect x="3" y="12" width="3.4" height="8" rx="1.7" fill="currentColor" />
                <rect x="9" y="7" width="3.4" height="18" rx="1.7" fill="currentColor" />
                <rect x="14.5" y="4" width="3.4" height="24" rx="1.7" fill="currentColor" />
                <rect x="20" y="8" width="3.4" height="16" rx="1.7" fill="currentColor" />
                <rect x="25.5" y="11" width="3.4" height="10" rx="1.7" fill="currentColor" />
              </svg>
            </span>
          </div>
        </div>

        {/* 3. Stamped Editorial Tagline (Special Elite) */}
        <div className="nt-tagline-box">
          <div className="nt-tagline-badge" aria-hidden="true">
            <div className="nt-tagline-badge-inner">
              <Headphones size={15} strokeWidth={2.2} />
            </div>
          </div>
          <h2 className="nt-headline-lg" style={{ margin: 0 }}>
            Skip the ads.{" "}
            <span style={{ color: "#034f46" }}>Feel the sound.</span>
          </h2>
        </div>

        {/* 4. Centered Action Pill Row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "18px",
          }}
        >
          <a
            href={downloadUrl}
            data-download-apk
            download={hasApk ? (fileName || true) : undefined}
            target={hasApk ? undefined : "_blank"}
            rel={hasApk ? undefined : "noopener noreferrer"}
            className="nt-btn-primary"
          >
            <Download size={16} strokeWidth={2.2} />
            {hasApk ? `Download APK (${latestTag})` : "Download APK"}
          </a>

          <Link href="/virustotal" prefetch={true} className="nt-btn-secondary">
            <ShieldCheck size={16} strokeWidth={2.2} />
            VirusTotal
          </Link>

          <a
            href={APP_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nt-btn-secondary"
          >
            <GithubIcon />
            GitHub
          </a>

          <a href="#screenshots" className="nt-btn-tertiary" style={{ paddingLeft: "6px", paddingRight: "6px" }}>
            See how it works
          </a>
        </div>

        {/* 5. Monospace Sub-Caption */}
        <p className="nt-body-sm" style={{ maxWidth: "560px" }}>
          Free for Android 6.0+. Open-source. No sign-up, just download and listen.
        </p>

        {/* 6. Signature Analog Fan-of-Icons + Tactile Center Keypiece */}
        <div className="nt-analog-stage">
          <div className="nt-oval-base">
            <div className="nt-icon-arc" aria-hidden="true">
              {ARC_FEATURES.map((item) => (
                <div
                  key={item.label}
                  title={item.label}
                  className={`nt-arc-tile ${item.tone}`}
                  style={
                    {
                      "--arc-y": item.y,
                      "--arc-r": item.r,
                    } as React.CSSProperties
                  }
                >
                  {item.icon}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleKeycapTap}
              className="nt-keycap"
              aria-label="Scroll to Ryno Music screenshots"
            >
              <div className="nt-keycap-face">
                <span
                  style={{
                    fontSize: "20px",
                    fontWeight: 700,
                    color: "#2a2825",
                    lineHeight: 1,
                  }}
                >
                  play
                </span>
                <span
                  style={{
                    alignSelf: "flex-end",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "#7c7c74",
                    letterSpacing: "0.04em",
                  }}
                >
                  tap
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

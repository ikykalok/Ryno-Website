"use client";

import React from "react";
import {
  Download,
  Mic2,
  Ban,
  Users,
  Headphones,
  ListMusic,
  Search,
  Sparkles,
} from "lucide-react";
import { CoolReveal } from "@/components/CoolReveal";

interface FeatureItem {
  id: string;
  title: string;
  desc: string;
  toneClass: string;
  icon: React.ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    id: "offline",
    title: "Offline Playback",
    desc: "Save tracks, albums, and playlists to your phone so your music plays without Wi-Fi or mobile data.",
    toneClass: "np-card--mint",
    icon: <Download size={20} strokeWidth={2.1} />,
  },
  {
    id: "lyrics",
    title: "Synced Lyrics",
    desc: "Follow time-synced lyrics and fullscreen karaoke mode locked to every beat.",
    toneClass: "np-card--lavender",
    icon: <Mic2 size={20} strokeWidth={2.1} />,
  },
  {
    id: "ad-free",
    title: "Zero Ads. Ever.",
    desc: "Play full albums back to back with zero audio interruptions, video pop-ups, or paywalls.",
    toneClass: "np-card--sky",
    icon: <Ban size={20} strokeWidth={2.1} />,
  },
  {
    id: "listen-together",
    title: "Listen Together",
    desc: "Host or join live listening rooms with friends using a room code, synced to the millisecond.",
    toneClass: "np-card--yellow",
    icon: <Users size={20} strokeWidth={2.1} />,
  },
  {
    id: "background",
    title: "Background Play",
    desc: "Keep audio running reliably with your screen locked or while switching between other apps.",
    toneClass: "np-card--white",
    icon: <Headphones size={20} strokeWidth={2.1} />,
  },
  {
    id: "playlists",
    title: "Smart Playlists",
    desc: "Organize local downloads and streamed tracks into custom playlists with instant queue control.",
    toneClass: "np-card--sky",
    icon: <ListMusic size={20} strokeWidth={2.1} />,
  },
  {
    id: "search",
    title: "Instant Search",
    desc: "Find any song, artist, album, or top chart in milliseconds with live suggestions.",
    toneClass: "np-card--mint",
    icon: <Search size={20} strokeWidth={2.1} />,
  },
  {
    id: "open-source",
    title: "Open Source & Clean",
    desc: "Inspectable Android client with zero analytics trackers and VirusTotal-verified APK builds.",
    toneClass: "np-card--lavender",
    icon: <Sparkles size={20} strokeWidth={2.1} />,
  },
];

export function FeaturesShowcase({ className = "" }: { className?: string }) {
  return (
    <section
      id="features"
      className={`np-section cool-ambient-wrap ${className}`}
      aria-label="Core Features"
    >
      <div className="np-container">
        <CoolReveal>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "16px",
              marginBottom: "38px",
            }}
          >
            <div>
              <span className="cool-eyebrow" style={{ marginBottom: "10px" }}>
                Core Capabilities
              </span>
              <h2 className="np-title" style={{ marginBottom: "10px" }}>
                Everything you <span className="cool-gradient-text">need.</span>
              </h2>
              <p className="np-subtitle">
                Eight focused features built for fast, reliable, ad-free listening on Android.
              </p>
            </div>

            <span className="np-pill np-pill--sky">
              8 Built-In Features
            </span>
          </div>
        </CoolReveal>

        {/* 8 Cool Light Feature Cards Grid (4x2 on Desktop) */}
        <div className="np-features-grid">
          {FEATURES.map((feat, idx) => (
            <CoolReveal key={feat.id} delayMs={idx * 55}>
              <div
                className={`np-card np-card--interactive ${feat.toneClass}`}
                style={{
                  padding: "24px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div className="np-icon-box" aria-hidden="true">
                  {feat.icon}
                </div>

                <div>
                  <h3
                    style={{
                      fontSize: "1.14rem",
                      fontWeight: 700,
                      color: "#0F172A",
                      margin: "0 0 8px 0",
                      letterSpacing: "-0.015em",
                    }}
                  >
                    {feat.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.92rem",
                      fontWeight: 400,
                      lineHeight: 1.6,
                      color: "#475569",
                      margin: 0,
                    }}
                  >
                    {feat.desc}
                  </p>
                </div>
              </div>
            </CoolReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

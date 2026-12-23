"use client";

import React from "react";
import {
  CloudDownload,
  Mic2,
  Ban,
  Users,
  Headphones,
  ListMusic,
  Search,
  Code2,
} from "lucide-react";

interface FeatureItem {
  id: string;
  title: string;
  desc: string;
  bgColor: string;
  iconColor: string;
  spanClass: string;
  icon: React.ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    id: "offline",
    title: "Offline Playback",
    desc: "Save tracks, albums, and playlists to your phone so your music plays without Wi-Fi or mobile data.",
    bgColor: "#ffffff",
    iconColor: "#034f46",
    spanClass: "nt-span-2 nt-lg-span-6",
    icon: <CloudDownload size={24} strokeWidth={2} />,
  },
  {
    id: "lyrics",
    title: "Synced Lyrics",
    desc: "Real-time lyrics that scroll along as the song plays. Never miss a word.",
    bgColor: "#f7f4ec",
    iconColor: "#162f2b",
    spanClass: "nt-span-1 nt-lg-span-3",
    icon: <Mic2 size={24} strokeWidth={2} />,
  },
  {
    id: "ad-free",
    title: "Zero Ads, Forever",
    desc: "No banners. No pre-rolls. No interruptions. Music the way it should be.",
    bgColor: "#e8ece9",
    iconColor: "#034f46",
    spanClass: "nt-span-1 nt-lg-span-3",
    icon: <Ban size={24} strokeWidth={2} />,
  },
  {
    id: "listen-together",
    title: "Listen Together",
    desc: "Host or join live listening rooms with friends using a code, synced to the millisecond.",
    bgColor: "#f7f4ec",
    iconColor: "#162f2b",
    spanClass: "nt-span-1 nt-lg-span-3",
    icon: <Users size={24} strokeWidth={2} />,
  },
  {
    id: "open-source",
    title: "Open Source",
    desc: "Every line of code is inspectable, tracker-free, and VirusTotal-verified.",
    bgColor: "#ffffff",
    iconColor: "#034f46",
    spanClass: "nt-span-1 nt-lg-span-3",
    icon: <Code2 size={24} strokeWidth={2} />,
  },
  {
    id: "background",
    title: "Background Play",
    desc: "Keep audio running reliably with your screen locked or while switching between other apps.",
    bgColor: "#e8ece9",
    iconColor: "#034f46",
    spanClass: "nt-span-2 nt-lg-span-6",
    icon: <Headphones size={24} strokeWidth={2} />,
  },
  {
    id: "playlists",
    title: "Smart Playlists",
    desc: "Organize local downloads and streamed tracks into custom collections with instant queue control.",
    bgColor: "#ffffff",
    iconColor: "#162f2b",
    spanClass: "nt-span-1 nt-lg-span-6",
    icon: <ListMusic size={24} strokeWidth={2} />,
  },
  {
    id: "search",
    title: "Instant Search",
    desc: "Find any song, artist, album, or top chart in milliseconds with live suggestions.",
    bgColor: "#f7f4ec",
    iconColor: "#034f46",
    spanClass: "nt-span-1 nt-lg-span-6",
    icon: <Search size={24} strokeWidth={2} />,
  },
];

export function FeaturesShowcase({ className = "" }: { className?: string }) {
  return (
    <section
      id="features"
      className={`nt-section ${className}`}
      aria-label="Core Features"
    >
      <div className="nt-container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "16px",
            marginBottom: "30px",
          }}
        >
          <div>
            <h2 className="nt-headline-md" style={{ marginBottom: "8px" }}>
              Everything you need.
            </h2>
            <p className="nt-body-md" style={{ color: "#7c7c74", maxWidth: "600px" }}>
              Eight focused features built for fast, reliable, ad-free listening on Android.
            </p>
          </div>

          <span className="nt-pill">
            BY CATEGORY
          </span>
        </div>

        {/* Multi-Size Editorial Paper Bento Grid */}
        <div className="nt-bento-features">
          {FEATURES.map((feat) => (
            <div
              key={feat.id}
              className={`nt-bento-card ${feat.spanClass}`}
              style={{ backgroundColor: feat.bgColor }}
            >
              <div style={{ color: feat.iconColor, display: "inline-flex" }} aria-hidden="true">
                {feat.icon}
              </div>

              <div>
                <h3
                  style={{
                    fontSize: "19px",
                    fontWeight: 700,
                    color: "#2a2825",
                    margin: "0 0 6px 0",
                    lineHeight: 1.3,
                  }}
                >
                  {feat.title}
                </h3>
                <p
                  className="nt-body-sm"
                  style={{
                    color: "#55534d",
                    lineHeight: 1.55,
                  }}
                >
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

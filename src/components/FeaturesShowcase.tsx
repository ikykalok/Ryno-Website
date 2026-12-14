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
  spanClass: string;
  icon: React.ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    id: "offline",
    title: "Offline Playback",
    desc: "Save tracks, albums, and playlists to your phone so your music plays without Wi-Fi or mobile data.",
    bgColor: "#ECE6FF",
    spanClass: "np-bento-span-2 np-lg-span-6",
    icon: <CloudDownload size={26} strokeWidth={2} />,
  },
  {
    id: "lyrics",
    title: "Synced Lyrics",
    desc: "Real-time lyrics that scroll along as the song plays. Never miss a word.",
    bgColor: "#FFE4EE",
    spanClass: "np-bento-span-1 np-lg-span-3",
    icon: <Mic2 size={26} strokeWidth={2} />,
  },
  {
    id: "ad-free",
    title: "Zero Ads, Forever",
    desc: "No banners. No pre-rolls. No interruptions. Music the way it should be.",
    bgColor: "#E0F0FF",
    spanClass: "np-bento-span-1 np-lg-span-3",
    icon: <Ban size={26} strokeWidth={2} />,
  },
  {
    id: "listen-together",
    title: "Listen Together",
    desc: "Host or join live listening rooms with friends using a code, synced to the millisecond.",
    bgColor: "#FFEBDC",
    spanClass: "np-bento-span-1 np-lg-span-3",
    icon: <Users size={26} strokeWidth={2} />,
  },
  {
    id: "open-source",
    title: "Open Source",
    desc: "Every line of code is inspectable, tracker-free, and VirusTotal-verified.",
    bgColor: "#FEF4CC",
    spanClass: "np-bento-span-1 np-lg-span-3",
    icon: <Code2 size={26} strokeWidth={2} />,
  },
  {
    id: "background",
    title: "Background Play",
    desc: "Keep audio running reliably with your screen locked or while switching between other apps.",
    bgColor: "#E2F8EC",
    spanClass: "np-bento-span-2 np-lg-span-6",
    icon: <Headphones size={26} strokeWidth={2} />,
  },
  {
    id: "playlists",
    title: "Smart Playlists",
    desc: "Organize local downloads and streamed tracks into custom collections with instant queue control.",
    bgColor: "#E9EDFF",
    spanClass: "np-bento-span-1 np-lg-span-6",
    icon: <ListMusic size={26} strokeWidth={2} />,
  },
  {
    id: "search",
    title: "Instant Search",
    desc: "Find any song, artist, album, or top chart in milliseconds with live suggestions.",
    bgColor: "#F6F3EA",
    spanClass: "np-bento-span-1 np-lg-span-6",
    icon: <Search size={26} strokeWidth={2} />,
  },
];

export function FeaturesShowcase({ className = "" }: { className?: string }) {
  return (
    <section
      id="features"
      className={`np-section ${className}`}
      aria-label="Core Features"
    >
      <div className="np-container">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div>
            <h2 className="np-title" style={{ marginBottom: "10px" }}>
              Everything you need.
            </h2>
            <p className="np-subtitle">
              Eight focused features built for fast, reliable, ad-free listening on Android.
            </p>
          </div>

          <span className="np-pill np-pill--white">
            BY CATEGORY
          </span>
        </div>

        {/* Asymmetric Multi-Size Light Pastel Bento Grid */}
        <div className="np-bento-features">
          {FEATURES.map((feat) => (
            <div
              key={feat.id}
              className={`np-bento-feature-card ${feat.spanClass}`}
              style={{ backgroundColor: feat.bgColor }}
            >
              <div style={{ color: "#111827", display: "inline-flex" }} aria-hidden="true">
                {feat.icon}
              </div>

              <div>
                <h3
                  style={{
                    fontSize: "1.18rem",
                    fontWeight: 700,
                    color: "#111827",
                    margin: "0 0 6px 0",
                    letterSpacing: "-0.02em",
                    lineHeight: 1.25,
                  }}
                >
                  {feat.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.93rem",
                    fontWeight: 400,
                    lineHeight: 1.55,
                    color: "#374151",
                    margin: 0,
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

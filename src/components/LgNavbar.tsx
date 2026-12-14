"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Download, Menu, X } from "lucide-react";
import { RELEASES_LATEST_URL } from "@/lib/site-config";
import type { LgNavbarElement } from "@/types/custom-elements";

interface NavItem {
  label: string;
  href: string;
  hashId?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#top", hashId: "top" },
  { label: "Features", href: "/#features", hashId: "features" },
  { label: "About", href: "/#about", hashId: "about" },
  { label: "Blog", href: "/blog" },
];

function registerLgNavbarElement() {
  if (typeof window === "undefined" || !("customElements" in window)) return;
  if (customElements.get("lg-navbar")) return;

  class LgNavbarCE extends HTMLElement {
    setCurrent(index: number) {
      this.dispatchEvent(
        new CustomEvent("lg:set-current", { detail: { index } })
      );
    }
    refresh() {
      this.dispatchEvent(new CustomEvent("lg:refresh"));
    }
  }

  customElements.define("lg-navbar", LgNavbarCE);
}

export function LgNavbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const navElRef = useRef<LgNavbarElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState<number>(() =>
    pathname.startsWith("/blog") ? 3 : 0
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(RELEASES_LATEST_URL);

  useEffect(() => {
    registerLgNavbarElement();
  }, []);

  // Sync download CTA with automatic ikykalok/Ryno-App release resolver
  useEffect(() => {
    let active = true;
    fetch("/api/latest-apk")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.downloadUrl) {
          setDownloadUrl(data.downloadUrl);
        }
      })
      .catch(() => {});

    const onUpdated = (e: Event) => {
      const detail = (e as CustomEvent<{ downloadUrl?: string }>).detail;
      if (detail?.downloadUrl) setDownloadUrl(detail.downloadUrl);
    };
    window.addEventListener("ryno:release-updated", onUpdated);
    return () => {
      active = false;
      window.removeEventListener("ryno:release-updated", onUpdated);
    };
  }, []);

  // Move the translucent liquid glass pill indicator to a target link index
  const positionIndicator = useCallback((targetIndex: number) => {
    const track = trackRef.current;
    const indicator = indicatorRef.current;
    const target = itemRefs.current[targetIndex];
    if (!track || !indicator || !target) {
      if (indicator) indicator.style.opacity = "0";
      return;
    }
    const trackRect = track.getBoundingClientRect();
    const itemRect = target.getBoundingClientRect();
    const x = itemRect.left - trackRect.left;
    indicator.style.width = `${itemRect.width}px`;
    indicator.style.transform = `translate3d(${x}px, 0, 0)`;
    indicator.style.opacity = "1";
  }, []);

  // Sync activeIndex with route & homepage scroll-spy
  useEffect(() => {
    if (pathname.startsWith("/blog")) {
      setActiveIndex(3);
      return;
    }
    if (!isHome) {
      setActiveIndex(-1);
      return;
    }

    const updateFromScroll = () => {
      const aboutEl = document.getElementById("about");
      const featuresEl = document.getElementById("features");
      const y = window.scrollY + 180;
      if (aboutEl && y >= aboutEl.offsetTop) {
        setActiveIndex(2);
      } else if (featuresEl && y >= featuresEl.offsetTop) {
        setActiveIndex(1);
      } else {
        setActiveIndex(0);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateFromScroll);
  }, [pathname, isHome]);

  // Refresh indicator on activeIndex change, resize, fonts.ready, and custom element events
  useEffect(() => {
    positionIndicator(activeIndex);

    const handleRefresh = () => positionIndicator(activeIndex);
    const handleSetCurrent = (e: Event) => {
      const idx = (e as CustomEvent<{ index?: number }>).detail?.index;
      if (typeof idx === "number") {
        setActiveIndex(idx);
        positionIndicator(idx);
      }
    };

    const el = navElRef.current;
    el?.addEventListener("lg:refresh", handleRefresh);
    el?.addEventListener("lg:set-current", handleSetCurrent);

    window.addEventListener("resize", handleRefresh, { passive: true });
    if (document.fonts?.ready) {
      document.fonts.ready.then(handleRefresh).catch(() => {});
    }

    return () => {
      el?.removeEventListener("lg:refresh", handleRefresh);
      el?.removeEventListener("lg:set-current", handleSetCurrent);
      window.removeEventListener("resize", handleRefresh);
    };
  }, [activeIndex, positionIndicator]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem,
    idx: number
  ) => {
    setActiveIndex(idx);
    setMobileOpen(false);
    if (isHome && item.hashId) {
      const target = document.getElementById(item.hashId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `/#${item.hashId}`);
      }
    }
  };

  return (
    <header className="lg-navbar-shell">
      {/* Left Side: Back chip on subpages, Jaipur chip on home */}
      <div className="lg-navbar-side">
        {!isHome ? (
          <Link href="/" className="lg-side-chip" aria-label="Back to home">
            <ArrowLeft size={14} strokeWidth={2.3} />
            <span>Back</span>
          </Link>
        ) : (
          <span className="lg-side-chip lg-side-chip--loc" aria-hidden="true">
            JAIPUR, IN
          </span>
        )}
      </div>

      {/* Center: <lg-navbar> Liquid Glass Capsule */}
      <lg-navbar
        ref={navElRef}
        tone="light"
        aria-label="Primary Navigation"
      >
        <div className="lg-refract-layer" aria-hidden="true" />

        <Link
          href="/#top"
          className="lg-brand-link"
          onClick={(e) => handleLinkClick(e, NAV_ITEMS[0], 0)}
          aria-label="Ryno Music Home"
        >
          <span className="lg-brand-avatar">
            <img src="/assets/app-icon.png" alt="Ryno Music" width={30} height={30} />
          </span>
          <span className="lg-brand-name">Ryno Music</span>
        </Link>

        <nav
          ref={trackRef}
          className="lg-nav-track"
          onPointerLeave={() => positionIndicator(activeIndex)}
        >
          <div ref={indicatorRef} className="lg-nav-indicator" aria-hidden="true" />
          {NAV_ITEMS.map((item, idx) => (
            <Link
              key={item.label}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              href={item.href}
              aria-current={activeIndex === idx ? "page" : undefined}
              className="lg-nav-item"
              onPointerEnter={() => positionIndicator(idx)}
              onFocus={() => positionIndicator(idx)}
              onClick={(e) => handleLinkClick(e, item, idx)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={downloadUrl}
          data-download-apk
          target="_blank"
          rel="noopener noreferrer"
          className="lg-nav-cta"
        >
          <Download size={15} strokeWidth={2.3} />
          <span>Download App</span>
        </a>

        <button
          type="button"
          className="lg-mobile-burger"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={18} strokeWidth={2.2} /> : <Menu size={18} strokeWidth={2.2} />}
        </button>
      </lg-navbar>

      {/* Right Side: Preserved #nav-wave audio toggle for hero-player.js */}
      <div className="lg-navbar-side lg-navbar-side--right">
        <button
          className="nav-wave"
          id="nav-wave"
          type="button"
          aria-label="Play music"
          aria-pressed="false"
          style={{ pointerEvents: "auto" }}
        >
          <svg className="nav-wave-svg" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <defs>
              <clipPath id="navWaveClip">
                <circle cx="20" cy="20" r="14.5" />
              </clipPath>
            </defs>
            <rect className="nav-wave-bg" width="40" height="40" rx="20" />
            <g clipPath="url(#navWaveClip)">
              <g className="nav-wave-travel">
                <path
                  className="nav-wave-path"
                  d="M-20 20 C -17.5 11.1 -12.5 11.1 -10 20 C -7.5 28.9 -2.5 28.9 0 20 C 2.5 11.1 7.5 11.1 10 20 C 12.5 28.9 17.5 28.9 20 20 C 22.5 11.1 27.5 11.1 30 20 C 32.5 28.9 37.5 28.9 40 20 C 42.5 11.1 47.5 11.1 50 20 C 52.5 28.9 57.5 28.9 60 20"
                />
              </g>
            </g>
          </svg>
        </button>
      </div>

      {/* Mobile Frosted Glass Drawer */}
      {mobileOpen && (
        <div className="lg-mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item, idx) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={activeIndex === idx ? "page" : undefined}
              className="lg-mobile-link"
              onClick={(e) => handleLinkClick(e, item, idx)}
            >
              <span>{item.label}</span>
              <span style={{ fontSize: "0.78rem", color: "#64748B" }}>0{idx + 1}</span>
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

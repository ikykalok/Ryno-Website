import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <div
        className="lg-glass-scope neo-pastel-scope cool-ambient-wrap"
        style={{
          minHeight: "82vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "110px 20px 84px",
        }}
      >
        <div
          className="cool-orb cool-orb--sky"
          aria-hidden="true"
          style={{ width: "360px", height: "360px", top: "20%", left: "10%" }}
        />
        <div className="np-container np-container--narrow">
          <div
            className="np-card np-card--major np-card--glass cool-dot-grid"
            style={{
              padding: "clamp(32px, 5vw, 56px)",
              textAlign: "center",
              maxWidth: "620px",
              margin: "0 auto",
            }}
          >
            <span className="np-pill np-pill--sky" style={{ marginBottom: "18px" }}>
              404 · Page Not Found
            </span>
            <h1 className="np-title" style={{ marginBottom: "14px" }}>
              This track isn&apos;t in the <span className="cool-gradient-text">queue.</span>
            </h1>
            <p className="np-subtitle" style={{ margin: "0 auto 28px auto" }}>
              The page you requested may have moved or does not exist. Head back home or browse our Android audio guides.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
              <Link href="/" className="np-btn">
                <ArrowLeft size={16} strokeWidth={2.2} />
                Back to Home
              </Link>
              <Link href="/blog" className="np-btn np-btn--white">
                <BookOpen size={16} strokeWidth={2.2} />
                Browse Blog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

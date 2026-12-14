"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, HelpCircle, ShieldCheck } from "lucide-react";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import { CoolReveal } from "@/components/CoolReveal";

export function FaqShowcase({ className = "" }: { className?: string }) {
  const [openId, setOpenId] = useState<string | null>("free");

  return (
    <section
      id="faq"
      className={`np-section np-section--alt ${className}`}
      aria-label="Frequently Asked Questions"
    >
      <div className="np-container np-container--narrow">
        <CoolReveal>
          <div style={{ marginBottom: "36px" }}>
            <span className="np-pill np-pill--lavender" style={{ marginBottom: "14px" }}>
              <HelpCircle size={14} strokeWidth={2.2} />
              FAQ
            </span>
            <h2 className="np-title">
              Straight <span className="cool-gradient-text">answers.</span>
            </h2>
          </div>
        </CoolReveal>

        {/* Stacked Accordion Cards with Smooth Grid-Row Expansion */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {HOMEPAGE_FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <CoolReveal key={item.id} delayMs={idx * 45}>
                <div
                  className={`np-card ${isOpen ? "np-card--sky" : "np-card--white"}`}
                  style={{
                    overflow: "hidden",
                    outlineColor: isOpen ? "rgba(59, 130, 246, 0.42)" : undefined,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "16px",
                      padding: "20px 24px",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      color: "#0F172A",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "1.05rem",
                        fontWeight: 700,
                        lineHeight: 1.4,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {item.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className="cool-accordion-icon"
                      data-open={isOpen ? "true" : "false"}
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "9999px",
                        border: "1px solid rgba(255, 255, 255, 0.85)",
                        backgroundColor: isOpen ? "#2563EB" : "rgba(255, 255, 255, 0.85)",
                        color: isOpen ? "#FFFFFF" : "#1E293B",
                        boxShadow: "0 2px 8px rgba(37, 99, 235, 0.12)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Plus size={16} strokeWidth={2.3} />
                    </span>
                  </button>

                  <div
                    className="cool-accordion-body"
                    data-open={isOpen ? "true" : "false"}
                  >
                    <div className="cool-accordion-inner">
                      <div
                        style={{
                          padding: "0 24px 22px 24px",
                          fontSize: "0.96rem",
                          fontWeight: 400,
                          lineHeight: 1.68,
                          color: "#475569",
                        }}
                      >
                        <p style={{ margin: 0 }}>{item.answer}</p>
                        {item.hasVirusTotalLink && (
                          <div style={{ marginTop: "14px" }}>
                            <Link
                              href="/virustotal"
                              className="np-btn np-btn--mint"
                              style={{ padding: "8px 18px", fontSize: "0.86rem" }}
                            >
                              <ShieldCheck size={15} strokeWidth={2.2} />
                              View VirusTotal Scan Report
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CoolReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

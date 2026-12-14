"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus, ShieldCheck } from "lucide-react";
import { HOMEPAGE_FAQS } from "@/data/faqs";

export function FaqShowcase({ className = "" }: { className?: string }) {
  const [openId, setOpenId] = useState<string | null>("free");

  return (
    <section
      id="faq"
      className={`np-section ${className}`}
      aria-label="Frequently Asked Questions"
    >
      <div className="np-container np-container--narrow">
        {/* Clean Centered Heading */}
        <div style={{ marginBottom: "32px", textAlign: "center" }}>
          <h2 className="np-title">Straight answers</h2>
        </div>

        {/* Stacked Minimalist Accordion Cards (Matching 3rd & 4th Reference Images) */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {HOMEPAGE_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                style={{
                  borderRadius: "16px",
                  backgroundColor: isOpen ? "#FBF8F0" : "#FFFFFF",
                  border: isOpen ? "1.5px solid #18181B" : "1px solid #E7E5E0",
                  overflow: "hidden",
                  transition: "background-color 180ms ease, border-color 180ms ease",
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
                    padding: "18px 22px",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    color: "#111827",
                  }}
                >
                  <span
                    style={{
                      fontSize: "1rem",
                      fontWeight: 700,
                      lineHeight: 1.4,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: isOpen ? "#111827" : "#4B5563",
                    }}
                  >
                    {isOpen ? (
                      <Minus size={18} strokeWidth={2} />
                    ) : (
                      <Plus size={18} strokeWidth={2} />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    style={{
                      padding: "0 22px 20px 22px",
                      fontSize: "0.95rem",
                      fontWeight: 400,
                      lineHeight: 1.65,
                      color: "#4B5563",
                    }}
                  >
                    <p style={{ margin: 0 }}>{item.answer}</p>
                    {item.hasVirusTotalLink && (
                      <div style={{ marginTop: "14px" }}>
                        <Link
                          href="/virustotal"
                          className="np-btn np-btn--mint"
                          style={{ padding: "8px 16px", fontSize: "0.85rem" }}
                        >
                          <ShieldCheck size={15} strokeWidth={2.2} />
                          View VirusTotal Scan Report
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

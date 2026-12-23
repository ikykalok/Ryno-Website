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
      className={`nt-section ${className}`}
      aria-label="Frequently Asked Questions"
    >
      <div className="nt-container nt-container--narrow">
        <div style={{ marginBottom: "30px", textAlign: "center" }}>
          <h2 className="nt-headline-md">Straight answers</h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {HOMEPAGE_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                style={{
                  borderRadius: "20px",
                  backgroundColor: isOpen ? "#f7f4ec" : "#ffffff",
                  border: isOpen
                    ? "1.5px solid #034f46"
                    : "1px solid rgba(124, 124, 116, 0.35)",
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
                    color: "#2a2825",
                  }}
                >
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: 700,
                      lineHeight: 1.4,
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
                      color: isOpen ? "#034f46" : "#7c7c74",
                    }}
                  >
                    {isOpen ? (
                      <Minus size={18} strokeWidth={2.2} />
                    ) : (
                      <Plus size={18} strokeWidth={2.2} />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="nt-body-md"
                    style={{
                      padding: "0 22px 20px 22px",
                      color: "#4a4742",
                      lineHeight: 1.65,
                    }}
                  >
                    <p style={{ margin: 0 }}>{item.answer}</p>
                    {item.hasVirusTotalLink && (
                      <div style={{ marginTop: "14px" }}>
                        <Link
                          href="/virustotal"
                          prefetch={true}
                          className="nt-btn-secondary"
                          style={{ height: "38px", minHeight: "38px", padding: "0 16px", fontSize: "13.5px" }}
                        >
                          <ShieldCheck size={15} strokeWidth={2.1} />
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

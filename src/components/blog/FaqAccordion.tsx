"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { BlogFaq } from "@/lib/blog";

export function FaqAccordion({ faqs }: { faqs: BlogFaq[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  if (!faqs || faqs.length === 0) return null;

  return (
    <section style={{ marginTop: "42px" }} aria-label="Frequently Asked Questions">
      <h2 style={{ fontSize: "1.48rem", fontWeight: 700, marginBottom: "18px", color: "#0F172A" }}>
        Frequently Asked Questions
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`np-card ${isOpen ? "np-card--sky" : "np-card--white"}`}
              style={{
                overflow: "hidden",
                outlineColor: isOpen ? "rgba(59, 130, 246, 0.42)" : undefined,
              }}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "14px",
                  padding: "16px 20px",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  color: "#0F172A",
                }}
              >
                <span style={{ fontSize: "1rem", fontWeight: 700, lineHeight: 1.4 }}>
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className="cool-accordion-icon"
                  data-open={isOpen ? "true" : "false"}
                  style={{
                    width: "30px",
                    height: "30px",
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
                  <Plus size={14} strokeWidth={2.4} />
                </span>
              </button>
              <div
                className="cool-accordion-body"
                data-open={isOpen ? "true" : "false"}
              >
                <div className="cool-accordion-inner">
                  <div style={{ padding: "0 20px 18px 20px", fontSize: "0.94rem", fontWeight: 400, lineHeight: 1.68, color: "#475569" }}>
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

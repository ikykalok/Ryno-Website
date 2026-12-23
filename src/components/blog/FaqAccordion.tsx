"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { BlogFaq } from "@/lib/blog";

export function FaqAccordion({ faqs }: { faqs: BlogFaq[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  if (!faqs || faqs.length === 0) return null;

  return (
    <section style={{ marginTop: "42px" }} aria-label="Frequently Asked Questions">
      <h2 className="nt-headline-md" style={{ marginBottom: "18px" }}>
        Frequently Asked Questions
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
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
                  color: "#2a2825",
                }}
              >
                <span style={{ fontSize: "15.5px", fontWeight: 700, lineHeight: 1.4 }}>
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    color: isOpen ? "#034f46" : "#7c7c74",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {isOpen ? <Minus size={18} strokeWidth={2.2} /> : <Plus size={18} strokeWidth={2.2} />}
                </span>
              </button>
              {isOpen && (
                <div className="nt-body-md" style={{ padding: "0 20px 18px 20px", color: "#4a4742", lineHeight: 1.65 }}>
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

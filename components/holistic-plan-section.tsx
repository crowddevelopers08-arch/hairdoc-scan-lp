"use client"

import { TitleAccent } from "@/components/title-accent"

export function HolisticPlanSection() {
  return (
    <div style={{ background: "#ffffff", color: "#111" }}>
      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)" }} />
      <section className="info-section" style={{ textAlign: "center", padding: "60px 16px" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <p
            style={{
              fontSize: "11px", fontWeight: 700, letterSpacing: "0.22em",
              textTransform: "uppercase", color: "#111", marginBottom: "16px",
            }}
          >
            HAIRDOC&apos;S HOLISTIC PLAN FOR HAIR ISSUES
          </p>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: "16px",
              letterSpacing: "-0.02em",
            }}
          >
            The <TitleAccent>Root-Cause Way</TitleAccent>
          </h2>
          <p
            style={{
              fontSize: "1rem", fontWeight: 700, color: "#111",
              marginBottom: "24px", letterSpacing: "0.08em",
            }}
          >
            HOMEOPATHY + HAIR SCIENCE + SCALP ANALYSIS
          </p>
          <p
            style={{
              fontSize: "1rem", lineHeight: 1.8, color: "#666",
              maxWidth: "680px", margin: "0 auto 36px",
            }}
          >
            HairDoc combines advanced hair science, homeopathic care, and detailed scalp analysis to create
            personalized treatment plans that focus on the true root cause of hair loss — not just the
            visible symptoms.
          </p>
          <button
            onClick={() => document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              display: "inline-flex",
              alignItems: "center",
              background: "#ffcb00",
              color: "#080b12",
              border: "none",
              borderRadius: "10px",
              padding: "14px 36px",
              fontSize: "1rem",
              fontWeight: 700,
              cursor: "pointer",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.82" }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1" }}
          >
            Get a 1:1 personalised hair consultation
          </button>
        </div>
      </section>
      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)" }} />
    </div>
  )
}

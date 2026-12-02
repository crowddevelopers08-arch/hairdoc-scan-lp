"use client"

import { useState } from "react"
import { BeforeAfterSlider } from "@/components/before-after-slider"
import { RootCausesSection } from "@/components/root-causes-section"

interface InfoSectionProps {
  onStartScan: () => void
}

const patientCases = [
  {
    before: "/bef1.webp",
    after: "/aft1.webp",
    name: "Patient 1",
  },
  {
    before: "/bef2.webp",
    after: "/aft2.webp",
    name: "Patient 2",
  },
  {
    before: "/bef3.webp",
    after: "/aft3.webp",
    name: "Patient 3",
  },
]

const treatments = [
  {
    title: "Root Grow Treatment",
    desc: "Supports weak roots, improves scalp nourishment, and helps activate healthier hair growth from the follicle level.",
    suited: "Hair thinning, weak roots, low density.",
  },
  {
    title: "Advance Homeopathy Medicine",
    desc: "Helps address internal factors like stress, lifestyle imbalance, and nutritional triggers that may affect the hair growth cycle.",
    suited: "Recurring hair fall, stress-linked hair loss, weak growth.",
  },
  {
    title: "Batch Flower Remedies Extract Support",
    desc: "Used as holistic support to help manage stress-related, sleep-related, and psychosomatic factors linked with hair and scalp concerns.",
    suited: "Stress, insomnia, headache, scalp discomfort.",
  },
  {
    title: "Hair Growth Serum Medicaled oil and shampoo",
    desc: "A guided home-care routine that supports your in-clinic treatment and helps maintain scalp hygiene between sessions.",
    suited: "Daily care, scalp maintenance, treatment support.",
  },
]

const journeySteps = [
  {
    step: "STEP 1",
    tag: "Takes 2–4 mins",
    title: "Get a 1:1 personalised hair consultation",
    desc: "A quick assessment to understand your hair loss pattern, scalp condition, lifestyle triggers, and concern history.",
  },
  {
    step: "STEP 2",
    tag: "Expert Review",
    title: "Get Root-Cause Analysis",
    desc: "HairDoc experts review your responses and evaluate the possible origin of your hair fall before suggesting the next step.",
  },
  {
    step: "STEP 3",
    tag: "Journey Begins",
    title: "Start Personalized Treatment",
    desc: "Based on your analysis, you receive a treatment plan combining homeopathy, hair science, scalp care, and internal support.",
  },
]

/* ── Reusable CTA button ── */
function CtaButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        background: "#FFD700",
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
  )
}

export function InfoSection({ onStartScan }: InfoSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  const prev = () => setActiveIndex((i) => Math.max(0, i - 1))
  const next = () => setActiveIndex((i) => Math.min(patientCases.length - 1, i + 1))

  return (
    <div style={{ background: "#FFFBF2", color: "#111" }}>
      <style>{`
        .info-section { padding: 60px 16px; }
        .treatments-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
        .journey-grid   { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }

        /* ── Desktop: 3-col grid, hide carousel ── */
        .patients-grid         { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .patients-carousel-wrap { display: none; }

        /* ── Mobile ≤ 900 px: hide grid, show carousel ── */
        @media (max-width: 900px) {
          .patients-grid          { display: none; }
          .patients-carousel-wrap { display: block; position: relative; }

          .patients-carousel-viewport {
            overflow: hidden;
            border-radius: 18px;
          }
          .patients-carousel-track {
            display: flex;
            transition: transform 0.42s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .patients-carousel-track > * {
            flex: 0 0 100%;
            min-width: 0;
          }

          /* Dot indicators */
          .carousel-dots {
            display: flex;
            justify-content: center;
            gap: 8px;
            margin-top: 20px;
          }
          .carousel-dot {
            width: 8px; height: 8px;
            border-radius: 50%;
            background: rgba(245,194,0,0.25);
            border: none;
            cursor: pointer;
            padding: 0;
            transition: background 0.25s, transform 0.25s;
          }
          .carousel-dot.active {
            background: #FFD700;
            transform: scale(1.35);
          }

          /* Prev / Next arrow buttons */
          .carousel-arrow {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 38px; height: 38px;
            border-radius: 50%;
            border: 1.5px solid #e0e0e0;
            background: rgba(255,255,255,0.9);
            backdrop-filter: blur(6px);
            color: #B8920A;
            font-size: 20px;
            line-height: 1;
            display: flex; align-items: center; justify-content: center;
            cursor: pointer;
            z-index: 20;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            transition: background 0.2s, border-color 0.2s;
          }
          .carousel-arrow:disabled {
            opacity: 0.28;
            cursor: default;
          }
          .carousel-arrow.left  { left: -14px; }
          .carousel-arrow.right { right: -14px; }
        }

        @media (max-width: 768px) {
          .info-section { padding: 40px 16px; }
          .treatments-grid { grid-template-columns: 1fr; }
          .journey-grid   { grid-template-columns: 1fr; }
          .carousel-arrow.left  { left: 4px; }
          .carousel-arrow.right { right: 4px; }
        }
      `}</style>

      {/* TOP DIVIDER */}
      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)" }} />

      {/* ─────────────────────────────────────────
          SECTION 2 – REAL PATIENTS, REAL STORIES
      ───────────────────────────────────────── */}
      <section className="info-section" style={{ textAlign: "center", background: "#ffffff" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

          {/* Heading */}
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              marginBottom: "12px",
            }}
          >
            Real Patients{" "}
            <span style={{ color: "#FFD700" }}>
              Real Stories
            </span>
          </h2>
          <p
            style={{
              fontSize: "1rem",
              color: "#666",
              lineHeight: 1.75,
              maxWidth: "580px",
              margin: "0 auto 40px",
            }}
          >
            Drag the handle to reveal each patient&apos;s transformation.
          </p>

          {/* ── Desktop: 3-col grid ── */}
          <div className="patients-grid">
            {patientCases.map((c) => (
              <BeforeAfterSlider
                key={c.name}
                beforeSrc={c.before}
                afterSrc={c.after}
                beforeAlt={`${c.name} before treatment`}
                afterAlt={`${c.name} after treatment`}
              />
            ))}
          </div>

          {/* ── Mobile: one-at-a-time carousel ── */}
          <div className="patients-carousel-wrap">
            {/* Prev arrow */}
            <button
              className="carousel-arrow left"
              onClick={prev}
              disabled={activeIndex === 0}
              aria-label="Previous patient"
            >
              ‹
            </button>

            {/* Sliding viewport */}
            <div className="patients-carousel-viewport">
              <div
                className="patients-carousel-track"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {patientCases.map((c) => (
                  <div key={c.name}>
                    <BeforeAfterSlider
                      beforeSrc={c.before}
                      afterSrc={c.after}
                      beforeAlt={`${c.name} before treatment`}
                      afterAlt={`${c.name} after treatment`}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Next arrow */}
            <button
              className="carousel-arrow right"
              onClick={next}
              disabled={activeIndex === patientCases.length - 1}
              aria-label="Next patient"
            >
              ›
            </button>

            {/* Dot indicators */}
            <div className="carousel-dots">
              {patientCases.map((_, i) => (
                <button
                  key={i}
                  className={`carousel-dot${i === activeIndex ? " active" : ""}`}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Go to patient ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)" }} />

      <div style={{ background: "rgba(255,235,142,0.48)" }}>
        <RootCausesSection />
      </div>

      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)" }} />

      {/* ─────────────────────────────────────────
          SECTION 3 – TREATMENTS
      ───────────────────────────────────────── */}
      <section className="info-section" style={{ position: "relative", background: "rgba(255,235,142,0.48)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

          {/* Heading */}
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <h2
              style={{
                fontSize: "clamp(1.7rem, 4vw, 2.6rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                marginBottom: "16px",
              }}
            >
              Personalized Treatments After{" "}
              <span style={{ color: "#FFD700" }}>
                Root-Cause Analysis
              </span>
            </h2>
            <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "#666", maxWidth: "680px", margin: "0 auto" }}>
              After your hair test, HairDoc recommends a treatment plan based on your scalp condition,
              hair loss stage, root strength, and internal triggers.
            </p>
          </div>

          {/* Treatment cards */}
          <div className="treatments-grid">
            {treatments.map((item) => (
              <div
                key={item.title}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e8e8e8",
                  borderRadius: "20px",
                  padding: "36px 32px",
                  position: "relative",
                  overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                }}
              >
                <div
                  style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                    background: "linear-gradient(90deg, transparent, #FFD700, transparent)",
                  }}
                />
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: "12px", color: "#222" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.93rem", lineHeight: 1.75, color: "#555", marginBottom: "16px" }}>
                  {item.desc}
                </p>
                <p style={{ fontSize: "0.82rem", color: "#777", fontWeight: 600 }}>
                  Best suited for: {item.suited}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <CtaButton onClick={onStartScan} />
          </div>
        </div>
      </section>

      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)" }} />

      {/* ─────────────────────────────────────────
          SECTION 6 – THE HAIRDOC JOURNEY
      ───────────────────────────────────────── */}
      <section className="info-section" style={{ position: "relative", background: "rgba(255,235,142,0.48)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

          {/* Heading */}
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <h2
              style={{
                fontSize: "clamp(1.7rem, 4vw, 2.6rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              The HairDoc Journey
            </h2>
          </div>

          {/* Step cards */}
          <div className="journey-grid">
            {journeySteps.map((item, i) => (
              <div
                key={item.step}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e8e8e8",
                  borderRadius: "20px",
                  padding: "36px 32px",
                  position: "relative",
                  overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                }}
              >
                <div
                  style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                    background: "linear-gradient(90deg, transparent, #FFD700, transparent)",
                  }}
                />
                {/* Watermark number */}
                <div
                  style={{
                    position: "absolute", top: 16, right: 20,
                    fontSize: "56px", fontWeight: 900,
                    color: "rgba(245,194,0,0.1)", lineHeight: 1, userSelect: "none",
                  }}
                >
                  {i + 1}
                </div>

                {/* Step badge */}
                <div style={{ marginBottom: "16px" }}>
                  <span
                    style={{
                      fontSize: "11px", fontWeight: 700, letterSpacing: "0.18em",
                      textTransform: "uppercase", color: "#FFD700",
                      background: "rgba(255,215,0,0.1)",
                      border: "1px solid rgba(255,215,0,0.3)",
                      borderRadius: "999px", padding: "3px 12px",
                    }}
                  >
                    {item.step}
                  </span>
                </div>

                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "12px", color: "#222" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.93rem", lineHeight: 1.75, color: "#555", marginBottom: "16px" }}>
                  {item.desc}
                </p>
                <p style={{ fontSize: "0.82rem", color: "#777", fontWeight: 600 }}>
                  {item.tag}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM DIVIDER */}
      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.06), transparent)" }} />
    </div>
  )
}

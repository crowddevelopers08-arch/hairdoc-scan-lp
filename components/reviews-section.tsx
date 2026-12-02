"use client"

import { useState, useEffect, useCallback } from "react"
import { TitleAccent } from "@/components/title-accent"

const reviews = [
  {
    name: "Datta Mhaddalkar",
    text: "Very good treatment of hair care. High-tech procedure. No side effects. Staff is very cooperative and polite. I got result after following instructions. Felt confident. Compare to outside treatment HairDoc very reasonable. Thanks HairDoc Team.",
  },
  {
    name: "Sonali Vyapari",
    text: "I have been undergoing alopecia treatment here since 11th November 2025, and I am happy with the progress so far. The staff is professional and polite, and they always make sure the procedure is explained well. The clinic maintains good hygiene and the sessions are comfortable. Looking forward to seeing even better results in the coming months. Thank you!",
  },
  {
    name: "Isha Parab",
    text: "I want to say a big thank you to the hair doc clinic. I have seen a good improvement in my hair, and I'm happy with the results. The staff was always polite and the doctors explained everything clearly and made me feel comfortable. Thank you for your excellent service!",
  },
  {
    name: "Ashok Rao",
    text: "Hair doc clinic is fantastic and beneficial treatment for hair related issues. Doctor and entire team members are very good helpful. They gave me good treatment. After treatement of 2-3 months almost hair fall is stopped and grow new baby hairs. Overall result is fantastic. I am very happy because outstanding service and result! Thanks Hair doc Thane team 👌👍",
  },
  {
    name: "Jayant Kadam",
    text: "This is the best place for Hair treatment. Hair doc is highly specialised in hair treatment with individual care and guidance. The staff is very dedicated and committed to the patients. I have been taking the treatment and got good results. I have recommended this to my family members as well and its benefited to them as well.",
  },
]

function GoogleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 48 48" aria-label="Google review">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}

function ReviewCard({ review }: { review: (typeof reviews)[number] }) {
  return (
    <figure
      style={{
        margin: 0,
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        padding: "24px 22px",
        borderRadius: "18px",
        background: "#ffffff",
        border: "1px solid #e8e8e8",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        height: "100%",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span aria-label="5 out of 5 stars" style={{ color: "#ffcb00", fontSize: "1.1rem", letterSpacing: "2px" }}>
          ★★★★★
        </span>
        <GoogleIcon />
      </div>
      <blockquote style={{ margin: 0, flex: 1, fontSize: "0.93rem", lineHeight: 1.75, color: "#555" }}>
        &ldquo;{review.text}&rdquo;
      </blockquote>
      <figcaption style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span
          aria-hidden="true"
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "999px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(245,194,0,0.12)",
            border: "1px solid rgba(245,194,0,0.35)",
            color: "#ffcb00",
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          {review.name.charAt(0)}
        </span>
        <span style={{ fontWeight: 700, color: "#111" }}>{review.name}</span>
      </figcaption>
    </figure>
  )
}

export function ReviewsSection() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visibleCount, setVisibleCount] = useState(3)

  useEffect(() => {
    function handleResize() {
      setVisibleCount(window.innerWidth < 768 ? 1 : 3)
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const totalSlides = reviews.length
  const maxIndex = totalSlides - visibleCount

  const next = useCallback(() => {
    setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }, [maxIndex])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(next, 3500)
    return () => clearInterval(timer)
  }, [paused, next])

  return (
    <section
      className="info-section"
      style={{
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
        background: "#fffaf0",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: "radial-gradient(circle at 14% 55%, transparent 0, transparent 210px, rgba(255,203,0,0.09) 211px, rgba(255,203,0,0.09) 315px, transparent 316px), radial-gradient(circle at 92% 84%, transparent 0, transparent 180px, rgba(255,203,0,0.08) 181px, rgba(255,203,0,0.08) 300px, transparent 301px)",
        }}
      />
      <style>{`
        .rv-carousel-outer {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .rv-carousel-wrap {
          overflow: hidden;
          flex: 1;
          min-width: 0;
        }
        .rv-carousel-track {
          display: flex;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .rv-carousel-slide {
          flex: 0 0 calc(100% / 3);
          padding: 0 9px;
          box-sizing: border-box;
        }
        @media (max-width: 767px) {
          .rv-carousel-slide {
            flex: 0 0 100%;
            padding: 0 6px;
          }
        }
        .rv-dot {
          width: 10px;
          height: 10px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
        }
        .rv-dot--active {
          width: 28px;
          background: #ffcb00 !important;
        }
        .rv-nav-btn {
          flex-shrink: 0;
          width: 42px;
          height: 42px;
          border-radius: 999px;
          border: 1px solid #e0e0e0;
          background: #ffffff;
          color: #B8920A;
          font-size: 1.3rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
          line-height: 1;
        }
        .rv-nav-btn:hover {
          background: #fffbeb;
          border-color: #ffcb00;
        }
        @media (max-width: 767px) {
          .rv-carousel-outer { gap: 0; }
          .rv-nav-btn { display: none; }
        }
      `}</style>

      <div style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.4rem)", fontWeight: 800, color: "#111", marginBottom: "12px" }}>
          Read It From Those Who{" "}
          <TitleAccent>Regrew Their Confidence</TitleAccent>
        </h2>
        <p style={{ color: "#666", margin: "0 auto 36px", lineHeight: 1.7 }}>
          Real Google reviews from HairDoc patients
        </p>

        <div
          className="rv-carousel-outer"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button
            className="rv-nav-btn"
            onClick={() => setCurrent((p) => (p <= 0 ? maxIndex : p - 1))}
            aria-label="Previous reviews"
          >
            &#8249;
          </button>

          <div className="rv-carousel-wrap">
            <div
              className="rv-carousel-track"
              style={{
                transform: `translateX(-${current * (100 / visibleCount)}%)`,
              }}
            >
              {reviews.map((review) => (
                <div key={review.name} className="rv-carousel-slide">
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>

          <button
            className="rv-nav-btn"
            onClick={() => setCurrent((p) => (p >= maxIndex ? 0 : p + 1))}
            aria-label="Next reviews"
          >
            &#8250;
          </button>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            marginTop: "28px",
          }}
        >
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              className={`rv-dot${i === current ? " rv-dot--active" : ""}`}
              style={{
                background: i === current ? "#ffcb00" : "rgba(245,194,0,0.25)",
              }}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

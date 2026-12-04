import { TitleAccent } from "@/components/title-accent"

const stats = [
  { value: "93%", label: "Result Rate" },
  { value: "95%", label: "Satisfaction" },
  { value: "35+", label: "Years" },
]

export function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        overflow: "hidden",
        background: "#fff8dc",
        padding: "40px 48px 40px",
        minHeight: "100dvh",
      }}
    >
      <style>{`
        .hero-wrap {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 52px;
          align-items: stretch;
          max-width: 1280px;
          width: 100%;
          position: relative;
          z-index: 10;
        }
        .hero-left { text-align: left; }
        .hero-right { display: flex; justify-content: center; align-items: center; height: 100%; }

        .hero-ba {
          position: relative;
          width: 100%;
          max-width: 100%;
          display: flex;
          gap: 4px;
        }
        .hero-ba-half {
          flex: 1;
          position: relative;
          overflow: hidden;
          aspect-ratio: 0.68;
        }
        .hero-ba-half img {
          position: absolute;
          top: -3%;
          height: 106%;
          width: auto;
          min-width: 200%;
          object-fit: cover;
        }
        .hero-ba-half.h-before img { left: 0; }
        .hero-ba-half.h-after img { right: 0; left: auto; }
        .hero-ba-half.h-before {
          clip-path: polygon(0 3%, 100% 0, 100% 100%, 0 97%);
          border-radius: 18px 3px 3px 18px;
        }
        .hero-ba-half.h-after {
          clip-path: polygon(0 0, 100% 3%, 100% 97%, 0 100%);
          border-radius: 3px 18px 18px 3px;
        }
        .hero-ba-lbl {
          position: absolute;
          bottom: 14px;
          left: 50%;
          transform: translateX(-50%);
          padding: 5px 16px;
          border-radius: 999px;
          font-size: 0.65rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          z-index: 10;
          white-space: nowrap;
        }
        .hero-ba-lbl.lb {
          background: rgba(0,0,0,0.75);
          color: #fff;
          backdrop-filter: blur(4px);
        }
        .hero-ba-lbl.la {
          background: #ffcb00;
          color: #080b12;
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border: 1px solid rgba(0,0,0,0.1);
          border-radius: 12px;
          overflow: hidden;
          background: rgba(255,255,255,0.3);
          backdrop-filter: blur(4px);
          max-width: 400px;
        }

        @media (max-width: 768px) {
          .hero-wrap { grid-template-columns: 1fr; gap: 28px; }
          .hero-left { text-align: center; }
          .hero-left .hero-cta-wrap { justify-content: center; }
          .hero-right { order: -1; }
          .hero-ba { max-width: 300px; margin: 0 auto; }
          .hero-stats { margin: 0 auto; }
        }
      `}</style>

      {/* Background */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 72% 125% at -18% 50%, transparent 0 48%, rgba(255,203,0,0.055) 49% 52%, transparent 53% 57%, rgba(255,203,0,0.035) 58% 61%, transparent 62%), radial-gradient(ellipse 68% 115% at 118% 54%, transparent 0 48%, rgba(255,203,0,0.045) 49% 52%, transparent 53% 57%, rgba(255,203,0,0.03) 58% 61%, transparent 62%), radial-gradient(ellipse 50% 65% at 50% -20%, rgba(255,255,255,0.55), transparent 72%)",
          }}
        />
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.08), transparent)",
        }} />
      </div>

      {/* Logo */}
      <div style={{ position: "relative", zIndex: 10, marginBottom: "10px" }}>
        <img
          src="/Hair-Doc-logo.png"
          alt="HairDoc – Trichology Expert"
          style={{ height: "clamp(64px, 10vw, 96px)", width: "auto", objectFit: "contain" }}
        />
      </div>

      {/* Diamond decorator below logo */}
      <div style={{
        display: "flex", alignItems: "center", gap: "12px",
        width: "140px", marginBottom: "18px", position: "relative", zIndex: 10,
      }}>
        <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, transparent, rgba(0,0,0,0.2))" }} />
        <div style={{ width: "6px", height: "6px", background: "#111", transform: "rotate(45deg)", flexShrink: 0 }} />
        <div style={{ flex: 1, height: "1px", background: "linear-gradient(to left, transparent, rgba(0,0,0,0.2))" }} />
      </div>

      {/* Two column */}
      <div className="hero-wrap">

        {/* LEFT */}
        <div className="hero-left">
          <h1 style={{
            fontSize: "clamp(1.9rem, 4vw, 2.9rem)",
            fontWeight: 800,
            lineHeight: 1.18,
            letterSpacing: "-0.03em",
            color: "#111",
            marginBottom: "18px",
          }}>
            Go from Patchy to Perfect with Our{" "}
            <TitleAccent>93% Success Rate</TitleAccent>{" "}
            Treatments
          </h1>

          <p style={{
            fontSize: "clamp(0.9rem, 1.8vw, 1.05rem)",
            lineHeight: 1.7,
            color: "rgba(0,0,0,0.55)",
            maxWidth: "480px",
            marginBottom: "26px",
          }}>
            Trust a system refined over 35+ years of dedicated service to track your
            hair loss to its exact origin — with a{" "}
            <span style={{ color: "#000", fontWeight: 600 }}>95% client satisfaction score</span>{" "}
            across our specialized clinics.
          </p>

          <div className="hero-cta-wrap" style={{ display: "flex", marginBottom: "30px" }}>
            <a
              href="#book"
              style={{
                display: "inline-block",
                background: "#ffcb00",
                color: "#080b12",
                borderRadius: "10px",
                padding: "14px 40px",
                fontSize: "0.98rem",
                fontWeight: 700,
                textDecoration: "none",
                border: "none",
                cursor: "pointer",
                transition: "opacity 0.15s",
              }}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Get a 1:1 personalised hair consultation
            </a>
          </div>

          <div className="hero-stats">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                style={{
                  padding: "14px 8px",
                  textAlign: "center",
                  borderRight: i < 2 ? "1px solid rgba(0,0,0,0.1)" : "none",
                }}
              >
                <div style={{ fontSize: "clamp(1.3rem, 3vw, 1.65rem)", fontWeight: 800, color: "#111", lineHeight: 1, marginBottom: "4px" }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: "0.6rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: "rgba(0,0,0,0.5)" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-right">
          <div className="hero-ba">
            <div className="hero-ba-half h-before">
              <img src="/images-1.webp" alt="Before treatment" />
              {/* <span className="hero-ba-lbl lb">Before</span> */}
            </div>
            <div className="hero-ba-half h-after">
              <img src="/images-1.webp" alt="After treatment" />
              {/* <span className="hero-ba-lbl la">After</span> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

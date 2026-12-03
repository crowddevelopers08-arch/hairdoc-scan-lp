import { TitleAccent } from "@/components/title-accent"

const stats = [
  { value: "93%", label: "Result Rate" },
  { value: "95%", label: "Satisfaction" },
  { value: "35+", label: "Years" },
]

export function HeroSection() {
  return (
    <section
      className="md:min-h-screen"
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "#fff8dc",
        padding: "20px 20px",
      }}
    >

      {/* ── BACKGROUND ── */}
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

      {/* ── CONTENT ── */}
      <div style={{
        position: "relative",
        zIndex: 10,
        width: "100%",
        maxWidth: "750px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 0,
      }}>

        {/* Logo */}
        <img
          src="/Hair-Doc-logo.png"
          alt="HairDoc – Trichology Expert"
          style={{
            height: "clamp(64px, 10vw, 90px)",
            width: "auto",
            objectFit: "contain",
            marginBottom: "28px",
          }}
        />

        {/* Diamond ornament divider */}
        <div style={{
          display: "flex", alignItems: "center", gap: "14px",
          width: "200px", marginBottom: "28px",
        }}>
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, transparent, rgba(0,0,0,0.2))" }} />
          <div style={{ width: "7px", height: "7px", background: "#111", transform: "rotate(45deg)", flexShrink: 0 }} />
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to left, transparent, rgba(0,0,0,0.2))" }} />
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: "clamp(2.2rem, 5.8vw, 3.8rem)",
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
          color: "#111",
          marginBottom: "20px",
        }}>
          Uncover the true root cause
          <br />
          of your{" "}
          <TitleAccent>hair loss.</TitleAccent>
        </h1>

        {/* Subheadline */}
        <p style={{
          fontSize: "clamp(0.95rem, 2.2vw, 1.1rem)",
          lineHeight: 1.85,
          color: "rgba(0,0,0,0.6)",
          maxWidth: "560px",
          marginBottom: "40px",
        }}>
          Trust a system refined over 35+ years of dedicated service to track your
          hair loss to its exact origin — achieving a{" "}
          <span style={{ color: "#000", fontWeight: 600 }}>93% verified result rate</span>{" "}
          and a{" "}
          <span style={{ color: "#000", fontWeight: 600 }}>95% client satisfaction score</span>{" "}
          across our specialized clinics.
        </p>

        {/* CTA */}
        <a
          href="#book"
          style={{
            display: "inline-block",
            background: "#ffcb00",
            color: "#111",
            border: "none",
            borderRadius: "10px",
            padding: "16px 52px",
            fontSize: "1.05rem",
            fontWeight: 700,
            cursor: "pointer",
            letterSpacing: "0.01em",
            transition: "opacity 0.15s",
            marginBottom: "48px",
            textDecoration: "none",
          }}
          onClick={(e) => {
            e.preventDefault()
            document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })
          }}
        >
          Get a 1:1 personalised hair consultation
        </a>

        {/* Stats panel */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          width: "100%",
          maxWidth: "400px",
          border: "1px solid rgba(0,0,0,0.1)",
          borderRadius: "14px",
          overflow: "hidden",
          background: "rgba(255,255,255,0.3)",
          backdropFilter: "blur(4px)",
        }}>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                padding: "20px 8px",
                textAlign: "center",
                borderRight: i < 2 ? "1px solid rgba(0,0,0,0.1)" : "none",
              }}
            >
              <div style={{
                fontSize: "clamp(1.5rem, 4vw, 1.9rem)",
                fontWeight: 800,
                color: "#111",
                lineHeight: 1,
                marginBottom: "6px",
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: "0.68rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "rgba(0,0,0,0.5)",
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

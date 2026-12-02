import { TitleAccent } from "@/components/title-accent"

const causes = [
  {
    src: "/root-causes/cause-1.jpg",
    alt: "Family History (Hereditary): The most common type of hair loss is hereditary. Known as androgenetic alopecia, it gradually leads to male or female pattern baldness.",
  },
  {
    src: "/root-causes/cause-2.jpg",
    alt: "Hormonal Changes & Medical Conditions: Thyroid imbalance, pregnancy, menopause, or DHT imbalance in men can all trigger noticeable hair loss.",
  },
  {
    src: "/root-causes/cause-3.jpg",
    alt: "Stress & Emotional Factor: Emotional stress, illness, or trauma can shock the system and cause visible thinning a few months later.",
  },
  {
    src: "/root-causes/cause-4.jpg",
    alt: "Medications & Treatments: Drugs for arthritis, depression, cancer, heart disease, or blood pressure may result in unexpected hair fall.",
  },
  {
    src: "/root-causes/cause-6.jpg",
    alt: "Hairstyling & Chemical Damage: Tight styles, excess heat, or harsh chemicals can damage roots and cause long-term scalp issues.",
  },
  {
    src: "/root-causes/cause-5.jpg",
    alt: "Radiation Therapy: Radiation treatment to the head often weakens follicles, and hair may not grow back the same again.",
  },
]

export function RootCausesSection() {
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
          background: "radial-gradient(circle at 8% 28%, transparent 0, transparent 190px, rgba(255,203,0,0.09) 191px, rgba(255,203,0,0.09) 300px, transparent 301px), radial-gradient(circle at 95% 78%, transparent 0, transparent 220px, rgba(255,203,0,0.07) 221px, rgba(255,203,0,0.07) 330px, transparent 331px)",
        }}
      />
      <style>{`
        .rc-track {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }
        @media (max-width: 767px) {
          .rc-track {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 14px;
            padding-bottom: 8px;
            margin: 0 -16px;
            padding-left: 16px;
            padding-right: 16px;
            scrollbar-width: none;
          }
          .rc-track::-webkit-scrollbar { display: none; }
          .rc-card { flex: 0 0 82%; scroll-snap-align: center; }
        }
      `}</style>
      <div style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.4rem)", fontWeight: 800, color: "#111", marginBottom: "12px" }}>
          Multiple Root Causes of{" "}
          <TitleAccent>Hair Loss</TitleAccent>
        </h2>
        <p style={{ color: "#666", maxWidth: "560px", margin: "0 auto 36px", lineHeight: 1.7 }}>
          Hair loss rarely has a single cause. Finding yours is the first step to treating it.
        </p>

        <div className="rc-track">
          {causes.map((cause) => (
            <div
              key={cause.src}
              className="rc-card"
              style={{
                borderRadius: "18px",
                overflow: "hidden",
                border: "1px solid #e8e8e8",
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                background: "#fff",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cause.src}
                alt={cause.alt}
                loading="lazy"
                width={500}
                height={600}
                style={{ display: "block", width: "100%", height: "auto" }}
              />
            </div>
          ))}
        </div>

        <a
          href="#book"
          style={{
            display: "inline-block",
            marginTop: "36px",
            background: "#ffcb00",
            color: "#080b12",
            borderRadius: "10px",
            padding: "14px 40px",
            fontSize: "1rem",
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Book Your Consultation Now
        </a>
      </div>
    </section>
  )
}

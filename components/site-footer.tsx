import Link from "next/link"
import { TitleAccent } from "@/components/title-accent"

export const POLICY_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/cancellation-refund-policy", label: "Cancellation & Refund Policy" },
  { href: "/shipping-delivery-policy", label: "Shipping & Delivery Policy" },
]

const clinics = [
  {
    name: "Thane West",
    address: "204 JVM Corner Stone, Hari Niwas Circle, Lal Bahadur Shastri Marg, Naupada, Thane West, Thane, Maharashtra 400602",
    phone: "+91 95031 33603",
    hours: "9:30 AM – 9:00 PM (Closed Wed)",
  },
  {
    name: "Pune (Shivajinagar)",
    address: "Sant Tukaram Paduka Chowk, Ferguson College Rd, opp. Dindayal Hospital, Sud Nagar, Shivajinagar, Pune, Maharashtra 411005",
    phone: "+91 95031 33524",
    hours: "9:30 AM – 9:00 PM (Closed Wed)",
  },
  {
    name: "Pimpri Chinchwad (Pimple Saudagar)",
    address: "Shivar Chowk, Rainbow Plaza, 201, Pimple Saudagar, Pune, Maharashtra 411017",
    phone: "+91 95031 33529",
    hours: "9:30 AM – 9:00 PM (Closed Wed)",
  },
  {
    name: "Chhatrapati Sambhaji Nagar",
    address: "1st floor, Varad Ambe Vir Savarkar Chowk, Samarthnagar Rd, Savarkar Chowk, Samarth Nagar, Chhatrapati Sambhajinagar, Maharashtra 431001",
    phone: "+91 95031 33378",
    hours: "9:30 AM – 9:00 PM (Closed Wed)",
  },
]

export function SiteFooter() {
  return (
    <footer
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#fffaf0",
        borderTop: "1px solid rgba(0,0,0,0.08)",
        color: "#111",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: "radial-gradient(circle at 6% 32%, transparent 0, transparent 170px, rgba(255,203,0,0.09) 171px, rgba(255,203,0,0.09) 280px, transparent 281px), radial-gradient(circle at 96% 76%, transparent 0, transparent 220px, rgba(255,203,0,0.08) 221px, rgba(255,203,0,0.08) 340px, transparent 341px)",
        }}
      />
      <style>{`
        .ft-clinics { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        @media (max-width: 700px) { .ft-clinics { grid-template-columns: 1fr; } }
      `}</style>

      {/* ── Visit Us ── */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: "1150px", margin: "0 auto", padding: "48px 24px 40px" }}>
        <h2
          style={{
            fontSize: "clamp(1.7rem, 4vw, 2.4rem)",
            fontWeight: 800,
            color: "#111",
            marginBottom: "28px",
          }}
        >
          Visit <TitleAccent>Us</TitleAccent>
        </h2>

        <div className="ft-clinics">
          {clinics.map((c) => (
            <div
              key={c.name}
              style={{
                borderRadius: "14px",
                border: "1px solid rgba(0,0,0,0.1)",
                background: "rgba(255,255,255,0.88)",
                padding: "24px 22px",
              }}
            >
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#111", marginBottom: "10px" }}>
                {c.name}
              </h3>
              <p style={{ fontSize: "0.88rem", lineHeight: 1.7, color: "rgba(0,0,0,0.6)", marginBottom: "14px" }}>
                {c.address}
              </p>
              <p style={{ fontSize: "0.88rem", color: "#111", marginBottom: "6px" }}>
                <span style={{ marginRight: "6px" }}>📞</span>
                <a href={`tel:${c.phone.replace(/\s/g, "")}`} style={{ color: "#111", textDecoration: "none" }}>
                  {c.phone}
                </a>
              </p>
              <p style={{ fontSize: "0.85rem", color: "rgba(0,0,0,0.6)", margin: 0 }}>
                <span style={{ marginRight: "6px" }}>🕐</span>
                {c.hours}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Divider ── */}
      <div style={{ position: "relative", zIndex: 1, height: "1px", background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)" }} />

      {/* ── Bottom bar ── */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto", textAlign: "center", padding: "28px 24px" }}>
        <nav
          aria-label="Legal"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "10px 28px",
            marginBottom: "20px",
          }}
        >
          {POLICY_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#111]"
              style={{ fontSize: "0.88rem", color: "rgba(0,0,0,0.6)", textDecoration: "none" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p style={{ fontSize: "0.82rem", lineHeight: 1.7, margin: "0 0 6px" }}>
          <a href="mailto:info@hairdoc.in" style={{ color: "#111" }}>info@hairdoc.in</a>
          {"  ·  "}
          <a href="tel:+918431117777" style={{ color: "#111" }}>+91 84311 17777</a>
        </p>
        <p style={{ fontSize: "0.78rem", lineHeight: 1.7, margin: 0, color: "rgba(0,0,0,0.5)" }}>
          © {new Date().getFullYear()} DR SATESSHS HAIR CLINIC &amp; RESEARCH CENTER PRIVATE LIMITED. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

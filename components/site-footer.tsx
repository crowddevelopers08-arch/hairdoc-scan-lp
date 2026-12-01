import Link from "next/link"

export const POLICY_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/cancellation-refund-policy", label: "Cancellation & Refund Policy" },
  { href: "/shipping-delivery-policy", label: "Shipping & Delivery Policy" },
]

export function SiteFooter() {
  return (
    <footer
      style={{
        background: "#06080e",
        borderTop: "1px solid rgba(245,194,0,0.18)",
        color: "#8a8a8a",
        padding: "36px 24px 28px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "center" }}>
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
              className="transition-colors hover:text-[#F5C200]"
              style={{ fontSize: "0.88rem", color: "#bdb8ae", textDecoration: "none" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p style={{ fontSize: "0.82rem", lineHeight: 1.7, margin: "0 0 6px" }}>
          <a href="mailto:info@hairdoc.in" style={{ color: "#bdb8ae" }}>info@hairdoc.in</a>
          {"  ·  "}
          <a href="tel:+918431117777" style={{ color: "#bdb8ae" }}>+91 84311 17777</a>
        </p>
        <p style={{ fontSize: "0.78rem", lineHeight: 1.7, margin: 0 }}>
          © {new Date().getFullYear()} DR SATESSHS HAIR CLINIC &amp; RESEARCH CENTER PRIVATE LIMITED. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

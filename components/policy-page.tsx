import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import type { Policy, PolicyBlock } from "@/lib/policies"

function Block({ block }: { block: PolicyBlock }) {
  if (typeof block === "string") {
    return <p style={{ margin: "0 0 14px", lineHeight: 1.8, color: "#bdb8ae" }}>{block}</p>
  }
  return (
    <ul style={{ margin: "0 0 14px", paddingLeft: "20px", listStyle: "disc", color: "#bdb8ae" }}>
      {block.list.map((item, i) => (
        <li key={i} style={{ lineHeight: 1.8, marginBottom: "6px" }}>
          {item.label && <strong style={{ color: "#f2f0eb" }}>{item.label}: </strong>}
          {item.text}
        </li>
      ))}
    </ul>
  )
}

export function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#080b12", color: "#f2f0eb" }}>
      <header style={{ borderBottom: "1px solid rgba(245,194,0,0.18)", padding: "16px 24px" }}>
        <div style={{ maxWidth: "820px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" aria-label="HairDoc home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Hair-Doc-logo.png" alt="HairDoc" style={{ height: "40px", width: "auto" }} />
          </Link>
          <Link href="/" className="hover:underline" style={{ fontSize: "0.88rem", color: "#F5C200", textDecoration: "none" }}>
            ← Back to home
          </Link>
        </div>
      </header>

      <main style={{ flex: 1, padding: "48px 24px 64px" }}>
        <article style={{ maxWidth: "820px", margin: "0 auto" }}>
          <h1 style={{ fontSize: "clamp(1.9rem, 5vw, 2.6rem)", fontWeight: 800, margin: "0 0 8px" }}>{policy.title}</h1>
          <p style={{ fontSize: "0.85rem", color: "#F5C200", margin: "0 0 32px" }}>Last updated: {policy.lastUpdated}</p>

          {policy.intro.map((b, i) => (
            <Block key={i} block={b} />
          ))}

          {policy.sections.map((section) => (
            <section key={section.heading} style={{ marginTop: "32px" }}>
              <h2 style={{ fontSize: "1.2rem", fontWeight: 700, margin: "0 0 12px", color: "#f2f0eb" }}>{section.heading}</h2>
              {section.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </section>
          ))}
        </article>
      </main>

      <SiteFooter />
    </div>
  )
}

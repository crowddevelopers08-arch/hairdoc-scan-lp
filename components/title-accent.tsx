import type { ReactNode } from "react"

export function TitleAccent({ children }: { children: ReactNode }) {
  return (
    <span className="title-accent" style={{ color: "#ffcb00", position: "relative", display: "inline-block", paddingBottom: "7px" }}>
      {children}
      <svg
        aria-hidden="true"
        style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: "7px" }}
        viewBox="0 0 200 7"
        fill="none"
        preserveAspectRatio="none"
      >
        <path className="title-accent-underline" d="M1 4.5C30 1.2 56 6 83 3.8C111 1.5 143 5.8 199 2.8" stroke="#ffcb00" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </span>
  )
}

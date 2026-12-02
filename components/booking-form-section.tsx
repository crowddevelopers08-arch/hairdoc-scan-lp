"use client"

import { useState } from "react"
import { Loader2 } from "lucide-react"

import { BOOKING_FORM_NAME, CLINIC_LOCATIONS as LOCATIONS, HAIR_CONCERNS } from "@/lib/booking-options"

type Fields = { name: string; mobile: string; concern: string; location: string; date: string }
const EMPTY: Fields = { name: "", mobile: "", concern: HAIR_CONCERNS[0], location: LOCATIONS[0], date: "" }

const inputStyle: React.CSSProperties = {
  width: "100%",
  height: "48px",
  borderRadius: "10px",
  border: "1px solid rgba(245,194,0,0.22)",
  background: "rgba(8,11,18,0.7)",
  color: "#f2f0eb",
  padding: "0 14px",
  fontSize: "0.95rem",
  outline: "none",
  colorScheme: "dark",
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.85rem",
  fontWeight: 600,
  color: "#f2f0eb",
  marginBottom: "8px",
}

export function BookingFormSection() {
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")

  const today = new Date().toISOString().split("T")[0]

  const update = (key: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: "" }))
    setSubmitError("")
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const next: Partial<Record<keyof Fields, string>> = {}
    if (!fields.name.trim()) next.name = "Full name is required"
    if (!/^\d{10}$/.test(fields.mobile)) next.mobile = "Enter a valid 10-digit mobile number"
    if (!fields.concern) next.concern = "Please select a hair concern"
    if (!fields.location) next.location = "Please select a location"
    if (Object.keys(next).length) {
      setErrors(next)
      return
    }

    setSubmitting(true)
    setSubmitError("")
    try {
      const res = await fetch("/api/save-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          phone: fields.mobile,
          problem: fields.concern,
          location: fields.location,
          imageData: "",
          pageUrl: window.location.href,
          formName: BOOKING_FORM_NAME,
          consultationDate: fields.date,
        }),
      })
      if (!res.ok) {
        const payload = await res.json().catch(() => null)
        throw new Error(payload?.error || "Something went wrong. Please try again.")
      }
      window.location.assign("/thank-you")
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
      setSubmitting(false)
    }
  }

  return (
    <section id="book" className="info-section" style={{ scrollMarginTop: "16px" }}>
      <style>{`
        .bk-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 20px; }
        .bk-full { grid-column: 1 / -1; }
        .bk-form input:focus, .bk-form select:focus { border-color: #F5C200 !important; box-shadow: 0 0 0 3px rgba(245,194,0,0.15); }
        .bk-form select option { background: #0e1118; color: #f2f0eb; }
        @media (max-width: 640px) { .bk-grid { grid-template-columns: 1fr; } }
      `}</style>
      <div
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          borderRadius: "24px",
          padding: "clamp(28px, 5vw, 44px) clamp(20px, 5vw, 40px)",
          background: "linear-gradient(145deg, #0e1118, #0a0d15)",
          border: "1px solid rgba(245,194,0,0.25)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, transparent, #F5C200, transparent)" }} />

        <h2 style={{ textAlign: "center", fontSize: "clamp(1.5rem, 3.6vw, 2.1rem)", fontWeight: 800, color: "#f2f0eb", margin: "0 0 28px", lineHeight: 1.25 }}>
          Get a <span style={{ color: "#F5C200" }}>1:1 personalised</span> hair consultation in your city
        </h2>

        <form className="bk-form" onSubmit={handleSubmit} noValidate>
          <div className="bk-grid">
            <div>
              <label htmlFor="bk-name" style={labelStyle}>Full Name</label>
              <input
                id="bk-name"
                type="text"
                autoComplete="name"
                maxLength={400}
                placeholder="Enter your full name"
                value={fields.name}
                onChange={(e) => update("name", e.target.value)}
                style={inputStyle}
              />
              {errors.name && <p style={{ color: "#f87171", fontSize: "0.8rem", marginTop: "6px" }}>{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="bk-mobile" style={labelStyle}>Mobile Number</label>
              <input
                id="bk-mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={fields.mobile}
                onChange={(e) => update("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))}
                style={inputStyle}
              />
              {errors.mobile && <p style={{ color: "#f87171", fontSize: "0.8rem", marginTop: "6px" }}>{errors.mobile}</p>}
            </div>

            <div>
              <label htmlFor="bk-concern" style={labelStyle}>Hair Concern</label>
              <select id="bk-concern" value={fields.concern} onChange={(e) => update("concern", e.target.value)} style={inputStyle}>
                {HAIR_CONCERNS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.concern && <p style={{ color: "#f87171", fontSize: "0.8rem", marginTop: "6px" }}>{errors.concern}</p>}
            </div>

            <div>
              <label htmlFor="bk-location" style={labelStyle}>Location</label>
              <select id="bk-location" value={fields.location} onChange={(e) => update("location", e.target.value)} style={inputStyle}>
                {LOCATIONS.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
              {errors.location && <p style={{ color: "#f87171", fontSize: "0.8rem", marginTop: "6px" }}>{errors.location}</p>}
            </div>

            <div className="bk-full">
              <label htmlFor="bk-date" style={labelStyle}>Preferred Visit Date (optional)</label>
              <input
                id="bk-date"
                type="date"
                min={today}
                value={fields.date}
                onChange={(e) => update("date", e.target.value)}
                style={inputStyle}
              />
            </div>

            <p className="bk-full" style={{ margin: 0, fontSize: "0.88rem", color: "#bdb8ae" }}>
              📞 Our team will contact you within 24 hours.
            </p>

            {submitError && (
              <p className="bk-full" role="alert" style={{ margin: 0, fontSize: "0.88rem", color: "#f87171" }}>
                {submitError}
              </p>
            )}

            <button
              type="submit"
              className="bk-full"
              disabled={submitting}
              style={{
                height: "52px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                background: "#F5C200",
                color: "#080b12",
                border: "none",
                borderRadius: "10px",
                fontSize: "1.02rem",
                fontWeight: 700,
                cursor: submitting ? "wait" : "pointer",
                opacity: submitting ? 0.75 : 1,
                boxShadow: "0 0 24px rgba(245,194,0,0.3)",
              }}
            >
              {submitting && <Loader2 size={18} className="animate-spin" />}
              {submitting ? "Submitting…" : "Book Hair Consultation"}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

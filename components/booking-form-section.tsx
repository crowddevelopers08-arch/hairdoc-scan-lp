"use client"

import { useState } from "react"
import { ChevronDown, Loader2, MoveRight } from "lucide-react"
import Script from "next/script"

import { BOOKING_FORM_NAME, CLINIC_LOCATIONS, HAIR_CONCERNS, ONLINE_CONSULTATION } from "@/lib/booking-options"
import { TitleAccent } from "@/components/title-accent"

declare global {
  interface Window {
    Razorpay: any
  }
}

type Fields = { name: string; mobile: string; concern: string; location: string; date: string }
const EMPTY: Fields = { name: "", mobile: "", concern: HAIR_CONCERNS[0], location: ONLINE_CONSULTATION, date: "" }

const AMOUNT = 299
const MRP = 500

const inputStyle: React.CSSProperties = {
  width: "100%",
  height: "48px",
  borderRadius: "10px",
  border: "1px solid #ddd",
  background: "#f9f9f9",
  color: "#111",
  padding: "0 14px",
  fontSize: "0.95rem",
  outline: "none",
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.85rem",
  fontWeight: 600,
  color: "#111",
  marginBottom: "8px",
}

export function BookingFormSection() {
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const [locationMenuOpen, setLocationMenuOpen] = useState(false)

  const today = new Date().toISOString().split("T")[0]
  const locationLabel = fields.location === ONLINE_CONSULTATION ? ONLINE_CONSULTATION : `Visit ${fields.location}`

  const update = (key: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: "" }))
    setSubmitError("")
  }

  const saveLead = async (paymentId: string, orderId: string, paidAmount: string) => {
    try {
      await fetch("/api/save-scan", {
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
          paymentId,
          orderId,
          paymentAmount: paidAmount,
        }),
      })
    } catch {
      // lead save is best-effort — payment already succeeded
    }
  }

  const openRazorpay = async () => {
    setSubmitting(true)
    setSubmitError("")

    try {
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name.trim(),
          phone: fields.mobile,
          concern: fields.concern,
          location: fields.location,
          pageUrl: window.location.href,
        }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error || "Failed to create order")
      }

      const { orderId, keyId, prefill } = await res.json()

      const options = {
        key: keyId,
        amount: AMOUNT * 100,
        currency: "INR",
        name: "HairDoc",
        description: "Hair Consultation Booking",
        order_id: orderId,
        prefill,
        theme: { color: "#FFCD2A" },
        handler: async (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          try {
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            })

            const verifyData = await verifyRes.json().catch(() => null)

            if (!verifyRes.ok) {
              throw new Error(verifyData?.error || "Payment verification failed")
            }

            const paidAmount = verifyData?.amountPaid || String(AMOUNT)
            await saveLead(response.razorpay_payment_id, response.razorpay_order_id, paidAmount)
            setFields(EMPTY)
            setErrors({})
            setSubmitError("")
            setSubmitting(false)
            window.location.assign("/thank-you")
          } catch (err) {
            setSubmitError(err instanceof Error ? err.message : "Payment verification failed. Please contact support.")
            setSubmitting(false)
          }
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false)
          },
        },
      }

      const rzp = new window.Razorpay(options)
      rzp.on("payment.failed", () => {
        setSubmitError("Payment failed. Please try again.")
        setSubmitting(false)
      })
      rzp.open()
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
      setSubmitting(false)
    }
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

    openRazorpay()
  }

  return (
    <section id="book" className="info-section" style={{ scrollMarginTop: "16px", background: "#ffffff" }}>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <style>{`
        .bk-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 20px; }
        .bk-full { grid-column: 1 / -1; }
        .bk-form input:focus, .bk-form select:focus { border-color: #ffcb00 !important; box-shadow: 0 0 0 3px rgba(245,194,0,0.15); }
        .bk-form select option { background: #fff; color: #1a1a2e; }
        @media (max-width: 640px) { .bk-grid { grid-template-columns: 1fr; } }
      `}</style>
      <div
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          borderRadius: "24px",
          padding: "clamp(28px, 5vw, 44px) clamp(20px, 5vw, 40px)",
          background: "#ffffff",
          border: "1px solid #e8e8e8",
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, transparent, #ffcb00, transparent)" }} />

        <h2 style={{ textAlign: "center", fontSize: "clamp(1.5rem, 3.6vw, 2.1rem)", fontWeight: 800, color: "#111", margin: "0 0 8px", lineHeight: 1.25 }}>
          Get a <TitleAccent>1:1 personalised</TitleAccent> hair consultation in your city
        </h2>

        {/* Price display */}
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <span style={{ fontSize: "0.95rem", color: "#999", textDecoration: "line-through", marginRight: "10px" }}>
            ₹{MRP}
          </span>
          <span style={{ fontSize: "1.3rem", fontWeight: 800, color: "#111" }}>
            ₹{AMOUNT}
          </span>
          <span style={{
            marginLeft: "10px",
            fontSize: "0.75rem",
            fontWeight: 700,
            color: "#111",
            background: "#FFCD2A",
            padding: "3px 10px",
            borderRadius: "999px",
          }}>
            {Math.round(((MRP - AMOUNT) / MRP) * 100)}% OFF
          </span>
        </div>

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
              {errors.name && <p style={{ color: "#dc2626", fontSize: "0.8rem", marginTop: "6px" }}>{errors.name}</p>}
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
              {errors.mobile && <p style={{ color: "#dc2626", fontSize: "0.8rem", marginTop: "6px" }}>{errors.mobile}</p>}
            </div>

            <div>
              <label htmlFor="bk-concern" style={labelStyle}>Hair Concern</label>
              <select id="bk-concern" value={fields.concern} onChange={(e) => update("concern", e.target.value)} style={inputStyle}>
                {HAIR_CONCERNS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errors.concern && <p style={{ color: "#dc2626", fontSize: "0.8rem", marginTop: "6px" }}>{errors.concern}</p>}
            </div>

            <div>
              <label htmlFor="bk-location" style={labelStyle}>Location</label>
              <div style={{ position: "relative" }}>
                <button
                  id="bk-location"
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={locationMenuOpen}
                  onClick={() => setLocationMenuOpen((open) => !open)}
                  style={{ ...inputStyle, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", textAlign: "left" }}
                >
                  <span>{locationLabel}</span>
                  <ChevronDown size={18} aria-hidden="true" style={{ transition: "transform 150ms ease", transform: locationMenuOpen ? "rotate(180deg)" : "rotate(0deg)" }} />
                </button>
                {locationMenuOpen && (
                  <div role="listbox" aria-label="Location" style={{ position: "absolute", top: "calc(100% + 4px)", zIndex: 20, width: "100%", overflow: "hidden", border: "1px solid #ddd", borderRadius: "10px", background: "#fff", boxShadow: "0 10px 24px rgba(0, 0, 0, 0.12)" }}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={fields.location === ONLINE_CONSULTATION}
                      onClick={() => { update("location", ONLINE_CONSULTATION); setLocationMenuOpen(false) }}
                      style={{ width: "100%", padding: "8px 14px", border: 0, background: fields.location === ONLINE_CONSULTATION ? "#f3f4f6" : "#fff", color: "#111", fontSize: "0.95rem", fontWeight: 700, textAlign: "left", cursor: "pointer" }}
                    >
                      {ONLINE_CONSULTATION}
                    </button>
                    {CLINIC_LOCATIONS.map((location) => (
                      <button
                        key={location}
                        type="button"
                        role="option"
                        aria-selected={fields.location === location}
                        onClick={() => { update("location", location); setLocationMenuOpen(false) }}
                        style={{ width: "100%", display: "flex", alignItems: "center", gap: "8px", padding: "8px 14px", border: 0, borderTop: "1px solid #eee", background: fields.location === location ? "#f3f4f6" : "#fff", color: "#111", fontSize: "0.95rem", textAlign: "left", cursor: "pointer" }}
                      >
                        <MoveRight size={21} strokeWidth={2.25} aria-hidden="true" style={{ flexShrink: 0 }} />
                        Visit {location}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {errors.location && <p style={{ color: "#dc2626", fontSize: "0.8rem", marginTop: "6px" }}>{errors.location}</p>}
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

            <p className="bk-full" style={{ margin: 0, fontSize: "0.88rem", color: "#555" }}>
              📞 Our team will contact you within 24 hours.
            </p>

            {submitError && (
              <p className="bk-full" role="alert" style={{ margin: 0, fontSize: "0.88rem", color: "#dc2626" }}>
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
                background: "#ffcb00",
                color: "#080b12",
                border: "none",
                borderRadius: "10px",
                fontSize: "1.02rem",
                fontWeight: 700,
                cursor: submitting ? "wait" : "pointer",
                opacity: submitting ? 0.75 : 1,
              }}
            >
              {submitting && <Loader2 size={18} className="animate-spin" />}
              {submitting ? "Processing…" : `Pay ₹${AMOUNT} & Book Consultation`}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

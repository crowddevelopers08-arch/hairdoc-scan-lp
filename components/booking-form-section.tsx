"use client"

import { useState } from "react"
import { ChevronDown, Loader2, MoveRight } from "lucide-react"
import Script from "next/script"

import { BOOKING_FORM_NAME, CLINIC_LOCATIONS, ONLINE_CONSULTATION } from "@/lib/booking-options"
import { TitleAccent } from "@/components/title-accent"

declare global {
  interface Window {
    Razorpay: any
  }
}

type Fields = { name: string; mobile: string; location: string }
const EMPTY: Fields = { name: "", mobile: "", location: ONLINE_CONSULTATION }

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
          location: fields.location,
          imageData: "",
          pageUrl: window.location.href,
          formName: BOOKING_FORM_NAME,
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
        .bk-price-row { position: relative; }
        .bk-price-pair { display: flex; align-items: center; gap: 10px; padding: 7px 12px 7px 14px; border: 1px solid #f2d75f; border-radius: 12px; background: linear-gradient(135deg, #fffdf5, #fff7d9); box-shadow: 0 3px 10px rgba(231,190,18,.12); }
        .bk-original-price { position: relative; display: inline-block; text-decoration: none; animation: bk-original-price-cycle 5.5s ease-in-out infinite; }
        .bk-original-price::after { content: ""; position: absolute; left: -2px; right: -2px; top: 52%; height: 1.5px; border-radius: 999px; background: #aaa; transform: scaleX(0); transform-origin: left; animation: bk-strike-cycle 5.5s ease-in-out infinite; }
        .bk-price-arrow { display: inline-flex; color: #b88d00; font-size: 1.15rem; font-weight: 800; animation: bk-price-arrow-move 5.5s ease-in-out infinite; }
        .bk-offer-price { display: inline-block; transform-origin: left center; animation: bk-offer-price-cycle 5.5s cubic-bezier(.22, 1, .36, 1) infinite; }
        .bk-offer-badge { position: relative; overflow: hidden; animation: bk-badge-breathe 2.8s ease-in-out 1s infinite; }
        .bk-offer-badge::after { content: ""; position: absolute; inset: 0; width: 45%; background: linear-gradient(100deg, transparent, rgba(255,255,255,.65), transparent); transform: translateX(-160%) skewX(-20deg); animation: bk-badge-shine 3.6s ease-in-out 1.4s infinite; }
        @keyframes bk-original-price-cycle { 0%, 9% { opacity: 0; transform: translateX(7px); } 18%, 100% { opacity: 1; transform: translateX(0); } }
        @keyframes bk-strike-cycle { 0%, 15% { transform: scaleX(0); } 25%, 100% { transform: scaleX(1); } }
        @keyframes bk-offer-price-cycle { 0%, 22% { opacity: 0; transform: translateX(-9px) scale(.9); } 34%, 100% { opacity: 1; transform: translateX(0) scale(1); } }
        @keyframes bk-price-arrow-move { 0%, 16% { opacity: 0; transform: translateX(-5px); } 26%, 100% { opacity: 1; transform: translateX(0); } }
        @keyframes bk-badge-breathe { 0%, 100% { transform: scale(1); box-shadow: 0 2px 8px rgba(255,203,0,.3); } 50% { transform: scale(1.045); box-shadow: 0 5px 16px rgba(255,203,0,.48); } }
        @keyframes bk-badge-shine { 0%, 55% { transform: translateX(-160%) skewX(-20deg); } 78%, 100% { transform: translateX(310%) skewX(-20deg); } }
        @media (prefers-reduced-motion: reduce) { .bk-original-price, .bk-original-price::after, .bk-price-arrow, .bk-offer-price, .bk-offer-badge, .bk-offer-badge::after { animation: none; } }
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
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", borderRadius: "24px 24px 0 0", overflow: "hidden", background: "linear-gradient(90deg, transparent, #ffcb00, transparent)" }} />

        <h2 style={{ textAlign: "center", fontSize: "clamp(1.5rem, 3.6vw, 2.1rem)", fontWeight: 800, color: "#111", margin: "0 0 8px", lineHeight: 1.25 }}>
          Get a <TitleAccent>1:1 Online Personalised</TitleAccent> hair consultation
        </h2>

        {/* Price display */}
        <div className="bk-price-row" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", marginBottom: "28px", padding: "14px 0" }}>
          <div className="bk-price-pair">
            <span className="bk-original-price" style={{ fontSize: "1.1rem", color: "#aaa", fontWeight: 500 }}>₹{MRP}</span>
            <span className="bk-price-arrow" aria-hidden="true">→</span>
            <span className="bk-offer-price" style={{ fontSize: "2rem", fontWeight: 900, color: "#111", letterSpacing: "-0.02em" }}>₹{AMOUNT}</span>
          </div>
          <span className="bk-offer-badge" style={{
            fontSize: "0.78rem",
            fontWeight: 800,
            color: "#111",
            background: "linear-gradient(135deg, #FFCD2A, #ffcb00)",
            padding: "5px 14px",
            borderRadius: "999px",
            boxShadow: "0 2px 8px rgba(255,203,0,0.3)",
            letterSpacing: "0.02em",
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

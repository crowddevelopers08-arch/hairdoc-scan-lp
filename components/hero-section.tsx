"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { FormData } from "./form-modal"
import { CLINIC_LOCATIONS, HAIR_CONCERNS } from "@/lib/booking-options"

interface HeroSectionProps {
  onStartScan: (data: FormData) => void
}

const stats = [
  { value: "93%", label: "Result Rate" },
  { value: "95%", label: "Satisfaction" },
  { value: "35+", label: "Years" },
]

export function HeroSection({ onStartScan }: HeroSectionProps) {
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [concern, setConcern] = useState(HAIR_CONCERNS[0])
  const [location, setLocation] = useState(CLINIC_LOCATIONS[0])
  const [visitDate, setVisitDate] = useState("")
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})

  const today = new Date().toISOString().split("T")[0]

  const validate = () => {
    const newErrors: { name?: string; phone?: string } = {}
    if (!name.trim()) newErrors.name = "Full name is required"
    if (!/^\d{10}$/.test(phone)) newErrors.phone = "Enter a valid 10-digit mobile number"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!validate()) return
    onStartScan({ name: name.trim(), phone, problem: concern, location, visitDate })
    setShowForm(false)
    setName("")
    setPhone("")
    setConcern(HAIR_CONCERNS[0])
    setLocation(CLINIC_LOCATIONS[0])
    setVisitDate("")
    setErrors({})
  }

  const fieldClass =
    "h-10 w-full rounded-md border border-border/50 bg-background/50 px-3 text-sm text-foreground outline-none [color-scheme:dark] focus:border-primary focus:ring-2 focus:ring-primary/40"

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
        background: "#080b12",
        padding: "20px 20px",
      }}
    >

      {/* ── BACKGROUND ── */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>

        {/* Gradient mesh — two soft amber orbs from opposing corners */}
        <div style={{
          position: "absolute", inset: 0,
          background: `
            radial-gradient(ellipse 80% 60% at -5% -10%, rgba(245,194,0,0.14) 0%, transparent 55%),
            radial-gradient(ellipse 60% 45% at 108% 108%, rgba(245,194,0,0.09) 0%, transparent 50%)
          `,
        }} />

        {/* Large grid — 72 px cells, very faint */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `
            linear-gradient(rgba(245,194,0,0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,194,0,0.045) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }} />

        {/* Center dark vignette — lifts the text off the grid */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 70% 60% at 50% 48%, transparent 10%, rgba(8,11,18,0.65) 100%)",
        }} />

        {/* Top accent line — fades in from center */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "2px",
          background: "linear-gradient(90deg, transparent 0%, #F5C200 25%, #F5C200 75%, transparent 100%)",
        }} />

        {/* Bottom fade into next section */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "140px",
          background: "linear-gradient(to top, #080b12 0%, transparent 100%)",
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
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, transparent, rgba(245,194,0,0.4))" }} />
          <div style={{ width: "7px", height: "7px", background: "#F5C200", transform: "rotate(45deg)", flexShrink: 0 }} />
          <div style={{ flex: 1, height: "1px", background: "linear-gradient(to left, transparent, rgba(245,194,0,0.4))" }} />
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: "clamp(2.2rem, 5.8vw, 3.8rem)",
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
          color: "#f2f0eb",
          marginBottom: "20px",
        }}>
          Uncover the true root cause
          <br />
          of your{" "}
          <span style={{
            background: "linear-gradient(95deg, #F5C200 20%, #FFE566 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            hair loss.
          </span>
        </h1>

        {/* Subheadline */}
        <p style={{
          fontSize: "clamp(0.95rem, 2.2vw, 1.1rem)",
          lineHeight: 1.85,
          color: "rgba(242,240,235,0.52)",
          maxWidth: "560px",
          marginBottom: "40px",
        }}>
          Trust a system refined over 35+ years of dedicated service to track your
          hair loss to its exact origin — achieving a{" "}
          <span style={{ color: "rgba(242,240,235,0.8)", fontWeight: 500 }}>93% verified result rate</span>{" "}
          and a{" "}
          <span style={{ color: "rgba(242,240,235,0.8)", fontWeight: 500 }}>95% client satisfaction score</span>{" "}
          across our specialized clinics.
        </p>

        {/* CTA */}
        <button
          onClick={() => setShowForm(true)}
          style={{
            background: "#F5C200",
            color: "#080b12",
            border: "none",
            borderRadius: "10px",
            padding: "16px 52px",
            fontSize: "1.05rem",
            fontWeight: 700,
            cursor: "pointer",
            letterSpacing: "0.01em",
            transition: "opacity 0.15s",
            marginBottom: "48px",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.82" }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1" }}
        >
          Get a 1:1 personalised hair consultation
        </button>

        {/* Stats panel */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          width: "100%",
          maxWidth: "400px",
          border: "1px solid rgba(245,194,0,0.18)",
          borderRadius: "14px",
          overflow: "hidden",
          background: "rgba(245,194,0,0.03)",
        }}>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                padding: "20px 8px",
                textAlign: "center",
                borderRight: i < 2 ? "1px solid rgba(245,194,0,0.18)" : "none",
              }}
            >
              <div style={{
                fontSize: "clamp(1.5rem, 4vw, 1.9rem)",
                fontWeight: 800,
                color: "#F5C200",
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
                color: "rgba(242,240,235,0.38)",
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── FORM DIALOG ── */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-h-[92vh] overflow-y-auto border-primary/20 bg-card/95 backdrop-blur-xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl font-bold text-foreground">
              Start Your Hair Analysis
            </DialogTitle>
            <DialogDescription className="text-center text-sm text-muted-foreground">
              Enter your details to continue to camera scan
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} noValidate className="mt-2 flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="hero-name" className="text-foreground">Full Name</Label>
              <Input
                id="hero-name"
                autoComplete="name"
                maxLength={400}
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-border/50 bg-background/50 focus:border-primary focus:ring-primary"
              />
              {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="hero-phone" className="text-foreground">Mobile Number</Label>
              <Input
                id="hero-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                className="border-border/50 bg-background/50 focus:border-primary focus:ring-primary"
              />
              {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="hero-concern" className="text-foreground">Hair Concern</Label>
              <select id="hero-concern" value={concern} onChange={(e) => setConcern(e.target.value)} className={fieldClass}>
                {HAIR_CONCERNS.map((c) => (
                  <option key={c} value={c} className="bg-card">{c}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="hero-location" className="text-foreground">Location</Label>
              <select id="hero-location" value={location} onChange={(e) => setLocation(e.target.value)} className={fieldClass}>
                {CLINIC_LOCATIONS.map((l) => (
                  <option key={l} value={l} className="bg-card">{l}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="hero-date" className="text-foreground">Preferred Visit Date (optional)</Label>
              <input
                id="hero-date"
                type="date"
                min={today}
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className={fieldClass}
              />
            </div>
            <Button
              type="submit"
              className="mt-2 w-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Continue
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}

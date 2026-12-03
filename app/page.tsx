"use client"

import { HeroSection } from "@/components/hero-section"
import { InfoSection } from "@/components/info-section"
import { SiteFooter } from "@/components/site-footer"
import { ReviewsSection } from "@/components/reviews-section"
import { BookingFormSection } from "@/components/booking-form-section"
import { HolisticPlanSection } from "@/components/holistic-plan-section"

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: "#FFFBF2" }}>
      <HeroSection />
      <InfoSection />
      <ReviewsSection />
      <BookingFormSection />
      <HolisticPlanSection />
      <SiteFooter />
    </main>
  )
}

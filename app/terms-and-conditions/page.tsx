import type { Metadata } from "next"
import { PolicyPage } from "@/components/policy-page"
import { termsAndConditions } from "@/lib/policies"

export const metadata: Metadata = {
  title: `${termsAndConditions.title} | HairDoc`,
  description: termsAndConditions.description,
}

export default function Page() {
  return <PolicyPage policy={termsAndConditions} />
}

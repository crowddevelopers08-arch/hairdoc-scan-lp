import type { Metadata } from "next"
import { PolicyPage } from "@/components/policy-page"
import { privacyPolicy } from "@/lib/policies"

export const metadata: Metadata = {
  title: `${privacyPolicy.title} | HairDoc`,
  description: privacyPolicy.description,
}

export default function Page() {
  return <PolicyPage policy={privacyPolicy} />
}

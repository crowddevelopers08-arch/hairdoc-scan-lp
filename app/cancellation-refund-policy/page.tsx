import type { Metadata } from "next"
import { PolicyPage } from "@/components/policy-page"
import { cancellationRefundPolicy } from "@/lib/policies"

export const metadata: Metadata = {
  title: `${cancellationRefundPolicy.title} | HairDoc`,
  description: cancellationRefundPolicy.description,
}

export default function Page() {
  return <PolicyPage policy={cancellationRefundPolicy} />
}

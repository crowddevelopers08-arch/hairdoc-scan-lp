import type { Metadata } from "next"
import { PolicyPage } from "@/components/policy-page"
import { shippingDeliveryPolicy } from "@/lib/policies"

export const metadata: Metadata = {
  title: `${shippingDeliveryPolicy.title} | HairDoc`,
  description: shippingDeliveryPolicy.description,
}

export default function Page() {
  return <PolicyPage policy={shippingDeliveryPolicy} />
}

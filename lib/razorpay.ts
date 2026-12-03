import { createHmac, timingSafeEqual } from "crypto";

export const HAIRDOC_LP_FORM = "hairdoc-consultation";

export interface RazorpayPayment {
  id: string;
  order_id: string;
  amount: number;
  currency: string;
  status: string;
  method?: string;
  email?: string;
  contact?: string;
  notes?: Record<string, string>;
}

export function razorpayKeys() {
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  return keyId && keySecret ? { keyId, keySecret } : null;
}

export function bookingFeeRupees() {
  const fee = Number(process.env.RAZORPAY_SESSION_AMOUNT);
  return Number.isFinite(fee) && fee > 0 ? fee : null;
}

export function basicAuth(keyId: string, keySecret: string) {
  return `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`;
}

export function paiseToRupees(paise: number) {
  return (paise / 100).toFixed(2);
}

export function hmacMatches(payload: string, signature: string, secret: string) {
  const expected = createHmac("sha256", secret).update(payload).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function fetchPayment(paymentId: string, keyId: string, keySecret: string): Promise<RazorpayPayment> {
  const res = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: basicAuth(keyId, keySecret) },
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.description || `Razorpay HTTP ${res.status}`);
  return data as RazorpayPayment;
}

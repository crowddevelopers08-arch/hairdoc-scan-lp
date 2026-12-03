export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { HAIRDOC_LP_FORM, RazorpayPayment, hmacMatches, paiseToRupees } from "@/lib/razorpay";
import { istTimestamp, postToTeleCRM, telecrmPhone } from "@/lib/telecrm";

/**
 * Razorpay calls this server-to-server once a payment settles.
 * The browser callback is lost if the visitor closes the tab mid-payment,
 * but this still fires, so every paid booking reaches TeleCRM.
 *
 * Configure in Razorpay Dashboard → Settings → Webhooks:
 *   URL     https://<your-domain>/api/razorpay/webhook
 *   Secret  RAZORPAY_WEBHOOK_SECRET (set in .env)
 *   Events  payment.captured, payment.failed
 */

function crmPayload(payment: RazorpayPayment, paid: boolean) {
  const notes = payment.notes ?? {};
  const amount = `${payment.currency} ${paiseToRupees(payment.amount)}`;
  const phone = (notes.phone || payment.contact || "").replace(/\D/g, "").slice(-10);
  const status = paid ? "Paid" : "Payment Failed";

  return {
    fields: { phone: telecrmPhone(phone), name: notes.name || "HairDoc customer" },
    actions: [
      { type: "SYSTEM_NOTE" as const, text: `Booking payment: ${status} – ${amount} (${istTimestamp()})` },
      { type: "SYSTEM_NOTE" as const, text: `Razorpay Payment ID: ${payment.id}` },
      { type: "SYSTEM_NOTE" as const, text: `Razorpay Order ID: ${payment.order_id}` },
      { type: "SYSTEM_NOTE" as const, text: `Method: ${payment.method || "Not specified"}` },
      { type: "SYSTEM_NOTE" as const, text: `Form: ${HAIRDOC_LP_FORM}` },
      { type: "SYSTEM_NOTE" as const, text: `Concern: ${notes.concern || "Not specified"}` },
      { type: "SYSTEM_NOTE" as const, text: `Location: ${notes.location || "Not specified"}` },
      { type: "SYSTEM_NOTE" as const, text: `URL: ${notes.source || "Not specified"}` },
    ],
  };
}

export async function POST(req: NextRequest) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) {
    console.error("[HairDoc Razorpay webhook] RAZORPAY_WEBHOOK_SECRET is not set");
    return NextResponse.json({ error: "Webhook not configured." }, { status: 500 });
  }

  const signature = req.headers.get("x-razorpay-signature");
  if (!signature) return NextResponse.json({ error: "Missing signature." }, { status: 400 });

  const rawBody = await req.text();
  if (!hmacMatches(rawBody, signature, secret)) {
    console.error("[HairDoc Razorpay webhook] Signature mismatch — request rejected");
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  let body: { event?: string; payload?: { payment?: { entity?: RazorpayPayment } } };
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const event = body.event || "";
  const payment = body.payload?.payment?.entity;

  if (event !== "payment.captured" && event !== "payment.failed") {
    return NextResponse.json({ received: true, ignored: event });
  }
  if (!payment?.id || payment.notes?.form !== HAIRDOC_LP_FORM) {
    return NextResponse.json({ received: true, ignored: "not a hairdoc-lp payment" });
  }

  const paid = event === "payment.captured";

  let crm: "ok" | "failed" = "ok";
  try {
    await postToTeleCRM(crmPayload(payment, paid));
  } catch (err) {
    crm = "failed";
    console.error("[HairDoc Razorpay webhook TeleCRM] Error:", err instanceof Error ? err.message : err);
  }

  return NextResponse.json({ received: true, event, paymentId: payment.id, crm });
}

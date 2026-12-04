export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { HAIRDOC_LP_FORM, basicAuth, bookingFeeRupees, razorpayKeys } from "@/lib/razorpay";
import { istTimestamp, postToTeleCRM, telecrmPhone } from "@/lib/telecrm";
import { BOOKING_LOCATIONS, HAIR_CONCERNS } from "@/lib/booking-options";

const NOT_CONFIGURED = "Online payment is not available right now. Please call us to book.";
const DEFAULT_SOURCE = "https://hairdocconsultation.in";
const HARDCODED_FEE = 299;

interface HairDocLead {
  name: string;
  phone: string;
  concern: string;
  location: string;
  source: string;
}

function pendingLeadPayload(lead: HairDocLead) {
  return {
    fields: { phone: telecrmPhone(lead.phone), name: lead.name },
    actions: [
      { type: "SYSTEM_NOTE" as const, text: `Form: ${HAIRDOC_LP_FORM}` },
      { type: "SYSTEM_NOTE" as const, text: `Booking payment: Pending (checkout opened ${istTimestamp()})` },
      { type: "SYSTEM_NOTE" as const, text: `Concern: ${lead.concern}` },
      { type: "SYSTEM_NOTE" as const, text: `Location: ${lead.location}` },
      { type: "SYSTEM_NOTE" as const, text: `URL: ${lead.source}` },
    ],
  };
}

export async function POST(req: NextRequest) {
  const keys = razorpayKeys();
  const fee = bookingFeeRupees() ?? HARDCODED_FEE;
  if (!keys) {
    console.error("[HairDoc Razorpay order] RAZORPAY keys not set");
    return NextResponse.json({ error: NOT_CONFIGURED }, { status: 500 });
  }

  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    // handled by validation below
  }
  const read = (key: string) => (typeof body[key] === "string" ? (body[key] as string).trim() : "");

  const lead: HairDocLead = {
    name: read("name").slice(0, 100),
    phone: read("phone").replace(/\D/g, ""),
    concern: read("concern"),
    location: read("location"),
    source: (read("pageUrl") || req.headers.get("referer") || DEFAULT_SOURCE).slice(0, 250),
  };

  if (!lead.name || !/^[6-9]\d{9}$/.test(lead.phone)) {
    return NextResponse.json({ error: "Please enter your name and a valid 10-digit mobile number." }, { status: 400 });
  }
  if (!HAIR_CONCERNS.includes(lead.concern) || !BOOKING_LOCATIONS.includes(lead.location)) {
    return NextResponse.json({ error: "Please select your concern and preferred location." }, { status: 400 });
  }

  const crmSync = postToTeleCRM(pendingLeadPayload(lead)).catch((err) => {
    console.error("[HairDoc Razorpay order TeleCRM] Error:", err instanceof Error ? err.message : err);
  });

  try {
    const res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: { Authorization: basicAuth(keys.keyId, keys.keySecret), "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: Math.round(fee * 100),
        currency: "INR",
        receipt: `hd_${Date.now()}_${lead.phone.slice(-4)}`,
        notes: {
          product: "HairDoc Consultation Booking",
          form: HAIRDOC_LP_FORM,
          name: lead.name,
          phone: lead.phone,
          concern: lead.concern,
          location: lead.location,
          source: lead.source,
        },
      }),
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });

    const order = await res.json();
    if (!res.ok) throw new Error(order?.error?.description || `Razorpay HTTP ${res.status}`);

    await crmSync;
    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: keys.keyId,
      prefill: { name: lead.name, contact: `+91${lead.phone}` },
    });
  } catch (err) {
    console.error("[HairDoc Razorpay order] Error:", err instanceof Error ? err.message : err);
    await crmSync;
    return NextResponse.json({ error: "Could not start the payment. Please try again." }, { status: 502 });
  }
}

import { NextRequest, NextResponse } from "next/server"
import { prisma, prismaDashboardTwo } from "@/lib/prisma"
import type { PrismaClient } from "@prisma/client"

export const runtime = "nodejs"

const HAS_DASHBOARD_TWO_DB = Boolean(
  process.env.DASHBOARD_TWO_POSTGRES_PRISMA_URL || process.env.DASHBOARD_TWO_DATABASE_URL,
)

const DEFAULT_FORM_NAME = "website leads"
const DUPLICATE_PHONE_ERROR = "This mobile number has already been used to submit a lead."

function getRequestOrigin(req: NextRequest) {
  const protocol = req.headers.get("x-forwarded-proto") ?? "https"
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host")
  return host ? `${protocol}://${host}` : ""
}

function normalizeUrl(pageUrl: unknown, req: NextRequest) {
  const submittedUrl = typeof pageUrl === "string" ? pageUrl.trim() : ""
  if (submittedUrl) return submittedUrl
  const referer = req.headers.get("referer")?.trim()
  if (referer) return referer
  return getRequestOrigin(req)
}

function getPhoneDuplicateKey(phone: string) {
  const digits = phone.replace(/\D/g, "")
  return digits.length > 10 ? digits.slice(-10) : digits
}

function extractEnterpriseId(apiUrl: string): string {
  return apiUrl.match(/\/enterprise\/([^/]+)\//)?.[1] ?? ""
}

async function findDuplicateScanByPhone(client: PrismaClient, phone: string, formName: string) {
  const key = getPhoneDuplicateKey(phone)
  if (!key) return null
  const scans = await client.scan.findMany({ select: { id: true, phone: true, formName: true } })
  return scans.find((s) => getPhoneDuplicateKey(s.phone) === key && s.formName === formName) ?? null
}

async function uploadImageToTelecrmLead(leadId: string, imageData: string, apiKey: string, enterpriseId: string) {
  try {
    const [header, base64] = imageData.split(",")
    const mimeType = header.match(/:(.*?);/)?.[1] ?? "image/jpeg"
    const ext = mimeType.split("/")[1] || "jpg"
    const buffer = Buffer.from(base64, "base64")
    const formData = new FormData()
    formData.append("file", new Blob([buffer], { type: mimeType }), `hair-scan.${ext}`)
    const res = await fetch(
      `https://next-api.telecrm.in/v2/enterprise/${enterpriseId}/lead/${leadId}/uploadfile`,
      { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "x-api-key": apiKey, "api-key": apiKey }, body: formData },
    )
    console.log(`[TeleCRM] Image upload for lead ${leadId}: HTTP ${res.status}`)
  } catch (err) {
    console.error(`[TeleCRM] Image upload error for lead ${leadId}:`, err)
  }
}

async function addNoteToTelecrmLead(leadId: string, name: string, phone: string, imageUrl: string, apiKey: string, enterpriseId: string) {
  try {
    const note = [`Hair Scan Lead`, `Name: ${name}`, `Phone: ${phone}`, imageUrl ? `Scan Image: ${imageUrl}` : ""]
      .filter(Boolean).join("\n")
    const res = await fetch(
      `https://next-api.telecrm.in/v2/enterprise/${enterpriseId}/addnote`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}`, "x-api-key": apiKey, "api-key": apiKey },
        body: JSON.stringify({ leadId, note, content: note }),
      },
    )
    console.log(`[TeleCRM] Add note for lead ${leadId}: HTTP ${res.status}`)
    if (!res.ok) {
      const body = await res.text().catch(() => "")
      console.error(`[TeleCRM] Note error body:`, body)
    }
  } catch (err) {
    console.error(`[TeleCRM] Note error for lead ${leadId}:`, err)
  }
}

async function syncTelecrmLead(name: string, phone: string, imageUrl: string, formName: string, scheduleSummary: string, location = "", concern = "", paymentId = "", orderId = "", paymentAmount = "") {
  const apiUrl = process.env.TELECRM_API_URL
  const apiKey = process.env.TELECRM_API_KEY

  if (!apiUrl || !apiKey) {
    console.error("[TeleCRM] Missing API URL or key")
    return { ok: false, status: "missing_config", leadIds: "", leadIdsArr: [] as string[], error: "TeleCRM not configured." }
  }

  const detailsNote = [`Details:`, `Name: ${name}`, `Phone: ${phone}`, `Form: ${formName}`, concern ? `Concern: ${concern}` : null, location ? `Location: ${location}` : null, scheduleSummary ? `Consultation: ${scheduleSummary}` : null, paymentId ? `Payment: Paid` : null, paymentId ? `Razorpay Payment ID: ${paymentId}` : null, orderId ? `Razorpay Order ID: ${orderId}` : null, paymentAmount ? `Amount: ₹${paymentAmount}` : null, imageUrl ? `Scan Image: ${imageUrl}` : null]
    .filter(Boolean).join(" | ")

  const actions = [
    { type: "SYSTEM_NOTE", text: detailsNote },
    { type: "SYSTEM_NOTE", text: `Form: ${formName}` },
    { type: "SYSTEM_NOTE", text: `Name: ${name}` },
    { type: "SYSTEM_NOTE", text: `Phone: ${phone}` },
    location ? { type: "SYSTEM_NOTE", text: `Location: ${location}` } : null,
    concern ? { type: "SYSTEM_NOTE", text: `Concern: ${concern}` } : null,
    scheduleSummary ? { type: "SYSTEM_NOTE", text: `Consultation: ${scheduleSummary}` } : null,
    paymentId ? { type: "SYSTEM_NOTE", text: `Booking Payment: Paid` } : null,
    paymentId ? { type: "SYSTEM_NOTE", text: `Razorpay Payment ID: ${paymentId}` } : null,
    orderId ? { type: "SYSTEM_NOTE", text: `Razorpay Order ID: ${orderId}` } : null,
    paymentAmount ? { type: "SYSTEM_NOTE", text: `Payment Amount: ₹${paymentAmount}` } : null,
    imageUrl ? { type: "SYSTEM_NOTE", text: `Scan Image: ${imageUrl}` } : null,
  ].filter(Boolean)

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "x-api-key": apiKey,
        "api-key": apiKey,
      },
      body: JSON.stringify({
        fields: { phone, name, form_name: formName, consultation_schedule: scheduleSummary, scan_image_url: imageUrl },
        actions,
      }),
    })

    const body = await response.json().catch(() => null)
    console.log("[TeleCRM] autoupdatelead response:", JSON.stringify(body))

    // TeleCRM may return status, result, or neither
    const rawStatus = body?.status || body?.result
    const status = rawStatus != null && rawStatus !== "" ? String(rawStatus) : response.ok ? "Submitted" : "Error"
    const rawError = body?.errorString
    const error = typeof rawError === "string" && rawError ? rawError : response.ok ? "" : `HTTP ${response.status}`
    const leadIdsArr: string[] = Array.isArray(body?.modifiedLeadIds)
      ? body.modifiedLeadIds.map(String)
      : typeof body?.modifiedLeadIds === "string" && body.modifiedLeadIds
        ? [body.modifiedLeadIds]
        : []

    console.log(`[TeleCRM] status="${status}" leadIds=${JSON.stringify(leadIdsArr)}`)

    return { ok: response.ok && status.toLowerCase() !== "error", status, leadIds: leadIdsArr.join(", "), leadIdsArr, error }
  } catch (err) {
    const msg = err instanceof Error ? err.message : "TeleCRM request failed."
    console.error("[TeleCRM] fetch error:", msg)
    return { ok: false, status: "failed", leadIds: "", leadIdsArr: [] as string[], error: msg }
  }
}

async function createScanRecord(client: PrismaClient, data: {
  name: string; phone: string; location: string; problem: string
  imageData: string; pageUrl: string; formName: string
}, preventDuplicate: boolean) {
  if (preventDuplicate) {
    const existing = await findDuplicateScanByPhone(client, data.phone, data.formName)
    if (existing) return { id: null, duplicate: true }
  }
  const scan = await client.scan.create({ data })
  return { id: scan.id, duplicate: false }
}

async function saveTelecrmStatus(client: PrismaClient, id: number | null, telecrm: { status: string; leadIds: string; error: string }) {
  if (!id) return
  try {
    await client.scan.update({
      where: { id },
      data: {
        telecrmStatus: String(telecrm.status || ""),
        telecrmLeadIds: String(telecrm.leadIds || ""),
        telecrmError: String(telecrm.error || ""),
      },
    })
    console.log(`[DB] Updated scan ${id} telecrmStatus="${telecrm.status}"`)
  } catch (err) {
    console.error(`[DB] Failed to update scan ${id} TeleCRM status:`, err)
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, phone, location, problem, imageData, pageUrl, formName, consultationDate, consultationTime, paymentId: rawPaymentId, orderId: rawOrderId, paymentAmount: rawPaymentAmount } = await req.json()

    if (!name || !phone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const normalizedPhone = String(phone).trim()
    const normalizedName = String(name).trim()
    const normalizedLocation = typeof location === "string" ? location.trim() : ""
    const normalizedProblem = typeof problem === "string" ? problem.trim() : ""
    const normalizedPageUrl = normalizeUrl(pageUrl, req)
    const normalizedImageData = typeof imageData === "string" ? imageData : ""
    const normalizedFormName = typeof formName === "string" && formName.trim() ? formName.trim() : DEFAULT_FORM_NAME
    const normalizedConsultationDate = typeof consultationDate === "string" ? consultationDate.trim() : ""
    const normalizedConsultationTime = typeof consultationTime === "string" ? consultationTime.trim() : ""
    const scheduleSummary = [normalizedConsultationDate, normalizedConsultationTime].filter(Boolean).join(" | ")
    const normalizedPaymentId = typeof rawPaymentId === "string" ? rawPaymentId.trim() : ""
    const normalizedOrderId = typeof rawOrderId === "string" ? rawOrderId.trim() : ""
    const normalizedPaymentAmount = typeof rawPaymentAmount === "string" ? rawPaymentAmount.trim() : ""
    const paymentStatus = normalizedPaymentId ? "paid" : ""

    const scanData = {
      name: normalizedName, phone: normalizedPhone, location: normalizedLocation,
      problem: normalizedProblem, imageData: normalizedImageData, pageUrl: normalizedPageUrl, formName: normalizedFormName,
      paymentId: normalizedPaymentId, orderId: normalizedOrderId, paymentStatus, paymentAmount: normalizedPaymentAmount,
    }

    if (scheduleSummary) {
      scanData.location = [normalizedLocation, scheduleSummary].filter(Boolean).join(" | ")
    }

    let scanId: number | null = null
    let dashboardTwoScanId: number | null = null

    try {
      const result = await createScanRecord(prisma, scanData, true)
      if (result.duplicate) {
        return NextResponse.json({ error: DUPLICATE_PHONE_ERROR }, { status: 409 })
      }
      scanId = result.id
      console.log(`[DB] Scan saved with id=${scanId}`)
    } catch (err) {
      console.error("[DB] Primary save failed:", err)
    }

    if (HAS_DASHBOARD_TWO_DB) {
      try {
        const result = await createScanRecord(prismaDashboardTwo, scanData, false)
        dashboardTwoScanId = result.id
      } catch (err) {
        console.error("[DB] Dashboard-two save failed:", err)
      }
    }

    const origin = getRequestOrigin(req)
    const imageUrl = scanId && normalizedImageData ? `${origin}/api/scan-image/${scanId}` : ""

    // Call TeleCRM and get status
    const telecrm = await syncTelecrmLead(normalizedName, normalizedPhone, imageUrl, normalizedFormName, scheduleSummary, normalizedLocation, normalizedProblem, normalizedPaymentId, normalizedOrderId, normalizedPaymentAmount)

    // Save TeleCRM status to DB immediately
    await saveTelecrmStatus(prisma, scanId, telecrm)
    if (HAS_DASHBOARD_TWO_DB) {
      await saveTelecrmStatus(prismaDashboardTwo, dashboardTwoScanId, telecrm)
    }

    // Await lead search + note/image upload inline so it completes before response
    if (process.env.TELECRM_API_URL && process.env.TELECRM_API_KEY && telecrm.ok) {
      const apiKey = process.env.TELECRM_API_KEY
      const enterpriseId = extractEnterpriseId(process.env.TELECRM_API_URL)
      // Note: TeleCRM next-api only exposes autoupdatelead — no search or note endpoints exist.
      // Individual note entries require TeleCRM's web form API (contact TeleCRM support).
      if (telecrm.leadIdsArr.length > 0) {
        try {
          await Promise.all(
            telecrm.leadIdsArr.flatMap((leadId) => [
              normalizedImageData ? uploadImageToTelecrmLead(leadId, normalizedImageData, apiKey, enterpriseId) : Promise.resolve(),
              addNoteToTelecrmLead(leadId, normalizedName, normalizedPhone, imageUrl, apiKey, enterpriseId),
            ]),
          )
        } catch (err) {
          console.error("[TeleCRM] Note/upload error:", err)
        }
      }
    }

    return NextResponse.json({
      success: true,
      id: scanId,
      dashboardTwoId: dashboardTwoScanId,
      telecrm: { status: telecrm.status, leadIds: telecrm.leadIds, ok: telecrm.ok },
    })
  } catch (err) {
    console.error("[SaveScan] Unhandled error:", err)
    const message = err instanceof Error ? `Failed to save scan: ${err.message}` : "Failed to save scan"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

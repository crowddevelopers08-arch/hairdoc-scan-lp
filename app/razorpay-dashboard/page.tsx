import { prisma } from "@/lib/prisma"
import { DateRangePicker } from "@/components/ui/date-range-picker"

export const dynamic = "force-dynamic"
export const revalidate = 0

type SearchParams = Promise<{
  q?: string
  status?: string
  location?: string
  dateFrom?: string
  dateTo?: string
  page?: string
}>

const PAGE_SIZE = 50

function parsePage(page: string | undefined) {
  const n = Number(page)
  return Number.isInteger(n) && n >= 1 ? n : 1
}

function parseDateBoundary(date: string | undefined, boundary: "start" | "end") {
  if (!date) return undefined
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return undefined
  if (boundary === "start") parsed.setHours(0, 0, 0, 0)
  else parsed.setHours(23, 59, 59, 999)
  return parsed
}

export default async function RazorpayDashboardPage({
  searchParams,
}: {
  searchParams?: SearchParams
}) {
  const sp = (await searchParams) ?? {}
  const query = sp.q?.trim().toLowerCase() ?? ""
  const statusFilter = sp.status ?? ""
  const locationFilter = sp.location?.trim() ?? ""
  const currentPage = parsePage(sp.page)

  const dateFrom = parseDateBoundary(sp.dateFrom, "start")
  const dateTo = parseDateBoundary(sp.dateTo, "end")

  const where: any = {
    OR: [
      { paymentId: { not: "" } },
      { orderId: { not: "" } },
      { paymentStatus: { not: "" } },
    ],
    ...(query
      ? {
          AND: {
            OR: [
              { name: { contains: query, mode: "insensitive" } },
              { phone: { contains: query, mode: "insensitive" } },
              { paymentId: { contains: query, mode: "insensitive" } },
              { orderId: { contains: query, mode: "insensitive" } },
            ],
          },
        }
      : {}),
    ...(statusFilter ? { paymentStatus: statusFilter } : {}),
    ...(locationFilter ? { location: locationFilter } : {}),
    ...(dateFrom || dateTo
      ? {
          createdAt: {
            ...(dateFrom ? { gte: dateFrom } : {}),
            ...(dateTo ? { lte: dateTo } : {}),
          },
        }
      : {}),
  }

  let scans: any[] = []
  let totalCount = 0
  let paidTotal = 0
  let dbError = ""

  try {
    const [rows, count, paidCount] = await Promise.all([
      prisma.scan.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (currentPage - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
      }),
      prisma.scan.count({ where }),
      prisma.scan.count({ where: { paymentStatus: "paid" } }),
    ])
    scans = rows
    totalCount = count
    paidTotal = paidCount
  } catch (err) {
    console.error("[Razorpay Dashboard] DB error:", err)
    dbError = "Could not load payment records. Please try again."
  }

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))

  const totalRevenue = scans
    .filter((s) => s.paymentStatus === "paid" && s.paymentAmount)
    .reduce((sum, s) => sum + Number(s.paymentAmount || 0), 0)

  function buildUrl(page: number) {
    const p = new URLSearchParams()
    if (sp.q) p.set("q", sp.q)
    if (sp.status) p.set("status", sp.status)
    if (sp.location) p.set("location", sp.location)
    if (sp.dateFrom) p.set("dateFrom", sp.dateFrom)
    if (sp.dateTo) p.set("dateTo", sp.dateTo)
    if (page > 1) p.set("page", String(page))
    const qs = p.toString()
    return qs ? `/razorpay-dashboard?${qs}` : "/razorpay-dashboard"
  }

  return (
    <main style={{ minHeight: "100vh", background: "#fff8dc", padding: "32px 20px" }}>
      <style>{`
        .rzp-row:hover { background: rgba(255,203,0,0.04) !important; }
        .rzp-input:focus { border-color: #ffcb00 !important; box-shadow: 0 0 0 3px rgba(255,203,0,0.15) !important; }
        @media (max-width: 768px) {
          .rzp-stats { grid-template-columns: 1fr !important; }
          .rzp-filters { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <div style={{ maxWidth: "1300px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ marginBottom: "36px", display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#ffcb00", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#080b12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
              <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
          </div>
          <div>
            <h1 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#080b12", marginBottom: "2px", lineHeight: 1.2 }}>
              Razorpay Payment Dashboard
            </h1>
            <p style={{ color: "#777", fontSize: "0.9rem" }}>
              {dbError ? "Database temporarily unavailable." : `${totalCount} payment record${totalCount !== 1 ? "s" : ""} found`}
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="rzp-stats" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "18px", marginBottom: "28px" }}>
          {/* Total Payments */}
          <div style={{
            background: "#ffffff",
            borderRadius: "20px",
            padding: "28px 28px 24px",
            border: "1px solid #e8e8e8",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, transparent, #ffcb00, transparent)" }} />
            <p style={{ fontSize: "0.72rem", fontWeight: 700, color: "#999", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "10px" }}>Total Payments</p>
            <p style={{ fontSize: "2.2rem", fontWeight: 800, color: "#080b12", lineHeight: 1 }}>{paidTotal}</p>
          </div>

          {/* Revenue */}
          <div style={{
            background: "#ffffff",
            borderRadius: "20px",
            padding: "28px 28px 24px",
            border: "1px solid #e8e8e8",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, transparent, #ffcb00, transparent)" }} />
            <p style={{ fontSize: "0.72rem", fontWeight: 700, color: "#999", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "10px" }}>This Page Revenue</p>
            <p style={{ fontSize: "2.2rem", fontWeight: 800, color: "#16a34a", lineHeight: 1 }}>₹{totalRevenue.toLocaleString("en-IN")}</p>
          </div>

          {/* Page Info */}
          <div style={{
            background: "#ffffff",
            borderRadius: "20px",
            padding: "28px 28px 24px",
            border: "1px solid #e8e8e8",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, transparent, #ffcb00, transparent)" }} />
            <p style={{ fontSize: "0.72rem", fontWeight: 700, color: "#999", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "10px" }}>Showing</p>
            <p style={{ fontSize: "2.2rem", fontWeight: 800, color: "#080b12", lineHeight: 1 }}>
              {currentPage}<span style={{ fontSize: "1rem", fontWeight: 600, color: "#bbb" }}> / {totalPages}</span>
            </p>
          </div>
        </div>

        {/* Filters */}
        <form style={{
          background: "#ffffff",
          borderRadius: "20px",
          padding: "24px 28px",
          border: "1px solid #e8e8e8",
          boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
          marginBottom: "24px",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, transparent, #ffcb00, transparent)" }} />
          <div className="rzp-filters" style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1.5fr auto", gap: "16px", alignItems: "end" }}>
            <div>
              <label htmlFor="rz-q" style={filterLabelStyle}>Search</label>
              <input
                id="rz-q"
                name="q"
                className="rzp-input"
                defaultValue={sp.q ?? ""}
                placeholder="Name, phone, payment ID..."
                style={filterInputStyle}
              />
            </div>
            <div>
              <label htmlFor="rz-status" style={filterLabelStyle}>Status</label>
              <select
                id="rz-status"
                name="status"
                className="rzp-input"
                defaultValue={statusFilter}
                style={{ ...filterInputStyle, background: "#fff" }}
              >
                <option value="">All</option>
                <option value="paid">Paid</option>
              </select>
            </div>
            <div>
              <label style={filterLabelStyle}>Date Range</label>
              <DateRangePicker defaultFrom={sp.dateFrom ?? ""} defaultTo={sp.dateTo ?? ""} />
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" style={{
                height: "44px",
                padding: "0 24px",
                borderRadius: "10px",
                background: "#ffcb00",
                color: "#080b12",
                border: "none",
                fontSize: "0.88rem",
                fontWeight: 700,
                cursor: "pointer",
                transition: "opacity 0.15s",
              }}>
                Filter
              </button>
              <a href="/razorpay-dashboard" style={{
                height: "44px",
                padding: "0 20px",
                borderRadius: "10px",
                background: "#fff",
                color: "#555",
                border: "1px solid #e0e0e0",
                fontSize: "0.88rem",
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                textDecoration: "none",
                transition: "border-color 0.15s",
              }}>
                Reset
              </a>
            </div>
          </div>
        </form>

        {dbError && (
          <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "14px", padding: "16px 20px", color: "#dc2626", fontSize: "0.9rem", marginBottom: "20px" }}>
            {dbError}
          </div>
        )}

        {/* Table */}
        <div style={{
          background: "#ffffff",
          borderRadius: "20px",
          border: "1px solid #e8e8e8",
          boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
          overflow: "hidden",
        }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.88rem" }}>
              <thead>
                <tr style={{ background: "rgba(255,203,0,0.08)", borderBottom: "2px solid rgba(255,203,0,0.2)" }}>
                  <th style={thStyle}>#</th>
                  <th style={thStyle}>Name</th>
                  <th style={thStyle}>Phone</th>
                  <th style={thStyle}>Concern</th>
                  <th style={thStyle}>Location</th>
                  <th style={thStyle}>Amount</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Payment ID</th>
                  <th style={thStyle}>Order ID</th>
                  <th style={thStyle}>TeleCRM</th>
                  <th style={thStyle}>Date</th>
                </tr>
              </thead>
              <tbody>
                {scans.length === 0 ? (
                  <tr>
                    <td colSpan={11} style={{ padding: "60px 20px", textAlign: "center", color: "#bbb", fontSize: "0.95rem" }}>
                      No payment records found.
                    </td>
                  </tr>
                ) : (
                  scans.map((scan, i) => (
                    <tr key={scan.id} className="rzp-row" style={{ borderBottom: "1px solid #f5f0e0", transition: "background 0.15s" }}>
                      <td style={{ ...tdStyle, color: "#bbb", fontSize: "0.8rem", fontWeight: 600 }}>
                        {(currentPage - 1) * PAGE_SIZE + i + 1}
                      </td>
                      <td style={{ ...tdStyle, fontWeight: 700, color: "#080b12" }}>{scan.name}</td>
                      <td style={{ ...tdStyle, fontFamily: "monospace", fontSize: "0.84rem" }}>{scan.phone}</td>
                      <td style={tdStyle}>
                        <span style={{
                          display: "inline-block",
                          padding: "3px 10px",
                          borderRadius: "8px",
                          fontSize: "0.78rem",
                          fontWeight: 600,
                          background: "rgba(255,203,0,0.1)",
                          color: "#8a6d00",
                        }}>
                          {scan.problem}
                        </span>
                      </td>
                      <td style={{ ...tdStyle, maxWidth: "140px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "#666" }}>
                        {scan.location || "—"}
                      </td>
                      <td style={{ ...tdStyle, fontWeight: 800, color: "#16a34a", fontSize: "0.95rem" }}>
                        {scan.paymentAmount ? `₹${scan.paymentAmount}` : "—"}
                      </td>
                      <td style={tdStyle}>
                        <span style={{
                          display: "inline-block",
                          padding: "4px 12px",
                          borderRadius: "999px",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.04em",
                          background: scan.paymentStatus === "paid" ? "#dcfce7" : "#fef3c7",
                          color: scan.paymentStatus === "paid" ? "#16a34a" : "#b45309",
                        }}>
                          {scan.paymentStatus || "pending"}
                        </span>
                      </td>
                      <td style={{ ...tdStyle, fontSize: "0.75rem", fontFamily: "monospace", color: "#888", letterSpacing: "-0.02em" }}>
                        {scan.paymentId || "—"}
                      </td>
                      <td style={{ ...tdStyle, fontSize: "0.75rem", fontFamily: "monospace", color: "#888", letterSpacing: "-0.02em" }}>
                        {scan.orderId || "—"}
                      </td>
                      <td style={tdStyle}>
                        <span style={{
                          display: "inline-block",
                          padding: "4px 12px",
                          borderRadius: "999px",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.04em",
                          background: scan.telecrmLeadIds ? "#dcfce7" : scan.telecrmStatus === "failed" ? "#fef2f2" : "rgba(255,203,0,0.1)",
                          color: scan.telecrmLeadIds ? "#16a34a" : scan.telecrmStatus === "failed" ? "#dc2626" : "#8a6d00",
                        }}>
                          {scan.telecrmLeadIds ? "Synced" : scan.telecrmStatus || "pending"}
                        </span>
                      </td>
                      <td style={{ ...tdStyle, whiteSpace: "nowrap", color: "#999", fontSize: "0.82rem" }}>
                        {new Date(scan.createdAt).toLocaleString("en-IN", {
                          day: "2-digit", month: "short", year: "numeric",
                          hour: "2-digit", minute: "2-digit", hour12: true,
                        })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {totalCount > PAGE_SIZE && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "24px", padding: "0 4px" }}>
            <p style={{ color: "#999", fontSize: "0.88rem" }}>
              Showing {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, totalCount)} of {totalCount}
            </p>
            <div style={{ display: "flex", gap: "10px" }}>
              {currentPage > 1 ? (
                <a href={buildUrl(currentPage - 1)} style={pageBtnStyle}>← Newer</a>
              ) : (
                <span style={{ ...pageBtnStyle, opacity: 0.35, cursor: "default" }}>← Newer</span>
              )}
              {currentPage < totalPages ? (
                <a href={buildUrl(currentPage + 1)} style={{ ...pageBtnStyle, background: "#ffcb00", color: "#080b12", border: "none", fontWeight: 700 }}>Older →</a>
              ) : (
                <span style={{ ...pageBtnStyle, opacity: 0.35, cursor: "default" }}>Older →</span>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

const filterLabelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.78rem",
  fontWeight: 700,
  color: "#080b12",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  marginBottom: "8px",
}

const filterInputStyle: React.CSSProperties = {
  width: "100%",
  height: "44px",
  borderRadius: "10px",
  border: "1px solid #e0e0e0",
  padding: "0 14px",
  fontSize: "0.9rem",
  outline: "none",
  color: "#080b12",
  transition: "border-color 0.15s, box-shadow 0.15s",
}

const thStyle: React.CSSProperties = {
  padding: "14px 16px",
  textAlign: "left",
  fontWeight: 800,
  fontSize: "0.72rem",
  color: "#8a6d00",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  whiteSpace: "nowrap",
}

const tdStyle: React.CSSProperties = {
  padding: "16px 16px",
  color: "#444",
  verticalAlign: "middle",
}

const pageBtnStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  padding: "10px 22px",
  borderRadius: "10px",
  border: "1px solid #e0e0e0",
  background: "#ffffff",
  color: "#555",
  fontSize: "0.88rem",
  fontWeight: 600,
  textDecoration: "none",
  cursor: "pointer",
  transition: "opacity 0.15s",
}

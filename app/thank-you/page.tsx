import Script from "next/script"

export default function ThankYouPage() {
  return (
    <>
      {/* Meta Pixel - Purchase Event */}
      <Script id="meta-pixel-purchase" strategy="afterInteractive">
        {`
          fbq('track', 'Purchase', {currency: 'INR', value: 299});
        `}
      </Script>

      {/* Google Ads - Conversion Event */}
      <Script id="google-ads-conversion" strategy="afterInteractive">
        {`
          gtag('event', 'conversion', {'send_to': 'AW-18073508286/6Ls6CNPKpcwcEL6zj6pD'});
        `}
      </Script>

      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          background:
            "radial-gradient(circle at top, rgba(245,194,0,0.14), transparent 38%), #080b12",
          color: "#f2f0eb",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "560px",
            borderRadius: "24px",
            padding: "40px 28px",
            textAlign: "center",
            background: "linear-gradient(145deg, #0e1118, #0a0d15)",
            border: "1px solid rgba(245,194,0,0.22)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
          }}
        >
          <div
            style={{
              width: "72px",
              height: "72px",
              margin: "0 auto 18px",
              borderRadius: "999px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(245,194,0,0.12)",
              border: "1px solid rgba(245,194,0,0.35)",
              color: "#F5C200",
              fontSize: "30px",
              fontWeight: 700,
            }}
          >
            ✓
          </div>
          <h1 style={{ margin: "0 0 10px", fontSize: "clamp(2rem, 5vw, 2.6rem)", fontWeight: 800 }}>
            Thank You
          </h1>
          <p style={{ margin: "0 auto", maxWidth: "420px", lineHeight: 1.7, color: "#bdb8ae" }}>
            Your online consultation request has been submitted successfully.
            Our team will review your details and connect with you soon to confirm your consultation slot.
          </p>

          <a
            href="/"
            style={{
              display: "inline-block",
              marginTop: "28px",
              padding: "14px 40px",
              borderRadius: "10px",
              background: "#F5C200",
              color: "#080b12",
              fontSize: "1rem",
              fontWeight: 700,
              textDecoration: "none",
              transition: "opacity 0.15s",
            }}
          >
            Back to Home
          </a>
        </div>
      </main>
    </>
  )
}

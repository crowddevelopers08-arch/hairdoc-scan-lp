const reviews = [
  {
    name: "Datta Mhaddalkar",
    text: "Very good treatment of hair care. High-tech procedure. No side effects. Staff is very cooperative and polite. I got result after following instructions. Felt confident. Compare to outside treatment HairDoc very reasonable. Thanks HairDoc Team.",
  },
  {
    name: "Sonali Vyapari",
    text: "I have been undergoing alopecia treatment here since 11th November 2025, and I am happy with the progress so far. The staff is professional and polite, and they always make sure the procedure is explained well. The clinic maintains good hygiene and the sessions are comfortable. Looking forward to seeing even better results in the coming months. Thank you!",
  },
  {
    name: "Isha Parab",
    text: "I want to say a big thank you to the hair doc clinic. I have seen a good improvement in my hair, and I’m happy with the results. The staff was always polite and the doctors explained everything clearly and made me feel comfortable. Thank you for your excellent service!",
  },
  {
    name: "Ashok Rao",
    text: "Hair doc clinic is fantastic and beneficial treatment for hair related issues. Doctor and entire team members are very good helpful. They gave me good treatment. After treatement of 2-3 months almost hair fall is stopped and grow new baby hairs. Overall result is fantastic. I am very happy because outstanding service and result! Thanks Hair doc Thane team 👌👍",
  },
  {
    name: "Jayant Kadam",
    text: "This is the best place for Hair treatment. Hair doc is highly specialised in hair treatment with individual care and guidance. The staff is very dedicated and committed to the patients. I have been taking the treatment and got good results. I have recommended this to my family members as well and its benefited to them as well.",
  },
]

function GoogleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 48 48" aria-label="Google review">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  )
}

export function ReviewsSection() {
  return (
    <section className="info-section" style={{ textAlign: "center" }}>
      <style>{`
        .rv-track {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 18px;
          text-align: left;
        }
        .rv-card { flex: 0 0 calc((100% - 36px) / 3); }
        @media (max-width: 767px) {
          .rv-track {
            flex-wrap: nowrap;
            justify-content: flex-start;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 14px;
            padding-bottom: 8px;
            margin: 0 -16px;
            padding-left: 16px;
            padding-right: 16px;
            scrollbar-width: none;
          }
          .rv-track::-webkit-scrollbar { display: none; }
          .rv-card { flex: 0 0 86%; scroll-snap-align: center; }
        }
      `}</style>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.4rem)", fontWeight: 800, color: "#f2f0eb", marginBottom: "12px" }}>
          Read It From Those Who{" "}
          <span style={{ color: "#F5C200" }}>Regrew Their Confidence</span>
        </h2>
        <p style={{ color: "#8a8a8a", margin: "0 auto 36px", lineHeight: 1.7 }}>
          Real Google reviews from HairDoc patients
        </p>

        <div className="rv-track">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="rv-card"
              style={{
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                padding: "24px 22px",
                borderRadius: "18px",
                background: "linear-gradient(145deg, #0e1118, #0a0d15)",
                border: "1px solid rgba(245,194,0,0.18)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span aria-label="5 out of 5 stars" style={{ color: "#F5C200", fontSize: "1.1rem", letterSpacing: "2px" }}>
                  ★★★★★
                </span>
                <GoogleIcon />
              </div>
              <blockquote style={{ margin: 0, flex: 1, fontSize: "0.93rem", lineHeight: 1.75, color: "#bdb8ae" }}>
                “{review.text}”
              </blockquote>
              <figcaption style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "999px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(245,194,0,0.12)",
                    border: "1px solid rgba(245,194,0,0.35)",
                    color: "#F5C200",
                    fontWeight: 700,
                  }}
                >
                  {review.name.charAt(0)}
                </span>
                <span style={{ fontWeight: 700, color: "#f2f0eb" }}>{review.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

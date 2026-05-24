export default function Footer() {
  const watchLinks = [
    "Calatrava",
    "Nautilus",
    "Grand Complication",
    "Aquanaut",
    "Golden Ellipse",
  ];

  return (
    <footer
      style={{
        background: "#050509",
        padding: "5rem 2rem 3rem",
        borderTop: "1px solid rgba(212,175,106,0.08)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* ─ Logo + brand ─ */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: "3rem",
          }}
        >
          <div
            style={{ position: "relative", width: 52, height: 52, marginBottom: 20 }}
          >
            <svg
              width="52"
              height="52"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="20"
                cy="20"
                r="18.5"
                stroke="#D4AF6A"
                strokeWidth="0.7"
                strokeOpacity="0.65"
              />
              <polygon
                points="20,2 21.4,4.2 20,6.4 18.6,4.2"
                fill="#D4AF6A"
                fillOpacity="0.65"
              />
              <polygon
                points="20,33.6 21.4,35.8 20,38 18.6,35.8"
                fill="#D4AF6A"
                fillOpacity="0.65"
              />
              <line
                x1="1.5"
                y1="20"
                x2="4"
                y2="20"
                stroke="#D4AF6A"
                strokeWidth="0.7"
                strokeOpacity="0.4"
              />
              <line
                x1="36"
                y1="20"
                x2="38.5"
                y2="20"
                stroke="#D4AF6A"
                strokeWidth="0.7"
                strokeOpacity="0.4"
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: 18,
                  fontWeight: 400,
                  color: "#D4AF6A",
                  lineHeight: 1,
                  letterSpacing: "0.04em",
                }}
              >
                PP
              </span>
              <span
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: 6,
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  color: "rgba(212,175,106,0.5)",
                  lineHeight: 1,
                  marginTop: 2,
                }}
              >
                Geneva
              </span>
            </div>
          </div>

          <h3
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "1.4rem",
              fontWeight: 400,
              color: "#F6F3F0",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Patek Philippe
          </h3>
          <p
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: "0.65rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#9E9EAE",
            }}
          >
            Since 1839 · Geneva · Family-Owned
          </p>
        </div>

        {/* ─ Gold rule ─ */}
        <div
          style={{
            height: 1,
            background:
              "linear-gradient(to right, transparent, rgba(212,175,106,0.3), transparent)",
            marginBottom: "3rem",
          }}
        />

        {/* ─ Link grid ─ */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "2rem",
            marginBottom: "3.5rem",
          }}
        >
          {[
            {
              heading: "Collection",
              links: watchLinks,
            },
            {
              heading: "Navigate",
              links: ["The Maison", "Craftsmanship", "Investment Case", "Contact"],
            },
            {
              heading: "House",
              links: [
                "Philosophy",
                "Manufacture",
                "Servicing",
                "Press",
              ],
            },
          ].map((col) => (
            <div key={col.heading}>
              <p
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: "0.6rem",
                  letterSpacing: "0.26em",
                  textTransform: "uppercase",
                  color: "#D4AF6A",
                  marginBottom: "1.2rem",
                }}
              >
                {col.heading}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {col.links.map((link) => (
                  <li key={link} style={{ marginBottom: "0.6rem" }}>
                    <a
                      href="#"
                      style={{
                        fontFamily: '"Inter", sans-serif',
                        fontSize: "0.78rem",
                        fontWeight: 300,
                        color: "rgba(158,158,174,0.75)",
                        textDecoration: "none",
                        letterSpacing: "0.04em",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color =
                          "#F6F3F0";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color =
                          "rgba(158,158,174,0.75)";
                      }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ─ Bottom bar ─ */}
        <div
          style={{
            borderTop: "1px solid rgba(212,175,106,0.08)",
            paddingTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: "0.62rem",
              color: "rgba(158,158,174,0.5)",
              letterSpacing: "0.06em",
            }}
          >
            © 2025 Patek Philippe. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: "0.62rem",
              color: "rgba(158,158,174,0.5)",
              letterSpacing: "0.06em",
            }}
          >
            Crafted with intention.
          </p>
        </div>
      </div>
    </footer>
  );
}

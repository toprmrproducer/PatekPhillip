"use client";

import { useEffect, useRef } from "react";
import { frames } from "@/config/frames";

const watchFrames = frames.filter((f) => f.price);

export default function Catalog() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      card.style.opacity = "0";
      card.style.transform = "translateY(24px)";
      card.style.transition = "opacity 0.7s ease, transform 0.7s ease";

      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setTimeout(() => {
                if (card) {
                  card.style.opacity = "1";
                  card.style.transform = "translateY(0)";
                }
              }, i * 80);
              obs.disconnect();
            }
          });
        },
        { threshold: 0.12 }
      );
      obs.observe(card);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section
      id="catalog"
      style={{
        background: "#050509",
        padding: "9rem 2rem 9rem",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* ─ Header ─ */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <p
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: "0.65rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#D4AF6A",
              marginBottom: "1.2rem",
            }}
          >
            The Collection
          </p>
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
              fontWeight: 400,
              color: "#F6F3F0",
              letterSpacing: "0.04em",
              lineHeight: 1.05,
              marginBottom: "2rem",
            }}
          >
            Five Timepieces. One Maison.
          </h2>
          <div
            style={{
              width: 48,
              height: 1,
              background:
                "linear-gradient(to right, transparent, #D4AF6A, transparent)",
              margin: "0 auto",
            }}
          />
        </div>

        {/* ─ Grid ─ */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
            gap: "1.75rem",
          }}
        >
          {watchFrames.map((frame, i) => (
            <div
              key={frame.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 4,
                padding: "2.2rem",
                cursor: "none",
                transition:
                  "border-color 0.3s ease, transform 0.3s ease, opacity 0.7s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "rgba(212,175,106,0.25)";
                el.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.borderColor = "rgba(255,255,255,0.08)";
                el.style.transform = "translateY(0)";
              }}
            >
              <p
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: "0.6rem",
                  letterSpacing: "0.28em",
                  textTransform: "uppercase",
                  color: "#D4AF6A",
                  marginBottom: "0.9rem",
                }}
              >
                {frame.chapter}
              </p>

              <h3
                style={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: "2rem",
                  fontWeight: 400,
                  color: "#F6F3F0",
                  letterSpacing: "0.04em",
                  lineHeight: 1.1,
                  marginBottom: "1rem",
                }}
              >
                {frame.title}
              </h3>

              <div
                style={{
                  width: 32,
                  height: 1,
                  background: "rgba(212,175,106,0.35)",
                  marginBottom: "1rem",
                }}
              />

              {frame.notes && (
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0 0 1.4rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: 5,
                  }}
                >
                  {frame.notes.map((note) => (
                    <li
                      key={note}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 7,
                        fontFamily: '"Inter", sans-serif',
                        fontSize: "0.75rem",
                        color: "rgba(158,158,174,0.85)",
                        fontWeight: 300,
                      }}
                    >
                      <span
                        style={{ color: "rgba(212,175,106,0.6)", fontSize: 7 }}
                      >
                        ◆
                      </span>
                      {note}
                    </li>
                  ))}
                </ul>
              )}

              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  marginTop: "auto",
                  paddingTop: "0.75rem",
                  borderTop: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: "1.6rem",
                      fontWeight: 400,
                      color: "#F6F3F0",
                      letterSpacing: "0.02em",
                      display: "block",
                      lineHeight: 1,
                    }}
                  >
                    {frame.price}
                  </span>
                  {frame.priceUSD && (
                    <span
                      style={{
                        fontFamily: '"Inter", sans-serif',
                        fontSize: "0.62rem",
                        color: "rgba(246,243,240,0.3)",
                        fontWeight: 300,
                        letterSpacing: "0.05em",
                        display: "block",
                        marginTop: 3,
                      }}
                    >
                      {frame.priceUSD}
                    </span>
                  )}
                </div>

                <a
                  href="#"
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "0.72rem",
                    color: "#D4AF6A",
                    textDecoration: "none",
                    letterSpacing: "0.08em",
                    transition: "text-decoration 0.2s",
                    whiteSpace: "nowrap",
                    borderBottom: "1px solid rgba(212,175,106,0)",
                    paddingBottom: 1,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderBottomColor =
                      "rgba(212,175,106,0.6)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderBottomColor =
                      "rgba(212,175,106,0)";
                  }}
                >
                  Discover →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ─ Investment note ─ */}
        <div
          style={{
            marginTop: "5rem",
            padding: "2.5rem",
            border: "1px solid rgba(212,175,106,0.1)",
            borderRadius: 4,
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "clamp(1rem, 2vw, 1.3rem)",
              fontWeight: 400,
              color: "rgba(246,243,240,0.65)",
              letterSpacing: "0.04em",
              lineHeight: 1.7,
              fontStyle: "italic",
            }}
          >
            "Every Patek Philippe produced since 1839 is still in existence. This is not
            coincidence — it is the consequence of building objects that outlive their owners."
          </p>
          <p
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: "0.65rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(212,175,106,0.45)",
              marginTop: "1.2rem",
            }}
          >
            — Patek Philippe, Maison Notes
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import LiquidGlassCard from "@/components/ui/liquid-weather-glass";

interface StoryPanel {
  label: string;
  title: string;
  body: string;
  imageUrl: string;
  imageRight: boolean;
  accent: string;
  caption: string;
}

const panels: StoryPanel[] = [
  {
    label: "The Philosophy",
    title: "Fewer than 60,000\nwatches per year.",
    body: "Since 1839, Patek Philippe has produced fewer watches than almost any other manufacturer on earth — not from constraint, but from conviction. Every caliber is assembled by a single master watchmaker who signs it. Every component is finished whether visible or not. Restraint is not a limitation here. It is the philosophy.",
    imageUrl:
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&auto=format&fit=crop&q=80",
    imageRight: true,
    accent: "#D4AF6A",
    caption: "Patek Philippe, Manufacture, Geneva",
  },
  {
    label: "The Investment",
    title: "Objects that outlive\ntheir owners.",
    body: "The Nautilus consistently trades at two to six times its retail price on the secondary market. The Grand Complication commands auction premiums year after year. But the brand's own metric is simpler: every Patek Philippe produced since 1839 is still in existence. No other watch brand can make this claim.",
    imageUrl:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=900&auto=format&fit=crop&q=80",
    imageRight: false,
    accent: "#c4a882",
    caption: "Phillips auction, New York, 2024",
  },
];

export default function Story() {
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    panelRefs.current.forEach((panel, i) => {
      if (!panel) return;
      const isRight = i % 2 === 0;
      panel.style.opacity = "0";
      panel.style.transform = `translateX(${isRight ? -32 : 32}px) scale(1.04)`;
      panel.style.transition = "opacity 1.1s ease, transform 1.1s ease";

      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setTimeout(() => {
                if (panel) {
                  panel.style.opacity = "1";
                  panel.style.transform = "translateX(0) scale(1)";
                }
              }, i * 120);
              obs.disconnect();
            }
          });
        },
        { threshold: 0.1 }
      );
      obs.observe(panel);
    });
  }, []);

  return (
    <section
      id="story"
      style={{
        background: "#050509",
        padding: "9rem 2rem",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* ─ Section label ─ */}
        <div style={{ textAlign: "center", marginBottom: "6rem" }}>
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
            The Maison
          </p>
          <h2
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
              fontWeight: 400,
              color: "#F6F3F0",
              letterSpacing: "0.04em",
              lineHeight: 1.1,
            }}
          >
            A story told in calibers.
          </h2>
        </div>

        {/* ─ Panels ─ */}
        {panels.map((panel, i) => (
          <div
            key={panel.label}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "4rem",
              alignItems: "center",
              marginBottom: "7rem",
            }}
          >
            {/* Text col */}
            <div style={{ order: panel.imageRight ? 1 : 2 }}>
              <LiquidGlassCard
                borderRadius="16px"
                blurIntensity="md"
                shadowIntensity="xs"
                glowIntensity="xs"
                draggable={false}
                className="p-8 bg-black/20 border border-white/8"
              >
                <p
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "0.6rem",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: panel.accent,
                    marginBottom: "1.2rem",
                  }}
                >
                  {panel.label}
                </p>
                <h3
                  style={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontSize: "clamp(1.6rem, 2.4vw, 2.2rem)",
                    fontWeight: 400,
                    color: "#F6F3F0",
                    letterSpacing: "0.04em",
                    lineHeight: 1.15,
                    marginBottom: "1.4rem",
                    whiteSpace: "pre-line",
                  }}
                >
                  {panel.title}
                </h3>
                <div
                  style={{
                    width: 32,
                    height: 1,
                    background: panel.accent,
                    opacity: 0.4,
                    marginBottom: "1.4rem",
                  }}
                />
                <p
                  style={{
                    fontFamily: '"Inter", sans-serif',
                    fontSize: "0.83rem",
                    fontWeight: 300,
                    lineHeight: 1.85,
                    color: "rgba(158,158,174,0.9)",
                  }}
                >
                  {panel.body}
                </p>
              </LiquidGlassCard>
            </div>

            {/* Image col */}
            <div
              style={{
                order: panel.imageRight ? 2 : 1,
                position: "relative",
                height: 420,
                borderRadius: 4,
                overflow: "hidden",
              }}
            >
              <img
                src={panel.imageUrl}
                alt={panel.label}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(5,5,9,0.25)",
                  pointerEvents: "none",
                }}
              />
              <p
                style={{
                  position: "absolute",
                  bottom: 14,
                  left: 16,
                  fontFamily: '"Inter", sans-serif',
                  fontSize: "0.6rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(246,243,240,0.45)",
                  pointerEvents: "none",
                }}
              >
                {panel.caption}
              </p>
            </div>
          </div>
        ))}

        {/* ─ Pull quote ─ */}
        <div
          style={{
            padding: "3rem 0",
            borderTop: "1px solid rgba(212,175,106,0.1)",
            borderBottom: "1px solid rgba(212,175,106,0.1)",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "rgba(246,243,240,0.65)",
              letterSpacing: "0.04em",
              lineHeight: 1.7,
              maxWidth: 680,
              margin: "0 auto 1.2rem",
            }}
          >
            "You never actually own a Patek Philippe. You merely look after it
            for the next generation."
          </p>
          <p
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: "0.62rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(212,175,106,0.5)",
            }}
          >
            — Patek Philippe
          </p>
        </div>
      </div>
    </section>
  );
}

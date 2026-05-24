import { AnimatePresence, motion } from "motion/react";
import LiquidGlassCard from "@/components/ui/liquid-weather-glass";
import type { Frame } from "@/config/frames";

interface BuyCardProps {
  frame: Frame;
  visible: boolean;
}

export default function BuyCard({ frame, visible }: BuyCardProps) {
  if (!frame.price) return null;

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key={frame.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 12 }}
          transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <LiquidGlassCard
            borderRadius="20px"
            blurIntensity="lg"
            shadowIntensity="xs"
            glowIntensity="xs"
            draggable={false}
            className="p-7 bg-black/25 border border-white/10"
            style={{ maxWidth: 280 }}
          >
            <p
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: 9,
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "#D4AF6A",
                marginBottom: 6,
              }}
            >
              Patek Philippe
            </p>
            <h3
              style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 26,
                fontWeight: 400,
                color: "#F6F3F0",
                letterSpacing: "0.04em",
                lineHeight: 1.1,
                marginBottom: 16,
              }}
            >
              {frame.title}
            </h3>

            {frame.notes && frame.notes.length > 0 && (
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  marginBottom: 16,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                {frame.notes.map((note) => (
                  <li
                    key={note}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontFamily: '"Inter", sans-serif',
                      fontSize: 12,
                      color: "rgba(246,243,240,0.6)",
                      fontWeight: 300,
                    }}
                  >
                    <span style={{ color: "#D4AF6A", fontSize: 8 }}>◆</span>
                    {note}
                  </li>
                ))}
              </ul>
            )}

            <div style={{ marginBottom: 6 }}>
              <span
                style={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: 28,
                  fontWeight: 400,
                  color: "#F6F3F0",
                  letterSpacing: "0.02em",
                }}
              >
                {frame.price}
              </span>
              {frame.priceUSD && (
                <span
                  style={{
                    display: "block",
                    fontFamily: '"Inter", sans-serif',
                    fontSize: 10,
                    color: "rgba(246,243,240,0.35)",
                    fontWeight: 300,
                    marginTop: 2,
                    letterSpacing: "0.06em",
                  }}
                >
                  {frame.priceUSD}
                </span>
              )}
            </div>

            <div style={{ marginBottom: 10, marginTop: 18 }}>
              <button
                className="btn-outline"
                style={{ width: "100%", fontSize: 11 }}
              >
                {frame.ctaPrimary}
              </button>
            </div>

            <button
              style={{
                background: "none",
                border: "none",
                fontFamily: '"Inter", sans-serif',
                fontSize: 11,
                color: "rgba(246,243,240,0.5)",
                letterSpacing: "0.08em",
                cursor: "none",
                textDecoration: "underline",
                textUnderlineOffset: 3,
                width: "100%",
                padding: "4px 0",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLButtonElement).style.color = "#F6F3F0";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLButtonElement).style.color =
                  "rgba(246,243,240,0.5)";
              }}
            >
              {frame.ctaSecondary}
            </button>
          </LiquidGlassCard>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

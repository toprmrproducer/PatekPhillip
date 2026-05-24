"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const FRAGRANCES = [
  "Calatrava",
  "Nautilus",
  "Grand Complication",
  "Aquanaut",
  "Golden Ellipse",
];

function PPLogo() {
  return (
    <div style={{ position: "relative", width: 40, height: 40, flexShrink: 0 }}>
      <svg
        width="40"
        height="40"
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
          gap: 0,
        }}
      >
        <span
          style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: 15,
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
            fontSize: 5.5,
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "rgba(212,175,106,0.55)",
            lineHeight: 1,
            marginTop: 2,
          }}
        >
          Geneva
        </span>
      </div>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openDropdown = () => {
    if (dropdownTimer.current) clearTimeout(dropdownTimer.current);
    setDropdownOpen(true);
  };
  const closeDropdown = () => {
    dropdownTimer.current = setTimeout(() => setDropdownOpen(false), 180);
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        display: "flex",
        justifyContent: "center",
        padding: "18px 24px",
        pointerEvents: "none",
      }}
    >
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          gap: 0,
          padding: "10px 20px",
          borderRadius: 999,
          border: "1px solid rgba(212,175,106,0.12)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          background: scrolled
            ? "rgba(5,5,9,0.80)"
            : "rgba(5,5,9,0.45)",
          transition: "background 0.4s ease",
          pointerEvents: "auto",
        }}
      >
        <PPLogo />

        <div
          style={{
            width: 1,
            height: 20,
            background: "rgba(212,175,106,0.2)",
            margin: "0 18px",
          }}
        />

        <div
          style={{ position: "relative" }}
          onMouseEnter={openDropdown}
          onMouseLeave={closeDropdown}
        >
          <button
            style={{
              background: "none",
              border: "none",
              fontFamily: '"Inter", sans-serif',
              fontSize: 11,
              fontWeight: 400,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(246,243,240,0.7)",
              cursor: "none",
              padding: "6px 12px",
              display: "flex",
              alignItems: "center",
              gap: 5,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#F6F3F0";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color =
                "rgba(246,243,240,0.7)";
            }}
          >
            Collection
            <svg width="9" height="6" viewBox="0 0 9 6" fill="none">
              <path
                d="M1 1L4.5 5L8 1"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                key="dropdown"
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                  position: "absolute",
                  top: "calc(100% + 10px)",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "rgba(5,5,9,0.92)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 16,
                  padding: "10px 6px",
                  minWidth: 200,
                  zIndex: 100,
                }}
              >
                {FRAGRANCES.map((name, i) => (
                  <motion.a
                    key={name}
                    href="#"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.2 }}
                    style={{
                      display: "block",
                      padding: "9px 16px",
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: 14,
                      color: "rgba(246,243,240,0.7)",
                      textDecoration: "none",
                      borderRadius: 10,
                      transition: "background 0.15s, color 0.15s",
                      letterSpacing: "0.04em",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        "rgba(212,175,106,0.07)";
                      (e.currentTarget as HTMLAnchorElement).style.color =
                        "#F6F3F0";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background =
                        "transparent";
                      (e.currentTarget as HTMLAnchorElement).style.color =
                        "rgba(246,243,240,0.7)";
                    }}
                  >
                    {name}
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {["Maison", "Craftsmanship"].map((label) => (
          <a
            key={label}
            href="#"
            style={{
              fontFamily: '"Inter", sans-serif',
              fontSize: 11,
              fontWeight: 400,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(246,243,240,0.7)",
              textDecoration: "none",
              padding: "6px 12px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "#F6F3F0";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color =
                "rgba(246,243,240,0.7)";
            }}
          >
            {label}
          </a>
        ))}

        <div
          style={{
            width: 1,
            height: 20,
            background: "rgba(212,175,106,0.2)",
            margin: "0 10px",
          }}
        />

        <a
          href="#"
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: 11,
            fontWeight: 400,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#D4AF6A",
            textDecoration: "none",
            padding: "7px 18px",
            borderRadius: 999,
            border: "1px solid rgba(212,175,106,0.5)",
            transition: "background 0.2s, border-color 0.2s",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background =
              "rgba(212,175,106,0.1)";
            (e.currentTarget as HTMLAnchorElement).style.borderColor =
              "rgba(212,175,106,0.8)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background =
              "transparent";
            (e.currentTarget as HTMLAnchorElement).style.borderColor =
              "rgba(212,175,106,0.5)";
          }}
        >
          Enquire Now
        </a>
      </nav>
    </header>
  );
}

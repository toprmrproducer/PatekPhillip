"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import React from "react";

type BlurIntensity = "sm" | "md" | "lg" | "xl";
type ShadowIntensity = "none" | "xs" | "sm" | "md" | "lg" | "xl";

interface LiquidGlassCardProps {
  children: React.ReactNode;
  className?: string;
  draggable?: boolean;
  borderRadius?: string;
  blurIntensity?: BlurIntensity;
  shadowIntensity?: ShadowIntensity;
  glowIntensity?: ShadowIntensity;
  style?: React.CSSProperties;
}

const blurMap: Record<BlurIntensity, string> = {
  sm: "backdrop-blur-sm",
  md: "backdrop-blur-md",
  lg: "backdrop-blur-lg",
  xl: "backdrop-blur-xl",
};

const shadowMap: Record<ShadowIntensity, string> = {
  none: "none",
  xs:   "0 2px 8px rgba(0,0,0,0.25)",
  sm:   "0 4px 16px rgba(0,0,0,0.35)",
  md:   "0 8px 32px rgba(0,0,0,0.45)",
  lg:   "0 16px 48px rgba(0,0,0,0.55)",
  xl:   "0 24px 64px rgba(0,0,0,0.65)",
};

const glowMap: Record<ShadowIntensity, string> = {
  none: "none",
  xs:   "0 0 12px rgba(212,175,106,0.04)",
  sm:   "0 0 20px rgba(212,175,106,0.07)",
  md:   "0 0 36px rgba(212,175,106,0.10)",
  lg:   "0 0 56px rgba(212,175,106,0.14)",
  xl:   "0 0 80px rgba(212,175,106,0.18)",
};

export default function LiquidGlassCard({
  children,
  className,
  draggable = false,
  borderRadius = "16px",
  blurIntensity = "lg",
  shadowIntensity = "sm",
  glowIntensity = "xs",
  style,
}: LiquidGlassCardProps) {
  const outerBoxShadow = [shadowMap[shadowIntensity], glowMap[glowIntensity]]
    .filter((s) => s !== "none")
    .join(", ");

  return (
    <>
      <svg
        style={{ position: "absolute", width: 0, height: 0 }}
        aria-hidden="true"
      >
        <defs>
          <filter id="glass-blur-pp">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.003 0.007"
              numOctaves={2}
              seed={2}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={200}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <motion.div
        draggable={draggable}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        style={{
          borderRadius,
          boxShadow: outerBoxShadow || undefined,
          ...style,
        }}
      >
        <div
          className={cn(blurMap[blurIntensity], className)}
          style={{
            borderRadius,
            boxShadow:
              "inset 1px 1px 0 rgba(255,255,255,0.08), inset -1px -1px 0 rgba(0,0,0,0.12)",
          }}
        >
          {children}
        </div>
      </motion.div>
    </>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import FrameText from "@/components/FrameText";
import BuyCard from "@/components/BuyCard";
import { frames, type Frame } from "@/config/frames";

/* ─── Video Sources ────────────────────────────────────────────────── */
const EXPERIENCE_VIDEO =
  "https://res.cloudinary.com/drql9cjic/video/upload/f_mp4,vc_h264/v1779631303/0524_1_hq1cpd.mov";

/* ─── Timing constants ─────────────────────────────────────────────── */
const TOTAL_VIDEO_DURATION = 47.0;
const PX_PER_SECOND = 220;
const TOTAL_SCROLL_PX = TOTAL_VIDEO_DURATION * PX_PER_SECOND; // 10340
const LERP_FACTOR = 0.08;
const SEEK_INTERVAL_MS = 1000 / 24; // ~41.67 — 24fps cap

/* ─── Segments (mapped to 5 watches) ──────────────────────────────── */
interface Segment {
  id: string;
  frameId: string;
  transitionStart: number;
  transitionEnd: number;
  loopStart: number;
  loopEnd: number;
  scrollResume: number;
}

const SEGMENTS: Segment[] = [
  {
    id: "intro-room",
    frameId: "entry",
    transitionStart: 0.0,
    transitionEnd: 2.8,
    loopStart: 2.8,
    loopEnd: 4.2,
    scrollResume: 4.2,
  },
  {
    id: "library-calatrava",
    frameId: "calatrava",
    transitionStart: 4.2,
    transitionEnd: 6.0,
    loopStart: 6.0,
    loopEnd: 8.0,
    scrollResume: 8.0,
  },
  {
    id: "marina-nautilus",
    frameId: "nautilus",
    transitionStart: 8.0,
    transitionEnd: 13.0,
    loopStart: 13.0,
    loopEnd: 15.0,
    scrollResume: 15.0,
  },
  {
    id: "marina-complication",
    frameId: "grand-complication",
    transitionStart: 15.0,
    transitionEnd: 17.5,
    loopStart: 17.5,
    loopEnd: 20.5,
    scrollResume: 20.5,
  },
  {
    id: "ice-cave-chronograph",
    frameId: "grand-complication",
    transitionStart: 20.5,
    transitionEnd: 23.0,
    loopStart: 23.0,
    loopEnd: 24.5,
    scrollResume: 24.5,
  },
  {
    id: "jungle-aquanaut",
    frameId: "aquanaut",
    transitionStart: 24.5,
    transitionEnd: 29.0,
    loopStart: 29.0,
    loopEnd: 31.5,
    scrollResume: 31.5,
  },
  {
    id: "desert-ellipse",
    frameId: "golden-ellipse",
    transitionStart: 31.5,
    transitionEnd: 37.0,
    loopStart: 37.0,
    loopEnd: 39.5,
    scrollResume: 39.5,
  },
  {
    id: "outro-room",
    frameId: "loop-complete",
    transitionStart: 39.5,
    transitionEnd: 44.5,
    loopStart: 44.5,
    loopEnd: 46.5,
    scrollResume: 46.5,
  },
];

const NO_PANEL_FRAMES = new Set(["entry", "loop-complete"]);

/* ─── Helpers ──────────────────────────────────────────────────────── */
function segmentFromTime(t: number): Segment {
  for (let i = SEGMENTS.length - 1; i >= 0; i--) {
    if (t >= SEGMENTS[i].transitionStart) return SEGMENTS[i];
  }
  return SEGMENTS[0];
}

function frameById(id: string): Frame {
  return frames.find((f) => f.id === id) ?? frames[0];
}

type Mode = "IDLE" | "SCRUB" | "LOOP";

/* ─── Component ────────────────────────────────────────────────────── */
export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const expVidRef = useRef<HTMLVideoElement>(null);

  // Perf-critical refs — never cause re-renders
  const modeRef = useRef<Mode>("IDLE");
  const segmentRef = useRef<Segment>(SEGMENTS[0]);
  const lastProgressRef = useRef(0);
  const lastProgressMsRef = useRef(Date.now());
  const isResettingRef = useRef(false);
  const rafRef = useRef<number>(0);
  const lastSeekMsRef = useRef(0);
  const targetTimeRef = useRef(0);
  const smoothedTimeRef = useRef(0);

  // UI state — triggers re-renders
  const [mode, setMode] = useState<Mode>("IDLE");
  const [currentFrame, setCurrentFrame] = useState<Frame>(frames[0]);

  const isIdle = mode === "IDLE";
  const showPanels =
    !isIdle && !NO_PANEL_FRAMES.has(currentFrame.id);

  /* ─── RAF loop ──────────────────────────────────────────────── */
  useEffect(() => {
    const video = expVidRef.current;
    if (!video) return;

    const tick = (timestamp: number) => {
      rafRef.current = requestAnimationFrame(tick);

      const seg = segmentRef.current;

      // 1. Lerp smoothed time toward target
      const delta = targetTimeRef.current - smoothedTimeRef.current;
      if (Math.abs(delta) > 0.0005) {
        smoothedTimeRef.current += delta * LERP_FACTOR;
      }

      // 2. Throttled video seek
      if (
        modeRef.current === "SCRUB" &&
        timestamp - lastSeekMsRef.current >= SEEK_INTERVAL_MS &&
        video.readyState >= 2 &&
        Math.abs(smoothedTimeRef.current - video.currentTime) > 0.04
      ) {
        video.currentTime = smoothedTimeRef.current;
        lastSeekMsRef.current = timestamp;
      }

      // 3. SCRUB → LOOP after 550ms stillness
      if (
        modeRef.current === "SCRUB" &&
        !isResettingRef.current &&
        Date.now() - lastProgressMsRef.current > 550
      ) {
        const t = video.currentTime;
        if (t >= seg.loopStart && t < seg.loopEnd) {
          modeRef.current = "LOOP";
          setMode("LOOP");
          video.play().catch(() => {});
        }
      }

      // 4. LOOP maintenance
      if (modeRef.current === "LOOP") {
        if (video.paused) video.play().catch(() => {});
        if (video.currentTime >= seg.loopEnd || video.currentTime < seg.loopStart) {
          video.currentTime = seg.loopStart;
        }
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  /* ─── GSAP ScrollTrigger ────────────────────────────────────── */
  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const expVid = expVidRef.current;
    if (!hero || !stage || !expVid) return;

    let st: { kill: () => void } | null = null;

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const { ScrollToPlugin } = await import("gsap/ScrollToPlugin");
      gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

      const waitForMeta = () =>
        new Promise<void>((resolve) => {
          if (expVid.readyState >= 1) {
            resolve();
            return;
          }
          expVid.addEventListener("loadedmetadata", () => resolve(), {
            once: true,
          });
        });

      await waitForMeta();

      st = ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: `+=${TOTAL_SCROLL_PX}`,
        pin: stage,
        pinSpacing: true,
        anticipatePin: 1,
        onUpdate(self) {
          const p = self.progress;

          // --- IDLE detection
          if (p < 0.004) {
            if (modeRef.current !== "IDLE") {
              modeRef.current = "IDLE";
              setMode("IDLE");
              expVid.pause();
              expVid.currentTime = 0;
              targetTimeRef.current = 0;
              smoothedTimeRef.current = 0;
              segmentRef.current = SEGMENTS[0];
              setCurrentFrame(frameById("entry"));
            }
            return;
          }

          // --- Track real scroll stops (filter Lenis inertia)
          if (Math.abs(p - lastProgressRef.current) > 0.0008) {
            lastProgressRef.current = p;
            lastProgressMsRef.current = Date.now();
          }

          // --- Transition from IDLE or LOOP → SCRUB
          if (modeRef.current === "IDLE") {
            modeRef.current = "SCRUB";
            setMode("SCRUB");
          }
          if (modeRef.current === "LOOP") {
            modeRef.current = "SCRUB";
            setMode("SCRUB");
            expVid.pause();
            const seg = segmentRef.current;
            targetTimeRef.current = seg.scrollResume;
            smoothedTimeRef.current = seg.scrollResume;
          }

          // --- Compute target time & segment
          let next = p * TOTAL_VIDEO_DURATION;
          const seg = segmentFromTime(next);
          next = Math.max(seg.transitionStart, Math.min(next, seg.scrollResume));

          segmentRef.current = seg;
          targetTimeRef.current = next;

          const newFrame = frameById(seg.frameId);
          setCurrentFrame((prev) => (prev.id !== newFrame.id ? newFrame : prev));

          // --- Auto-reset at end
          if (p > 0.98 && !isResettingRef.current) {
            isResettingRef.current = true;
            setTimeout(async () => {
              const { gsap: g } = await import("gsap");
              g.to(window, {
                scrollTo: 0,
                duration: 2.5,
                ease: "power2.inOut",
                onComplete: () => {
                  isResettingRef.current = false;
                  modeRef.current = "IDLE";
                  setMode("IDLE");
                  expVid.pause();
                  expVid.currentTime = 0;
                  targetTimeRef.current = 0;
                  smoothedTimeRef.current = 0;
                  segmentRef.current = SEGMENTS[0];
                  setCurrentFrame(frameById("entry"));
                },
              });
            }, 1500);
          }
        },
      });
    };

    init();

    return () => {
      st?.kill();
    };
  }, []);

  /* ─── JSX ────────────────────────────────────────────────────── */
  return (
    <section
      id="hero"
      ref={heroRef}
      style={{
        position: "relative",
        background: "#050509",
        minHeight: `calc(100vh + ${TOTAL_SCROLL_PX}px)`,
      }}
    >
      <div
        ref={stageRef}
        style={{
          position: "sticky",
          top: 0,
          width: "100%",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {/* ─ Experience video (scroll-scrubbed, always visible) ─ */}
        <video
          ref={expVidRef}
          muted
          playsInline
          preload="auto"
          crossOrigin="anonymous"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 2,
            willChange: "transform",
            transform: "translateZ(0)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            opacity: 1,
          } as React.CSSProperties}
        >
          <source src={EXPERIENCE_VIDEO} type="video/mp4" />
        </video>

        {/* ─ Radial vignette (center only, no side gradients) ─ */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 3,
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(5,5,9,0.55) 100%)",
          }}
        />

        {/* ─ Scroll hint (IDLE only) ─ */}
        <AnimatePresence>
          {isIdle && (
            <motion.div
              key="scroll-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                position: "absolute",
                bottom: 36,
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 5,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  width: 1,
                  height: 44,
                  background:
                    "linear-gradient(to bottom, transparent, #D4AF6A)",
                  animation: "scrollLine 2s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  fontFamily: '"Inter", sans-serif',
                  fontSize: 9,
                  letterSpacing: "0.32em",
                  color: "rgba(212,175,106,0.65)",
                  textTransform: "uppercase",
                }}
              >
                Scroll
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ─ Product panels ─ */}
        {showPanels && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 4,
              display: "grid",
              gridTemplateColumns:
                "minmax(280px,1fr) 2.4fr minmax(280px,1fr)",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                padding: "80px 20px 80px 44px",
                pointerEvents: "auto",
              }}
            >
              <FrameText frame={currentFrame} visible={true} />
            </div>
            <div />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                padding: "80px 44px 80px 20px",
                pointerEvents: "auto",
              }}
            >
              <BuyCard frame={currentFrame} visible={true} />
            </div>
          </div>
        )}

        {/* ─ Chapter dots ─ */}
        {!isIdle && (
          <div
            style={{
              position: "absolute",
              bottom: 28,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 6,
              display: "flex",
              gap: 8,
            }}
          >
            {frames
              .filter((f) => !NO_PANEL_FRAMES.has(f.id))
              .map((frame) => (
                <div
                  key={frame.id}
                  title={frame.title}
                  style={{
                    width: currentFrame.id === frame.id ? 24 : 6,
                    height: 6,
                    borderRadius: 3,
                    background:
                      currentFrame.id === frame.id
                        ? "#D4AF6A"
                        : "rgba(246,243,240,0.22)",
                    transition:
                      "all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)",
                  }}
                />
              ))}
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const ringX = useRef(0);
  const ringY = useRef(0);
  const rafRef = useRef<number>(0);
  const revealed = useRef(false);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      if (!revealed.current) {
        revealed.current = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
        ringX.current = e.clientX;
        ringY.current = e.clientY;
      }
    };

    const tick = () => {
      ringX.current += (mouseX.current - ringX.current) * 0.12;
      ringY.current += (mouseY.current - ringY.current) * 0.12;
      if (ring) {
        ring.style.left = `${ringX.current}px`;
        ring.style.top = `${ringY.current}px`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    const attachListeners = () => {
      const els = document.querySelectorAll<HTMLElement>(
        "a, button, [data-cursor-hover]"
      );
      els.forEach((el) => {
        el.addEventListener("mouseenter", () =>
          document.body.classList.add("cursor-hovering")
        );
        el.addEventListener("mouseleave", () =>
          document.body.classList.remove("cursor-hovering")
        );
      });
    };

    attachListeners();

    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    document.addEventListener("mousemove", onMouseMove);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" style={{ opacity: 0 }} />
      <div ref={ringRef} className="cursor-ring" style={{ opacity: 0 }} />
    </>
  );
}

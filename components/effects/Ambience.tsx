"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * Site-wide ambience: a scroll-progress bar and a soft cursor-follow glow.
 * Both are purely decorative and disabled for reduced-motion / touch.
 */
export default function Ambience() {
  const barRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  // Scroll progress bar
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        gsap.set(bar, { scaleX: self.progress });
      },
    });
    return () => st.kill();
  }, []);

  // Cursor glow
  useEffect(() => {
    const dot = cursorRef.current;
    if (!dot) return;
    if (prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches)
      return;

    const xTo = gsap.quickTo(dot, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(dot, "y", { duration: 0.35, ease: "power3.out" });

    const move = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const grow = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const interactive = t.closest("a, button, [role='button'], [data-magnetic]");
      gsap.to(dot, {
        scale: interactive ? 1.9 : 1,
        background: interactive
          ? "oklch(0.85 0.13 349 / 0.18)"
          : "oklch(0.85 0.13 349 / 0.08)",
        duration: 0.25,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", grow);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", grow);
    };
  }, []);

  return (
    <>
      <div ref={barRef} className="scroll-progress" aria-hidden="true" />
      <div ref={cursorRef} className="cursor-glow" aria-hidden="true" />
    </>
  );
}

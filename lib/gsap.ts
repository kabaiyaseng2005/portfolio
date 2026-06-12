"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugins exactly once across the app.
let registered = false;
export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}
registerGsap();

/** True when the user asked the OS to reduce motion. */
export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export { gsap, ScrollTrigger };

/**
 * Reveal a single element (and optional staggered children marked with
 * `data-reveal-item`) when it scrolls into view. Honors reduced-motion by
 * showing content instantly.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(opts?: {
  y?: number;
  blur?: boolean;
  start?: string;
  stagger?: number;
  delay?: number;
}) {
  const ref = useRef<T>(null);
  const {
    y = 28,
    blur = true,
    start = "top 82%",
    stagger = 0.08,
    delay = 0,
  } = opts ?? {};

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: 1 });
      gsap.set(el.querySelectorAll("[data-reveal-item]"), { autoAlpha: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll<HTMLElement>("[data-reveal-item]");
      const targets = items.length ? items : [el];

      gsap.set(targets, {
        autoAlpha: 0,
        y,
        filter: blur ? "blur(10px)" : "none",
      });

      ScrollTrigger.create({
        trigger: el,
        start,
        once: true,
        onEnter: () => {
          gsap.to(targets, {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1,
            delay,
            ease: "expo.out",
            stagger,
          });
        },
      });
    }, el);

    return () => ctx.revert();
  }, [y, blur, start, stagger, delay]);

  return ref;
}

/**
 * Magnetic hover effect — the element gently follows the cursor and springs
 * back on leave. Disabled on touch / reduced-motion.
 */
export function useMagnetic<T extends HTMLElement = HTMLButtonElement>(
  strength = 0.35
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches)
      return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const mx = e.clientX - (rect.left + rect.width / 2);
      const my = e.clientY - (rect.top + rect.height / 2);
      xTo(mx * strength);
      yTo(my * strength);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  return ref;
}

"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

interface Blob {
  color: string;
  size: number;
  top: string;
  left: string;
}

/** Slow-drifting blurred colour blobs that sit behind a section's content. */
export default function Aurora({ blobs }: { blobs: Blob[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("span").forEach((b, i) => {
        gsap.to(b, {
          x: () => gsap.utils.random(-60, 60),
          y: () => gsap.utils.random(-50, 50),
          scale: () => gsap.utils.random(0.85, 1.2),
          duration: gsap.utils.random(9, 14),
          delay: i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="aurora" aria-hidden="true">
      {blobs.map((b, i) => (
        <span
          key={i}
          style={{
            width: b.size,
            height: b.size,
            top: b.top,
            left: b.left,
            background: b.color,
          }}
        />
      ))}
    </div>
  );
}

"use client";

import { useReveal } from "@/lib/gsap";

/** Consistent eyebrow + title block used at the top of every section. */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  highlight,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
}) {
  const ref = useReveal<HTMLDivElement>({ y: 24 });

  return (
    <div ref={ref} className="mb-14">
      <span data-reveal-item className="section-eyebrow mb-4">
        {index} — {eyebrow}
      </span>
      <h2
        data-reveal-item
        className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
      >
        {title} <span className="gradient-text">{highlight}</span>
      </h2>
      {description && (
        <p
          data-reveal-item
          className="mt-4 max-w-xl text-sm md:text-base text-foreground/50 leading-relaxed"
        >
          {description}
        </p>
      )}
    </div>
  );
}

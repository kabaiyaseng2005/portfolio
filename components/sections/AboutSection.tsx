"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useButterfly } from "@/components/butterfly/ButterflyContext";

gsap.registerPlugin(ScrollTrigger);

const INTERESTS = [
  "Web Development",
  "UI/UX Design",
  "Open Source",
  "Technology",
];
const HOBBIES = ["Coding", "Photography", "Gaming", "Learning"];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const butterfly = useButterfly();

  useEffect(() => {
    if (!sectionRef.current || !photoRef.current || !bioRef.current) return;

    const ctx = gsap.context(() => {
      // Hide photo initially (will be "carried" in by butterfly)
      gsap.set(photoRef.current, { opacity: 0, scale: 0.7, x: -60 });
      gsap.set(bioRef.current, { opacity: 0, x: 60 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 55%",
        once: true,
        onEnter: () => {
          // Butterfly moves to where photo will appear
          const rect = photoRef.current!.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;

          // 1. Butterfly flies to photo pickup point (slightly left of photo)
          butterfly.moveTo(cx - 80, cy + 20, {
            duration: 1,
            ease: "power2.inOut",
            onComplete: () => {
              // 2. Photo appears beside butterfly
              gsap.to(photoRef.current, {
                opacity: 1,
                scale: 1,
                x: 0,
                duration: 1.4,
                ease: "expo.out",
              });
              // 3. Butterfly "carries" it — moves to final position and lifts off
              butterfly.moveTo(cx, cy - 90, {
                duration: 1.4,
                ease: "expo.out",
              });
            },
          });

          // Bio slides in from right slightly later
          gsap.to(bioRef.current, {
            opacity: 1,
            x: 0,
            duration: 1.2,
            ease: "expo.out",
            delay: 0.7,
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [butterfly]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-container"
      style={{
        background: `
          radial-gradient(ellipse 70% 60% at 0% 50%, oklch(0.28 0.04 225 / 0.4) 0%, transparent 65%),
          oklch(0.2303 0.0125 264.2926)
        `,
      }}
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section label */}
        <p className="text-xs font-mono tracking-[0.4em] text-primary/60 uppercase mb-3">
          01 — About
        </p>
        <h2 className="text-4xl md:text-5xl font-bold mb-14 text-foreground">
          Who I <span className="gradient-text">Am</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* LEFT — photo + CV */}
          <div className="flex flex-col items-center md:items-start gap-6">
            <div ref={photoRef} className="relative">
              {/* Profile photo container */}
              <div
                className="relative w-64 h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden glass border border-white/10"
                style={{
                  boxShadow: "0 30px 80px -20px oklch(0.5 0.1 264 / 0.4)",
                }}
              >
                {/* Placeholder avatar — replace src with actual photo when available */}
                {/* <div
                  className="w-full h-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, oklch(0.35 0.08 264), oklch(0.28 0.06 349))',
                  }}
                >
                  <span className="text-7xl font-black text-white/20 select-none">KB</span>
                </div> */}

               <img src="/profile.jpg" alt="" />

                {/* Overlay shimmer */}
                <div className="absolute inset-0 shimmer-line pointer-events-none" />
              </div>

              {/* Decorative corner accents */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-primary/60 rounded-tl-lg pointer-events-none" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-secondary/60 rounded-br-lg pointer-events-none" />
            </div>

            {/* Download CV */}
            <a
              href="/cv.pdf"
              download="KABAI_CV.pdf"
              className="
                flex items-center gap-3 px-6 py-3 rounded-full
                bg-primary text-primary-foreground font-semibold text-sm
                hover:bg-primary/80 hover:scale-105 transition-all duration-300
                shadow-lg shadow-primary/20
              "
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Download CV
            </a>

            {/* Quick stats */}
            <div className="flex gap-6 text-center">
              <div>
                <p className="text-2xl font-bold gradient-text">3+</p>
                <p className="text-xs text-foreground/50 mt-0.5">
                  Years Learning
                </p>
              </div>
              <div className="w-px bg-white/10" />
              <div>
                <p className="text-2xl font-bold gradient-text">10+</p>
                <p className="text-xs text-foreground/50 mt-0.5">
                  Projects Done
                </p>
              </div>
              <div className="w-px bg-white/10" />
              <div>
                <p className="text-2xl font-bold gradient-text">5+</p>
                <p className="text-xs text-foreground/50 mt-0.5">
                  Certificates
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT — bio */}
          <div ref={bioRef} className="flex flex-col gap-8">
            <div className="glass rounded-2xl p-6 md:p-8 border border-white/6 noise-bg">
              <h3 className="text-lg font-semibold text-primary mb-3">
                My Story
              </h3>
              {/* ── PLACEHOLDER — replace with actual bio ── */}
              <p className="text-foreground/70 leading-relaxed text-sm md:text-base">
                Hi, I&apos;m KABAI — a passionate front-end developer who loves
                building beautiful, performant web experiences. I believe every
                pixel matters and every interaction should feel magical.
              </p>
              <p className="text-foreground/60 leading-relaxed text-sm md:text-base mt-4">
                {/* ── SHORT BIO PLACEHOLDER — replace with your real story ── */}
                [Your personal story goes here — your background, what drives
                you, how you got into development, and what you aspire to
                achieve.]
              </p>
            </div>

            {/* Interests */}
            <div>
              <h3 className="text-sm font-semibold text-foreground/50 uppercase tracking-widest mb-3">
                Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 glass rounded-full text-xs font-medium border border-primary/20 text-primary/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Hobbies */}
            <div>
              <h3 className="text-sm font-semibold text-foreground/50 uppercase tracking-widest mb-3">
                Hobbies
              </h3>
              <div className="flex flex-wrap gap-2">
                {HOBBIES.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 glass rounded-full text-xs font-medium border border-secondary/20 text-secondary/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

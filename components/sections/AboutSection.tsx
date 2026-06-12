"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Download } from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import SectionHeading from "@/components/SectionHeading";
import Aurora from "@/components/effects/Aurora";
import { useButterfly } from "@/components/butterfly/ButterflyContext";

const INTERESTS = ["Web Development", "UI/UX Design", "Open Source", "Technology"];
const HOBBIES = ["Coding", "Photography", "Gaming", "Learning"];
const STATS = [
  { value: "3+", label: "Years Learning" },
  { value: "10+", label: "Projects Done" },
  { value: "5+", label: "Certificates" },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const butterfly = useButterfly();

  useEffect(() => {
    if (!sectionRef.current || !photoRef.current || !bioRef.current) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set([photoRef.current, bioRef.current], { autoAlpha: 1, x: 0, scale: 1 });
        return;
      }

      gsap.set(photoRef.current, { autoAlpha: 0, scale: 0.7, x: -60 });
      gsap.set(bioRef.current, { autoAlpha: 0, x: 60 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 55%",
        once: true,
        onEnter: () => {
          const rect = photoRef.current!.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;

          butterfly.moveTo(cx - 80, cy + 20, {
            duration: 1,
            ease: "power2.inOut",
            onComplete: () => {
              gsap.to(photoRef.current, {
                autoAlpha: 1, scale: 1, x: 0, duration: 1.4, ease: "expo.out",
              });
              butterfly.moveTo(cx, cy - 90, { duration: 1.4, ease: "expo.out" });
            },
          });

          gsap.to(bioRef.current, {
            autoAlpha: 1, x: 0, duration: 1.2, ease: "expo.out", delay: 0.7,
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [butterfly]);

  return (
    <section id="about" ref={sectionRef} className="section-container">
      <Aurora
        blobs={[
          { color: "oklch(0.82 0.1 225 / 0.4)", size: 460, top: "20%", left: "-5%" },
          { color: "oklch(0.8 0.13 349 / 0.3)", size: 380, top: "55%", left: "75%" },
        ]}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <SectionHeading index="01" eyebrow="About" title="Who I" highlight="Am" />

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* LEFT — photo + CV */}
          <div className="flex flex-col items-center md:items-start gap-8">
            <div ref={photoRef} className="relative">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden glass border border-white/10 glow-ring">
                <Image
                  src="/profile.jpg"
                  alt="Portrait of KABAI"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 16rem, 20rem"
                  priority
                />
                <div className="absolute inset-0 shimmer-line pointer-events-none" />
              </div>
              <div className="absolute -top-2 -left-2 w-9 h-9 border-t-2 border-l-2 border-primary/60 rounded-tl-xl pointer-events-none" />
              <div className="absolute -bottom-2 -right-2 w-9 h-9 border-b-2 border-r-2 border-secondary/60 rounded-br-xl pointer-events-none" />
            </div>

            <Button asChild className="h-11 px-6 rounded-full gap-2 shadow-lg shadow-primary/20 hover:scale-105">
              <a href="/cv.pdf" download="KABAI_CV.pdf">
                <Download className="size-4" />
                Download CV
              </a>
            </Button>

            {/* Quick stats */}
            <div className="flex items-center gap-5">
              {STATS.map((s, i) => (
                <div key={s.label} className="flex items-center gap-5">
                  {i > 0 && <Separator orientation="vertical" className="h-10" />}
                  <div className="text-center">
                    <p className="text-2xl md:text-3xl font-bold gradient-text">{s.value}</p>
                    <p className="text-xs text-foreground/50 mt-1">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — bio */}
          <div ref={bioRef} className="flex flex-col gap-8">
            <Card className="glass-card rounded-2xl gap-4 py-7 noise-bg">
              <div className="px-7">
                <h3 className="text-lg font-semibold text-primary mb-3">My Story</h3>
                <p className="text-foreground/70 leading-relaxed text-sm md:text-base">
                  Hi, I&apos;m KABAI — a passionate front-end developer who loves
                  building beautiful, performant web experiences. I believe every
                  pixel matters and every interaction should feel magical.
                </p>
                <p className="text-foreground/60 leading-relaxed text-sm md:text-base mt-4">
                  [Your personal story goes here — your background, what drives
                  you, how you got into development, and what you aspire to
                  achieve.]
                </p>
              </div>
            </Card>

            <div>
              <h3 className="text-sm font-semibold text-foreground/50 uppercase tracking-widest mb-3">
                Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((item) => (
                  <Badge key={item} variant="default" className="px-3 py-1.5">{item}</Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground/50 uppercase tracking-widest mb-3">
                Hobbies
              </h3>
              <div className="flex flex-wrap gap-2">
                {HOBBIES.map((item) => (
                  <Badge key={item} variant="secondary" className="px-3 py-1.5">{item}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

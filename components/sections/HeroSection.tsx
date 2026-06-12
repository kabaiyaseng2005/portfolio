'use client';

import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion, useMagnetic } from '@/lib/gsap';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Aurora from '@/components/effects/Aurora';
import { useButterfly } from '@/components/butterfly/ButterflyContext';

const MARQUEE = [
  'React', 'Next.js', 'TypeScript', 'Tailwind', 'GSAP', 'Figma',
  'UI / UX', 'JavaScript', 'Git', 'Open Source',
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const butterfly = useButterfly();

  const primaryBtn = useMagnetic<HTMLButtonElement>(0.4);
  const secondaryBtn = useMagnetic<HTMLButtonElement>(0.4);

  useEffect(() => {
    if (!headingRef.current) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // ── Floating particles ──────────────────────────────────────
      if (particlesRef.current && !reduced) {
        const section = sectionRef.current!;
        for (let i = 0; i < 22; i++) {
          const p = document.createElement('div');
          const size = Math.random() * 4 + 2;
          p.style.cssText = `
            position:absolute;width:${size}px;height:${size}px;border-radius:50%;
            background:oklch(${0.7 + Math.random() * 0.2} ${0.08 + Math.random() * 0.08} ${Math.random() > 0.5 ? '349' : '225'});
            left:${Math.random() * 100}%;top:${Math.random() * 100}%;opacity:0;pointer-events:none;`;
          section.appendChild(p);
          gsap.to(p, {
            y: -(80 + Math.random() * 120),
            x: (Math.random() - 0.5) * 80,
            opacity: Math.random() * 0.6 + 0.2,
            duration: 4 + Math.random() * 4,
            repeat: -1,
            delay: Math.random() * 5,
            ease: 'none',
            onRepeat() { gsap.set(p, { y: 0, opacity: 0 }); },
          });
        }
      }

      const chars = headingRef.current!.querySelectorAll('.char');

      if (reduced) {
        gsap.set([eyebrowRef.current, subRef.current, ctaRef.current, chars], { autoAlpha: 1, y: 0 });
        return;
      }

      // ── Masked entrance ─────────────────────────────────────────
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo(eyebrowRef.current, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 })
        .fromTo(
          chars,
          { yPercent: 120, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1, stagger: 0.04 },
          '-=0.3'
        )
        .fromTo(subRef.current, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9 }, '-=0.5')
        .fromTo(ctaRef.current, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 }, '-=0.5')
        .call(() => {
          const rect = headingRef.current!.getBoundingClientRect();
          butterfly.moveTo(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2 - 60,
            { duration: 1.8, ease: 'power3.inOut' }
          );
        }, [], '+=0.1');
    }, sectionRef);

    return () => ctx.revert();
  }, [butterfly]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden noise-bg"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.35 0.06 264 / 0.5) 0%, transparent 70%),
          oklch(0.2303 0.0125 264.2926)`,
      }}
    >
      <Aurora
        blobs={[
          { color: 'oklch(0.8 0.13 349 / 0.5)', size: 460, top: '8%', left: '8%' },
          { color: 'oklch(0.82 0.1 225 / 0.45)', size: 520, top: '40%', left: '62%' },
          { color: 'oklch(0.95 0.21 110 / 0.25)', size: 360, top: '64%', left: '28%' },
        ]}
      />

      {/* Glow rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[620px] h-[620px] rounded-full border border-primary/5 absolute" />
        <div className="w-[920px] h-[920px] rounded-full border border-primary/3 absolute" />
      </div>

      <div ref={particlesRef} className="absolute inset-0 pointer-events-none overflow-hidden" />

      {/* Main content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <div ref={eyebrowRef} className="flex justify-center mb-7 opacity-0">
          <Badge variant="outline" className="gap-2 px-4 py-1.5 text-[0.7rem] tracking-[0.3em] uppercase font-mono">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75 animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-secondary" />
            </span>
            Front-end Developer &amp; Creative
          </Badge>
        </div>

        {/* Heading — chars masked for reveal */}
        <h1
          ref={headingRef}
          className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-extrabold leading-[1.05] mb-8"
          aria-label="Welcome to KABAI world"
        >
          {['Welcome', 'to', 'KABAI', 'world'].map((w, wi) => (
            <span key={wi} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
              <span className={`char inline-block ${w === 'KABAI' ? 'gradient-text' : 'text-foreground'}`}>
                {w}
              </span>
            </span>
          ))}
        </h1>

        <p ref={subRef} className="opacity-0 max-w-xl mx-auto text-foreground/55 text-base md:text-lg leading-relaxed mb-9">
          I craft beautiful, performant web experiences where every pixel matters
          and every interaction feels a little magical.
        </p>

        {/* CTA buttons */}
        <div ref={ctaRef} className="opacity-0 flex flex-wrap items-center justify-center gap-4">
          <Button
            ref={primaryBtn}
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="h-12 px-8 rounded-full text-sm font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.03]"
          >
            View My Work
          </Button>
          <Button
            ref={secondaryBtn}
            variant="outline"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="h-12 px-8 rounded-full text-sm font-semibold glass border-white/15 hover:border-white/30"
          >
            Get In Touch
          </Button>
        </div>
      </div>

      {/* Tech marquee */}
      <div className="marquee absolute bottom-24 left-0 right-0 overflow-hidden mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee-track gap-8 text-foreground/25 text-sm font-mono">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} className="flex items-center gap-8">
              {t}<span className="text-primary/30">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/30 hover:text-foreground/60 transition-colors group"
        aria-label="Scroll down"
      >
        <span className="text-[0.65rem] font-mono tracking-widest uppercase">scroll</span>
        <div className="w-px h-9 bg-linear-to-b from-foreground/30 to-transparent group-hover:from-foreground/60 transition-all" />
      </button>
    </section>
  );
}

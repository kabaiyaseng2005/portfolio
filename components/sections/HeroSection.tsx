'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useButterfly } from '@/components/butterfly/ButterflyContext';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef  = useRef<HTMLHeadingElement>(null);
  const subRef      = useRef<HTMLParagraphElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const butterfly   = useButterfly();

  useEffect(() => {
    if (!headingRef.current || !subRef.current || !ctaRef.current) return;

    const ctx = gsap.context(() => {
      // ── Particles ─────────────────────────────────────────────
      if (particlesRef.current) {
        const section = sectionRef.current!;
        for (let i = 0; i < 25; i++) {
          const p = document.createElement('div');
          const size = Math.random() * 4 + 2;
          p.style.cssText = `
            position:absolute;
            width:${size}px;height:${size}px;
            border-radius:50%;
            background:oklch(${0.7 + Math.random() * 0.2} ${0.08 + Math.random() * 0.08} ${Math.random() > 0.5 ? '349' : '225'});
            left:${Math.random() * 100}%;
            top:${Math.random() * 100}%;
            opacity:0;
            pointer-events:none;
          `;
          section.appendChild(p);

          gsap.to(p, {
            y: -(80 + Math.random() * 120),
            x: (Math.random() - 0.5) * 80,
            opacity: Math.random() * 0.6 + 0.2,
            duration: 4 + Math.random() * 4,
            repeat: -1,
            yoyo: false,
            delay: Math.random() * 5,
            ease: 'none',
            onRepeat() {
              gsap.set(p, { y: 0, opacity: 0 });
            },
          });
        }
      }

      // ── Text entrance from left ────────────────────────────────
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      // Words split for stagger
      const words = headingRef.current!.querySelectorAll('.word');
      tl.fromTo(
        words,
        { x: -120, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.1, stagger: 0.12 }
      )
        .fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, '-=0.3')
        .fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.5')
        // ── After text settles, butterfly flies in from right ────
        .call(() => {
          if (!sectionRef.current) return;
          const rect = headingRef.current!.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2 - 60;
          // Place butterfly off-screen right first (already set on init)
          butterfly.moveTo(cx, cy, {
            duration: 1.8,
            ease: 'power3.inOut',
          });
        }, [], '+=0.1');
    }, sectionRef);

    return () => ctx.revert();
  }, [butterfly]);

  const handleScrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden noise-bg"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.35 0.06 264 / 0.5) 0%, transparent 70%),
          radial-gradient(ellipse 60% 50% at 100% 100%, oklch(0.3 0.08 349 / 0.35) 0%, transparent 60%),
          oklch(0.2303 0.0125 264.2926)
        `,
      }}
    >
      {/* Glow rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full border border-primary/5 absolute" />
        <div className="w-[900px] h-[900px] rounded-full border border-primary/[0.03] absolute" />
        <div
          className="w-80 h-80 rounded-full absolute opacity-20"
          style={{ background: 'radial-gradient(circle, oklch(0.8 0.13 349 / 0.3) 0%, transparent 70%)' }}
        />
      </div>

      <div ref={particlesRef} className="absolute inset-0 pointer-events-none overflow-hidden" />

      {/* Main content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        {/* Eyebrow */}
        <p className="text-xs font-mono tracking-[0.4em] text-primary/70 uppercase mb-6 opacity-0"
           style={{ animation: 'none' }}
           ref={subRef}>
          Front‑end Developer &amp; Creative
        </p>

        {/* Heading — words are split for per-word animation */}
        <h1
          ref={headingRef}
          className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-extrabold leading-tight mb-8"
          aria-label="Welcome to KABAI world"
        >
          {['Welcome', 'to', 'KABAI', 'world'].map((w, i) => (
            <span
              key={i}
              className={`word inline-block mr-[0.25em] ${
                w === 'KABAI' ? 'gradient-text' : 'text-foreground'
              }`}
            >
              {w}
            </span>
          ))}
        </h1>

        {/* CTA buttons */}
        <div ref={ctaRef} className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/80 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
          >
            View My Work
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 glass border border-white/15 text-foreground/80 font-semibold rounded-full hover:text-foreground hover:border-white/30 transition-all duration-300 hover:scale-105"
          >
            Get In Touch
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/30 hover:text-foreground/60 transition-colors group"
        aria-label="Scroll down"
      >
        <span className="text-xs font-mono tracking-widest uppercase">scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-foreground/30 to-transparent group-hover:from-foreground/60 transition-all" />
      </button>
    </section>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';
import SectionHeading from '@/components/SectionHeading';
import Aurora from '@/components/effects/Aurora';
import { useButterfly } from '@/components/butterfly/ButterflyContext';

interface ContactItem {
  id: string;
  label: string;
  value: string;
  icon: string;
  href?: string;
  color: string;
  orbitRadius: number;
  orbitDuration: number;
  startAngle: number;
  reverse?: boolean;
}

const CONTACTS: ContactItem[] = [
  { id: 'facebook', label: 'Facebook', value: 'kabai.yaseng.7', icon: '📘', href: 'https://web.facebook.com/kabai.yaseng.7', color: 'oklch(0.65 0.15 240)', orbitRadius: 130, orbitDuration: 18, startAngle: 0, reverse: false },
  { id: 'phone', label: 'Phone', value: '02099846715', icon: '📞', href: 'tel:02099846715', color: 'oklch(0.7 0.18 142)', orbitRadius: 165, orbitDuration: 24, startAngle: 120, reverse: true },
  { id: 'github', label: 'GitHub', value: 'kabaiyaseng2005', icon: '🐙', href: 'https://github.com/kabaiyaseng2005', color: 'oklch(0.75 0.05 264)', orbitRadius: 110, orbitDuration: 14, startAngle: 240, reverse: false },
];

function ContactOrbit({ item }: { item: ContactItem }) {
  const [hovered, setHovered] = useState(false);
  const orbitRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const orbit = orbitRef.current;
    const dot = dotRef.current;
    if (!orbit || !dot) return;

    const r = item.orbitRadius;
    const dir = item.reverse ? -1 : 1;
    const proxy = { a: (item.startAngle * Math.PI) / 180 };

    const place = () => {
      gsap.set(orbit, { x: Math.cos(proxy.a) * r, y: Math.sin(proxy.a) * r });
      gsap.set(dot, { rotation: (-proxy.a * 180) / Math.PI }); // keep upright
    };
    place();

    if (prefersReducedMotion()) return;

    tweenRef.current = gsap.to(proxy, {
      a: proxy.a + dir * Math.PI * 2,
      duration: item.orbitDuration,
      ease: 'none',
      repeat: -1,
      onUpdate: place,
    });

    return () => {
      tweenRef.current?.kill();
    };
  }, [item]);

  const handleEnter = () => {
    setHovered(true);
    tweenRef.current?.pause();
  };
  const handleLeave = () => {
    setHovered(false);
    tweenRef.current?.resume();
  };

  return (
    <div ref={orbitRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ willChange: 'transform' }}>
      <div ref={dotRef} className="relative" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
        <div
          className={`w-14 h-14 rounded-full flex items-center justify-center text-xl border-2 transition-all duration-300 cursor-pointer ${hovered ? 'scale-125' : 'scale-100'}`}
          style={{
            background: hovered ? `${item.color}25` : `${item.color}15`,
            borderColor: `${item.color}${hovered ? 'cc' : '55'}`,
            boxShadow: hovered ? `0 0 24px 6px ${item.color}44` : `0 0 8px 2px ${item.color}22`,
          }}
        >
          <span className="select-none">{item.icon}</span>
        </div>

        {hovered && (
          <div className="absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 glass-strong rounded-2xl p-3 border border-white/10 shadow-2xl z-30" style={{ minWidth: 160, pointerEvents: 'none' }}>
            <p className="text-xs font-bold text-foreground mb-0.5">{item.label}</p>
            <p className="text-[11px] text-foreground/50 mb-2">{item.value}</p>
            {item.href && <p className="text-[10px] text-primary/70 font-mono">↗ click to visit</p>}
          </div>
        )}

        {item.href && (
          <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="absolute inset-0 rounded-full" aria-label={item.label} />
        )}
      </div>
    </div>
  );
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbitAreaRef = useRef<HTMLDivElement>(null);
  const butterfly = useButterfly();

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 60%',
        once: true,
        onEnter: () => {
          const rect = sectionRef.current!.getBoundingClientRect();
          butterfly.moveTo(rect.width / 2, rect.top + 100, { duration: 1.5, ease: 'power3.inOut' });
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [butterfly]);

  return (
    <section id="contact" ref={sectionRef} className="section-container">
      <Aurora
        blobs={[
          { color: 'oklch(0.8 0.13 349 / 0.35)', size: 520, top: '25%', left: '30%' },
          { color: 'oklch(0.7 0.18 142 / 0.25)', size: 360, top: '55%', left: '60%' },
        ]}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col items-center text-center">
        <SectionHeading index="05" eyebrow="Contact" title="Get In" highlight="Touch" />
        <p className="text-foreground/50 text-sm -mt-8 mb-8 max-w-md">
          Hover over the orbiting icons to learn more. Click to connect.
        </p>

        {/* Orbit arena */}
        <div ref={orbitAreaRef} className="relative flex items-center justify-center" style={{ width: 420, height: 420 }}>
          {CONTACTS.map((c) => (
            <div
              key={`ring-${c.id}`}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
              style={{ width: c.orbitRadius * 2, height: c.orbitRadius * 2, border: `1px dashed ${c.color}22` }}
            />
          ))}

          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center z-10"
            style={{
              width: 80, height: 80,
              background: 'radial-gradient(circle, oklch(0.4 0.06 349 / 0.4), oklch(0.28 0.04 264 / 0.2))',
              border: '1px solid oklch(0.6 0.08 349 / 0.3)',
              boxShadow: '0 0 30px oklch(0.6 0.1 349 / 0.2)',
            }}
          >
            <span className="text-2xl select-none">✉️</span>
          </div>

          {CONTACTS.map((c) => (
            <ContactOrbit key={c.id} item={c} />
          ))}
        </div>

        {/* Mobile fallback */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 md:hidden">
          {CONTACTS.map((c) => (
            <a
              key={c.id}
              href={c.href}
              target={c.href?.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-5 py-3 glass rounded-full border border-white/10 text-sm font-medium text-foreground/70 hover:text-foreground transition-all duration-200 hover:scale-105"
            >
              <span className="text-lg">{c.icon}</span>
              <span>{c.label}</span>
            </a>
          ))}
        </div>

        <p className="mt-16 text-xs text-foreground/25 font-mono">
          Built with Next.js · TypeScript · GSAP · shadcn/ui
        </p>
      </div>
    </section>
  );
}

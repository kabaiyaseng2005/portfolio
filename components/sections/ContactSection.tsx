'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useButterfly } from '@/components/butterfly/ButterflyContext';

gsap.registerPlugin(ScrollTrigger);

interface ContactItem {
  id: string;
  label: string;
  value: string;
  icon: string;
  href?: string;
  color: string;
  orbitRadius: number;
  orbitDuration: number;
  startAngle: number; // degrees
  reverse?: boolean;
}

const CONTACTS: ContactItem[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    value: 'kabai.yaseng.7',
    icon: '📘',
    href: 'https://web.facebook.com/kabai.yaseng.7',
    color: 'oklch(0.65 0.15 240)',
    orbitRadius: 130,
    orbitDuration: 18,
    startAngle: 0,
    reverse: false,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '02099846715',
    icon: '📞',
    href: 'tel:02099846715',
    color: 'oklch(0.7 0.18 142)',
    orbitRadius: 165,
    orbitDuration: 24,
    startAngle: 120,
    reverse: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'kabaiyaseng2005',
    icon: '🐙',
    href: 'https://github.com/kabaiyaseng2005',
    color: 'oklch(0.75 0.05 264)',
    orbitRadius: 110,
    orbitDuration: 14,
    startAngle: 240,
    reverse: false,
  },
];

function ContactOrbit({ item }: { item: ContactItem }) {
  const [hovered, setHovered] = useState(false);
  const orbitRef = useRef<HTMLDivElement>(null);
  const dotRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!orbitRef.current || !dotRef.current) return;

    const duration = item.orbitDuration;
    const startRad = (item.startAngle * Math.PI) / 180;
    const r        = item.orbitRadius;

    // Animate via x/y directly (no CSS @keyframes needed — GSAP handles it)
    const tl = gsap.timeline({ repeat: -1, paused: false });

    // Create a full orbit using multiple points
    const steps = 60;
    for (let s = 0; s <= steps; s++) {
      const angle  = startRad + (((item.reverse ? -1 : 1) * s) / steps) * Math.PI * 2;
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      tl.to(
        orbitRef.current,
        {
          x,
          y,
          duration: duration / steps,
          ease: 'none',
          // Counter-rotate the dot to keep it upright
          onUpdate() {
            if (dotRef.current) {
              gsap.set(dotRef.current, { rotation: item.reverse ? (s / steps) * 360 : -(s / steps) * 360 });
            }
          },
        },
        s === 0 ? 0 : `>0`
      );
    }

    // Set initial position
    gsap.set(orbitRef.current, {
      x: Math.cos(startRad) * r,
      y: Math.sin(startRad) * r,
    });

    return () => {
      tl.kill();
    };
  }, [item]);

  // Pause/resume orbit on hover
  useEffect(() => {
    const el = orbitRef.current;
    if (!el) return;
    const tl = (gsap.getById ? gsap.getById : null);
    // Use GSAP's global timeline control
    if (hovered) {
      gsap.globalTimeline.timeScale(0);
    }
    // Use per-element approach instead
  }, [hovered]);

  // Better pause: use GSAP tween targeting the element
  const handleMouseEnter = () => {
    setHovered(true);
    if (orbitRef.current) {
      gsap.getTweensOf(orbitRef.current).forEach((t) => t.pause());
    }
  };
  const handleMouseLeave = () => {
    setHovered(false);
    if (orbitRef.current) {
      gsap.getTweensOf(orbitRef.current).forEach((t) => t.resume());
    }
  };

  return (
    <div
      ref={orbitRef}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ willChange: 'transform' }}
    >
      <div
        ref={dotRef}
        className="relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Circle button */}
        <div
          className={`
            w-14 h-14 rounded-full flex items-center justify-center text-xl
            border-2 transition-all duration-300 cursor-pointer
            ${hovered ? 'scale-125' : 'scale-100'}
          `}
          style={{
            background: hovered ? `${item.color}25` : `${item.color}15`,
            borderColor: `${item.color}${hovered ? 'cc' : '55'}`,
            boxShadow: hovered ? `0 0 24px 6px ${item.color}44` : `0 0 8px 2px ${item.color}22`,
          }}
        >
          <span className="select-none">{item.icon}</span>
        </div>

        {/* Tooltip on hover */}
        {hovered && (
          <div
            className="absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 glass-strong rounded-2xl p-3 border border-white/10 shadow-2xl z-30"
            style={{ minWidth: 160, pointerEvents: 'none' }}
          >
            <p className="text-xs font-bold text-foreground mb-0.5">{item.label}</p>
            <p className="text-[11px] text-foreground/50 mb-2">{item.value}</p>
            {item.href && (
              <p className="text-[10px] text-primary/70 font-mono">↗ click to visit</p>
            )}
          </div>
        )}

        {/* Clickable link overlay */}
        {item.href && (
          <a
            href={item.href}
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="absolute inset-0 rounded-full"
            aria-label={item.label}
          />
        )}
      </div>
    </div>
  );
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbitAreaRef = useRef<HTMLDivElement>(null);
  const butterfly  = useButterfly();

  // Butterfly moves to contact section, orbits area entrances
  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 60%',
        once: true,
        onEnter: () => {
          const rect = sectionRef.current!.getBoundingClientRect();
          butterfly.moveTo(rect.width / 2, rect.top + 100, {
            duration: 1.5,
            ease: 'power3.inOut',
          });
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [butterfly]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-container"
      style={{
        background: `
          radial-gradient(ellipse 70% 70% at 50% 50%, oklch(0.26 0.04 349 / 0.3) 0%, transparent 70%),
          oklch(0.2303 0.0125 264.2926)
        `,
      }}
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center text-center">
        <p className="text-xs font-mono tracking-[0.4em] text-primary/60 uppercase mb-3">05 — Contact</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="text-foreground/50 text-sm mb-6 max-w-md">
          Hover over the orbiting icons to learn more. Click to connect.
        </p>

        {/* Orbit arena */}
        <div
          ref={orbitAreaRef}
          className="relative flex items-center justify-center"
          style={{ width: 420, height: 420 }}
        >
          {/* Orbit trace rings */}
          {CONTACTS.map((c) => (
            <div
              key={`ring-${c.id}`}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
              style={{
                width:  c.orbitRadius * 2,
                height: c.orbitRadius * 2,
                border: `1px dashed ${c.color}22`,
              }}
            />
          ))}

          {/* Center core */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center z-10"
            style={{
              width: 80,
              height: 80,
              background: 'radial-gradient(circle, oklch(0.4 0.06 349 / 0.4), oklch(0.28 0.04 264 / 0.2))',
              border: '1px solid oklch(0.6 0.08 349 / 0.3)',
              boxShadow: '0 0 30px oklch(0.6 0.1 349 / 0.2)',
            }}
          >
            <span className="text-2xl select-none">✉️</span>
          </div>

          {/* Orbiting contact items */}
          {CONTACTS.map((c) => (
            <ContactOrbit key={c.id} item={c} />
          ))}
        </div>

        {/* Contact list (fallback / mobile) */}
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

        {/* Footer note */}
        <p className="mt-16 text-xs text-foreground/25 font-mono">
          Built with Next.js · TypeScript · GSAP · shadcn/ui
        </p>
      </div>
    </section>
  );
}

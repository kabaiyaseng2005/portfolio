'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useButterfly } from '@/components/butterfly/ButterflyContext';

gsap.registerPlugin(ScrollTrigger);

interface Skill {
  name: string;
  icon: string;    // devicons CDN path
  color: string;   // accent color for glow
  level: number;   // 1–5
  desc: string;
}

const HARD_SKILLS: Skill[] = [
  {
    name: 'HTML',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    color: '#e34f26',
    level: 5,
    desc: 'Semantic, accessible markup. Strong foundation for all web projects.',
  },
  {
    name: 'CSS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    color: '#1572b6',
    level: 4,
    desc: 'Responsive layouts, animations, custom properties & modern CSS features.',
  },
  {
    name: 'Tailwind',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
    color: '#06b6d4',
    level: 4,
    desc: 'Utility-first CSS framework for rapid, consistent UI development.',
  },
  {
    name: 'Next.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    color: '#ffffff',
    level: 4,
    desc: 'Full-stack React framework. App Router, SSR, SSG, and API routes.',
  },
  {
    name: 'JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    color: '#f7df1e',
    level: 4,
    desc: 'ES2024+, async/await, DOM manipulation, event-driven architecture.',
  },
  {
    name: 'React',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    color: '#61dafb',
    level: 4,
    desc: 'Component architecture, hooks, context, and performance optimisation.',
  },
  {
    name: 'TypeScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    color: '#3178c6',
    level: 3,
    desc: 'Type-safe development — interfaces, generics, and type narrowing.',
  },
  {
    name: 'Git',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    color: '#f05032',
    level: 4,
    desc: 'Version control, branching strategy, and collaborative workflows.',
  },
  {
    name: 'GitHub',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    color: '#ffffff',
    level: 4,
    desc: 'Open-source contributions, pull requests, and CI/CD via Actions.',
  },
  {
    name: 'Figma',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
    color: '#f24e1e',
    level: 3,
    desc: 'UI design, prototyping, design tokens, and dev handoff.',
  },
];

const SOFT_SKILLS = [
  { name: 'Communication', icon: '💬', desc: 'Clear & concise written and verbal communication with teams and stakeholders.' },
  { name: 'Teamwork',       icon: '🤝', desc: 'Collaborative mindset — listening, sharing ideas, and supporting teammates.' },
];

const LEVEL_LABELS = ['Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert'];

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="skill-card relative flex flex-col items-center gap-3 p-4 glass rounded-2xl border border-white/[0.07] cursor-default"
      style={{ opacity: 0 }}  /* GSAP reveals this */
      data-skill-card
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Tooltip */}
      <div
        className={`
          skill-tooltip glass-strong rounded-xl p-3 border border-white/10 shadow-2xl z-20
          transition-opacity duration-200 ${hovered ? 'opacity-100' : 'opacity-0'}
        `}
        style={{ width: 190 }}
      >
        <p className="text-xs font-bold text-foreground mb-1">{skill.name}</p>
        <p className="text-[11px] text-foreground/60 leading-relaxed mb-2">{skill.desc}</p>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((l) => (
            <div
              key={l}
              className="h-1.5 flex-1 rounded-full transition-all duration-300"
              style={{ background: l <= skill.level ? skill.color : 'oklch(0.3 0 0)' }}
            />
          ))}
        </div>
        <p className="text-[10px] text-foreground/40 mt-1">{LEVEL_LABELS[skill.level - 1]}</p>
      </div>

      {/* Icon */}
      <div
        className="w-14 h-14 flex items-center justify-center rounded-xl transition-all duration-300"
        style={{
          background: hovered ? `${skill.color}18` : 'oklch(0.28 0.02 264 / 0.6)',
          boxShadow: hovered ? `0 0 20px 4px ${skill.color}40` : 'none',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={skill.icon} alt={skill.name} className="w-9 h-9 object-contain" loading="lazy" />
      </div>

      {/* Label */}
      <span className="text-xs font-medium text-foreground/70 text-center">{skill.name}</span>
    </div>
  );
}

export default function SkillsSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const gridRef     = useRef<HTMLDivElement>(null);
  const butterfly   = useButterfly();

  useEffect(() => {
    if (!sectionRef.current || !gridRef.current) return;

    const ctx = gsap.context(() => {
      const cards = Array.from(gridRef.current!.querySelectorAll('[data-skill-card]')) as HTMLElement[];

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 55%',
        once: true,
        onEnter: () => {
          // Butterfly flies from left to right across the skill grid, dropping each logo
          const rects = cards.map((c) => {
            const r = c.getBoundingClientRect();
            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
          });

          // Start butterfly at left edge of grid
          const firstRect = gridRef.current!.getBoundingClientRect();
          butterfly.setPos(-100, firstRect.top + firstRect.height / 2);

          const tl = gsap.timeline();

          cards.forEach((card, i) => {
            const pt = rects[i];
            tl
              .to(butterfly.ref.current, {
                x: pt.x,
                y: pt.y - 50,
                duration: 0.45,
                ease: 'power2.out',
              })
              .to(
                card,
                {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.4,
                  ease: 'back.out(1.4)',
                },
                '<0.15'
              );
          });

          // Butterfly rests above the grid after
          const last = rects[rects.length - 1];
          tl.to(butterfly.ref.current, {
            x: last.x + 60,
            y: last.y - 100,
            duration: 0.8,
            ease: 'power2.inOut',
          });
        },
      });

      // Cards start hidden with a drop offset
      gsap.set('[data-skill-card]', { opacity: 0, y: -20, scale: 0.85 });
    }, sectionRef);

    return () => ctx.revert();
  }, [butterfly]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section-container"
      style={{
        background: `
          radial-gradient(ellipse 70% 60% at 100% 30%, oklch(0.27 0.04 349 / 0.4) 0%, transparent 65%),
          oklch(0.2303 0.0125 264.2926)
        `,
      }}
    >
      <div className="max-w-7xl mx-auto w-full">
        <p className="text-xs font-mono tracking-[0.4em] text-primary/60 uppercase mb-3">02 — Skills</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-14">
          What I <span className="gradient-text">Know</span>
        </h2>

        {/* Hard skills grid */}
        <div className="mb-16">
          <h3 className="text-sm font-semibold text-foreground/40 uppercase tracking-widest mb-6">
            Technical Skills
          </h3>
          <div
            ref={gridRef}
            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 md:gap-4"
          >
            {HARD_SKILLS.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} />
            ))}
          </div>
        </div>

        {/* Soft skills */}
        <div>
          <h3 className="text-sm font-semibold text-foreground/40 uppercase tracking-widest mb-6">
            Soft Skills
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
            {SOFT_SKILLS.map((s) => (
              <div
                key={s.name}
                className="glass rounded-2xl p-5 border border-white/[0.07] flex items-start gap-4 hover:border-primary/20 transition-colors duration-300"
              >
                <div className="text-3xl mt-0.5 select-none">{s.icon}</div>
                <div>
                  <p className="font-semibold text-foreground mb-1">{s.name}</p>
                  <p className="text-xs text-foreground/55 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

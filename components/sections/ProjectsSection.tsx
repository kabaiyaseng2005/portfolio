'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useButterfly } from '@/components/butterfly/ButterflyContext';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  gradient: string;
}

/* ── PLACEHOLDER PROJECTS — replace with your real ones ── */
const PROJECTS: Project[] = [
  {
    title: 'Project One',
    description:
      'A full-stack web application built with Next.js and TypeScript. Features user authentication, real-time data, and a beautiful responsive UI.',
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'PostgreSQL'],
    github: 'https://github.com/kabaiyaseng2005',
    live: '#',
    gradient: 'from-primary/20 via-transparent to-transparent',
  },
  {
    title: 'Project Two',
    description:
      'Interactive data visualisation dashboard. Displays live analytics with smooth chart animations and filterable data tables.',
    tech: ['React', 'JavaScript', 'CSS', 'REST API'],
    github: 'https://github.com/kabaiyaseng2005',
    live: '#',
    gradient: 'from-secondary/20 via-transparent to-transparent',
  },
  {
    title: 'Project Three',
    description:
      'Mobile-first e-commerce UI prototype designed in Figma and implemented pixel-perfect in React with full cart functionality.',
    tech: ['React', 'Tailwind', 'Figma', 'TypeScript'],
    github: 'https://github.com/kabaiyaseng2005',
    gradient: 'from-accent/20 via-transparent to-transparent',
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <div
      data-project-card
      className="relative glass rounded-3xl border border-white/[0.07] overflow-hidden group cursor-default noise-bg"
      style={{ opacity: 0, scale: 1.08 }}
    >
      {/* Gradient header band */}
      <div
        className={`h-2 w-full bg-gradient-to-r ${project.gradient}`}
        style={{ background: `linear-gradient(90deg, ${['oklch(0.8 0.13 349)', 'oklch(0.74 0.23 143)', 'oklch(0.97 0.21 110)'][index % 3]}, transparent)` }}
      />

      <div className="p-6 md:p-8">
        {/* Number badge */}
        <span className="text-xs font-mono text-foreground/30 mb-4 block">
          {String(index + 1).padStart(2, '0')}
        </span>

        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
          {project.title}
        </h3>

        <p className="text-sm text-foreground/60 leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/5 border border-white/10 text-foreground/60"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-foreground/50 hover:text-foreground transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-primary/70 hover:text-primary transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Live Demo
            </a>
          )}
        </div>
      </div>

      {/* Hover glow border */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 0 1px oklch(0.8 0.13 349 / 0.2)' }}
      />
    </div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const butterfly  = useButterfly();

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = Array.from(sectionRef.current!.querySelectorAll('[data-project-card]')) as HTMLElement[];

      // Initial state
      gsap.set(cards, { opacity: 0, scale: 1.08, y: 30 });

      // ScrollTrigger for each card — zoom-out + fade-in
      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 80%',
          onEnter: () => {
            gsap.to(card, {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.9,
              ease: 'expo.out',
              delay: i * 0.1,
            });
          },
          onLeaveBack: () => {
            gsap.to(card, { opacity: 0, scale: 1.08, y: 30, duration: 0.5, ease: 'power2.in' });
          },
        });
      });

      // Butterfly moves to top of section on enter
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 50%',
        onEnter: () => {
          const rect = sectionRef.current!.getBoundingClientRect();
          butterfly.moveTo(rect.width * 0.85, rect.top + 80, {
            duration: 1.4,
            ease: 'power3.inOut',
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [butterfly]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-container"
      style={{
        background: `
          radial-gradient(ellipse 60% 50% at 50% 100%, oklch(0.26 0.05 264 / 0.5) 0%, transparent 65%),
          oklch(0.2303 0.0125 264.2926)
        `,
      }}
    >
      <div className="max-w-7xl mx-auto w-full">
        <p className="text-xs font-mono tracking-[0.4em] text-primary/60 uppercase mb-3">03 — Projects</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          My <span className="gradient-text">Work</span>
        </h2>
        <p className="text-foreground/50 text-sm mb-14 max-w-lg">
          {/* ── PLACEHOLDER — replace with actual project list ── */}
          A selection of projects I&apos;ve built. Detailed project data and screenshots will be
          added soon.
        </p>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

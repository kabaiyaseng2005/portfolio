'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';
import { GithubIcon } from '@/components/icons';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SectionHeading from '@/components/SectionHeading';
import Aurora from '@/components/effects/Aurora';
import { useButterfly } from '@/components/butterfly/ButterflyContext';

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  accent: string;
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
    accent: 'oklch(0.8 0.13 349)',
  },
  {
    title: 'Project Two',
    description:
      'Interactive data visualisation dashboard. Displays live analytics with smooth chart animations and filterable data tables.',
    tech: ['React', 'JavaScript', 'CSS', 'REST API'],
    github: 'https://github.com/kabaiyaseng2005',
    live: '#',
    accent: 'oklch(0.74 0.23 143)',
  },
  {
    title: 'Project Three',
    description:
      'Mobile-first e-commerce UI prototype designed in Figma and implemented pixel-perfect in React with full cart functionality.',
    tech: ['React', 'Tailwind', 'Figma', 'TypeScript'],
    github: 'https://github.com/kabaiyaseng2005',
    accent: 'oklch(0.97 0.21 110)',
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Card
      data-project-card
      className="group relative glass-card rounded-3xl gap-0 py-0 overflow-hidden noise-bg"
      style={{ opacity: 0 }}
    >
      {/* Accent header band */}
      <div
        className="h-1.5 w-full"
        style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }}
      />

      <div className="p-6 md:p-8">
        <span className="text-xs font-mono text-foreground/30 mb-4 block">
          {String(index + 1).padStart(2, '0')}
        </span>

        <h3 className="text-xl font-bold text-foreground mb-3 transition-colors duration-300 group-hover:text-primary">
          {project.title}
        </h3>

        <p className="text-sm text-foreground/60 leading-relaxed mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <Badge key={t} variant="outline">{t}</Badge>
          ))}
        </div>

        <div className="flex gap-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-foreground/50 hover:text-foreground transition-colors duration-200"
            >
              <GithubIcon className="size-4" />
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
              <ArrowUpRight className="size-4" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const butterfly = useButterfly();

  useEffect(() => {
    if (!sectionRef.current) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const cards = Array.from(sectionRef.current!.querySelectorAll('[data-project-card]')) as HTMLElement[];

      if (reduced) {
        gsap.set(cards, { opacity: 1, scale: 1, y: 0 });
        return;
      }

      gsap.set(cards, { opacity: 0, scale: 1.08, y: 30 });

      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 80%',
          onEnter: () => {
            gsap.to(card, { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'expo.out', delay: i * 0.1 });
          },
          onLeaveBack: () => {
            gsap.to(card, { opacity: 0, scale: 1.08, y: 30, duration: 0.5, ease: 'power2.in' });
          },
        });
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 50%',
        onEnter: () => {
          const rect = sectionRef.current!.getBoundingClientRect();
          butterfly.moveTo(rect.width * 0.85, rect.top + 80, { duration: 1.4, ease: 'power3.inOut' });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [butterfly]);

  return (
    <section id="projects" ref={sectionRef} className="section-container">
      <Aurora
        blobs={[
          { color: 'oklch(0.8 0.13 349 / 0.35)', size: 440, top: '15%', left: '10%' },
          { color: 'oklch(0.82 0.1 225 / 0.35)', size: 420, top: '60%', left: '70%' },
        ]}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="My"
          highlight="Work"
          description="A selection of projects I've built. Detailed project data and screenshots will be added soon."
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

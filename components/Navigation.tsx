'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Home',       href: '#hero' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  // Fade in nav on mount
  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
    );
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((n) => n.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[min(100%-1.5rem,72rem)]"
    >
      <div className="glass-strong rounded-full px-3 md:px-4 h-13 py-1.5 flex items-center justify-between shadow-lg shadow-black/20">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('#hero')}
          className="px-3 text-lg font-bold gradient-text tracking-wide select-none"
          data-magnetic
        >
          KABAI
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.href.slice(1);
            return (
              <li key={item.href} className="relative">
                <button
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    'relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-300',
                    active
                      ? 'text-primary-foreground'
                      : 'text-foreground/60 hover:text-foreground'
                  )}
                >
                  {active && (
                    <span className="absolute inset-0 -z-10 rounded-full bg-primary shadow-md shadow-primary/30 animate-[fadeIn_.3s_ease]" />
                  )}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2.5 mr-1 rounded-full hover:bg-white/5 transition-colors"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={cn('block w-5 h-0.5 bg-foreground/70 transition-transform duration-300', menuOpen && 'translate-y-2 rotate-45')} />
          <span className={cn('block w-5 h-0.5 bg-foreground/70 transition-opacity duration-300', menuOpen && 'opacity-0')} />
          <span className={cn('block w-5 h-0.5 bg-foreground/70 transition-transform duration-300', menuOpen && '-translate-y-2 -rotate-45')} />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={cn(
          'md:hidden mt-2 glass-strong rounded-2xl overflow-hidden transition-all duration-300',
          menuOpen ? 'max-h-96 py-2 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.href}
            onClick={() => handleNavClick(item.href)}
            className={cn(
              'block w-full text-left px-6 py-3 text-sm font-medium transition-colors',
              activeSection === item.href.slice(1)
                ? 'text-primary'
                : 'text-foreground/60 hover:text-foreground'
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

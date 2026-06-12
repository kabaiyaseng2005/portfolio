'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { Button } from '@/components/ui/button';
import SectionHeading from '@/components/SectionHeading';
import Aurora from '@/components/effects/Aurora';
import { useButterfly } from '@/components/butterfly/ButterflyContext';

/* ── Book data ──────────────────────────────────── */
interface Spread {
  left: { src: string; caption: string } | null;
  right: { src: string; caption: string } | null;
}

const EXPERIENCE_SPREADS: Spread[] = [
  { left: { src: '/experience/COV_conneting.jpeg', caption: 'COV Connecting Event' }, right: { src: '/experience/KLAB_EXPER_COURSE.jpeg', caption: 'KLAB Experience Course' } },
  { left: { src: '/experience/lanog3.jpeg', caption: 'LANOG 3 Conference' }, right: { src: '/experience/makerthon.jpeg', caption: 'Makerthon Competition' } },
  { left: { src: '/experience/maker_fair.jpeg', caption: 'Maker Fair Exhibition' }, right: { src: '/experience/STELLA.jpeg', caption: 'STELLA Program' } },
];

const CERT_SPREADS: Spread[] = [
  { left: { src: '/certificates/108_job.jpeg', caption: 'Job Certificate' }, right: { src: '/certificates/20260610_154628.png', caption: 'Certificate 2' } },
  { left: { src: '/certificates/20260610_154646.png', caption: 'Certificate 3' }, right: { src: '/certificates/20260610_154742.jpg.jpeg', caption: 'Certificate 4' } },
  { left: { src: '/certificates/20260610_154815.png', caption: 'Certificate 5' }, right: { src: '/certificates/20260610_154932.png', caption: 'Certificate 6' } },
  { left: { src: '/certificates/20260610_155000.png', caption: 'Certificate 7' }, right: { src: '/certificates/20260610_155020.png', caption: 'Certificate 8' } },
  { left: { src: '/certificates/20260610_155043.png', caption: 'Certificate 9' }, right: { src: '/certificates/20260610_155058.png', caption: 'Certificate 10' } },
  { left: { src: '/certificates/LANOG_CER.png', caption: 'LANOG Certificate' }, right: null },
];

type BookId = 'experience' | 'certificates';

/* ── Closed book ────────────────────────────────── */
function ClosedBook({
  id, title, subtitle, color, onClick, bookRef,
}: {
  id: BookId;
  title: string;
  subtitle: string;
  color: string;
  onClick: () => void;
  bookRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div ref={bookRef} data-book={id} onClick={onClick} className="cursor-pointer group select-none" style={{ perspective: '800px' }}>
      <div className="relative transition-transform duration-500 group-hover:-translate-y-3" style={{ transformStyle: 'preserve-3d' }}>
        <div
          className="relative w-44 md:w-52 rounded-r-xl overflow-hidden"
          style={{
            height: 240,
            background: `linear-gradient(145deg, ${color}dd, ${color}88)`,
            boxShadow: `-8px 8px 28px rgba(0,0,0,0.55), inset -4px 0 12px rgba(0,0,0,0.15), 4px 0 0 ${color}66`,
          }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-4" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.35), transparent)' }} />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3 text-2xl" style={{ background: 'rgba(255,255,255,0.15)' }}>
              {id === 'experience' ? '📸' : '🏆'}
            </div>
            <h3 className="text-sm font-bold text-white leading-tight mb-1">{title}</h3>
            <p className="text-[10px] text-white/60">{subtitle}</p>
          </div>
          <div className="absolute bottom-4 left-6 right-6 h-px bg-white/10" />
          <div className="absolute bottom-6 left-6 right-6 h-px bg-white/10" />
          <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-[9px] text-white/50 font-mono tracking-widest">CLICK TO OPEN</span>
          </div>
        </div>
        {[4, 8, 12].map((offset) => (
          <div
            key={offset}
            className="absolute top-1 rounded-r-sm pointer-events-none"
            style={{ right: -offset, width: offset + 2, height: 235, background: 'oklch(0.88 0 0 / 0.15)', borderLeft: '1px solid rgba(255,255,255,0.05)' }}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Open book ──────────────────────────────────── */
function OpenBook({
  spreads, pageIndex, onPrevPage, onNextPage, onClose,
}: {
  spreads: Spread[];
  pageIndex: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  onClose: () => void;
}) {
  const spread = spreads[pageIndex];
  const totalSpreads = spreads.length;
  const pageRef = useRef<HTMLDivElement>(null);

  // Soft page-flip when the spread changes
  useEffect(() => {
    if (!pageRef.current) return;
    gsap.fromTo(pageRef.current, { autoAlpha: 0, rotateY: -8, transformOrigin: 'left center' }, { autoAlpha: 1, rotateY: 0, duration: 0.45, ease: 'power2.out' });
  }, [pageIndex]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPrevPage();
      if (e.key === 'ArrowRight') onNextPage();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onPrevPage, onNextPage, onClose]);

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto">
      <div className="relative w-full rounded-2xl overflow-hidden" style={{ background: 'oklch(0.96 0.005 60)', boxShadow: '0 40px 100px -30px rgba(0,0,0,0.8)', minHeight: 400, perspective: '1600px' }}>
        <div className="absolute left-1/2 top-0 bottom-0 w-[6px] -translate-x-1/2 z-10" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.2), rgba(0,0,0,0.05), rgba(0,0,0,0.15))', boxShadow: 'inset -1px 0 2px rgba(0,0,0,0.15)' }} />

        <div ref={pageRef} className="grid grid-cols-2 h-full" style={{ minHeight: 400 }}>
          {/* Left page */}
          <button onClick={onPrevPage} disabled={pageIndex === 0} className="relative group overflow-hidden transition-all duration-200 disabled:cursor-default" aria-label="Previous page">
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/3 transition-colors duration-200 z-10 pointer-events-none" />
            {pageIndex > 0 && (
              <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <ChevronLeft className="w-6 h-6 text-black/30" />
              </div>
            )}
            {spread.left ? (
              <div className="p-6 h-full flex flex-col items-center justify-center gap-4">
                <div className="relative w-full flex-1 min-h-[200px] rounded-lg overflow-hidden">
                  <Image src={spread.left.src} alt={spread.left.caption} fill className="object-contain" sizes="40vw" />
                </div>
                <p className="text-xs text-black/50 font-medium text-center">{spread.left.caption}</p>
                <p className="text-[10px] text-black/30 font-mono">Page {pageIndex * 2 + 1}</p>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center"><p className="text-black/20 text-sm italic">— end —</p></div>
            )}
          </button>

          {/* Right page */}
          <button onClick={onNextPage} disabled={pageIndex >= totalSpreads - 1} className="relative group overflow-hidden transition-all duration-200 disabled:cursor-default" aria-label="Next page">
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/3 transition-colors duration-200 z-10 pointer-events-none" />
            {pageIndex < totalSpreads - 1 && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <ChevronRight className="w-6 h-6 text-black/30" />
              </div>
            )}
            {spread.right ? (
              <div className="p-6 h-full flex flex-col items-center justify-center gap-4">
                <div className="relative w-full flex-1 min-h-[200px] rounded-lg overflow-hidden">
                  <Image src={spread.right.src} alt={spread.right.caption} fill className="object-contain" sizes="40vw" />
                </div>
                <p className="text-xs text-black/50 font-medium text-center">{spread.right.caption}</p>
                <p className="text-[10px] text-black/30 font-mono">Page {pageIndex * 2 + 2}</p>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center"><p className="text-black/20 text-sm italic">— end —</p></div>
            )}
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 mt-6">
        <Button variant="outline" onClick={onPrevPage} disabled={pageIndex === 0} className="h-9 px-5 rounded-full glass border-white/10 gap-1">
          <ChevronLeft className="size-4" /> Prev
        </Button>
        <span className="text-xs font-mono text-foreground/40">{pageIndex + 1} / {totalSpreads}</span>
        <Button variant="outline" onClick={onNextPage} disabled={pageIndex >= totalSpreads - 1} className="h-9 px-5 rounded-full glass border-white/10 gap-1">
          Next <ChevronRight className="size-4" />
        </Button>
      </div>

      <button onClick={onClose} className="mt-4 flex items-center gap-1.5 text-xs text-foreground/30 hover:text-foreground/60 transition-colors font-mono tracking-widest uppercase">
        <X className="size-3.5" /> Close Book
      </button>
    </div>
  );
}

/* ── Main section ───────────────────────────────── */
export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const expBookRef = useRef<HTMLDivElement>(null);
  const certBookRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const butterfly = useButterfly();

  const [activeBook, setActiveBook] = useState<BookId | null>(null);
  const [pageIndex, setPageIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 55%',
        once: true,
        onEnter: () => {
          const rect = sectionRef.current!.getBoundingClientRect();
          butterfly.moveTo(rect.width / 2, rect.top + rect.height * 0.35, { duration: 1.6, ease: 'power3.inOut' });
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [butterfly]);

  const openBook = useCallback((id: BookId) => {
    setActiveBook(id);
    setPageIndex(0);
    if (modalRef.current) {
      gsap.fromTo(modalRef.current, { autoAlpha: 0, scale: 0.88, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.2)' });
    }
    const rect = sectionRef.current?.getBoundingClientRect();
    if (rect) butterfly.moveTo(rect.width / 2, rect.top + 40, { duration: 1, ease: 'power2.out' });
  }, [butterfly]);

  const closeBook = useCallback(() => {
    if (!modalRef.current) return;
    gsap.to(modalRef.current, { autoAlpha: 0, scale: 0.92, y: 20, duration: 0.4, ease: 'power2.in', onComplete: () => setActiveBook(null) });
  }, []);

  const spreads = activeBook === 'experience' ? EXPERIENCE_SPREADS : CERT_SPREADS;

  return (
    <section id="experience" ref={sectionRef} className="section-container">
      <Aurora
        blobs={[
          { color: 'oklch(0.82 0.1 225 / 0.4)', size: 460, top: '20%', left: '8%' },
          { color: 'oklch(0.8 0.13 349 / 0.3)', size: 380, top: '60%', left: '78%' },
        ]}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="My"
          highlight="Journey"
          description="Click on a book to open it and explore my experiences and achievements."
        />

        {!activeBook ? (
          <div className="flex flex-wrap items-end justify-center gap-16 md:gap-32">
            <div className="flex flex-col items-center gap-4">
              <ClosedBook id="experience" title="Activities & Experience" subtitle="My journey" color="oklch(0.5 0.12 264)" onClick={() => openBook('experience')} bookRef={expBookRef} />
              <p className="text-xs text-foreground/40 font-medium">Activities</p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <ClosedBook id="certificates" title="Certificates & Awards" subtitle="Achievements" color="oklch(0.48 0.10 349)" onClick={() => openBook('certificates')} bookRef={certBookRef} />
              <p className="text-xs text-foreground/40 font-medium">Certificates</p>
            </div>
          </div>
        ) : (
          <div ref={modalRef} className="w-full">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-sm" style={{ background: activeBook === 'experience' ? 'oklch(0.5 0.12 264)' : 'oklch(0.48 0.10 349)' }}>
                {activeBook === 'experience' ? '📸' : '🏆'}
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {activeBook === 'experience' ? 'Activities & Experience' : 'Certificates & Awards'}
              </h3>
            </div>

            <OpenBook
              spreads={spreads}
              pageIndex={pageIndex}
              onPrevPage={() => setPageIndex((p) => Math.max(0, p - 1))}
              onNextPage={() => setPageIndex((p) => Math.min(spreads.length - 1, p + 1))}
              onClose={closeBook}
            />
          </div>
        )}
      </div>
    </section>
  );
}

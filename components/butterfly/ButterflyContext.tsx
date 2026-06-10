'use client';

import {
  createContext,
  useContext,
  useRef,
  useCallback,
  type RefObject,
} from 'react';
import { gsap } from 'gsap';

export interface ButterflyAPI {
  ref: RefObject<HTMLDivElement | null>;
  moveTo: (x: number, y: number, opts?: MoveOpts) => void;
  setPos: (x: number, y: number) => void;
  hide: () => void;
  show: () => void;
  pathTo: (points: { x: number; y: number }[], opts?: MoveOpts) => gsap.core.Timeline;
}

interface MoveOpts {
  duration?: number;
  ease?: string;
  onComplete?: () => void;
  rotation?: number;
}

const ButterflyContext = createContext<ButterflyAPI | null>(null);

export function ButterflyProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const moveTo = useCallback((x: number, y: number, opts: MoveOpts = {}) => {
    if (!ref.current) return;
    const { duration = 1.6, ease = 'power3.inOut', onComplete, rotation } = opts;
    gsap.to(ref.current, {
      x,
      y,
      duration,
      ease,
      rotation,
      onComplete,
    });
  }, []);

  const setPos = useCallback((x: number, y: number) => {
    if (!ref.current) return;
    gsap.set(ref.current, { x, y });
  }, []);

  const hide = useCallback(() => {
    if (!ref.current) return;
    gsap.to(ref.current, { opacity: 0, scale: 0.5, duration: 0.4, ease: 'power2.in' });
  }, []);

  const show = useCallback(() => {
    if (!ref.current) return;
    gsap.to(ref.current, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
  }, []);

  const pathTo = useCallback(
    (points: { x: number; y: number }[], opts: MoveOpts = {}) => {
      const { duration = 0.7, ease = 'power2.inOut' } = opts;
      const tl = gsap.timeline();
      points.forEach((pt) => {
        tl.to(ref.current, { x: pt.x, y: pt.y, duration, ease });
      });
      return tl;
    },
    []
  );

  return (
    <ButterflyContext.Provider value={{ ref, moveTo, setPos, hide, show, pathTo }}>
      {children}
    </ButterflyContext.Provider>
  );
}

export function useButterfly(): ButterflyAPI {
  const ctx = useContext(ButterflyContext);
  if (!ctx) throw new Error('useButterfly must be inside ButterflyProvider');
  return ctx;
}

'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { useButterfly } from './ButterflyContext';

export default function ButterflyScene() {
  const butterfly = useButterfly();

  useEffect(() => {
    if (!butterfly.ref.current) return;
    // Start off-screen to the right; HeroSection will fly it in
    gsap.set(butterfly.ref.current, {
      x: window.innerWidth + 200,
      y: window.innerHeight * 0.42,
      xPercent: -50,
      yPercent: -50,
      opacity: 1,
      scale: 1,
    });
  }, [butterfly.ref]);

  return (
    <div
      ref={butterfly.ref}
      className="fixed top-0 left-0 z-[100] pointer-events-none"
      style={{ width: 260, height: 260 }}
      aria-hidden="true"
    >
      {/* @ts-expect-error model-viewer custom element */}
      <model-viewer
        src="/butterfly_animated.glb"
        alt="Butterfly guide"
        autoplay
        animation-name="Fly"
        interaction-prompt="none"
        shadow-intensity="0"
        exposure="1.3"
        environment-image="neutral"
        camera-orbit="15deg 78deg 1.7m"
        field-of-view="30deg"
        style={{
          width: '100%',
          height: '100%',
          background: 'transparent',
          '--poster-color': 'transparent',
        }}
      />
    </div>
  );
}

import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../animations/motion';

export default function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    if (!barRef.current || prefersReducedMotion()) return undefined;

    const anim = gsap.to(barRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        start: 0,
        end: 'max',
        scrub: 0.2,
      },
    });

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        zIndex: 45,
        pointerEvents: 'none',
        background: 'transparent',
      }}
    >
      <div
        ref={barRef}
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: 'var(--color-copper)',
          transformOrigin: 'left center',
          transform: 'scaleX(0)',
        }}
      />
    </div>
  );
}

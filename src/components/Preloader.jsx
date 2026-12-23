import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/motion';
import './Preloader.css';

export default function Preloader({ onComplete }) {
  const rootRef = useRef(null);
  const progressRef = useRef(null);
  const textRef = useRef(null);
  const calledRef = useRef(false);

  useEffect(() => {
    const fireComplete = () => {
      if (calledRef.current) return;
      calledRef.current = true;
      onComplete?.();
    };

    if (prefersReducedMotion()) {
      fireComplete();
      return undefined;
    }

    const tl = gsap.timeline({
      onComplete: fireComplete,
    });

    tl.fromTo(
      textRef.current,
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.36, ease: 'expo.out' }
    )
      .fromTo(
        progressRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.38, ease: 'power3.inOut' },
        '-=0.22'
      )
      .to(
        textRef.current,
        { yPercent: -105, opacity: 0, duration: 0.25, ease: 'power3.in' },
        '+=0.02'
      )
      .call(fireComplete, [], '-=0.1')
      .to(
        rootRef.current,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.48,
          ease: 'expo.inOut',
        },
        '-=0.18'
      );

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <div className="preloader-inner">
        <div className="preloader-mask">
          <div ref={textRef} className="preloader-wordmark">
            VIBHAV <span className="serif-accent">Patel</span>
            <span className="preloader-dot">.</span>
          </div>
        </div>
        <div className="preloader-track">
          <div ref={progressRef} className="preloader-bar" />
        </div>
      </div>
    </div>
  );
}

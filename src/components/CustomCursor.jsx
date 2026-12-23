import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../animations/motion';
import './CustomCursor.css';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [label, setLabel] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches || prefersReducedMotion()) return undefined;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = null;

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);
    };

    const handleOver = (e) => {
      const target = e.target.closest('[data-cursor], a, button');
      if (target) {
        const customLabel = target.getAttribute('data-cursor') || '';
        setLabel(customLabel);
        setIsActive(true);
      } else {
        setLabel('');
        setIsActive(false);
      }
    };

    const handleLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerover', handleOver, { passive: true });
    document.addEventListener('pointerleave', handleLeave, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerover', handleOver);
      document.removeEventListener('pointerleave', handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className={`custom-cursor ${isVisible ? 'is-visible' : ''} ${
        isActive ? 'is-active' : ''
      } ${label ? 'has-label' : ''}`}
      aria-hidden="true"
    >
      <div ref={ringRef} className="cursor-ring">
        {label ? <span className="cursor-label">{label}</span> : null}
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}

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
    let visible = false;
    let lastLabel = '';
    let lastActive = false;

    const animate = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      ringX += dx * 0.2;
      ringY += dy * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const scheduleFrame = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        setIsVisible(true);
      }
      scheduleFrame();
    };

    const handleOver = (e) => {
      const target = e.target.closest('[data-cursor], a, button');
      const nextLabel = target ? target.getAttribute('data-cursor') || '' : '';
      const nextActive = Boolean(target);
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setLabel(nextLabel);
      }
      if (nextActive !== lastActive) {
        lastActive = nextActive;
        setIsActive(nextActive);
      }
    };

    const handleLeave = () => {
      if (visible) {
        visible = false;
        setIsVisible(false);
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerover', handleOver, { passive: true });
    document.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerover', handleOver);
      document.removeEventListener('pointerleave', handleLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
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

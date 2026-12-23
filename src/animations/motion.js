import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Reusable GSAP ScrollTrigger setup helper that automatically
 * respects prefers-reduced-motion and ensures smooth cleanup.
 */
export function initSectionReveals(container) {
  if (!container) return () => {};

  if (prefersReducedMotion()) {
    gsap.set(
      container.querySelectorAll(
        '[data-reveal], [data-reveal-line], [data-reveal-card], [data-parallax], [data-mask-reveal]'
      ),
      { clearProps: 'all', opacity: 1, y: 0, clipPath: 'none' }
    );
    return () => {};
  }

  const ctx = gsap.context(() => {
    // 1. Simple fade-up editorial reveals
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      const delay = parseFloat(el.dataset.revealDelay || '0');
      gsap.fromTo(
        el,
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    // 2. Masked heading line reveals
    gsap.utils.toArray('[data-reveal-line]').forEach((el) => {
      const delay = parseFloat(el.dataset.revealDelay || '0');
      gsap.fromTo(
        el,
        { yPercent: 108, opacity: 0.2 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          delay,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    // 3. Staggered card groups
    gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
      const items = group.querySelectorAll('[data-reveal-card]');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { opacity: 0, y: 38 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.085,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        }
      );
    });

    // 4. Image curtain mask reveals
    gsap.utils.toArray('[data-mask-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(12% 0% 0% 0% round 14px)', scale: 1.04 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 14px)',
          scale: 1,
          duration: 1.15,
          ease: 'expo.out',
          clearProps: 'transform,clipPath',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        }
      );
    });

    // 5. Subtle scroll-linked parallax elements
    gsap.utils.toArray('[data-parallax]').forEach((el) => {
      const strength = parseFloat(el.dataset.parallax || '36');
      gsap.fromTo(
        el,
        { y: -strength },
        {
          y: strength,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') || el.parentElement || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    });
  }, container);

  return () => ctx.revert();
}

export { gsap, ScrollTrigger };

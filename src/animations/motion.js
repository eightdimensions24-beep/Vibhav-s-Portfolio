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

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  const dist = isMobile ? 12 : 18;
  const dur = isMobile ? 0.42 : 0.6;

  const isAboveFold = (el) => {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.94;
  };

  const ctx = gsap.context(() => {
    // 1. Simple fade-up editorial reveals (fluid, zero-stuck ScrollTrigger)
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      if (isAboveFold(el)) {
        gsap.set(el, { opacity: 1, y: 0, clearProps: 'transform' });
        return;
      }
      const delay = Math.min(parseFloat(el.dataset.revealDelay || '0'), 0.06);
      gsap.fromTo(
        el,
        { opacity: 0, y: dist },
        {
          opacity: 1,
          y: 0,
          duration: dur,
          delay,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 93%',
            once: true,
          },
        }
      );
    });

    // 2. Masked heading line reveals
    gsap.utils.toArray('[data-reveal-line]').forEach((el) => {
      if (isAboveFold(el.parentElement || el)) {
        gsap.set(el, { yPercent: 0, opacity: 1, clearProps: 'transform' });
        return;
      }
      const delay = Math.min(parseFloat(el.dataset.revealDelay || '0'), 0.05);
      gsap.fromTo(
        el,
        { yPercent: 84, opacity: 0.35 },
        {
          yPercent: 0,
          opacity: 1,
          duration: dur + 0.04,
          delay,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top 93%',
            once: true,
          },
        }
      );
    });

    // 3. Staggered card groups
    gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
      const items = group.querySelectorAll('[data-reveal-card]');
      if (!items.length) return;
      if (isAboveFold(group)) {
        gsap.set(items, { opacity: 1, y: 0, clearProps: 'transform' });
        return;
      }
      gsap.fromTo(
        items,
        { opacity: 0, y: dist },
        {
          opacity: 1,
          y: 0,
          duration: dur,
          stagger: isMobile ? 0.03 : 0.045,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: group,
            start: 'top 92%',
            once: true,
          },
        }
      );
    });

    // 4. Image curtain mask reveals
    gsap.utils.toArray('[data-mask-reveal]').forEach((el) => {
      if (isAboveFold(el)) {
        gsap.set(el, { clipPath: 'none', scale: 1, clearProps: 'transform,clipPath' });
        return;
      }
      gsap.fromTo(
        el,
        { clipPath: 'inset(6% 0% 0% 0% round 14px)', scale: 1.015 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 14px)',
          scale: 1,
          duration: isMobile ? 0.45 : 0.68,
          ease: 'power3.out',
          clearProps: 'transform,clipPath',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        }
      );
    });

    // 5. Subtle scroll-linked parallax elements (desktop only for silky mobile scroll)
    if (!isMobile) {
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const strength = parseFloat(el.dataset.parallax || '28');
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
              scrub: 0.35,
            },
          }
        );
      });
    }
  }, container);

  // Recalculate trigger offsets once bundled fonts finish loading
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  return () => ctx.revert();
}

export { gsap, ScrollTrigger };

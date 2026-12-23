import React, { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../animations/motion';
import { IconArrowDown, IconArrowUpRight } from '../components/Icons';
import './HeroSection.css';

export default function HeroSection({ ready }) {
  const sectionRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const portraitImgRef = useRef(null);

  useEffect(() => {
    if (!ready || !sectionRef.current) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(sectionRef.current.querySelectorAll('[data-hero]'), {
        clearProps: 'all',
        opacity: 1,
        y: 0,
        clipPath: 'none',
      });
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.fromTo(
        '[data-hero="eyebrow"]',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7 }
      )
        .fromTo(
          '[data-hero="line"]',
          { yPercent: 112, opacity: 0.15 },
          { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.09 },
          '-=0.45'
        )
        .fromTo(
          '[data-hero="portrait"]',
          {
            clipPath: 'inset(100% 0% 0% 0% round 16px)',
            scale: 1.08,
          },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            scale: 1,
            duration: 1.15,
            ease: 'expo.inOut',
          },
          '-=0.95'
        )
        .fromTo(
          '[data-hero="meta"]',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.07 },
          '-=0.6'
        )
        .fromTo(
          '[data-hero="badge"]',
          { opacity: 0, y: 24, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.1 },
          '-=0.55'
        );

      // Subtle continuous scroll-linked parallax on the portrait frame
      if (portraitImgRef.current && portraitWrapRef.current) {
        gsap.to(portraitImgRef.current, {
          yPercent: 10,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        gsap.to(portraitWrapRef.current, {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="hero" ref={sectionRef} className="hero-section">
      {/* Ambient copper light behind portrait */}
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid-lines" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-layout">
          {/* Editorial Copy Column */}
          <div className="hero-copy">
            <div className="hero-eyebrow-row" data-hero="eyebrow">
              <span className="eyebrow">{PROFILE.heroEyebrow}</span>
              <span className="hero-index">01 / PORTFOLIO</span>
            </div>

            <h1 className="hero-headline display-heading">
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-hero="line">
                  {PROFILE.heroHeadlineLine1}
                </span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-hero="line">
                  {PROFILE.heroHeadlineLine2Start}
                  <em className="serif-accent hero-accent-word">
                    {PROFILE.heroHeadlineLine2Accent}
                  </em>
                  {PROFILE.heroHeadlineLine2End}
                </span>
              </span>
            </h1>

            <p className="hero-role" data-hero="meta">
              {PROFILE.roleLine}
            </p>

            <p className="hero-support" data-hero="meta">
              {PROFILE.supportingText}
            </p>

            <div className="hero-actions" data-hero="meta">
              <a
                href="#work"
                className="btn btn-primary"
                data-cursor="PLAY"
              >
                <span>Watch Selected Work</span>
                <IconArrowUpRight />
              </a>
              <a
                href="#contact"
                className="btn btn-outline-dark"
                data-cursor="TALK"
              >
                <span>Contact</span>
              </a>
            </div>
          </div>

          {/* Real Portrait Visual Column */}
          <div className="hero-visual">
            <div ref={portraitWrapRef} className="hero-portrait-stage">
              <div className="hero-frame-corner corner-tl" aria-hidden="true" />
              <div className="hero-frame-corner corner-tr" aria-hidden="true" />
              <div className="hero-frame-corner corner-bl" aria-hidden="true" />
              <div className="hero-frame-corner corner-br" aria-hidden="true" />

              <figure className="hero-portrait-frame" data-hero="portrait">
                <picture>
                  <source srcSet={PROFILE.portrait.webp} type="image/webp" />
                  <img
                    ref={portraitImgRef}
                    src={PROFILE.portrait.jpg}
                    alt={PROFILE.portrait.alt}
                    className="hero-portrait-img"
                    width="1600"
                    height="1562"
                    decoding="async"
                  />
                </picture>
                <div className="hero-portrait-vignette" aria-hidden="true" />
              </figure>

              <div className="hero-float-badge badge-top" data-hero="badge">
                <span className="badge-dot" aria-hidden="true" />
                <span>Video Editor</span>
              </div>

              <div className="hero-float-badge badge-bottom" data-hero="badge">
                <span className="badge-caption">Vadodara, Gujarat</span>
                <span className="badge-coord">{PROFILE.coordinates}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator Row */}
        <div className="hero-bottom" data-hero="meta">
          <a href="#work" className="scroll-indicator" aria-label="Scroll to Selected Work">
            <span className="scroll-line" aria-hidden="true">
              <span className="scroll-line-inner" />
            </span>
            <span className="scroll-text">Scroll to explore edits</span>
            <IconArrowDown className="scroll-icon" />
          </a>

          <div className="hero-discipline-tags">
            <span>Video Editor</span>
            <span aria-hidden="true">·</span>
            <span>AI-Assisted Web Dev</span>
            <span aria-hidden="true">·</span>
            <span>AI Video</span>
          </div>
        </div>
      </div>
    </section>
  );
}

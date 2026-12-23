import React, { useEffect, useRef } from 'react';
import {
  COMPANIES_WORKED_WITH,
  EDUCATION,
  EXPERIENCE_TIMELINE,
} from '../data/portfolio';
import { gsap, prefersReducedMotion } from '../animations/motion';
import {
  IconArrowUpRight,
  IconInstagram,
  IconYouTube,
} from '../components/Icons';
import './ExperienceSection.css';

export default function ExperienceSection() {
  const timelineRef = useRef(null);
  const spineRef = useRef(null);

  useEffect(() => {
    if (!timelineRef.current || !spineRef.current || prefersReducedMotion()) {
      if (spineRef.current) spineRef.current.style.transform = 'scaleY(1)';
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 76%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="section-light experience-section">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <span className="eyebrow" data-reveal>
              07 / Experience &amp; Education
            </span>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line>
                  THE <em className="serif-accent exp-accent">journey.</em>
                </span>
              </span>
            </h2>
          </div>
          <p className="section-subtitle" data-reveal data-reveal-delay="0.1">
            Hands-on roles in creative video storytelling and graphic design, backed by
            engineering education from Parul University.
          </p>
        </div>

        {/* Animated Vertical Timeline */}
        <div ref={timelineRef} className="exp-timeline">
          <div className="exp-spine-track" aria-hidden="true">
            <div ref={spineRef} className="exp-spine-fill" />
          </div>

          {EXPERIENCE_TIMELINE.map((item) => (
            <article key={item.id} className="exp-item" data-reveal>
              <div className="exp-node" aria-hidden="true">
                <span className="exp-node-dot" />
              </div>

              <div className="exp-card">
                <div className="exp-card-head">
                  <div className="exp-meta-left">
                    <span className="exp-index">{item.index}</span>
                    <span className="exp-duration-pill">{item.duration}</span>
                  </div>
                  <span className="exp-period">{item.period}</span>
                </div>

                <h3 className="exp-org">{item.organization}</h3>
                <p className="exp-role">{item.role}</p>
                <p className="exp-summary">{item.summary}</p>

                <div className="exp-footer">
                  <div className="exp-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="exp-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {item.link || item.youtubeLink ? (
                    <div className="exp-links-group">
                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="exp-link"
                          aria-label={`${item.organization} on Instagram (opens in a new tab)`}
                        >
                          <IconInstagram className="exp-link-icon" />
                          <span>{item.linkLabel}</span>
                          <IconArrowUpRight />
                        </a>
                      ) : null}
                      {item.youtubeLink ? (
                        <a
                          href={item.youtubeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="exp-link"
                          aria-label={`${item.organization} on YouTube (opens in a new tab)`}
                        >
                          <IconYouTube className="exp-link-icon" />
                          <span>{item.youtubeLinkLabel}</span>
                          <IconArrowUpRight />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Companies I've Worked With */}
        <div className="companies-block" data-reveal-group>
          <div className="companies-header">
            <span className="eyebrow">Companies I&apos;ve Worked With</span>
            <p className="companies-sub">
              Organizations where I contributed professionally — links below point to each
              company&apos;s official channels.
            </p>
          </div>
          <div className="companies-grid">
            {COMPANIES_WORKED_WITH.map((org) => (
              <article
                key={org.id}
                className="company-card"
                data-reveal-card
              >
                <div className="company-card-top">
                  <span className="company-badge">{org.badge}</span>
                  <span className="company-handle">{org.handle}</span>
                </div>
                <h3 className="company-name">{org.name}</h3>
                <p className="company-area">{org.area}</p>
                <p className="company-note">{org.note}</p>
                <div className="company-card-foot">
                  <a
                    href={org.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="company-channel-link"
                    aria-label={`${org.name} Official Instagram (opens in a new tab)`}
                    data-cursor="OPEN"
                  >
                    <IconInstagram />
                    <span>Official Instagram</span>
                    <IconArrowUpRight className="company-arrow" />
                  </a>
                  {org.youtubeHref ? (
                    <a
                      href={org.youtubeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="company-channel-link"
                      aria-label={`${org.name} Official YouTube Channel (opens in a new tab)`}
                      data-cursor="OPEN"
                    >
                      <IconYouTube />
                      <span>Official YouTube</span>
                      <IconArrowUpRight className="company-arrow" />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Education Ledger */}
        <div className="education-block" data-reveal-group>
          <div className="education-header">
            <span className="eyebrow">Education</span>
          </div>
          <div className="education-grid">
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="edu-card" data-reveal-card>
                <span className="edu-year">{edu.year}</span>
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-inst">{edu.institution}</p>
                <p className="edu-meta">{edu.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

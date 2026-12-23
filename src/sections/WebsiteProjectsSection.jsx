import React from 'react';
import { WEBSITE_PROJECTS } from '../data/projects';
import { IconArrowUpRight } from '../components/Icons';
import './WebsiteProjectsSection.css';

export default function WebsiteProjectsSection() {
  return (
    <section id="websites" className="web-showcase-section">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <span className="eyebrow" data-reveal>
              03 / AI-Assisted Website Developer
            </span>
            <h2 className="section-title web-heading" style={{ marginTop: '1rem' }}>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line>
                  SELECTED <em className="serif-accent web-accent">websites.</em>
                </span>
              </span>
            </h2>
          </div>

          <p className="web-subtitle" data-reveal data-reveal-delay="0.1">
            Websites created using AI-assisted workflows and modern creative
            development tools. Each preview below is captured directly from the actual
            website.
          </p>
        </div>

        <div className="web-projects-stack">
          {WEBSITE_PROJECTS.map((project, idx) => {
            const isWip = project.status === 'IN DEVELOPMENT';
            const resolvedUrl =
              project.isCurrentSite && typeof window !== 'undefined'
                ? `${window.location.origin}/`
                : project.liveUrl;
            const resolvedDomain =
              project.isCurrentSite && typeof window !== 'undefined'
                ? window.location.host
                : project.domainLabel;
            const ctaText = project.ctaLabel || 'Visit Live Website';

            return (
              <article
                key={project.id}
                className={`web-project-card theme-${project.theme} ${
                  idx % 2 === 1 ? 'is-reversed' : ''
                }`}
                data-reveal
              >
                {/* Browser-Framed Live Screenshot */}
                <a
                  href={resolvedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="web-browser-frame"
                  data-cursor="VISIT"
                  aria-label={`${ctaText} — ${project.title} (opens in a new tab)`}
                >
                  <div className="web-browser-chrome" aria-hidden="true">
                    <span className="chrome-dots">
                      <span />
                      <span />
                      <span />
                    </span>
                    <span className="chrome-url">{resolvedDomain}</span>
                    <span
                      className={`chrome-live-dot ${isWip ? 'is-wip' : ''}`}
                    >
                      {project.status || 'LIVE'}
                    </span>
                  </div>

                  <div className="web-shot-wrap">
                    <img
                      src={project.screenshot}
                      alt={project.alt}
                      loading="lazy"
                      width="1440"
                      height="900"
                      className="web-shot-img"
                    />
                  </div>
                </a>

                {/* Project Details Column */}
                <div className="web-project-info">
                  <div className="web-meta-row">
                    <span className="web-order">{project.order}</span>
                    <span className="web-category">{project.category}</span>
                    {project.statusNote ? (
                      <span
                        className={`web-wip-badge ${
                          isWip ? '' : 'is-personal'
                        }`}
                      >
                        {project.statusNote}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="web-project-title">{project.title}</h3>
                  <p className="web-project-tagline">{project.tagline}</p>
                  <p className="web-project-desc">{project.description}</p>

                  <div className="web-project-actions">
                    <a
                      href={resolvedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      data-cursor="VISIT"
                    >
                      <span>{ctaText}</span>
                      <IconArrowUpRight />
                    </a>
                    <span className="web-domain-mono">{resolvedDomain}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

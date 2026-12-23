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
              03 / AI-Assisted Website Development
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
            Live websites created using AI-assisted workflows and modern creative
            development tools. Each preview below is captured directly from the deployed
            website.
          </p>
        </div>

        <div className="web-projects-stack">
          {WEBSITE_PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className={`web-project-card theme-${project.theme} ${
                idx % 2 === 1 ? 'is-reversed' : ''
              }`}
              data-reveal
            >
              {/* Browser-Framed Live Screenshot */}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="web-browser-frame"
                data-cursor="VISIT"
                aria-label={`Visit ${project.title} live website in a new tab`}
              >
                <div className="web-browser-chrome" aria-hidden="true">
                  <span className="chrome-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="chrome-url">{project.domainLabel}</span>
                  <span className="chrome-live-dot">LIVE</span>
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
                </div>

                <h3 className="web-project-title">{project.title}</h3>
                <p className="web-project-tagline">{project.tagline}</p>
                <p className="web-project-desc">{project.description}</p>

                <div className="web-project-actions">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    data-cursor="VISIT"
                  >
                    <span>Visit Live Website</span>
                    <IconArrowUpRight />
                  </a>
                  <span className="web-domain-mono">{project.domainLabel}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

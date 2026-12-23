import React from 'react';
import { TECHNICAL_CAPABILITIES } from '../data/portfolio';
import { IconCode } from '../components/Icons';
import './CapabilitiesSection.css';

export default function CapabilitiesSection() {
  const { aeExtensions, webDev } = TECHNICAL_CAPABILITIES;

  return (
    <section id="capabilities" className="section-light capabilities-section">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <span className="eyebrow" data-reveal>
              05 / Technical Capabilities
            </span>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line>
                  TOOLS &amp; <em className="serif-accent cap-accent">systems.</em>
                </span>
              </span>
            </h2>
          </div>

          <p className="section-subtitle" data-reveal data-reveal-delay="0.1">
            Supporting technical capabilities that power faster post-production workflows
            and custom creator tooling alongside my primary video editing work.
          </p>
        </div>

        {/* After Effects Extension Development — Important Technical Capability */}
        <article className="cap-ae-panel" data-reveal>
          <div className="cap-ae-top">
            <div className="cap-ae-left">
              <div className="cap-meta-row">
                <span className="cap-idx">{aeExtensions.index}</span>
                <span className="cap-badge">
                  <IconCode style={{ width: 13, height: 13 }} />
                  {aeExtensions.badge}
                </span>
              </div>
              <h3 className="cap-title">{aeExtensions.title}</h3>
              <p className="cap-summary">{aeExtensions.summary}</p>
            </div>

            <div className="cap-pipeline-box" aria-label="CEP Extension Flow">
              <span className="cap-pipe-label">Workflow Architecture</span>
              <div className="cap-pipe-row">
                {aeExtensions.pipeline.map((step, i) => (
                  <React.Fragment key={step}>
                    <span className="cap-pipe-step">{step}</span>
                    {i < aeExtensions.pipeline.length - 1 ? (
                      <span className="cap-pipe-arrow" aria-hidden="true">
                        →
                      </span>
                    ) : null}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <ul className="cap-points-grid">
            {aeExtensions.points.map((pt) => (
              <li key={pt} className="cap-point-item">
                <span className="cap-point-dot" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* Website Development — Simple & Secondary */}
        <article className="cap-web-row" data-reveal>
          <div className="cap-web-head">
            <span className="cap-idx">{webDev.index}</span>
            <h3 className="cap-web-title">{webDev.title}</h3>
            <span className="cap-web-badge">{webDev.badge}</span>
          </div>
          <p className="cap-web-summary">{webDev.summary}</p>
          <div className="cap-web-tags">
            {webDev.tags.map((tag) => (
              <span key={tag} className="cap-web-tag">
                {tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

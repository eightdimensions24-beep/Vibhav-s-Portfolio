import React, { useState } from 'react';
import { SKILLS_FLAGSHIP, SKILLS_LIST } from '../data/portfolio';
import { IconCode } from '../components/Icons';
import './SkillsSection.css';

export default function SkillsSection() {
  const [activeCapId, setActiveCapId] = useState(SKILLS_FLAGSHIP.capabilities[0].id);
  const activeCap =
    SKILLS_FLAGSHIP.capabilities.find((c) => c.id === activeCapId) ||
    SKILLS_FLAGSHIP.capabilities[0];

  return (
    <section id="skills" className="section-dark skills-section">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <span className="eyebrow" data-reveal>
              03 / Skills &amp; Expertise
            </span>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line>
                  CRAFT &amp; <em className="serif-accent skills-accent">tools.</em>
                </span>
              </span>
            </h2>
          </div>
          <p className="section-subtitle" data-reveal data-reveal-delay="0.1">
            Anchored by advanced custom Adobe After Effects extension development,
            supported by practical editing, motion design, and modern creative workflows.
          </p>
        </div>

        {/* Flagship Feature Card — After Effects Extension Development */}
        <article className="skill-flagship" data-reveal>
          <div className="flagship-top">
            <div className="flagship-title-block">
              <div className="flagship-badges">
                <span className="flagship-index">{SKILLS_FLAGSHIP.index}</span>
                <span className="flagship-level-pill">
                  <IconCode className="pill-icon" />
                  {SKILLS_FLAGSHIP.level}
                </span>
                <span className="flagship-core-label">Primary Specialization</span>
              </div>
              <h3 className="flagship-title">{SKILLS_FLAGSHIP.title}</h3>
              <p className="flagship-tagline">{SKILLS_FLAGSHIP.tagline}</p>
            </div>

            {/* Clean Architectural Schematic */}
            <div className="flagship-schematic" aria-label="Custom CEP Extension Architecture">
              <div className="schematic-header">
                <span className="schematic-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="schematic-caption">CEP EXTENSION ARCHITECTURE</span>
              </div>
              <div className="schematic-steps">
                {SKILLS_FLAGSHIP.pipelineSteps.map((node, idx) => (
                  <React.Fragment key={node.step}>
                    <div className="schematic-node">
                      <span className="node-step">{node.step}</span>
                      <span className="node-title">{node.title}</span>
                      <span className="node-meta">{node.meta}</span>
                    </div>
                    {idx < SKILLS_FLAGSHIP.pipelineSteps.length - 1 ? (
                      <span className="schematic-arrow" aria-hidden="true">
                        →
                      </span>
                    ) : null}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Capability Switcher */}
          <div className="flagship-tabs" role="tablist" aria-label="After Effects Extension Capabilities">
            {SKILLS_FLAGSHIP.capabilities.map((cap) => (
              <button
                key={cap.id}
                type="button"
                role="tab"
                aria-selected={cap.id === activeCapId}
                className={`flagship-tab ${cap.id === activeCapId ? 'is-active' : ''}`}
                onClick={() => setActiveCapId(cap.id)}
              >
                {cap.label}
              </button>
            ))}
          </div>

          <div className="flagship-panel" role="tabpanel">
            <p className="flagship-panel-detail">{activeCap.detail}</p>
            <div className="flagship-tags">
              {activeCap.tags.map((tag) => (
                <span key={tag} className="skill-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* Supporting Disciplines Grid */}
        <div className="skills-grid" data-reveal-group>
          {SKILLS_LIST.map((skill) => (
            <article key={skill.index} className="skill-card" data-reveal-card>
              <div className="skill-card-top">
                <span className="skill-card-index">{skill.index}</span>
                <span className="skill-card-level">{skill.level}</span>
              </div>
              <h3 className="skill-card-title">{skill.title}</h3>
              <p className="skill-card-desc">{skill.description}</p>
              <div className="skill-card-tags">
                {skill.tools.map((tool) => (
                  <span key={tool} className="skill-tag subtle">
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import {
  ABOUT_HIGHLIGHTS,
  LANGUAGES,
  PERSONAL_STRENGTH,
  PRIORITY_DISCIPLINES,
  PROFILE,
  VERIFIED_SOFTWARE_LIST,
} from '../data/portfolio';
import { IconPin } from '../components/Icons';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section id="about" className="section-dark about-section">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <span className="eyebrow" data-reveal>
              06 / About
            </span>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line>
                  BEHIND THE <em className="serif-accent about-accent">frames.</em>
                </span>
              </span>
            </h2>
          </div>

          <div className="about-loc-pill" data-reveal data-reveal-delay="0.1">
            <IconPin className="about-pin-icon" />
            <span>{PROFILE.location}</span>
          </div>
        </div>

        {/* Pure Typographic Editorial Layout — ZERO duplicate portrait */}
        <div className="about-grid-clean">
          <div className="about-story-col">
            <p className="about-lead" data-reveal>
              I am <strong>Vibhav Patel</strong> — primarily a{' '}
              <span className="text-copper">Video Editor</span> focused on turning raw
              footage, speed ramps, and AI-assisted visuals into engaging, rhythmic
              stories.
            </p>

            <div className="about-paragraphs" data-reveal data-reveal-delay="0.08">
              <p>
                During <strong>six months at Baroda Chronicles</strong>, I edited video
                stories and creative social media content designed for pacing and viewer
                engagement. I also completed my{' '}
                <strong>Graphic Designing internship at TechnGlobal Private Limited</strong>{' '}
                and earned a <strong>Grade A+</strong> in Adobe Premiere Pro at ZICA
                Vadodara.
              </p>
              <p>
                My workflow combines video editing first, alongside{' '}
                <strong>AI-assisted website development</strong> (turning creative
                concepts into responsive live websites),{' '}
                <strong>AI video production</strong>,{' '}
                <strong>motion graphics (intermediate+)</strong>, and custom{' '}
                <strong>After Effects extension development</strong> to speed up
                repetitive timeline tasks.
              </p>
            </div>

            <div className="about-software-block" data-reveal data-reveal-delay="0.12">
              <span className="about-block-label">Verified Tools &amp; Stack</span>
              <div className="about-pill-row">
                {VERIFIED_SOFTWARE_LIST.map((tool) => (
                  <span key={tool} className="about-pill">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Priority Discipline Ledger */}
          <div className="priority-ledger" data-reveal-group>
            <span className="about-block-label">Focus Hierarchy</span>
            {PRIORITY_DISCIPLINES.map((item) => (
              <div key={item.rank} className="priority-row" data-reveal-card>
                <span className="priority-rank">{item.rank}</span>
                <div className="priority-info">
                  <div className="priority-top">
                    <h3 className="priority-title">{item.title}</h3>
                    <span className="priority-level">{item.level}</span>
                  </div>
                  <p className="priority-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Integrated AI-Assisted Creative Workflow Block */}
        <article className="ai-workflow-band" data-reveal>
          <div className="ai-wf-left">
            <span className="about-block-label">Creative Workflow</span>
            <h3 className="ai-wf-title">
              TRADITIONAL EDITING.{' '}
              <em className="serif-accent about-accent">AI-Powered Workflow.</em>
            </h3>
            <p className="ai-wf-desc">
              I combine creative editing skills with AI-powered tools to develop visual
              concepts, generate content, build engaging stories and create modern
              digital experiences.
            </p>
          </div>
          <ul className="ai-wf-list">
            <li>AI-assisted video production &amp; generated visual storytelling</li>
            <li>AI-assisted footage and scene creation</li>
            <li>AI-assisted website development</li>
            <li>Combining traditional editing techniques with AI tools</li>
            <li>Accelerating creative workflows &amp; exploring new visual possibilities</li>
          </ul>
        </article>

        {/* Compact Personal Strength & Language Proficiency Row */}
        <div className="about-traits-grid" data-reveal>
          <article className="about-trait-card">
            <span className="about-block-label">{PERSONAL_STRENGTH.eyebrow}</span>
            <h3 className="about-trait-title">
              {PERSONAL_STRENGTH.title}{' '}
              <em className="serif-accent about-accent">
                {PERSONAL_STRENGTH.titleAccent}
              </em>
            </h3>
            <p className="about-trait-desc">{PERSONAL_STRENGTH.description}</p>
            <ul className="about-trait-list">
              {PERSONAL_STRENGTH.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="about-trait-card">
            <span className="about-block-label">Language Proficiency</span>
            <h3 className="about-trait-title">
              Languages <em className="serif-accent about-accent">overview.</em>
            </h3>

            <ul className="lang-list">
              {LANGUAGES.map((lang) => (
                <li key={lang.name} className={`lang-row is-${lang.variant}`}>
                  <div className="lang-top">
                    <span className="lang-name">{lang.name}</span>
                    <span className="lang-indicator" aria-hidden="true">
                      <span className="lang-dot" />
                    </span>
                  </div>
                  <p className="lang-level">{lang.level}</p>
                  {lang.note ? <p className="lang-note">{lang.note}</p> : null}
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Factual Highlight Strip */}
        <div className="about-highlights" data-reveal-group>
          {ABOUT_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="highlight-cell" data-reveal-card>
              <span className="highlight-value">{item.value}</span>
              <span className="highlight-label">{item.label}</span>
              <span className="highlight-note">{item.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import {
  ABOUT_HIGHLIGHTS,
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

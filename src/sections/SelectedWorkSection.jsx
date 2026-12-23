import React from 'react';
import {
  AUTOMOTIVE_COLLECTION,
  PROJECT_AI_INFLUENCER,
  PROJECT_CHARGE_ZONE,
  PROJECT_COOKING,
  PROJECT_EMPTY_HOUSE,
  PROJECT_LIT_AND_CO,
  PROJECT_MATAJI,
  PROJECT_RESTAURANT,
  PROJECT_TALKING_HEAD,
} from '../data/projects';
import { IconArrowUpRight, IconPlay } from '../components/Icons';
import './SelectedWorkSection.css';

const MIDDLE_TRIO = [
  PROJECT_AI_INFLUENCER,
  PROJECT_RESTAURANT,
  PROJECT_COOKING,
];

export default function SelectedWorkSection({ onOpenProject }) {
  return (
    <section id="work" className="section-light work-showcase-section">
      <div className="container">
        {/* Clean Editorial Header — Zero Category Filter Rows */}
        <div className="section-header section-header-split">
          <div>
            <span className="eyebrow" data-reveal>
              02 / Selected Work
            </span>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line>
                  CURATED <em className="serif-accent work-accent">edits.</em>
                </span>
              </span>
            </h2>
          </div>

          <p className="section-subtitle" data-reveal data-reveal-delay="0.1">
            A focused sequence of AI storytelling, talking-head editing, commercial
            reels, and automotive speed ramps. Click any frame to watch with full audio.
          </p>
        </div>

        {/* 01 — THE EMPTY HOUSE (Full-Width Cinematic 16:9 Featured Presentation) */}
        <article className="eh-featured-block" data-reveal>
          <button
            type="button"
            className="eh-cinema-stage"
            onClick={() => onOpenProject(PROJECT_EMPTY_HOUSE)}
            data-cursor="PLAY"
            aria-label={`Play ${PROJECT_EMPTY_HOUSE.title}`}
          >
            <img
              src={PROJECT_EMPTY_HOUSE.poster}
              alt={`${PROJECT_EMPTY_HOUSE.title} — widescreen golden-hour preview frame`}
              className="eh-poster-img"
            />
            <div className="eh-scrim" aria-hidden="true" />

            <div className="eh-top-bar">
              <div className="eh-pill-group">
                <span className="eh-order-pill">{PROJECT_EMPTY_HOUSE.order}</span>
                <span className="eh-badge-pill">{PROJECT_EMPTY_HOUSE.badge}</span>
              </div>
              <span className="poster-dur-pill">{PROJECT_EMPTY_HOUSE.duration}</span>
            </div>

            <span className="poster-play-btn lg" aria-hidden="true">
              <IconPlay />
            </span>

            <div className="eh-bottom-bar">
              <span className="eh-kicker">{PROJECT_EMPTY_HOUSE.category}</span>
              <span className="eh-spec">{PROJECT_EMPTY_HOUSE.resolution}</span>
            </div>
          </button>

          <div className="eh-info-bar">
            <div className="eh-info-left">
              <h3 className="eh-title">{PROJECT_EMPTY_HOUSE.title}</h3>
              <p className="eh-desc">{PROJECT_EMPTY_HOUSE.description}</p>
              <div className="sw-tools-row">
                {PROJECT_EMPTY_HOUSE.tools.map((tool) => (
                  <span key={tool} className="sw-tool-pill">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div className="eh-info-right">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onOpenProject(PROJECT_EMPTY_HOUSE)}
                data-cursor="PLAY"
              >
                <IconPlay style={{ width: 14, height: 14 }} />
                <span>Watch Short Film</span>
              </button>
              <span className="sw-source-mono">{PROJECT_EMPTY_HOUSE.sourceFile}</span>
            </div>
          </div>
        </article>

        {/* 02 — TALKING HEAD / PODCAST EDIT (Prominent Asymmetric Feature Split) */}
        <article className="th-split-block" data-reveal>
          <button
            type="button"
            className="th-media-btn"
            onClick={() => onOpenProject(PROJECT_TALKING_HEAD)}
            data-cursor="PLAY"
            aria-label={`Play ${PROJECT_TALKING_HEAD.title}`}
          >
            <img
              src={PROJECT_TALKING_HEAD.poster}
              alt={`${PROJECT_TALKING_HEAD.title} preview frame`}
              loading="lazy"
              className="sw-poster-img"
            />
            <div className="sw-scrim" aria-hidden="true" />
            <div className="sw-card-top">
              <span className="sw-order-badge">{PROJECT_TALKING_HEAD.order}</span>
              <span className="poster-dur-pill">{PROJECT_TALKING_HEAD.duration}</span>
            </div>
            <span className="poster-play-btn" aria-hidden="true">
              <IconPlay />
            </span>
          </button>

          <div className="th-copy">
            <div className="th-kicker-row">
              <span className="sw-cat-label">{PROJECT_TALKING_HEAD.category}</span>
              <span className="sw-disclosure-pill">{PROJECT_TALKING_HEAD.badge}</span>
            </div>
            <h3 className="th-title">{PROJECT_TALKING_HEAD.title}</h3>
            <p className="th-desc">{PROJECT_TALKING_HEAD.description}</p>
            <div className="sw-tools-row">
              {PROJECT_TALKING_HEAD.tools.map((tool) => (
                <span key={tool} className="sw-tool-pill">
                  {tool}
                </span>
              ))}
            </div>
            <dl className="th-specs">
              <div>
                <dt>Format</dt>
                <dd>{PROJECT_TALKING_HEAD.aspectRatio} Vertical</dd>
              </div>
              <div>
                <dt>Source</dt>
                <dd>{PROJECT_TALKING_HEAD.resolution}</dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>{PROJECT_TALKING_HEAD.duration}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Pacing · Captions · Visuals</dd>
              </div>
            </dl>
            <div className="th-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onOpenProject(PROJECT_TALKING_HEAD)}
                data-cursor="PLAY"
              >
                <IconPlay style={{ width: 14, height: 14 }} />
                <span>Watch Edit</span>
              </button>
              <span className="sw-source-mono">{PROJECT_TALKING_HEAD.sourceFile}</span>
            </div>
          </div>
        </article>

        {/* 03 / 04 / 05 — AI Influencer Edit · Restaurant Reel · Cooking Reel */}
        <div className="sw-trio-grid" data-reveal-group>
          {MIDDLE_TRIO.map((project) => (
            <article key={project.id} className="sw-trio-card" data-reveal-card>
              <button
                type="button"
                className="sw-card-trigger"
                onClick={() => onOpenProject(project)}
                data-cursor="PLAY"
                aria-label={`Play ${project.title}`}
              >
                <div className="sw-vertical-frame">
                  <img
                    src={project.poster}
                    alt={`${project.title} preview frame`}
                    loading="lazy"
                    className="sw-poster-img"
                  />
                  <div className="sw-scrim" aria-hidden="true" />
                  <div className="sw-card-top">
                    <span className="sw-order-badge">{project.order}</span>
                    <span className="poster-dur-pill">{project.duration}</span>
                  </div>
                  <span className="poster-play-btn sm" aria-hidden="true">
                    <IconPlay />
                  </span>
                </div>

                <div className="sw-card-info">
                  <span className="sw-cat-label">{project.category}</span>
                  <div className="sw-title-row">
                    <h3>{project.title}</h3>
                    <IconArrowUpRight className="sw-arrow" />
                  </div>
                  <p className="sw-sub">{project.subtitle}</p>
                  <div className="sw-tools-row">
                    {project.tools
                      .filter(
                        (t) =>
                          t.startsWith('Adobe ') ||
                          t === 'Google Flow' ||
                          t === 'ChatGPT'
                      )
                      .map((tool) => (
                        <span key={tool} className="sw-tool-pill">
                          {tool}
                        </span>
                      ))}
                  </div>
                  <span className="sw-meta-mono">{project.resolution}</span>
                </div>
              </button>
            </article>
          ))}
        </div>

        {/* 06 — CAR SPEED RAMP EDITS (Cohesive Dark Charcoal Collection Panel) */}
        <div className="auto-panel" data-reveal>
          <div className="auto-panel-head">
            <div>
              <span className="eyebrow">06 / Automotive Collection</span>
              <h3 className="auto-panel-title">
                Car Speed Ramp <em className="serif-accent work-accent">edits.</em>
              </h3>
            </div>
            <p className="auto-panel-sub">
              Three vertical automotive cuts — Car Reel 1, Car Reel 2, and Car Reel 3 —
              built around rhythmic speed ramps and transition polish.
            </p>
          </div>

          <div className="auto-panel-grid">
            {AUTOMOTIVE_COLLECTION.map((reel) => (
              <article key={reel.id} className="auto-reel-card">
                <button
                  type="button"
                  className="sw-card-trigger"
                  onClick={() => onOpenProject(reel)}
                  data-cursor="PLAY"
                  aria-label={`Play ${reel.title} — ${reel.subtitle}`}
                >
                  <div className="sw-vertical-frame dark">
                    <img
                      src={reel.poster}
                      alt={`${reel.title} preview frame`}
                      loading="lazy"
                      className="sw-poster-img"
                    />
                    <div className="sw-scrim" aria-hidden="true" />
                    <div className="sw-card-top">
                      <span className="sw-order-badge">{reel.order}</span>
                      <span className="poster-dur-pill">{reel.duration}</span>
                    </div>
                    <span className="poster-play-btn sm" aria-hidden="true">
                      <IconPlay />
                    </span>
                  </div>

                  <div className="sw-card-info on-dark">
                    <div className="sw-title-row">
                      <h4>{reel.title}</h4>
                      <IconArrowUpRight className="sw-arrow" />
                    </div>
                    <p className="sw-sub on-dark">{reel.subtitle}</p>
                    <div className="sw-tools-row">
                      {reel.tools
                        .filter((t) => t.startsWith('Adobe '))
                        .map((tool) => (
                          <span key={tool} className="sw-tool-pill on-dark">
                            {tool}
                          </span>
                        ))}
                    </div>
                    <span className="sw-meta-mono on-dark">{reel.resolution}</span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* 07 / 08 — LIT & CO (Live Normalized Video) + CHARGE ZONE (Honest Missing-File Slot) */}
        <div className="sw-closing-pair" data-reveal-group>
          {/* 07 — LIT & CO */}
          <article className="sw-pair-card" data-reveal-card>
            <button
              type="button"
              className="sw-pair-media"
              onClick={() => onOpenProject(PROJECT_LIT_AND_CO)}
              data-cursor="PLAY"
              aria-label={`Play ${PROJECT_LIT_AND_CO.title}`}
            >
              <img
                src={PROJECT_LIT_AND_CO.poster}
                alt={`${PROJECT_LIT_AND_CO.title} café launch reel preview`}
                loading="lazy"
                className="sw-poster-img"
              />
              <div className="sw-scrim" aria-hidden="true" />
              <div className="sw-card-top">
                <span className="sw-order-badge">{PROJECT_LIT_AND_CO.order}</span>
                <span className="poster-dur-pill">{PROJECT_LIT_AND_CO.duration}</span>
              </div>
              <span className="poster-play-btn sm" aria-hidden="true">
                <IconPlay />
              </span>
            </button>

            <div className="sw-pair-body">
              <span className="sw-cat-label">{PROJECT_LIT_AND_CO.category}</span>
              <h3 className="sw-pair-title">{PROJECT_LIT_AND_CO.title}</h3>
              <p className="sw-pair-desc">{PROJECT_LIT_AND_CO.description}</p>
              <div className="sw-tools-row">
                {PROJECT_LIT_AND_CO.tools
                  .filter((t) => t.startsWith('Adobe '))
                  .map((tool) => (
                    <span key={tool} className="sw-tool-pill">
                      {tool}
                    </span>
                  ))}
              </div>
              <div className="sw-pair-foot">
                <span className="sw-meta-mono">{PROJECT_LIT_AND_CO.resolution}</span>
                <button
                  type="button"
                  className="sw-watch-link"
                  onClick={() => onOpenProject(PROJECT_LIT_AND_CO)}
                >
                  <span>Watch Reel</span>
                  <IconArrowUpRight />
                </button>
              </div>
            </div>
          </article>

          {/* 08 — CHARGE ZONE (Live 16:9 Painted Wall AI Animation) */}
          <article className="sw-pair-card" data-reveal-card>
            <button
              type="button"
              className="sw-pair-media is-wide-thumb"
              onClick={() => onOpenProject(PROJECT_CHARGE_ZONE)}
              data-cursor="PLAY"
              aria-label={`Play ${PROJECT_CHARGE_ZONE.title}`}
            >
              <img
                src={PROJECT_CHARGE_ZONE.poster}
                alt={`${PROJECT_CHARGE_ZONE.title} — AI-animated painted wall preview`}
                loading="lazy"
                className="sw-poster-img"
              />
              <div className="sw-scrim" aria-hidden="true" />
              <div className="sw-card-top">
                <span className="sw-order-badge">{PROJECT_CHARGE_ZONE.order}</span>
                <span className="poster-dur-pill">{PROJECT_CHARGE_ZONE.duration}</span>
              </div>
              <span className="poster-play-btn sm" aria-hidden="true">
                <IconPlay />
              </span>
            </button>

            <div className="sw-pair-body">
              <span className="sw-cat-label">{PROJECT_CHARGE_ZONE.category}</span>
              <h3 className="sw-pair-title">{PROJECT_CHARGE_ZONE.title}</h3>
              <p className="sw-pair-desc">{PROJECT_CHARGE_ZONE.description}</p>
              <div className="sw-tools-row">
                {PROJECT_CHARGE_ZONE.tools
                  .filter((t) => t.startsWith('Adobe '))
                  .map((tool) => (
                    <span key={tool} className="sw-tool-pill">
                      {tool}
                    </span>
                  ))}
              </div>
              <div className="sw-pair-foot">
                <span className="sw-meta-mono">{PROJECT_CHARGE_ZONE.resolution}</span>
                <button
                  type="button"
                  className="sw-watch-link"
                  onClick={() => onOpenProject(PROJECT_CHARGE_ZONE)}
                >
                  <span>Watch Video</span>
                  <IconArrowUpRight />
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* 09 — MATAJI (AI-Generated Illustrated Storytelling Video) */}
        <article className="sw-feature-row" data-reveal>
          <button
            type="button"
            className="sw-pair-media sw-mataji-media"
            onClick={() => onOpenProject(PROJECT_MATAJI)}
            data-cursor="PLAY"
            aria-label={`Play ${PROJECT_MATAJI.title}`}
          >
            <img
              src={PROJECT_MATAJI.poster}
              alt={`${PROJECT_MATAJI.title} — AI-generated illustrated storytelling preview`}
              loading="lazy"
              className="sw-poster-img"
            />
            <div className="sw-scrim" aria-hidden="true" />
            <div className="sw-card-top">
              <span className="sw-order-badge">{PROJECT_MATAJI.order}</span>
              <span className="poster-dur-pill">{PROJECT_MATAJI.duration}</span>
            </div>
            <span className="poster-play-btn sm" aria-hidden="true">
              <IconPlay />
            </span>
          </button>

          <div className="sw-pair-body">
            <div className="th-kicker-row">
              <span className="sw-cat-label">{PROJECT_MATAJI.category}</span>
              <span className="sw-disclosure-pill">{PROJECT_MATAJI.badge}</span>
            </div>
            <h3 className="sw-pair-title">{PROJECT_MATAJI.title}</h3>
            <p className="sw-pair-desc">{PROJECT_MATAJI.description}</p>
            <div className="sw-tools-row">
              {PROJECT_MATAJI.tools.map((tool) => (
                <span key={tool} className="sw-tool-pill">
                  {tool}
                </span>
              ))}
            </div>
            <div className="sw-pair-foot">
              <span className="sw-meta-mono">{PROJECT_MATAJI.resolution}</span>
              <button
                type="button"
                className="sw-watch-link"
                onClick={() => onOpenProject(PROJECT_MATAJI)}
              >
                <span>Watch Story</span>
                <IconArrowUpRight />
              </button>
            </div>
          </div>
        </article>

        {/* Adaptive Video Editing Capability Callout */}
        <article className="adaptive-editing-card" data-reveal>
          <span className="adaptive-kicker">Editing Approach</span>
          <h3 className="adaptive-title">
            ADAPTIVE VIDEO EDITING &amp; STYLE REPLICATION
          </h3>
          <p className="adaptive-desc">
            Every project has its own visual language. I can study different editing
            styles, break down their creative techniques and recreate similar visual
            treatments based on project requirements. From cinematic storytelling and
            fast-paced automotive edits to social media content and documentary-style
            videos, I adapt my editing approach to the desired style.
          </p>
          <div className="adaptive-pillars">
            <span>Cinematic Storytelling</span>
            <span>Automotive Edits</span>
            <span>Social Media Content</span>
            <span>Documentary-Style Videos</span>
          </div>
        </article>
      </div>
    </section>
  );
}

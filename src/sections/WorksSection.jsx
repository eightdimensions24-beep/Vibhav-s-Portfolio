import React, { useMemo, useState } from 'react';
import {
  PROJECT_CATEGORIES,
  getAspectRatioClass,
  getProjectsByCategory,
} from '../data/projects';
import {
  IconArrowUpRight,
  IconFilm,
  IconPlay,
  IconPlus,
} from '../components/Icons';
import './WorksSection.css';

export default function WorksSection({ onOpenProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAssetGuide, setShowAssetGuide] = useState(false);

  const visibleProjects = useMemo(
    () => getProjectsByCategory(activeCategory),
    [activeCategory]
  );

  return (
    <section id="works" className="section-light works-section">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <span className="eyebrow" data-reveal>
              04 / Selected Works
            </span>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line>
                  SELECTED <em className="serif-accent works-accent">works.</em>
                </span>
              </span>
            </h2>
          </div>

          <p className="section-subtitle" data-reveal data-reveal-delay="0.1">
            Structured across 16:9 widescreen, 4:5 editorial, and 9:16 vertical reel
            formats. Ready for local media files without altering the site layout.
          </p>
        </div>

        {/* Interactive Category Filter */}
        <div
          className="works-filter-bar"
          role="tablist"
          aria-label="Filter projects by category"
          data-reveal
        >
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill ${
                activeCategory === category ? 'is-active' : ''
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Editorial Multi-Ratio Gallery Grid */}
        <div className="works-grid">
          {visibleProjects.map((project) => {
            const isPlaceholder = project.mediaType === 'placeholder';
            const ratioClass = getAspectRatioClass(project.aspectRatio);

            return (
              <article
                key={project.id}
                className={`work-card ${
                  project.aspectRatio === '16:9' ? 'is-wide' : 'is-portrait'
                }`}
              >
                <button
                  type="button"
                  className="work-card-trigger"
                  onClick={() => onOpenProject(project)}
                  data-cursor={isPlaceholder ? 'SLOT' : 'VIEW'}
                  aria-label={`${project.title} — ${
                    isPlaceholder ? 'Placeholder slot, click for asset instructions' : 'Open project preview'
                  }`}
                >
                  <div className={`work-frame ${ratioClass}`}>
                    {isPlaceholder ? (
                      <div className="work-placeholder">
                        <div className="ph-grid" aria-hidden="true" />
                        <div className="ph-top">
                          <span className="ph-slot">SLOT {project.slotNumber}</span>
                          <span className="ph-ratio">{project.aspectRatio}</span>
                        </div>

                        <div className="ph-center">
                          <div className="ph-icon-ring" aria-hidden="true">
                            <IconFilm />
                          </div>
                          <span className="ph-status">Awaiting Project Media</span>
                          <span className="ph-hint">Click to view drop-in path</span>
                        </div>

                        <div className="ph-bottom">
                          <span className="ph-path">{project.expectedPath}</span>
                          <span className="ph-add-icon" aria-hidden="true">
                            <IconPlus />
                          </span>
                        </div>
                      </div>
                    ) : project.mediaType === 'video' ? (
                      <div className="work-media">
                        {project.poster ? (
                          <img
                            src={project.poster}
                            alt={project.title}
                            loading="lazy"
                            className="work-media-img"
                          />
                        ) : (
                          <div className="work-video-fallback">
                            <IconFilm />
                            <span>{project.title}</span>
                          </div>
                        )}
                        <span className="work-play-badge" aria-hidden="true">
                          <IconPlay />
                        </span>
                      </div>
                    ) : (
                      <div className="work-media">
                        <img
                          src={project.src}
                          alt={project.title}
                          loading="lazy"
                          className="work-media-img"
                        />
                      </div>
                    )}
                  </div>

                  <div className="work-info">
                    <div className="work-info-top">
                      <span className="work-category">{project.category}</span>
                      <span className="work-format">{project.aspectRatio}</span>
                    </div>
                    <div className="work-title-row">
                      <h3 className="work-title">{project.title}</h3>
                      <IconArrowUpRight className="work-arrow" />
                    </div>
                    <p className="work-subtitle">{project.subtitle}</p>
                  </div>
                </button>
              </article>
            );
          })}

          {activeCategory === 'All' ? (
            <article className="work-card work-add-card">
              <button
                type="button"
                className="work-add-trigger"
                onClick={() => setShowAssetGuide(true)}
                data-cursor="GUIDE"
                aria-label="Open guide to add new projects"
              >
                <div className="work-add-inner">
                  <span className="work-add-eyebrow">Reusable Catalog</span>
                  <div className="work-add-circle" aria-hidden="true">
                    <IconPlus />
                  </div>
                  <h3 className="work-add-title">Add More Projects Anytime</h3>
                  <p className="work-add-copy">
                    Drop new 16:9, 4:5, or 9:16 assets into{' '}
                    <code>public/assets/projects/</code> and append an entry in{' '}
                    <code>src/data/projects.js</code>.
                  </p>
                </div>
              </button>
            </article>
          ) : null}
        </div>

        {/* Reusable Asset Management Drawer */}
        <div className="asset-manager-bar" data-reveal>
          <div className="asset-manager-summary">
            <span className="asset-dot" aria-hidden="true" />
            <p>
              <strong>Local Asset System:</strong> Add new videos, thumbnails, or
              graphics in <code>public/assets/projects/</code> and register them inside{' '}
              <code>src/data/projects.js</code>.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline-light asset-toggle-btn"
            aria-expanded={showAssetGuide}
            onClick={() => setShowAssetGuide((prev) => !prev)}
          >
            <span>{showAssetGuide ? 'Hide Guide' : 'Asset Guide'}</span>
          </button>
        </div>

        {showAssetGuide ? (
          <div className="asset-guide-panel">
            <div className="asset-guide-col">
              <h4>Folder Layout</h4>
              <pre>{`public/assets/projects/
├── videos/       # .mp4 / .webm clips
├── thumbnails/   # .webp / .jpg posters
├── graphics/     # posters & social creatives
└── reels/        # 4:5 & 9:16 vertical cuts`}</pre>
            </div>
            <div className="asset-guide-col">
              <h4>Supported Aspect Ratios</h4>
              <ul>
                <li>
                  <strong>16:9</strong> — Widescreen reels, YouTube edits &amp; commercial films
                </li>
                <li>
                  <strong>4:5</strong> — Instagram feed edits &amp; graphic design compositions
                </li>
                <li>
                  <strong>9:16</strong> — Full vertical Instagram Reels &amp; Shorts
                </li>
              </ul>
              <p className="asset-guide-note">
                Videos are lazy-loaded only when a visitor opens the project lightbox,
                keeping initial page performance fast and lightweight.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

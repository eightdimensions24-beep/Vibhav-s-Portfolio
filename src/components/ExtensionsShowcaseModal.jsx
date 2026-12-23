import React, { useEffect, useState } from 'react';
import {
  AFTER_EFFECTS_EXTENSIONS,
  EXTENSIONS_INTRO,
  getExtensionById,
} from '../data/extensions';
import { IconArrowUpRight, IconClose } from './Icons';
import './ExtensionsShowcaseModal.css';

export default function ExtensionsShowcaseModal({ isOpen, initialFocusId, onClose }) {
  const [activeExtId, setActiveExtId] = useState(null);
  const [openCatId, setOpenCatId] = useState(null);
  const [zoomedShot, setZoomedShot] = useState(null);

  // Sync active extension whenever the showcase opens
  useEffect(() => {
    if (!isOpen) return;
    setActiveExtId(initialFocusId || null);
    setZoomedShot(null);
    const ext = initialFocusId ? getExtensionById(initialFocusId) : null;
    setOpenCatId(ext?.featureCategories?.[0]?.id || null);
  }, [isOpen, initialFocusId]);

  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.classList.add('modal-open');

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        if (zoomedShot) {
          setZoomedShot(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, zoomedShot, onClose]);

  if (!isOpen) return null;

  const selectedExt = activeExtId ? getExtensionById(activeExtId) : null;

  const handleSelectExtension = (extId) => {
    const ext = getExtensionById(extId);
    setActiveExtId(extId);
    setOpenCatId(ext?.featureCategories?.[0]?.id || null);
    setZoomedShot(null);
  };

  const handleBackToAll = () => {
    setActiveExtId(null);
    setOpenCatId(null);
    setZoomedShot(null);
  };

  return (
    <div
      className="ext-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={selectedExt ? selectedExt.name : EXTENSIONS_INTRO.showcaseTitle}
    >
      {/* Top Bar */}
      <div className="ext-overlay-header">
        <div className="ext-overlay-title-wrap">
          {selectedExt ? (
            <button
              type="button"
              className="ext-back-btn"
              onClick={handleBackToAll}
            >
              <span aria-hidden="true">←</span>
              <span>Back to All Extensions</span>
            </button>
          ) : (
            <span className="eyebrow">Developed by Vibhav Patel</span>
          )}
          <h2 className="ext-overlay-title">
            {selectedExt ? selectedExt.name : EXTENSIONS_INTRO.showcaseTitle}
          </h2>
        </div>

        <button
          type="button"
          className="media-modal-close"
          onClick={onClose}
          aria-label="Close extensions showcase"
        >
          <IconClose />
        </button>
      </div>

      {/* Scrollable View: Either ALL 4 Cards Overview OR ONLY The Selected Extension */}
      <div className="ext-overlay-scroll">
        <div className="ext-overlay-inner">
          {selectedExt ? (
            /* ═══ DEDICATED SINGLE-EXTENSION DETAIL VIEW ═══ */
            <div className="ext-detail-view" key={selectedExt.id}>
              {/* Left Column: Optional Demo Video Slot + Isolated Screenshot Gallery */}
              <div className="ext-detail-media">
                {selectedExt.demoVideo?.src ? (
                  <figure className="ext-detail-figure">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={selectedExt.demoVideo.poster || undefined}
                      className="ext-demo-video"
                    >
                      <source
                        src={selectedExt.demoVideo.src}
                        type={selectedExt.demoVideo.mimeType || 'video/mp4'}
                      />
                    </video>
                    {selectedExt.demoVideo.caption ? (
                      <figcaption className="ext-shot-caption">
                        {selectedExt.demoVideo.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ) : (
                  <p className="ext-demo-pending">
                    Demo walkthrough video — pending upload for {selectedExt.name}. Real
                    interface screenshots are shown below.
                  </p>
                )}

                {selectedExt.screenshots.map((shot) => (
                  <figure key={shot.src} className="ext-detail-figure">
                    <button
                      type="button"
                      className="ext-shot-btn"
                      onClick={() => setZoomedShot({ ...shot, name: selectedExt.name, versionLabel: selectedExt.versionLabel })}
                      aria-label={`Enlarge ${selectedExt.name} screenshot`}
                    >
                      <picture>
                        <source srcSet={shot.src} type="image/webp" />
                        <img
                          src={shot.fallback}
                          alt={shot.alt}
                          className="ext-shot-img"
                        />
                      </picture>
                      <span className="ext-zoom-hint">Click to enlarge UI</span>
                    </button>
                    <figcaption className="ext-shot-caption">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>

              {/* Right Column: Product Description & Expandable Feature Accordions */}
              <div className="ext-detail-info">
                <div className="ext-detail-meta">
                  <span className="ext-product-index">{selectedExt.index}</span>
                  <span className="ext-product-ver">{selectedExt.versionLabel}</span>
                </div>

                <h3 className="ext-detail-heading">{selectedExt.name}</h3>
                <p className="ext-detail-desc">{selectedExt.description}</p>

                {selectedExt.statusNote ? (
                  <p className="ext-status-note">{selectedExt.statusNote}</p>
                ) : null}

                <div className="ext-accordions">
                  {selectedExt.featureCategories.map((cat) => {
                    const isOpenCat = openCatId === cat.id;
                    return (
                      <div
                        key={cat.id}
                        className={`ext-acc-item ${isOpenCat ? 'is-open' : ''}`}
                      >
                        <button
                          type="button"
                          className="ext-acc-trigger"
                          aria-expanded={isOpenCat}
                          onClick={() =>
                            setOpenCatId((prev) => (prev === cat.id ? null : cat.id))
                          }
                        >
                          <span className="ext-acc-title-row">
                            <span className="ext-acc-title">{cat.title}</span>
                            {typeof cat.count === 'number' ? (
                              <span className="ext-acc-count">{cat.count} presets</span>
                            ) : (
                              <span className="ext-acc-count">
                                {cat.features.length} items
                              </span>
                            )}
                          </span>
                          <span className="ext-acc-symbol" aria-hidden="true">
                            {isOpenCat ? '−' : '+'}
                          </span>
                        </button>

                        {isOpenCat ? (
                          <ul className="ext-acc-panel">
                            {cat.features.map((feat) => (
                              <li key={feat}>
                                <span className="ext-feat-dot" aria-hidden="true" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                <div className="ext-detail-footer">
                  <button
                    type="button"
                    className="btn btn-outline-dark"
                    onClick={handleBackToAll}
                  >
                    <span aria-hidden="true">←</span>
                    <span>Back to All Extensions</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* ═══ OVERVIEW GRID — IDENTICAL 4:3 CARDS ═══ */
            <>
              <p className="ext-overlay-sub">{EXTENSIONS_INTRO.showcaseSubtitle}</p>
              <div className="ext-overview-grid">
                {AFTER_EFFECTS_EXTENSIONS.map((ext) => (
                  <article key={ext.id} className="ext-overview-card">
                    <button
                      type="button"
                      className="ext-home-card-btn dark-surface"
                      onClick={() => handleSelectExtension(ext.id)}
                      aria-label={`Explore ${ext.name} extension`}
                    >
                      <div className="ext-home-thumb-wrap">
                        <picture>
                          <source srcSet={ext.cardScreenshot} type="image/webp" />
                          <img
                            src={ext.cardScreenshotFallback}
                            alt={`${ext.name} interface preview`}
                            className="ext-home-thumb"
                          />
                        </picture>
                      </div>
                      <div className="ext-home-body">
                        <div className="ext-home-meta">
                          <span className="ext-compact-idx">{ext.index}</span>
                          <span className="ext-home-ver">{ext.versionLabel}</span>
                        </div>
                        <h3 className="ext-home-name">{ext.name}</h3>
                        <p className="ext-home-desc">{ext.shortDescription}</p>
                        <span className="ext-home-cta">
                          <span>Explore Extension</span>
                          <IconArrowUpRight />
                        </span>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* High-Res Screenshot Lightbox */}
      {zoomedShot ? (
        <div
          className="ext-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${zoomedShot.name} full-resolution interface screenshot`}
          onClick={() => setZoomedShot(null)}
        >
          <div className="ext-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="ext-lightbox-head">
              <div>
                <span className="ext-lb-label">{zoomedShot.versionLabel}</span>
                <h3>{zoomedShot.name}</h3>
              </div>
              <button
                type="button"
                className="media-modal-close"
                onClick={() => setZoomedShot(null)}
                aria-label="Close enlarged screenshot"
              >
                <IconClose />
              </button>
            </div>
            <div className="ext-lightbox-stage">
              <picture>
                <source srcSet={zoomedShot.src} type="image/webp" />
                <img src={zoomedShot.fallback} alt={zoomedShot.alt} />
              </picture>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

import React from 'react';
import { AFTER_EFFECTS_EXTENSIONS, EXTENSIONS_INTRO } from '../data/extensions';
import { IconArrowUpRight } from '../components/Icons';
import './CapabilitiesSection.css';

export default function CapabilitiesSection({ onOpenExtensions }) {
  return (
    <section id="capabilities" className="section-light capabilities-section">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <span className="eyebrow" data-reveal>
              05 / After Effects Extension Development
            </span>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line>
                  {EXTENSIONS_INTRO.homepageTitle}
                </span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line data-reveal-delay="0.06">
                  <em className="serif-accent cap-accent">
                    {EXTENSIONS_INTRO.homepageTitleAccent}
                  </em>
                </span>
              </span>
            </h2>
          </div>

          <p className="section-subtitle" data-reveal data-reveal-delay="0.1">
            {EXTENSIONS_INTRO.homepageSubtitle}
          </p>
        </div>

        {/* Minimal Typographic Extension List — Names Only (No Screenshots on Main Page) */}
        <ul className="ext-name-list" data-reveal-group>
          {AFTER_EFFECTS_EXTENSIONS.map((ext) => (
            <li key={ext.id} className="ext-name-item" data-reveal-card>
              <button
                type="button"
                className="ext-name-row"
                onClick={() => onOpenExtensions(ext.id)}
                data-cursor="OPEN"
                aria-label={`Explore ${ext.name} extension details`}
              >
                <span className="ext-name-left">
                  <span className="ext-name-idx">{ext.index}</span>
                  <span className="ext-name-title">{ext.name}</span>
                </span>

                <span className="ext-name-action">
                  <span>Explore</span>
                  <IconArrowUpRight />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

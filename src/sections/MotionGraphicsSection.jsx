import React from 'react';
import { MOTION_GRAPHICS_INFO } from '../data/portfolio';
import './MotionGraphicsSection.css';

export default function MotionGraphicsSection() {
  return (
    <section id="motion" className="section-dark motion-section">
      <div className="container">
        <div className="motion-split">
          <div className="motion-left">
            <span className="eyebrow" data-reveal>
              {MOTION_GRAPHICS_INFO.eyebrow}
            </span>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line>
                  {MOTION_GRAPHICS_INFO.title}
                </span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line data-reveal-delay="0.06">
                  <em className="serif-accent motion-accent">
                    {MOTION_GRAPHICS_INFO.titleAccent}
                  </em>
                </span>
              </span>
            </h2>

            <span className="motion-level-badge" data-reveal>
              {MOTION_GRAPHICS_INFO.level}
            </span>

            <p className="motion-summary" data-reveal data-reveal-delay="0.08">
              {MOTION_GRAPHICS_INFO.summary}
            </p>

            <div className="motion-tools" data-reveal data-reveal-delay="0.12">
              {MOTION_GRAPHICS_INFO.tools.map((tool) => (
                <span key={tool} className="motion-tool-chip">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="motion-right" data-reveal-group>
            {MOTION_GRAPHICS_INFO.highlights.map((item, idx) => (
              <div key={item.label} className="motion-item" data-reveal-card>
                <span className="motion-item-idx">0{idx + 1}</span>
                <div>
                  <h3 className="motion-item-title">{item.label}</h3>
                  <p className="motion-item-detail">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

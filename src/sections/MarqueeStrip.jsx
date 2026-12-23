import React from 'react';
import './MarqueeStrip.css';

const ITEMS = [
  'Video Editor',
  'AI-Assisted Website Developer',
  'AI Video Producer',
  'Automotive Speed Ramps',
  'Restaurant & Food Reels',
  'Motion Graphics Artist',
  'AE Extension Developer',
];

export default function MarqueeStrip() {
  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-group">
            {ITEMS.map((item) => (
              <span key={`${dup}-${item}`} className="marquee-item">
                <span>{item}</span>
                <span className="marquee-sep">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

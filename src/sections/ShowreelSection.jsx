import React, { useCallback, useRef, useState } from 'react';
import { SHOWREEL } from '../data/projects';
import { IconPlay } from '../components/Icons';
import './ShowreelSection.css';

export default function ShowreelSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleStartPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    // Explicit user click allows audible playback with original audio preserved
    video.defaultMuted = false;
    video.muted = false;
    video.volume = 1;
    setIsPlaying(true);

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Keep native controls visible so user can play manually if browser blocks
        setIsPlaying(true);
      });
    }
  }, []);

  return (
    <section id="showreel" className="section-dark showreel-section">
      <div className="container">
        <div className="showreel-bar">
          <div className="showreel-head">
            <span className="eyebrow" data-reveal>
              {SHOWREEL.eyebrow}
            </span>
            <h2 className="showreel-title">
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line>
                  SELECTED WORK —{' '}
                  <em className="serif-accent showreel-accent">showreel.</em>
                </span>
              </span>
            </h2>
          </div>

          <p className="showreel-desc" data-reveal>
            {SHOWREEL.description}
          </p>
        </div>

        <div className={`showreel-stage ${isPlaying ? 'is-playing' : ''}`} data-reveal>
          <video
            ref={videoRef}
            className="showreel-video"
            controls={isPlaying}
            playsInline
            preload="metadata"
            poster={SHOWREEL.poster}
            onPlay={() => setIsPlaying(true)}
            onEnded={() => setIsPlaying(false)}
          >
            <source src={SHOWREEL.src} type={SHOWREEL.mimeType} />
          </video>

          {!isPlaying ? (
            <button
              type="button"
              className="showreel-overlay"
              onClick={handleStartPlayback}
              data-cursor="PLAY"
              aria-label="Play Vibhav Patel Showreel with audio"
            >
              <span className="showreel-overlay-scrim" aria-hidden="true" />
              <span className="showreel-play-btn" aria-hidden="true">
                <IconPlay />
              </span>
              <span className="showreel-overlay-meta" aria-hidden="true">
                <span className="showreel-meta-pill">{SHOWREEL.duration}</span>
                <span className="showreel-meta-spec">{SHOWREEL.resolution}</span>
              </span>
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

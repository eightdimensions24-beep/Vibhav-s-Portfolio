import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  IconArrowUpRight,
  IconClose,
  IconVolumeMuted,
  IconVolumeOn,
} from './Icons';
import './MediaModal.css';

export default function MediaModal({ modal, onClose }) {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [autoplayMutedFallback, setAutoplayMutedFallback] = useState(false);
  const [audioWarning, setAudioWarning] = useState('');

  const isVideo =
    modal?.kind === 'project' && modal.item.mediaType === 'video';
  const activeSrc = isVideo ? modal.item.src : '';
  const videoMimeType = activeSrc.toLowerCase().endsWith('.webm')
    ? 'video/webm'
    : 'video/mp4';

  // Modal lock + ESC handler
  useEffect(() => {
    if (!modal) return undefined;
    document.body.classList.add('modal-open');

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKey);
    };
  }, [modal, onClose]);

  // Reset audio state cleanly every time a new video is opened/switched
  useEffect(() => {
    if (!isVideo || !activeSrc) return undefined;

    const video = videoRef.current;
    if (!video) return undefined;

    setIsMuted(false);
    setVolume(1);
    setAutoplayMutedFallback(false);
    setAudioWarning('');

    video.defaultMuted = false;
    video.muted = false;
    video.volume = 1;

    // Attempt unmuted playback first (allowed when triggered by user click).
    // If the browser blocks unmuted autoplay, gracefully fall back to muted
    // playback and surface a prominent one-tap Unmute button.
    let cancelled = false;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.catch((err) => {
        if (cancelled) return;
        if (err?.name === 'NotAllowedError') {
          video.muted = true;
          setIsMuted(true);
          setAutoplayMutedFallback(true);
          video.play().catch(() => {
            // Browser blocked even muted autoplay; user can tap native play
          });
        } else {
          setAudioWarning('Tap play to start the video with sound.');
        }
      });
    }

    return () => {
      cancelled = true;
      video.pause();
    };
  }, [isVideo, activeSrc]);

  const handleVolumeChangeEvent = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setIsMuted(video.muted || video.volume === 0);
    setVolume(video.volume);
    if (!video.muted && video.volume > 0) {
      setAutoplayMutedFallback(false);
    }
  }, []);

  const handleToggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (video.muted || video.volume === 0) {
      const nextVol = video.volume > 0 ? video.volume : 1;
      video.defaultMuted = false;
      video.muted = false;
      video.volume = nextVol;
      setIsMuted(false);
      setVolume(nextVol);
      setAutoplayMutedFallback(false);
      setAudioWarning('');
      if (video.paused) {
        video.play().catch(() => {});
      }
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  }, []);

  const handleVolumeSlider = useCallback((e) => {
    const nextVol = Math.min(1, Math.max(0, parseFloat(e.target.value)));
    const video = videoRef.current;
    setVolume(nextVol);
    if (!video) return;
    video.volume = nextVol;
    if (nextVol > 0) {
      video.defaultMuted = false;
      video.muted = false;
      setIsMuted(false);
      setAutoplayMutedFallback(false);
      if (video.paused) {
        video.play().catch(() => {});
      }
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  }, []);

  if (!modal) return null;

  const isCertificate = modal.kind === 'certificate';
  const isPlaceholder =
    modal.kind === 'project' && modal.item.mediaType === 'placeholder';
  const item = modal.item;
  const volumePercent = Math.round((isMuted ? 0 : volume) * 100);

  return (
    <div
      className="media-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className={`media-modal-panel ${isCertificate ? 'is-cert' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="media-modal-header">
          <div className="media-modal-heading">
            <span className="eyebrow">
              {isCertificate
                ? item.issuer
                : `${item.category} · ${item.aspectRatio}`}
            </span>
            <h3 className="media-modal-title">{item.title}</h3>
          </div>
          <button
            type="button"
            className="media-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <IconClose />
          </button>
        </div>

        <div className="media-modal-body">
          {isCertificate ? (
            <div className="modal-cert-layout">
              <div className="modal-cert-frame">
                <picture>
                  <source srcSet={item.image} type="image/webp" />
                  <img
                    src={item.imageFallback || item.image}
                    alt={`${item.title} — ${item.issuer}`}
                  />
                </picture>
              </div>
              <div className="modal-cert-details">
                <p className="modal-description">{item.description}</p>
                <dl className="modal-meta-list">
                  <div>
                    <dt>Issued By</dt>
                    <dd>{item.issuer}</dd>
                  </div>
                  <div>
                    <dt>Duration</dt>
                    <dd>{item.period}</dd>
                  </div>
                  <div>
                    <dt>Result / Status</dt>
                    <dd>{item.grade}</dd>
                  </div>
                  <div>
                    <dt>Certificate ID</dt>
                    <dd className="mono">{item.certificateId}</dd>
                  </div>
                </dl>
                {item.pdfUrl ? (
                  <a
                    href={item.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>Open Original PDF</span>
                    <IconArrowUpRight />
                  </a>
                ) : null}
              </div>
            </div>
          ) : isPlaceholder ? (
            <div className="modal-placeholder-guide">
              <p className="modal-description">{item.description}</p>
              <div className="guide-code-card">
                <span className="guide-label">How to populate this slot</span>
                <p className="guide-step">
                  1. Drop your file into <code>public{item.expectedPath}</code>
                </p>
                <p className="guide-step">
                  2. Open <code>src/data/projects.js</code> and update entry{' '}
                  <code>{item.id}</code>:
                </p>
                <pre className="guide-pre">
                  <code>{`{
  id: '${item.id}',
  title: '${item.title}',
  category: '${item.category}',
  aspectRatio: '${item.aspectRatio}',
  mediaType: '${item.aspectRatio === '4:5' ? 'image' : 'video'}',
  src: '${item.expectedPath}',
  poster: '/assets/projects/thumbnails/your-cover.webp',
}`}</code>
                </pre>
              </div>
              <p className="guide-note">
                This slot is intentionally left as a clean placeholder until you add your
                real project file. No fake projects or statistics are displayed.
              </p>
            </div>
          ) : (
            <div className="modal-project-view">
              <div
                className={`modal-media-stage ${
                  item.aspectRatio === '9:16'
                    ? 'stage-vertical'
                    : item.aspectRatio === '4:5'
                    ? 'stage-portrait'
                    : 'stage-wide'
                }`}
              >
                {item.mediaType === 'video' ? (
                  <video
                    key={item.src}
                    ref={videoRef}
                    poster={item.poster || undefined}
                    controls
                    playsInline
                    preload="auto"
                    onVolumeChange={handleVolumeChangeEvent}
                  >
                    <source src={item.src} type={videoMimeType} />
                    Your browser does not support HTML5 video playback.
                  </video>
                ) : (
                  <img src={item.src} alt={item.title} />
                )}
              </div>

              {/* Clearly Visible Audio Controls Bar (Desktop & Mobile) */}
              {item.mediaType === 'video' ? (
                <div
                  className={`modal-audio-bar ${
                    autoplayMutedFallback ? 'needs-unmute' : ''
                  }`}
                >
                  <button
                    type="button"
                    className={`audio-toggle-btn ${
                      isMuted ? 'is-muted' : 'is-on'
                    }`}
                    onClick={handleToggleMute}
                    aria-label={isMuted ? 'Unmute video sound' : 'Mute video sound'}
                  >
                    {isMuted ? <IconVolumeMuted /> : <IconVolumeOn />}
                    <span>
                      {autoplayMutedFallback
                        ? 'Tap to Enable Sound'
                        : isMuted
                        ? 'Unmute Sound'
                        : 'Sound On'}
                    </span>
                  </button>

                  <label className="audio-slider-wrap">
                    <span className="audio-slider-label">Volume</span>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeSlider}
                      className="audio-slider"
                      aria-label="Video volume"
                    />
                    <span className="audio-percent">{volumePercent}%</span>
                  </label>
                </div>
              ) : null}

              {audioWarning ? (
                <p className="audio-warning">{audioWarning}</p>
              ) : null}

              <div className="modal-project-meta">
                <p className="modal-description">{item.description}</p>
                <dl className="modal-meta-list inline">
                  <div>
                    <dt>Role</dt>
                    <dd>{item.role}</dd>
                  </div>
                  {item.footageType ? (
                    <div>
                      <dt>Footage</dt>
                      <dd>{item.footageType}</dd>
                    </div>
                  ) : null}
                  {item.contribution ? (
                    <div>
                      <dt>Contribution</dt>
                      <dd>{item.contribution}</dd>
                    </div>
                  ) : null}
                  {item.duration ? (
                    <div>
                      <dt>Duration</dt>
                      <dd>{item.duration}</dd>
                    </div>
                  ) : null}
                  {item.resolution ? (
                    <div>
                      <dt>Source Spec</dt>
                      <dd>{item.resolution}</dd>
                    </div>
                  ) : (
                    <div>
                      <dt>Format</dt>
                      <dd>{item.aspectRatio}</dd>
                    </div>
                  )}
                  {item.tools?.length ? (
                    <div>
                      <dt>Tools</dt>
                      <dd>{item.tools.join(' · ')}</dd>
                    </div>
                  ) : null}
                </dl>
                {item.sourceFile ? (
                  <p className="guide-note">
                    Source asset: <code>{item.sourceFile}</code>
                  </p>
                ) : null}
                {item.externalUrl ? (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>Open External Link</span>
                    <IconArrowUpRight />
                  </a>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

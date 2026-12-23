import React from 'react';
import { CERTIFICATIONS } from '../data/portfolio';
import { IconArrowUpRight } from '../components/Icons';
import './CertificationsSection.css';

export default function CertificationsSection({ onOpenCertificate }) {
  return (
    <section id="certifications" className="section-dark certs-section">
      <div className="container">
        <div className="section-header section-header-split">
          <div>
            <span className="eyebrow" data-reveal>
              08 / Certifications
            </span>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              <span className="reveal-mask">
                <span className="reveal-mask-inner" data-reveal-line>
                  VERIFIED <em className="serif-accent certs-accent">credentials.</em>
                </span>
              </span>
            </h2>
          </div>
          <p className="section-subtitle" data-reveal data-reveal-delay="0.1">
            Official completion certificates in Adobe Premiere Pro video editing and
            graphic design. Click any credential to inspect the full scan.
          </p>
        </div>

        <div className="certs-grid" data-reveal-group>
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.id} className="cert-card" data-reveal-card>
              <button
                type="button"
                className="cert-card-btn"
                onClick={() => onOpenCertificate(cert)}
                data-cursor="VIEW"
                aria-label={`Inspect ${cert.title} certificate`}
              >
                <div className="cert-preview-wrap">
                  <picture>
                    <source srcSet={cert.image} type="image/webp" />
                    <img
                      src={cert.imageFallback || cert.image}
                      alt={`${cert.title} — ${cert.issuer}`}
                      className="cert-preview-img"
                      loading="lazy"
                    />
                  </picture>
                  <div className="cert-preview-overlay" aria-hidden="true">
                    <span className="cert-inspect-label">
                      Inspect Certificate
                      <IconArrowUpRight />
                    </span>
                  </div>
                </div>

                <div className="cert-details">
                  <div className="cert-meta-top">
                    <span className="cert-index">{cert.index}</span>
                    <span className="cert-grade">{cert.grade}</span>
                  </div>

                  <p className="cert-issuer">{cert.issuer}</p>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-period">{cert.period}</p>

                  <div className="cert-id-row">
                    <span className="cert-id-label">ID</span>
                    <span className="cert-id-val">{cert.certificateId}</span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

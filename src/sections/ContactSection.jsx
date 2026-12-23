import React from 'react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import {
  IconArrowUp,
  IconArrowUpRight,
  IconDownload,
  IconInstagram,
  IconLinkedIn,
  IconMail,
  IconPhone,
  IconSocialById,
  IconWhatsApp,
  IconYouTube,
} from '../components/Icons';
import './ContactSection.css';

const DIRECT_CHANNELS = [
  {
    id: 'email',
    label: 'Email',
    value: PROFILE.contact.email,
    href: PROFILE.contact.emailHref,
    note: 'Project briefs & collaboration enquiries',
    external: false,
    Icon: IconMail,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: PROFILE.contact.phoneDisplay,
    href: PROFILE.contact.phoneHref,
    note: 'Call directly for video editing enquiries',
    external: false,
    Icon: IconPhone,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: PROFILE.contact.whatsappDisplay,
    href: PROFILE.contact.whatsappHref,
    note: 'Quick chat on WhatsApp',
    external: true,
    Icon: IconWhatsApp,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'vibhav-patel-18071a273',
    href: PROFILE.contact.linkedinHref,
    note: 'Connect professionally on LinkedIn',
    external: true,
    Icon: IconLinkedIn,
  },
];

export default function ContactSection() {
  return (
    <footer id="contact" className="section-light contact-section">
      <div className="container">
        <div className="contact-hero">
          <span className="eyebrow" data-reveal>
            09 / Contact
          </span>

          <h2 className="contact-headline display-heading">
            <span className="reveal-mask">
              <span className="reveal-mask-inner" data-reveal-line>
                HAVE A PROJECT
              </span>
            </span>
            <span className="reveal-mask">
              <span className="reveal-mask-inner" data-reveal-line data-reveal-delay="0.08">
                IN <em className="serif-accent contact-accent">mind?</em>
              </span>
            </span>
          </h2>

          <p className="contact-copy" data-reveal data-reveal-delay="0.14">
            Looking for a video editor or creative partner for your next project?
            Let&apos;s connect and bring your ideas to life.
          </p>

          <div className="contact-cta-row" data-reveal data-reveal-delay="0.18">
            <a
              href={PROFILE.contact.emailHref}
              className="btn btn-primary"
              data-cursor="MAIL"
            >
              <IconMail />
              <span>Start a Project</span>
              <IconArrowUpRight />
            </a>
            <a
              href={PROFILE.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
              data-cursor="CHAT"
            >
              <IconWhatsApp />
              <span>Chat on WhatsApp</span>
              <IconArrowUpRight />
            </a>
            {PROFILE.resume.available ? (
              <a
                href={PROFILE.resume.href}
                download={PROFILE.resume.fileName}
                className="btn btn-outline-light btn-download"
                data-cursor="CV"
              >
                <IconDownload />
                <span>{PROFILE.resume.buttonLabel}</span>
              </a>
            ) : null}
          </div>
        </div>

        {/* Direct Verified Contact Details */}
        <div className="direct-contact-grid" data-reveal-group>
          {DIRECT_CHANNELS.map(({ id, label, value, href, note, external, Icon }) => (
            <a
              key={id}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="direct-contact-card"
              data-reveal-card
              data-cursor={external ? 'OPEN' : 'CALL'}
            >
              <div className="direct-card-top">
                <span className="direct-icon-wrap" aria-hidden="true">
                  <Icon />
                </span>
                <IconArrowUpRight className="direct-arrow" />
              </div>
              <span className="direct-label">{label}</span>
              <span className="direct-value">{value}</span>
              <span className="direct-note">{note}</span>
            </a>
          ))}
        </div>

        {/* My Personal Brand & Developer Profile */}
        <div className="social-section-block">
          <div className="social-section-header">
            <span className="social-section-label">My Personal Brand</span>
            <p className="social-section-sub">
              SenseiTube AI is my own YouTube channel and personal creative brand, alongside my
              personal GitHub profile.
            </p>
          </div>
          <div className="social-grid" data-reveal-group>
            {SOCIAL_LINKS.map((item) =>
              item.youtubeHref ? (
                <article
                  key={item.id}
                  className="social-card social-card-multi"
                  data-reveal-card
                >
                  <div className="social-card-top">
                    <span className="social-icon-wrap" aria-hidden="true">
                      <IconSocialById id={item.id} />
                    </span>
                    {item.badge ? (
                      <span className="social-role-badge">{item.badge}</span>
                    ) : null}
                  </div>
                  <h3 className="social-label">{item.label}</h3>
                  <p className="social-handle">{item.handle}</p>
                  <p className="social-desc">{item.description}</p>
                  <div className="social-sub-links">
                    <a
                      href={item.youtubeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-sub-link"
                      aria-label={`${item.label} Personal YouTube Channel (opens in a new tab)`}
                    >
                      <IconYouTube />
                      <span>YouTube</span>
                    </a>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-sub-link"
                      aria-label={`${item.label} Personal Instagram (opens in a new tab)`}
                    >
                      <IconInstagram />
                      <span>Instagram</span>
                    </a>
                  </div>
                </article>
              ) : (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-card"
                  data-reveal-card
                  data-cursor="OPEN"
                >
                  <div className="social-card-top">
                    <span className="social-icon-wrap" aria-hidden="true">
                      <IconSocialById id={item.id} />
                    </span>
                    <div className="social-card-top-right">
                      {item.badge ? (
                        <span className="social-role-badge">{item.badge}</span>
                      ) : null}
                      <IconArrowUpRight className="social-arrow" />
                    </div>
                  </div>
                  <h3 className="social-label">{item.label}</h3>
                  <p className="social-handle">{item.handle}</p>
                  <p className="social-desc">{item.description}</p>
                </a>
              )
            )}
          </div>
        </div>

        {/* Footer Baseline */}
        <div className="site-footer-bottom">
          <div className="footer-left">
            <span className="footer-brand">
              {PROFILE.name}
              <span className="footer-dot">.</span>
            </span>
            <span className="footer-location">{PROFILE.location}</span>
          </div>

          <div className="footer-credit">
            <p className="footer-copy">
              Designed &amp; Developed by {PROFILE.name}
            </p>
            <p className="footer-credit-sub">
              Built with an AI-assisted development workflow.
            </p>
          </div>

          <a href="#hero" className="back-to-top" aria-label="Back to top">
            <span>Top</span>
            <IconArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

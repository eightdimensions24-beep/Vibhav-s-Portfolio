import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { IconArrowUpRight } from './Icons';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Showreel', href: '#showreel' },
  { label: 'Work', href: '#work' },
  { label: 'Websites', href: '#websites' },
  { label: 'Motion', href: '#motion' },
  { label: 'Tech', href: '#capabilities' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
];

function getVadodaraTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: PROFILE.timezone,
    }).format(new Date());
  } catch {
    return 'IST';
  }
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [localTime, setLocalTime] = useState(() => getVadodaraTime());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLocalTime(getVadodaraTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.href.slice(1)), 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`site-nav ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}>
        <div className="site-nav-inner">
          <a href="#hero" className="nav-brand" aria-label="Vibhav Patel Home">
            <span className="nav-monogram">
              {PROFILE.monogram}
              <span className="nav-dot">.</span>
            </span>
            <span className="nav-meta">
              <span className="nav-location">VADODARA, IN</span>
              <span className="nav-clock">{localTime}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${
                  activeId === item.href.slice(1) ? 'is-active' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href="#contact" className="nav-cta">
              <span>Contact</span>
              <IconArrowUpRight />
            </a>

            <button
              type="button"
              className={`nav-toggle ${menuOpen ? 'is-open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-inner">
          <nav className="mobile-nav-links" aria-label="Mobile navigation">
            {[{ label: 'Home', href: '#hero' }, ...NAV_ITEMS, { label: 'Contact', href: '#contact' }].map(
              (item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-nav-link"
                  style={{ '--delay': `${idx * 45}ms` }}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={handleLinkClick}
                >
                  <span className="mobile-nav-index">0{idx + 1}</span>
                  <span>{item.label}</span>
                </a>
              )
            )}
          </nav>

          <div className="mobile-menu-footer">
            <p className="mobile-menu-meta">
              {PROFILE.location} · {localTime}
            </p>
            <div className="mobile-menu-socials">
              <a
                href={PROFILE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={menuOpen ? 0 : -1}
              >
                Instagram
              </a>
              <a
                href={PROFILE.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={menuOpen ? 0 : -1}
              >
                YouTube
              </a>
              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={menuOpen ? 0 : -1}
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

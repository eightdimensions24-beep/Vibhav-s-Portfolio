import React, { useCallback, useEffect, useRef, useState } from 'react';
import { initSectionReveals, ScrollTrigger } from './animations/motion';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import MediaModal from './components/MediaModal';
import ExtensionsShowcaseModal from './components/ExtensionsShowcaseModal';
import HeroSection from './sections/HeroSection';
import MarqueeStrip from './sections/MarqueeStrip';
import ShowreelSection from './sections/ShowreelSection';
import SelectedWorkSection from './sections/SelectedWorkSection';
import WebsiteProjectsSection from './sections/WebsiteProjectsSection';
import MotionGraphicsSection from './sections/MotionGraphicsSection';
import CapabilitiesSection from './sections/CapabilitiesSection';
import AboutSection from './sections/AboutSection';
import ExperienceSection from './sections/ExperienceSection';
import CertificationsSection from './sections/CertificationsSection';
import ContactSection from './sections/ContactSection';

export default function App() {
  const appRef = useRef(null);
  const [heroReady, setHeroReady] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const [modal, setModal] = useState(null);
  const [extensionsOpen, setExtensionsOpen] = useState(false);
  const [focusExtId, setFocusExtId] = useState(null);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
    window.setTimeout(() => {
      setShowPreloader(false);
      ScrollTrigger.refresh();
    }, 520);
  }, []);

  useEffect(() => {
    const cleanup = initSectionReveals(appRef.current);
    return () => cleanup();
  }, []);

  const handleOpenProject = useCallback((project) => {
    setModal({ kind: 'project', item: project });
  }, []);

  const handleOpenCertificate = useCallback((certificate) => {
    setModal({ kind: 'certificate', item: certificate });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModal(null);
  }, []);

  const handleOpenExtensions = useCallback((extId = null) => {
    setFocusExtId(extId);
    setExtensionsOpen(true);
  }, []);

  const handleCloseExtensions = useCallback(() => {
    setExtensionsOpen(false);
  }, []);

  return (
    <div ref={appRef}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="grain-overlay" aria-hidden="true" />
      <CustomCursor />
      <ScrollProgress />
      {showPreloader ? <Preloader onComplete={handlePreloaderComplete} /> : null}

      <Navbar />

      <main id="main-content">
        {/* 1. Primary Identity: Video Editor (Only portrait on the entire site) */}
        <HeroSection ready={heroReady} />
        <MarqueeStrip />
        {/* 2. Dedicated Showreel Slot (45–60s Pending Upload) */}
        <ShowreelSection />
        {/* 3. Video Editing & Curated Work (Primary Focus, Exact 01 -> 09 Order) */}
        <SelectedWorkSection onOpenProject={handleOpenProject} />
        {/* 3. Selected Website Development Projects */}
        <WebsiteProjectsSection />
        {/* 4. Motion Graphics (Intermediate+) */}
        <MotionGraphicsSection />
        {/* 5. Technical Capabilities (AE Extensions Compact Row & Showcase Trigger) */}
        <CapabilitiesSection onOpenExtensions={handleOpenExtensions} />
        {/* 5. About (Pure Typography, No Duplicate Portrait) */}
        <AboutSection />
        {/* 6. Experience & Education */}
        <ExperienceSection />
        {/* 7. Verified Certifications */}
        <CertificationsSection onOpenCertificate={handleOpenCertificate} />
      </main>

      <ContactSection />

      <MediaModal modal={modal} onClose={handleCloseModal} />
      <ExtensionsShowcaseModal
        isOpen={extensionsOpen}
        initialFocusId={focusExtId}
        onClose={handleCloseExtensions}
      />
    </div>
  );
}

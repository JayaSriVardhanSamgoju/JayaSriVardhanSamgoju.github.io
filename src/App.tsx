import React, { useState, useCallback, useEffect, Suspense, lazy } from 'react';
import { useLenis } from 'lenis/react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { personalInfo, projectsData, type Project } from './data/portfolioData';
import { useMotion } from './hooks/useMotion';

import SmoothScroll from './components/SmoothScroll';
import AmbientBackground from './components/AmbientBackground';
import GrainOverlay from './components/GrainOverlay';
import ScrollProgress from './components/ScrollProgress';
import PalettePreview from './components/PalettePreview';
import Preloader from './components/Preloader';
import ScreenSplit from './components/ScreenSplit';
import Hero from './components/Hero';
import StackTicker from './components/StackTicker';
import Navbar from './components/Navbar';
import About from './components/About';
import Projects from './components/Projects';
import Education from './components/Education';
import SkillsSection from './components/SkillsSection';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

const Chatbot = lazy(() => import('./components/Chatbot'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));
const ProjectSpotlight = lazy(() => import('./components/ProjectSpotlight'));

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
const INTRO_STORAGE_KEY = 'oc-intro-seen';

function shouldPlayIntro(): boolean {
  try {
    if (window.location.hash && window.location.hash.length > 1) return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    return sessionStorage.getItem(INTRO_STORAGE_KEY) !== '1';
  } catch {
    return false;
  }
}

const PortfolioContent: React.FC<{ onIntroStateChange: (active: boolean) => void }> = ({
  onIntroStateChange,
}) => {
  const lenis = useLenis();
  const { reduced } = useMotion();

  // Intro runs once per session as an overlay; ALL sections stay mounted in DOM for SEO & hash links
  const [introPhase, setIntroPhase] = useState<'PRELOADER' | 'SPLIT' | 'DONE'>(() =>
    shouldPlayIntro() ? 'PRELOADER' : 'DONE'
  );
  const [activeSection, setActiveSection] = useState('hero');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [spotlightProject, setSpotlightProject] = useState<Project | null>(null);
  const [chatSignal, setChatSignal] = useState<{ seq: number; prefill?: string } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [showBackTop, setShowBackTop] = useState(false);

  const introActive = introPhase !== 'DONE';

  useEffect(() => {
    onIntroStateChange(introActive);
  }, [introActive, onIntroStateChange]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  const handleCopyEmail = useCallback(() => {
    void navigator.clipboard?.writeText(personalInfo.email);
    showToast(`Copied ${personalInfo.email}`);
  }, [showToast]);

  const scrollToSection = useCallback(
    (sectionId: string, immediate = false) => {
      if (sectionId === 'hero' || sectionId === 'home' || sectionId === 'top') {
        if (lenis) {
          lenis.scrollTo(0, immediate || reduced ? { immediate: true } : { duration: 1.1, easing: easeOutExpo });
        } else {
          window.scrollTo({ top: 0, behavior: immediate || reduced ? 'auto' : 'smooth' });
        }
        window.history.replaceState(null, '', '#hero');
        return;
      }

      const el = document.getElementById(sectionId);
      if (!el) return;
      if (lenis) {
        lenis.scrollTo(
          el,
          immediate || reduced
            ? { immediate: true, offset: -20 }
            : { offset: -20, duration: 1.25, easing: easeOutExpo }
        );
      } else {
        el.scrollIntoView({ behavior: immediate || reduced ? 'auto' : 'smooth' });
      }
      window.history.replaceState(null, '', `#${sectionId}`);
    },
    [lenis, reduced]
  );

  // Hash deep-linking on load & browser back/forward (#projects, #project-incidentlens, etc.)
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) return;
      if (hash.startsWith('project-')) {
        const id = hash.slice('project-'.length);
        const match = projectsData.find((p) => p.id === id);
        if (match) {
          setSpotlightProject(match);
          scrollToSection('projects', true);
        }
        return;
      }
      if (['about', 'projects', 'education', 'skills', 'certifications', 'contact'].includes(hash)) {
        window.setTimeout(() => scrollToSection(hash, true), 60);
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [scrollToSection]);

  // Active section highlight + Back-to-top visibility
  useEffect(() => {
    const ids = ['hero', 'about', 'projects', 'education', 'skills', 'certifications', 'contact'];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-32% 0px -48% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    const onScroll = () => setShowBackTop(window.scrollY > window.innerHeight * 0.7);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleOpenSpotlight = useCallback((project: Project) => {
    setSpotlightProject(project);
    window.history.replaceState(null, '', `#project-${project.id}`);
  }, []);

  const handleCloseSpotlight = useCallback(() => {
    setSpotlightProject(null);
    if (window.location.hash.startsWith('#project-')) {
      window.history.replaceState(null, '', '#projects');
    }
  }, []);

  const handleOpenProjectById = useCallback(
    (id: string) => {
      const match = projectsData.find((p) => p.id === id);
      if (match) handleOpenSpotlight(match);
    },
    [handleOpenSpotlight]
  );

  const handleAskAbout = useCallback((question: string) => {
    setChatSignal((prev) => ({ seq: (prev?.seq ?? 0) + 1, prefill: question }));
  }, []);

  const handleReplayIntro = useCallback(() => {
    try {
      sessionStorage.removeItem(INTRO_STORAGE_KEY);
    } catch {
      // ignore
    }
    scrollToSection('top', true);
    setIntroPhase('PRELOADER');
  }, [scrollToSection]);

  const handlePreloaderDone = useCallback(() => setIntroPhase('SPLIT'), []);
  const handleSplitDone = useCallback(() => setIntroPhase('DONE'), []);

  return (
    <div className="App">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <AmbientBackground />
      <GrainOverlay />
      <ScrollProgress visible={!introActive} />
      <PalettePreview />

      {introPhase === 'PRELOADER' && <Preloader onComplete={handlePreloaderDone} />}
      {introPhase === 'SPLIT' && <ScreenSplit onComplete={handleSplitDone} />}

      <Navbar
        activeSection={activeSection}
        onNavigate={(id) => scrollToSection(id, false)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      {/* All sections stay in DOM from first render — SEO & anchor links always work */}
      <main id="main-content" className="page-main">
        <Hero onViewWork={() => scrollToSection('projects', false)} ready={!introActive} />
        <StackTicker />
        <About onNavigate={(id) => scrollToSection(id, false)} />
        <Projects onOpenSpotlight={handleOpenSpotlight} />
        <Education />
        <SkillsSection onOpenProjectById={handleOpenProjectById} />
        <Certifications />
        <Contact onCopyEmail={handleCopyEmail} />
      </main>

      <Footer onBackToTop={() => scrollToSection('top', false)} />

      {/* Back-to-top floating button after Hero */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            type="button"
            className="back-to-top-fab"
            onClick={() => scrollToSection('top', false)}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
          >
            <ArrowUp size={16} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Lazy-loaded interactive overlays */}
      <Suspense fallback={null}>
        <Chatbot
          onNavigate={(id) => scrollToSection(id, false)}
          activeSection={activeSection}
          openSignal={chatSignal}
        />
      </Suspense>

      <Suspense fallback={null}>
        <CommandPalette
          open={paletteOpen}
          onOpenChange={setPaletteOpen}
          onNavigate={(id) => scrollToSection(id, false)}
          onOpenProject={handleOpenSpotlight}
          onOpenChat={() => setChatSignal((prev) => ({ seq: (prev?.seq ?? 0) + 1 }))}
          onReplayIntro={handleReplayIntro}
          onCopyEmail={handleCopyEmail}
        />
      </Suspense>

      <Suspense fallback={null}>
        <ProjectSpotlight
          project={spotlightProject}
          onClose={handleCloseSpotlight}
          onAskAbout={handleAskAbout}
        />
      </Suspense>

      {/* Polite toast live region */}
      <div className="toast-region" role="status" aria-live="polite">
        <AnimatePresence>
          {toast && (
            <motion.div
              className="toast-pill"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

function App() {
  const [introActive, setIntroActive] = useState<boolean>(() => shouldPlayIntro());

  return (
    <SmoothScroll enabled={!introActive}>
      <PortfolioContent onIntroStateChange={setIntroActive} />
    </SmoothScroll>
  );
}

export default App;

import React, { useState, useCallback, useEffect, useRef, Suspense, lazy } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { Navigation } from 'lucide-react';
import { personalInfo } from './data/portfolioData';

import SmoothScroll from './components/SmoothScroll';
import AmbientBackground from './components/AmbientBackground';
import GrainOverlay from './components/GrainOverlay';
import ScrollProgress from './components/ScrollProgress';
import Preloader from './components/Preloader';
import ScreenSplit from './components/ScreenSplit';
import Hero from './components/Hero';
import Navbar from './components/Navbar';

const About = lazy(() => import('./components/About'));
const Projects = lazy(() => import('./components/Projects'));
const Education = lazy(() => import('./components/Education'));
const SkillsSection = lazy(() => import('./components/SkillsSection'));
const Certifications = lazy(() => import('./components/Certifications'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const Chatbot = lazy(() => import('./components/Chatbot'));

/*
  Phase flow (preserved):
  PRELOADER → SCREEN_SPLIT → HERO (Lenis stopped, navbar center) → SCROLLABLE (Lenis started, navbar left)
  Home click → scrollTo(0, immediate) → Lenis stopped → SCREEN_SPLIT → HERO
*/

const OUT_EXPO = [0.16, 1, 0.3, 1];
const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

function App() {
  const [scrollEnabled, setScrollEnabled] = useState(false);

  return (
    <SmoothScroll enabled={scrollEnabled}>
      <PhaseAwareApp onScrollEnabledChange={setScrollEnabled} />
    </SmoothScroll>
  );
}

function PhaseAwareApp({ onScrollEnabledChange }) {
  const lenis = useLenis();
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState('PRELOADER');
  const [activeSection, setActiveSection] = useState('home');
  const [navPosition, setNavPosition] = useState('center');
  const [navVisible, setNavVisible] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const pendingScrollRef = useRef(null);
  const hintTimerRef = useRef(null);

  useEffect(() => {
    onScrollEnabledChange(phase === 'SCROLLABLE');
  }, [phase, onScrollEnabledChange]);

  const flashHint = useCallback((duration = 3200) => {
    setShowHint(true);
    if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    hintTimerRef.current = setTimeout(() => setShowHint(false), duration);
  }, []);

  useEffect(() => {
    return () => {
      if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (phase === 'SCROLLABLE') {
      document.documentElement.classList.remove('is-scroll-locked');
      document.body.classList.remove('is-scroll-locked');
    } else {
      document.documentElement.classList.add('is-scroll-locked');
      document.body.classList.add('is-scroll-locked');
    }
    return () => {
      document.documentElement.classList.remove('is-scroll-locked');
      document.body.classList.remove('is-scroll-locked');
    };
  }, [phase]);

  const handlePreloaderDone = useCallback(() => {
    setPhase('SCREEN_SPLIT');
  }, []);

  const handleSplitDone = useCallback(() => {
    setPhase('HERO');
    setActiveSection('home');
    setNavPosition('center');
    window.setTimeout(() => setNavVisible(true), prefersReduced ? 80 : 320);
    flashHint(3400);
  }, [flashHint, prefersReduced]);

  const scrollToElement = useCallback(
    (sectionId, immediate = false) => {
      const target = sectionId === 'top' ? 0 : document.getElementById(sectionId);
      if (target === null && sectionId !== 'top') return false;

      if (lenis) {
        if (immediate || prefersReduced) {
          lenis.scrollTo(target, { immediate: true, offset: sectionId === 'top' ? 0 : -24 });
        } else {
          lenis.scrollTo(target, {
            offset: sectionId === 'top' ? 0 : -24,
            duration: 1.4,
            easing: easeOutExpo,
          });
        }
      } else if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (target) {
        target.scrollIntoView({ behavior: prefersReduced || immediate ? 'auto' : 'smooth' });
      }
      return true;
    },
    [lenis, prefersReduced]
  );

  useEffect(() => {
    if (phase !== 'SCROLLABLE' || !pendingScrollRef.current) return;
    const targetId = pendingScrollRef.current;

    let attempts = 0;
    let rafId = null;
    const tryScroll = () => {
      attempts += 1;
      const el = document.getElementById(targetId);
      if (el) {
        if (lenis) lenis.start();
        scrollToElement(targetId, false);
        pendingScrollRef.current = null;
        return;
      }
      if (attempts < 45) {
        rafId = requestAnimationFrame(tryScroll);
      } else {
        pendingScrollRef.current = null;
      }
    };

    rafId = requestAnimationFrame(tryScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [phase, lenis, scrollToElement]);

  const handleNavigate = useCallback(
    (sectionId) => {
      if (sectionId === 'top') {
        if (phase === 'SCROLLABLE') scrollToElement('top', false);
        return;
      }

      if (sectionId === 'home') {
        if (lenis) {
          lenis.scrollTo(0, { immediate: true });
          lenis.stop();
        } else {
          window.scrollTo(0, 0);
        }
        pendingScrollRef.current = null;
        setNavVisible(false);
        setShowHint(false);
        setActiveSection('home');
        setPhase('SCREEN_SPLIT');
        return;
      }

      if (phase === 'HERO') {
        pendingScrollRef.current = sectionId;
        setNavPosition('left');
        setActiveSection(sectionId);
        setPhase('SCROLLABLE');
        return;
      }

      if (phase === 'SCROLLABLE') {
        setActiveSection(sectionId);
        scrollToElement(sectionId, false);
      }
    },
    [phase, lenis, scrollToElement]
  );

  const handleViewWork = useCallback(() => {
    handleNavigate('projects');
  }, [handleNavigate]);

  useEffect(() => {
    if (phase !== 'SCROLLABLE') return;

    const sectionIds = ['about', 'projects', 'education', 'skills', 'certifications', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -42% 0px' }
    );

    const observeAll = () => {
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    };

    observeAll();
    const timer = window.setTimeout(observeAll, 600);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'HERO') return;
    const handleAttempt = () => flashHint(2600);
    window.addEventListener('wheel', handleAttempt, { passive: true });
    window.addEventListener('touchmove', handleAttempt, { passive: true });
    return () => {
      window.removeEventListener('wheel', handleAttempt);
      window.removeEventListener('touchmove', handleAttempt);
    };
  }, [phase, flashHint]);

  return (
    <div className={`App phase-${phase.toLowerCase()}`}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <AmbientBackground />
      <GrainOverlay />
      <ScrollProgress visible={phase === 'SCROLLABLE'} />

      {phase === 'PRELOADER' && <Preloader onComplete={handlePreloaderDone} />}
      {phase === 'SCREEN_SPLIT' && <ScreenSplit onComplete={handleSplitDone} />}

      {(phase === 'HERO' || phase === 'SCREEN_SPLIT') && (
        <main id="main-content" className="hero-stage">
          <Hero onViewWork={handleViewWork} ready={phase === 'HERO'} />
        </main>
      )}

      <AnimatePresence mode="wait">
        {phase === 'SCROLLABLE' && (
          <motion.div
            key="scrollable-shell"
            className="scrollable-shell"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.2 : 0.5, ease: OUT_EXPO }}
          >
            <main id="main-content" className="scrollable-page curtain-main">
              <Suspense fallback={null}>
                <About onNavigate={handleNavigate} />
                <Projects />
                <Education />
                <div id="skills">
                  <SkillsSection />
                </div>
                <Certifications />
                <Contact />
              </Suspense>
            </main>
            <Suspense fallback={null}>
              <Footer onBackToTop={() => handleNavigate('top')} />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar
        visible={navVisible}
        position={navPosition}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isHero={phase === 'HERO'}
      />

      {(phase === 'HERO' || phase === 'SCROLLABLE') && (
        <Suspense fallback={null}>
          <Chatbot onNavigate={handleNavigate} phase={phase} />
        </Suspense>
      )}

      <AnimatePresence>
        {phase === 'HERO' && showHint && (
          <motion.div
            className="navbar-hint"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: OUT_EXPO }}
          >
            <Navigation size={14} aria-hidden="true" />
            <span>{personalInfo.navHint}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

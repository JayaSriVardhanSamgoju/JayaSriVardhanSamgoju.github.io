import React, { useState, useCallback, useEffect, Suspense, lazy } from 'react';
import './index.css';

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

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [showDeferred, setShowDeferred] = useState(false);

  // Defer below-the-fold chunks slightly until after initial paint so Hero LCP/FCP stay instant
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => setShowDeferred(true), { timeout: 300 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(() => setShowDeferred(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Navigation handler (smooth scroll across unified page)
  const handleNavigate = useCallback((sectionId) => {
    const targetId = sectionId === 'home' ? 'hero' : sectionId;
    setActiveSection(targetId);

    const scrollTarget = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (!showDeferred && targetId !== 'hero') {
      setShowDeferred(true);
      setTimeout(scrollTarget, 120);
      return;
    }

    scrollTarget();
  }, [showDeferred]);

  // Primary Hero CTA -> Explore Featured Projects
  const handleViewWork = useCallback(() => {
    handleNavigate('projects');
  }, [handleNavigate]);

  // Track active section on scroll
  useEffect(() => {
    if (!showDeferred) return;

    const sectionIds = ['hero', 'about', 'projects', 'education', 'skills', 'certifications', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [showDeferred]);

  return (
    <div className="App">
      <Navbar
        visible={true}
        position="left"
        activeSection={activeSection === 'hero' ? 'home' : activeSection}
        onNavigate={handleNavigate}
        isHero={activeSection === 'hero'}
      />

      <main id="main-content" className="scrollable-page">
        <Hero onViewWork={handleViewWork} />

        {showDeferred && (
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
        )}
      </main>

      {showDeferred && (
        <Suspense fallback={null}>
          <Footer />
          <Chatbot onNavigate={handleNavigate} phase="SCROLLABLE" />
        </Suspense>
      )}
    </div>
  );
}

export default App;

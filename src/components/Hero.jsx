import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import { personalInfo, siteMeta } from '../data/portfolioData';
import ClipImage from './ClipImage';
import MagneticButton from './MagneticButton';

const OUT_EXPO = [0.16, 1, 0.3, 1];

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const Hero = ({ onViewWork, ready = true }) => {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  // Mouse parallax up to 12px on the portrait
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 });
  const parallaxY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.5 });

  const handleMouseMove = (e) => {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawX.set(nx * 12);
    rawY.set(ny * 12);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const typeSequence = personalInfo.roles.flatMap((role) => [role, 1800]);

  return (
    <section
      className="hero-section"
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Faint desktop vertical column guides */}
      <div className="hero-guides" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="hero-guide-col" />
        ))}
      </div>

      {/* Top mono meta row */}
      <div className="hero-meta-row" aria-label="Portfolio metadata">
        <span className="hero-meta-item">{siteMeta.brandLeft}</span>
        <span className="hero-meta-rule" aria-hidden="true" />
        <span className="hero-meta-item">{siteMeta.brandRight}</span>
      </div>

      {/* 12-column editorial grid */}
      <div className="hero-grid">
        {/* Left: cols 1–7 */}
        <div className="hero-left">
          <motion.p
            className="hero-greeting"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: OUT_EXPO }}
          >
            <span className="hero-greeting-dot" aria-hidden="true" />
            {personalInfo.greeting}
          </motion.p>

          <h1 className="hero-name" aria-label={personalInfo.name}>
            <span className="hero-name-mask">
              <motion.span
                className="hero-name-line"
                initial={prefersReduced ? { opacity: 0 } : { y: '108%' }}
                animate={ready ? (prefersReduced ? { opacity: 1 } : { y: '0%' }) : {}}
                transition={{ duration: 0.78, delay: 0.14, ease: OUT_EXPO }}
              >
                {personalInfo.firstNameLines}
              </motion.span>
            </span>

            <span className="hero-name-mask hero-name-mask--last">
              <motion.span
                className="hero-name-line hero-name-line--italic"
                initial={prefersReduced ? { opacity: 0 } : { y: '108%' }}
                animate={ready ? (prefersReduced ? { opacity: 1 } : { y: '0%' }) : {}}
                transition={{ duration: 0.82, delay: 0.22, ease: OUT_EXPO }}
              >
                <span className="hero-last-wrap">
                  <motion.span
                    className="hero-swash"
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.7,
                      delay: prefersReduced ? 0 : 0.62,
                      ease: OUT_EXPO,
                    }}
                  />
                  <span className="hero-last-text">{personalInfo.lastNameLine}</span>
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-bio"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.68, delay: 0.38, ease: OUT_EXPO }}
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div
            className="hero-role"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.46, ease: OUT_EXPO }}
          >
            <span className="hero-role-prefix" aria-hidden="true">&gt;_</span>
            {prefersReduced ? (
              <span className="hero-role-static">{personalInfo.roles.join(' · ')}</span>
            ) : (
              <span className="hero-role-type">
                <TypeAnimation
                  sequence={typeSequence}
                  wrapper="span"
                  speed={55}
                  repeat={Infinity}
                  cursor={false}
                />
                <span className="hero-caret" aria-hidden="true" />
              </span>
            )}
          </motion.div>

          <motion.div
            className="hero-actions-row"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0 }}
            transition={{ duration: 0.65, delay: 0.56, ease: OUT_EXPO }}
          >
            <MagneticButton strength={8}>
              <button
                type="button"
                className="btn-primary"
                onClick={onViewWork}
              >
                <span>{personalInfo.ctaPrimary}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </MagneticButton>

            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FileText size={15} aria-hidden="true" />
              <span>{personalInfo.ctaSecondary}</span>
            </a>

            <div className="hero-socials" aria-label="Social links">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                aria-label="GitHub profile"
              >
                <GithubIcon />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="hero-social-link"
                aria-label={`Email ${personalInfo.email}`}
              >
                <MailIcon />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: cols 8–12 */}
        <div className="hero-right">
          <motion.div
            className="hero-portrait-stage"
            style={prefersReduced ? undefined : { x: parallaxX, y: parallaxY }}
          >
            <div className="hero-portrait-plate" aria-hidden="true" />
            <div className="hero-portrait-outline" aria-hidden="true" />
            <ClipImage immediate={ready} delay={0.22} duration={1.0} className="hero-portrait-mask">
              <img
                src={personalInfo.heroImage}
                alt={`Portrait of ${personalInfo.name}`}
                width="614"
                height="768"
                className="hero-portrait-img"
                fetchPriority="high"
                decoding="async"
              />
            </ClipImage>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

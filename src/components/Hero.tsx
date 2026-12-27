import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';
import Magnetic from './Magnetic';
import TextScramble from './TextScramble';
import HeroVisual from './HeroVisual';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface HeroProps {
  onViewWork: () => void;
}

/**
 * 3-zone editorial Hero closely matching Reference 2 in both light and dark modes:
 * - Left: availability line, 2-line display serif name with flat tilted citrine swash,
 *   static mono role line, concise bio, primary CTA + Resume (PDF) download
 * - Center: interactive agentic RAG architecture blueprint with geometric
 *   citrine backing shape, diagonal hairline divider, and scroll parallax
 * - Right: thin vertical hairline, stacked serif manifesto (Code. Innovate. Collaborate.),
 *   and GitHub / LinkedIn / Email icon links
 */
const Hero: React.FC<HeroProps> = ({ onViewWork }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { reduced } = useMotion();
  const [localTime, setLocalTime] = useState<string>('');
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const shapeY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const ruleY = useTransform(scrollYProgress, [0, 1], [0, -34]);

  useEffect(() => {
    if (!personalInfo.timezone) return;
    const fmt = () => {
      try {
        const str = new Intl.DateTimeFormat('en-IN', {
          timeZone: personalInfo.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setLocalTime(`${str} IST`);
      } catch {
        setLocalTime('');
      }
    };
    fmt();
    const id = window.setInterval(fmt, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section ref={heroRef} className="hero-section" id="hero">
      <div className="hero-inner">
        {/* Zone 1: Left Editorial Content */}
        <div className="hero-left">
          {(personalInfo.availability || localTime) && (
            <motion.div
              className="hero-status-row"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : 0.08, ease: EASE }}
            >
              {personalInfo.availability && (
                <span className="hero-status-item">
                  <span className="hero-status-dot" aria-hidden="true" />
                  <span>{personalInfo.availability}</span>
                </span>
              )}
              {localTime && (
                <span className="hero-status-clock" aria-label={`Local time ${localTime}`}>
                  {localTime}
                </span>
              )}
            </motion.div>
          )}

          <h1 className="hero-name" aria-label={personalInfo.name}>
            <span className="hero-name-mask">
              <motion.span
                className="hero-name-line"
                initial={reduced ? false : { y: '65%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : 0.14, ease: EASE }}
              >
                {personalInfo.firstNameLine}
              </motion.span>
            </span>

            <span className="hero-name-mask hero-name-mask--last">
              <motion.span
                className="hero-name-line hero-name-line--italic"
                initial={reduced ? false : { y: '65%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : 0.24, ease: EASE }}
              >
                <span className="hero-last-wrap">
                  <motion.span
                    className="hero-swash"
                    aria-hidden="true"
                    initial={reduced ? false : { scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{
                      duration: reduced ? 0 : 0.65,
                      delay: reduced ? 0 : 0.5,
                      ease: EASE,
                    }}
                  />
                  <span className="hero-last-text">{personalInfo.lastNameLine}</span>
                </span>
              </motion.span>
            </span>
          </h1>

          {/* Mobile-only circular portrait directly after title */}
          <motion.div
            className="hero-mobile-portrait"
            initial={reduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduced ? 0 : 0.72, delay: reduced ? 0 : 0.28, ease: EASE }}
          >
            <span className="hero-mobile-crescent" aria-hidden="true" />
            <div className="hero-mobile-circle">
              <img
                src={personalInfo.heroImage}
                alt={`Portrait of ${personalInfo.name}`}
                width={614}
                height={768}
                className="hero-mobile-img"
                decoding="async"
              />
            </div>
          </motion.div>

          <motion.p
            className="hero-role-static"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.72, delay: reduced ? 0 : 0.34, ease: EASE }}
          >
            <TextScramble text={personalInfo.heroRoleLine} delayMs={420} durationMs={460} />
          </motion.p>

          <motion.p
            className="hero-bio"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.76, delay: reduced ? 0 : 0.44, ease: EASE }}
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div
            className="hero-actions-row"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.76, delay: reduced ? 0 : 0.54, ease: EASE }}
          >
            <Magnetic strength={0.18}>
              <button type="button" className="btn-hero-primary" onClick={onViewWork}>
                <span>{personalInfo.ctaPrimary}</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </Magnetic>

            <Magnetic strength={0.14}>
              <a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero-secondary"
              >
                <span>{personalInfo.ctaSecondary}</span>
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Zone 2: Center Interactive Architecture Blueprint */}
        <motion.div
          className="hero-center"
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.88, delay: reduced ? 0 : 0.18, ease: EASE }}
        >
          <div className="hero-portrait-stage hero-visual-stage">
            <motion.span
              className="hero-diag-rule"
              aria-hidden="true"
              style={reduced ? { rotate: 16 } : { y: ruleY, rotate: 16 }}
              initial={reduced ? false : { scaleY: 0, opacity: 0, rotate: 16 }}
              animate={{ scaleY: 1, opacity: 1, rotate: 16 }}
              transition={{ duration: reduced ? 0 : 0.9, delay: reduced ? 0 : 0.3, ease: EASE }}
            />
            <motion.span
              className="hero-citrine-shape"
              aria-hidden="true"
              style={reduced ? undefined : { y: shapeY }}
            />
            <motion.div
              className="hero-visual-slot"
              style={reduced ? undefined : { y: portraitY }}
            >
              <HeroVisual />
            </motion.div>
          </div>
        </motion.div>

        {/* Zone 3: Right Editorial Manifesto + Social Links */}
        <motion.div
          className="hero-right"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0.48, ease: EASE }}
        >
          <p className="hero-manifesto" aria-hidden="true">
            <span>Code.</span>
            <em className="hero-manifesto-accent">Innovate.</em>
            <span>Collaborate.</span>
          </p>

          <div className="hero-socials" aria-label="Social links">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-icon"
              aria-label="GitHub profile"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-icon"
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hero-social-icon"
              aria-label={`Email ${personalInfo.email}`}
            >
              <MailIcon size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

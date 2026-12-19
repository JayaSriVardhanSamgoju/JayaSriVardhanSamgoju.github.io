import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'motion/react';
import { ArrowRight, FileText, ArrowDown } from 'lucide-react';
import { personalInfo, siteMeta } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import ClipImage from './ClipImage';
import MagneticButton from './MagneticButton';
import TypeWriter from './TypeWriter';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';

const OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface HeroProps {
  onViewWork: () => void;
  ready?: boolean;
}

const Hero: React.FC<HeroProps> = ({ onViewWork, ready = true }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { reduced } = useMotion();
  const [localTime, setLocalTime] = useState<string>('');

  // Live subtle local-time clock (Asia/Kolkata)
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

  // Scroll-linked Hero exit: gentle scale-down + fade + slower vertical parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const exitScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const exitOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.38]);
  const exitY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  // Portrait mouse parallax (up to 12px)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 });
  const parallaxY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 24);
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 24);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      className="hero-section"
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Faint 12-column desktop guide lines */}
      <div className="hero-guides" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="hero-guide-col" />
        ))}
      </div>

      {/* Top mono meta row — cleanly separated vertical zone from navbar dock */}
      <div className="hero-meta-row" aria-label="Portfolio metadata">
        <span className="hero-meta-item">{siteMeta.brandLeft}</span>
        <span className="hero-meta-rule" aria-hidden="true" />
        <span className="hero-meta-item">{siteMeta.brandRight}</span>
      </div>

      {/* Main 12-column editorial grid */}
      <motion.div
        className="hero-grid"
        style={reduced ? undefined : { scale: exitScale, opacity: exitOpacity, y: exitY }}
      >
        <div className="hero-left">
          {/* Subtle availability status & live local time */}
          {(personalInfo.availability || localTime) && (
            <motion.div
              className="hero-status-row"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.5, ease: OUT_EXPO }}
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

          <motion.p
            className="hero-greeting"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: 0.06, ease: OUT_EXPO }}
          >
            {personalInfo.greeting}
          </motion.p>

          <h1 className="hero-name" aria-label={personalInfo.name}>
            <span className="hero-name-mask">
              <motion.span
                className="hero-name-line"
                initial={reduced ? { opacity: 1 } : { y: '108%' }}
                animate={ready ? (reduced ? { opacity: 1 } : { y: '0%' }) : undefined}
                transition={{ duration: 0.72, delay: 0.1, ease: OUT_EXPO }}
              >
                {personalInfo.firstNameLine}
              </motion.span>
            </span>

            <span className="hero-name-mask hero-name-mask--last">
              <motion.span
                className="hero-name-line hero-name-line--italic"
                initial={reduced ? { opacity: 1 } : { y: '108%' }}
                animate={ready ? (reduced ? { opacity: 1 } : { y: '0%' }) : undefined}
                transition={{ duration: 0.78, delay: 0.18, ease: OUT_EXPO }}
              >
                <span className="hero-last-wrap">
                  <motion.span
                    className="hero-swash"
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={ready ? { scaleX: 1 } : undefined}
                    transition={{
                      duration: reduced ? 0 : 0.68,
                      delay: reduced ? 0 : 0.52,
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
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.65, delay: 0.3, ease: OUT_EXPO }}
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div
            className="hero-role"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.58, delay: 0.38, ease: OUT_EXPO }}
          >
            <span className="hero-role-prefix" aria-hidden="true">&gt;_</span>
            <TypeWriter phrases={personalInfo.roles} className="hero-role-type" />
          </motion.div>

          <motion.div
            className="hero-actions-row"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.62, delay: 0.46, ease: OUT_EXPO }}
          >
            <MagneticButton strength={8}>
              <button type="button" className="btn-primary" onClick={onViewWork}>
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

        <div className="hero-right">
          <motion.div
            className="hero-portrait-stage"
            style={reduced ? undefined : { x: parallaxX, y: parallaxY }}
          >
            <div className="hero-portrait-plate" aria-hidden="true" />
            <div className="hero-portrait-outline" aria-hidden="true" />
            <ClipImage immediate={ready} delay={0.18} duration={0.95} className="hero-portrait-mask">
              <img
                src={personalInfo.heroImage}
                alt={`Portrait of ${personalInfo.name}`}
                width={614}
                height={768}
                className="hero-portrait-img"
                fetchPriority="high"
                decoding="async"
              />
            </ClipImage>
          </motion.div>
        </div>
      </motion.div>

      {/* Quiet scroll cue */}
      <button
        type="button"
        className="hero-scroll-cue"
        onClick={() => {
          const el = document.getElementById('about');
          el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        }}
        aria-label="Scroll to About section"
      >
        <span>Scroll</span>
        <ArrowDown size={13} aria-hidden="true" />
      </button>
    </section>
  );
};

export default Hero;

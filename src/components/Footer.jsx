import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { personalInfo, siteMeta } from '../data/portfolioData';
import ThemeToggle from './ThemeToggle';

const OUT_EXPO = [0.16, 1, 0.3, 1];

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Footer = ({ onBackToTop }) => {
  const prefersReduced = useReducedMotion();

  const handleTop = () => {
    if (onBackToTop) onBackToTop();
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="sp-container footer-inner">
        <div className="footer-top">
          <div className="footer-meta">
            <span className="footer-monogram">{siteMeta.monogram}</span>
            <p className="footer-summary">{personalInfo.footerSummary}</p>
            <p className="footer-roles">{personalInfo.roles.join(' · ')}</p>
          </div>

          <div className="footer-controls">
            <div className="footer-socials" aria-label="Footer social links">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link animated-link"
              >
                <GithubIcon />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link animated-link"
              >
                <LinkedinIcon />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="footer-link animated-link"
              >
                <span>Email</span>
              </a>
            </div>

            <div className="footer-utility">
              <ThemeToggle className="footer-theme-toggle" showLabel={true} tooltip={false} />
              <button
                type="button"
                onClick={handleTop}
                className="footer-top-btn animated-link"
                aria-label="Back to top"
              >
                <span>Back to top</span>
                <ArrowUp size={14} aria-hidden="true" className="animated-link-arrow-up" />
              </button>
            </div>
          </div>
        </div>

        {/* Giant low-contrast editorial wordmark */}
        <div className="footer-wordmark-wrap" aria-hidden="true">
          <motion.div
            className="footer-wordmark"
            initial={prefersReduced ? { opacity: 0.2 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: prefersReduced ? 0.25 : 0.9, ease: OUT_EXPO }}
          >
            {personalInfo.firstNameLines} <em>{personalInfo.lastNameLine}</em>
          </motion.div>
          <motion.div
            className="sp-trace-divider footer-trace"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: prefersReduced ? 0 : 0.9, delay: 0.12, ease: OUT_EXPO }}
          />
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {personalInfo.name}</span>
          <span>{siteMeta.brandLeft}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

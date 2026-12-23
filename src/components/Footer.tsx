import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { personalInfo, siteMeta } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import ThemeToggle from './ThemeToggle';
import { GithubIcon, LinkedinIcon } from './Icons';

interface FooterProps {
  onBackToTop: () => void;
}

/**
 * Normal footer flow (v4 Replacement C — removes sticky curtain fragility with Lenis).
 * Giant wordmark rises via scroll-linked translateY only.
 */
const Footer: React.FC<FooterProps> = ({ onBackToTop }) => {
  const footerRef = useRef<HTMLElement>(null);
  const { reduced } = useMotion();
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const traceScaleX = useTransform(scrollYProgress, [0, 1], [0.25, 1]);

  return (
    <footer ref={footerRef} className="site-footer">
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
                <GithubIcon size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link animated-link"
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
              </a>
              <a href={`mailto:${personalInfo.email}`} className="footer-link animated-link">
                <span>Email</span>
              </a>
            </div>

            <div className="footer-utility">
              <ThemeToggle className="footer-theme-toggle" showLabel={true} tooltip={false} />
              <button
                type="button"
                onClick={onBackToTop}
                className="footer-top-btn animated-link"
                aria-label="Back to top"
              >
                <span>Back to top</span>
                <ArrowUp size={14} aria-hidden="true" className="animated-link-arrow-up" />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-wordmark-wrap" aria-hidden="true">
          <motion.div
            className="footer-wordmark"
            style={reduced ? undefined : { y: wordmarkY }}
          >
            {personalInfo.firstNameLine} {personalInfo.lastNameLine}
          </motion.div>
          <motion.div
            className="sp-trace-divider footer-trace"
            style={{ scaleX: reduced ? 1 : traceScaleX }}
            aria-hidden="true"
          />
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {personalInfo.name}
          </span>
          <span>{siteMeta.brandLeft}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import { aboutContent, personalInfo } from '../data/portfolioData';
import Reveal from './Reveal';
import ScrollWords from './ScrollWords';
import MagneticButton from './MagneticButton';

const OUT_EXPO = [0.16, 1, 0.3, 1];

const ThemedVisual = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.1 });
  const prefersReduced = useReducedMotion();
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const isRunning = inView && tabVisible && !prefersReduced;

  return (
    <div
      ref={ref}
      className={`about-themed-visual ${isRunning ? 'is-running' : 'is-paused'}`}
      aria-hidden="true"
    >
      <div className="about-orbit-container">
        <div className="about-orbit about-orbit-1">
          <div className="about-orbit-dot" />
        </div>
        <div className="about-orbit about-orbit-2">
          <div className="about-orbit-dot" />
        </div>
        <div className="about-orbit about-orbit-3">
          <div className="about-orbit-dot" />
        </div>

        <div className="about-center-icon">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
      </div>

      <div className="about-floating-words">
        {aboutContent.orbitWords.map((word, i) => (
          <motion.span
            key={word}
            className="about-float-word"
            animate={
              isRunning
                ? { y: [0, -6, 0], opacity: [0.35, 0.85, 0.35] }
                : { y: 0, opacity: 0.45 }
            }
            transition={{
              duration: 3.4 + (i % 3) * 0.8,
              repeat: isRunning ? Infinity : 0,
              delay: i * 0.22,
              ease: 'easeInOut',
            }}
          >
            {word}
          </motion.span>
        ))}
      </div>
    </div>
  );
};

const CodeSnippet = () => {
  const { filename, code, caption } = aboutContent.codeSnippet;

  const renderLine = (line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('#') || trimmed.startsWith('"""')) {
      return <span className="tok-cmt">{line}</span>;
    }
    // Lightweight keyword + string highlight without external highlighter deps
    const parts = line.split(/(\b(?:from|import|class|def|return)\b|"[^"]*")/g);
    return parts.map((part, idx) => {
      if (/^(from|import|class|def|return)$/.test(part)) {
        return <span key={idx} className="tok-kw">{part}</span>;
      }
      if (/^".*"$/.test(part)) {
        return <span key={idx} className="tok-str">{part}</span>;
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  return (
    <figure className="about-code-window">
      <div className="code-window-header">
        <span className="code-window-dot" aria-hidden="true" />
        <span className="code-window-title">{filename}</span>
        <span className="code-window-lang">Python · LangGraph</span>
      </div>
      <div className="code-window-body" data-lenis-prevent>
        <pre>
          <code>
            {code.split('\n').map((line, i) => (
              <div key={i} className="code-line">
                <span className="line-number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="line-code">{renderLine(line) || '\u00A0'}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
      {caption && <figcaption className="code-window-caption">{caption}</figcaption>}
    </figure>
  );
};

const About = ({ onNavigate }) => {
  const prefersReduced = useReducedMotion();
  const titleParts = aboutContent.heading.split(' ');

  return (
    <section className="sp-section" id="about" aria-labelledby="about-heading">
      <div className="sp-container">
        <header className="sp-section-header">
          <div className="sp-section-meta">
            <span className="sp-section-index">({aboutContent.index})</span>
            <span className="sp-section-label">{aboutContent.label}</span>
          </div>
          <motion.div
            className="sp-trace-divider"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: prefersReduced ? 0 : 0.8, ease: OUT_EXPO }}
            aria-hidden="true"
          />
          <h2 id="about-heading" className="sp-section-title">
            {titleParts.map((w, i) => (
              <React.Fragment key={i}>
                {w === aboutContent.italicWord ? <em>{w}</em> : w}
                {i < titleParts.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </h2>
        </header>

        <div className="about-grid">
          <div className="about-copy-col">
            <div className="about-paragraphs">
              {aboutContent.paragraphs.map((para, index) => (
                <ScrollWords key={index} text={para} className="about-paragraph" />
              ))}
            </div>

            <Reveal delay={0.12} className="about-actions">
              <MagneticButton strength={8}>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="btn-primary"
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
            </Reveal>
          </div>

          <div className="about-visual-col">
            <Reveal delay={0.08}>
              <ThemedVisual />
            </Reveal>
            <Reveal delay={0.16}>
              <CodeSnippet />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

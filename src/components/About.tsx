import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import {
  aboutContent,
  certificationsData,
  educationData,
  personalInfo,
  projectsData,
} from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import Reveal from './Reveal';
import ScrollWords from './ScrollWords';
import MagneticButton from './MagneticButton';
import GitHubActivity from './GitHubActivity';

const OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const CountFact: React.FC<{ value: number; decimals?: number; label: string; suffix?: string }> = ({
  value,
  decimals = 0,
  label,
  suffix = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const { reduced } = useMotion();
  const [display, setDisplay] = useState<string>(decimals ? value.toFixed(decimals) : String(value));

  useEffect(() => {
    if (reduced || !inView) return;
    const ctrl = animate(0, value, {
      duration: 1.1,
      ease: OUT_EXPO,
      onUpdate: (v) => setDisplay(decimals ? v.toFixed(decimals) : String(Math.round(v))),
    });
    return () => ctrl.stop();
  }, [inView, value, decimals, reduced]);

  const shown = reduced ? (decimals ? value.toFixed(decimals) : String(value)) : display;

  return (
    <div ref={ref} className="fact-cell">
      <div className="fact-value">
        {shown}
        {suffix}
      </div>
      <div className="fact-label">{label}</div>
    </div>
  );
};

interface AboutProps {
  onNavigate: (sectionId: string) => void;
}

const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const { reduced } = useMotion();
  const [publicRepoCount, setPublicRepoCount] = useState<number | null>(null);
  const titleParts = aboutContent.heading.split(' ');
  const btechCgpa = educationData[0]?.cgpa ?? 9.1;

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
            transition={{ duration: reduced ? 0 : 0.75, ease: OUT_EXPO }}
            aria-hidden="true"
          >
            <span className="sp-trace-head" />
          </motion.div>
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

            {/* Verified Facts Strip (F4) — zero invented metrics */}
            <Reveal delay={0.08}>
              <div className="facts-strip" aria-label="At a glance facts">
                <CountFact value={projectsData.length} label="Featured Projects" />
                <CountFact value={btechCgpa} decimals={1} suffix="/10" label="B.Tech CGPA" />
                <CountFact value={certificationsData.length} label="Certifications" />
                {publicRepoCount !== null && (
                  <CountFact value={publicRepoCount} label="Public GitHub Repos" />
                )}
              </div>
            </Reveal>

            <Reveal delay={0.14} className="about-actions">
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
            <Reveal delay={0.1}>
              <GitHubActivity onRepoCount={setPublicRepoCount} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

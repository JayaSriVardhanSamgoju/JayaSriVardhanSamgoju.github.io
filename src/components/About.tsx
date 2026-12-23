import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, animate, useScroll, useTransform } from 'motion/react';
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
import GitHubActivity from './GitHubActivity';
import SectionHeader from './SectionHeader';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
      duration: 0.65,
      ease: EASE,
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
  const aboutRef = useRef<HTMLElement>(null);
  const { reduced } = useMotion();
  const [publicRepoCount, setPublicRepoCount] = useState<number | null>(null);
  const btechCgpa = educationData[0]?.cgpa ?? 9.1;
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [11, -11]);

  return (
    <section ref={aboutRef} className="sp-section" id="about" aria-labelledby="about-heading">
      <div className="sp-container">
        <SectionHeader
          id="about-heading"
          index={aboutContent.index}
          label={aboutContent.label}
          heading={aboutContent.heading}
          italicWord={aboutContent.italicWord}
          intro={aboutContent.intro}
        />

        <div className="about-grid">
          <div className="about-copy-col">
            <div className="about-paragraphs">
              {aboutContent.paragraphs.map((para, index) => (
                <Reveal key={index} delay={index * 0.04} duration={0.4} y={10}>
                  <p className="about-paragraph">{para}</p>
                </Reveal>
              ))}
            </div>

            {/* Verified Facts Strip — zero invented metrics */}
            <Reveal delay={0.08} duration={0.4} y={10}>
              <div className="facts-strip" aria-label="At a glance facts">
                <CountFact value={projectsData.length} label="Featured projects" />
                <CountFact value={btechCgpa} decimals={1} suffix="/10" label="B.Tech CGPA" />
                <CountFact value={certificationsData.length} label="Certifications" />
                {publicRepoCount !== null && (
                  <CountFact value={publicRepoCount} label="Public GitHub repos" />
                )}
              </div>
            </Reveal>

            <Reveal delay={0.12} duration={0.4} y={10} className="about-actions">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="btn-primary"
              >
                <span>{personalInfo.ctaPrimary}</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <FileText size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>{personalInfo.ctaSecondary}</span>
              </a>
            </Reveal>
          </div>

          <motion.div
            className="about-visual-col"
            style={reduced ? undefined : { y: visualY }}
          >
            <Reveal delay={0.08} duration={0.4} y={10}>
              <GitHubActivity onRepoCount={setPublicRepoCount} />
            </Reveal>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

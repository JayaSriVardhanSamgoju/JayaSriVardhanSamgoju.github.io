import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, GitBranch } from 'lucide-react';
import { projectsContent, projectsData } from '../data/portfolioData';
import ClipImage from './ClipImage';
import FlowGraph from './FlowGraph';

const OUT_EXPO = [0.16, 1, 0.3, 1];

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const ProjectRow = ({ project, index }) => {
  const isEven = index % 2 === 0;
  const prefersReduced = useReducedMotion();
  const hasFlow = Boolean(project.flow && project.flow.nodes?.length);

  const frameRef = useRef(null);
  const hoverTimerRef = useRef(null);
  const [flowOpen, setFlowOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const scrollScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.01, 1.0]);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearHoverTimer();
  }, []);

  // Close toggled flow overlay on Escape or tap outside
  useEffect(() => {
    if (!flowOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setFlowOpen(false);
    };
    const onPointerDown = (e) => {
      if (frameRef.current && !frameRef.current.contains(e.target)) {
        setFlowOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [flowOpen]);

  const handlePointerEnter = useCallback((e) => {
    if (!hasFlow || e.pointerType === 'touch') return;
    clearHoverTimer();
    hoverTimerRef.current = setTimeout(() => setFlowOpen(true), 120);
  }, [hasFlow]);

  const handlePointerLeave = useCallback((e) => {
    if (!hasFlow || e.pointerType === 'touch') return;
    clearHoverTimer();
    setFlowOpen(false);
  }, [hasFlow]);

  const slideOffset = isEven ? -40 : 40;

  const imageBlock = (
    <motion.div
      className="proj-media-col"
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: slideOffset }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -8% 0px' }}
      transition={{ duration: prefersReduced ? 0.25 : 0.72, ease: OUT_EXPO }}
    >
      <div
        ref={frameRef}
        className={`proj-frame ${isEven ? 'proj-frame--sharp' : 'proj-frame--round'} ${flowOpen ? 'is-flow-open' : ''}`}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        <ClipImage duration={0.95} className="proj-clip">
          <motion.img
            src={project.image}
            alt={`${project.shortName} preview`}
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
            className="proj-image"
            style={prefersReduced ? undefined : { scale: scrollScale }}
          />
        </ClipImage>

        {hasFlow && (
          <>
            <FlowGraph
              flow={project.flow}
              active={flowOpen}
              id={`flow-${project.id}`}
              title={project.shortName}
            />
            <button
              type="button"
              className="proj-flow-btn"
              aria-pressed={flowOpen}
              aria-controls={`flow-${project.id}`}
              onClick={() => setFlowOpen((v) => !v)}
              onFocus={(e) => {
                // Only auto-reveal on keyboard focus-visible
                if (e.target.matches(':focus-visible')) setFlowOpen(true);
              }}
              onBlur={() => setFlowOpen(false)}
            >
              <GitBranch size={13} aria-hidden="true" />
              <span>{flowOpen ? 'Close Flow' : 'Flow'}</span>
            </button>
          </>
        )}
      </div>
    </motion.div>
  );

  const contentBlock = (
    <motion.div
      className="proj-content-col"
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -slideOffset }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -8% 0px' }}
      transition={{ duration: prefersReduced ? 0.25 : 0.72, delay: 0.08, ease: OUT_EXPO }}
    >
      <div className="proj-meta-row">
        <span className="proj-num">{project.num}</span>
        <span className="proj-meta-sep" aria-hidden="true">/</span>
        <span className="proj-category">{project.category}</span>
        {project.status && (
          <>
            <span className="proj-meta-sep" aria-hidden="true">·</span>
            <span className="proj-status">{project.status}</span>
          </>
        )}
      </div>

      <h3 className="proj-title">{project.name}</h3>

      <p className="proj-desc">{project.description}</p>

      <p className="proj-stack-line" aria-label="Technologies used">
        {project.tags.join(' / ')}
      </p>

      <div className="proj-links">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="animated-link proj-source-link"
        >
          <GithubIcon />
          <span>View Repository</span>
          <ArrowUpRight size={15} aria-hidden="true" className="animated-link-arrow" />
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="animated-link proj-source-link"
          >
            <span>Live Demo</span>
            <ArrowUpRight size={15} aria-hidden="true" className="animated-link-arrow" />
          </a>
        )}
      </div>
    </motion.div>
  );

  return (
    <article className={`proj-row ${isEven ? 'proj-row--even' : 'proj-row--odd'}`}>
      {imageBlock}
      {contentBlock}
    </article>
  );
};

const Projects = () => {
  const prefersReduced = useReducedMotion();
  const titleParts = projectsContent.heading.split(' ');

  return (
    <section className="sp-section" id="projects" aria-labelledby="projects-heading">
      <div className="sp-container">
        <header className="sp-section-header">
          <div className="sp-section-meta">
            <span className="sp-section-index">({projectsContent.index})</span>
            <span className="sp-section-label">{projectsContent.label}</span>
          </div>
          <motion.div
            className="sp-trace-divider"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: prefersReduced ? 0 : 0.8, ease: OUT_EXPO }}
            aria-hidden="true"
          />
          <h2 id="projects-heading" className="sp-section-title">
            {titleParts.map((w, i) => (
              <React.Fragment key={i}>
                {w === projectsContent.italicWord ? <em>{w}</em> : w}
                {i < titleParts.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </h2>
        </header>

        <div className="proj-list">
          {projectsData.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

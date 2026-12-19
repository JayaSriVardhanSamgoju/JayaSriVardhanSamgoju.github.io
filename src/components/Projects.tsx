import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, GitBranch, Maximize2 } from 'lucide-react';
import { projectsContent, projectsData, type Project } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import { usePointerSpotlight } from '../hooks/usePointerSpotlight';
import ClipImage from './ClipImage';
import FlowGraph from './FlowGraph';
import { GithubIcon } from './Icons';

const OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ProjectRowProps {
  project: Project;
  index: number;
  onOpenSpotlight: (project: Project) => void;
}

const ProjectRow: React.FC<ProjectRowProps> = ({ project, index, onOpenSpotlight }) => {
  const isEven = index % 2 === 0;
  const { reduced } = useMotion();
  const hasFlow = Boolean(project.flow && project.flow.nodes.length > 0);

  const rowRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const [flowOpen, setFlowOpen] = useState(false);

  usePointerSpotlight(rowRef);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const scrollScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.01, 1.0]);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => () => clearHoverTimer(), []);

  useEffect(() => {
    if (!flowOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFlowOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (frameRef.current && !frameRef.current.contains(e.target as Node)) {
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

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!hasFlow || e.pointerType === 'touch') return;
      clearHoverTimer();
      hoverTimerRef.current = window.setTimeout(() => setFlowOpen(true), 120);
    },
    [hasFlow]
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!hasFlow || e.pointerType === 'touch') return;
      clearHoverTimer();
      setFlowOpen(false);
    },
    [hasFlow]
  );

  const slideOffset = isEven ? -32 : 32;

  return (
    <article
      ref={rowRef}
      id={`proj-${project.id}`}
      className={`proj-row spotlight-card ${isEven ? 'proj-row--even' : 'proj-row--odd'} ${
        project.featured ? 'proj-row--featured' : ''
      }`}
    >
      <motion.div
        className="proj-media-col"
        layoutId={reduced ? undefined : `proj-card-${project.id}`}
        initial={reduced ? { opacity: 0 } : { opacity: 0, x: slideOffset }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: reduced ? 0.2 : 0.7, ease: OUT_EXPO }}
      >
        <div
          ref={frameRef}
          className={`proj-frame ${isEven ? 'proj-frame--sharp' : 'proj-frame--round'}`}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
        >
          <button
            type="button"
            className="proj-frame-trigger"
            onClick={() => onOpenSpotlight(project)}
            aria-label={`Open ${project.shortName} spotlight details`}
          >
            <ClipImage duration={0.9} className="proj-clip">
              <motion.img
                src={project.image}
                alt={`${project.shortName} preview`}
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="proj-image"
                style={reduced ? undefined : { scale: scrollScale }}
              />
            </ClipImage>
          </button>

          {hasFlow && project.flow && (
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
                onClick={(e) => {
                  e.stopPropagation();
                  setFlowOpen((v) => !v);
                }}
                onFocus={(e) => {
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

      <motion.div
        className="proj-content-col"
        initial={reduced ? { opacity: 0 } : { opacity: 0, x: -slideOffset }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: reduced ? 0.2 : 0.7, delay: 0.06, ease: OUT_EXPO }}
      >
        <div className="proj-meta-row">
          <span className="proj-num">{project.num}</span>
          <span className="proj-meta-sep" aria-hidden="true">/</span>
          <span className="proj-category">{project.category}</span>
          {project.featured && <span className="proj-featured-tag">Featured</span>}
          <span className="proj-meta-sep" aria-hidden="true">·</span>
          <span className="proj-status">{project.status}</span>
        </div>

        <h3 className="proj-title">{project.name}</h3>
        <p className="proj-desc">{project.description}</p>
        <p className="proj-stack-line" aria-label="Technologies used">
          {project.tags.join(' / ')}
        </p>

        <div className="proj-links">
          <button
            type="button"
            className="animated-link proj-details-btn"
            onClick={() => onOpenSpotlight(project)}
          >
            <Maximize2 size={14} aria-hidden="true" />
            <span>Details &amp; Flow</span>
          </button>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="animated-link proj-source-link"
          >
            <GithubIcon size={15} />
            <span>Repository</span>
            <ArrowUpRight size={15} aria-hidden="true" className="animated-link-arrow" />
          </a>
        </div>
      </motion.div>
    </article>
  );
};

interface ProjectsProps {
  onOpenSpotlight: (project: Project) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onOpenSpotlight }) => {
  const { reduced } = useMotion();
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
            transition={{ duration: reduced ? 0 : 0.75, ease: OUT_EXPO }}
            aria-hidden="true"
          >
            <span className="sp-trace-head" />
          </motion.div>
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
            <ProjectRow
              key={project.id}
              project={project}
              index={i}
              onOpenSpotlight={onOpenSpotlight}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

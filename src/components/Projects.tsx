import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, GitBranch } from 'lucide-react';
import { projectsContent, projectsData, type Project } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import ClipImage from './ClipImage';
import FlowGraph from './FlowGraph';
import InteractiveCard from './InteractiveCard';
import SectionHeader from './SectionHeader';
import { GithubIcon } from './Icons';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FlagshipSpreadProps {
  project: Project;
  index: number;
  onOpenSpotlight: (project: Project) => void;
}

const FlagshipSpread: React.FC<FlagshipSpreadProps> = ({ project, index, onOpenSpotlight }) => {
  const { reduced } = useMotion();
  const hasFlow = Boolean(project.flow && project.flow.nodes.length > 0);
  const isEven = index % 2 === 0;

  const frameRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const [flowOpen, setFlowOpen] = useState(false);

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

  return (
    <motion.article
      id={`proj-${project.id}`}
      className={`proj-spread ${isEven ? 'proj-spread--even' : 'proj-spread--odd'}`}
      initial={reduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
    >
      <div className="proj-media-col">
        <InteractiveCard maxTilt={2.6} className="proj-frame-tilt">
          <div
            ref={frameRef}
            className={`proj-frame ${project.id === 'synoptiq' ? 'proj-frame--synoptiq' : ''}`}
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
          >
          <button
            type="button"
            className="proj-frame-trigger"
            onClick={() => onOpenSpotlight(project)}
            aria-label={`Inspect ${project.shortName} details`}
          >
            <ClipImage duration={0.56} className="proj-clip">
              <img
                src={project.image}
                alt={`${project.shortName} interface preview`}
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="proj-image"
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
                <GitBranch size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>{flowOpen ? 'Close flow' : 'Flow'}</span>
              </button>
            </>
          )}
        </div>
        </InteractiveCard>
      </div>

      <motion.div
        className="proj-content-col"
        initial={reduced ? false : { opacity: 0, x: isEven ? 14 : -14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: reduced ? 0 : 0.48, delay: reduced ? 0 : 0.08, ease: EASE }}
      >
        <div className="proj-meta-row">
          <span className="proj-num">{project.num}</span>
          <span className="proj-meta-sep" aria-hidden="true">
            /
          </span>
          <span className="proj-flagship-tag">Flagship project</span>
          <span className="proj-meta-sep" aria-hidden="true">
            ·
          </span>
          <span className="proj-category">{project.category}</span>
          <span className="proj-meta-sep" aria-hidden="true">
            ·
          </span>
          <span className="proj-status">{project.status}</span>
        </div>

        <h3 className="proj-title proj-title--flagship">{project.shortName}</h3>
        {project.subtitle && <p className="proj-subtitle">{project.subtitle}</p>}

        {project.problem && (
          <p className="proj-problem">
            <span className="proj-problem-label">Problem: </span>
            {project.problem}
          </p>
        )}
        <p className="proj-desc">{project.description}</p>

        <ul className="proj-tags-row" aria-label={`Technologies used in ${project.shortName}`}>
          {project.tags.map((tag, ti) => (
            <motion.li
              key={tag}
              className="proj-tag-item"
              initial={reduced ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: reduced ? 0 : 0.3, delay: reduced ? 0 : 0.08 + ti * 0.025, ease: EASE }}
            >
              {tag}
            </motion.li>
          ))}
        </ul>

        <div className="proj-links">
          <button
            type="button"
            className="btn-primary proj-inspect-btn"
            onClick={() => onOpenSpotlight(project)}
          >
            <span>Inspect project</span>
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="animated-link proj-source-link"
          >
            <GithubIcon size={16} />
            <span>Repository</span>
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" className="animated-link-arrow" />
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="animated-link proj-source-link"
            >
              <span>Live demo</span>
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" className="animated-link-arrow" />
            </a>
          )}
        </div>
      </motion.div>
    </motion.article>
  );
};

interface CompactProjectCardProps {
  project: Project;
  index: number;
  onOpenSpotlight: (project: Project) => void;
}

const CompactProjectCard: React.FC<CompactProjectCardProps> = ({
  project,
  index,
  onOpenSpotlight,
}) => {
  const { reduced } = useMotion();

  return (
    <motion.article
      id={`proj-${project.id}`}
      className="proj-grid-item"
      initial={reduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: reduced ? 0 : 0.44, delay: reduced ? 0 : index * 0.06, ease: EASE }}
    >
      <InteractiveCard maxTilt={3.2} className="proj-grid-media">
        <button
          type="button"
          className="proj-grid-thumb"
          onClick={() => onOpenSpotlight(project)}
          aria-label={`Inspect ${project.shortName} details`}
        >
          <ClipImage delay={index * 0.05} duration={0.5} className="proj-clip">
            <img
              src={project.image}
              alt={`${project.shortName} preview`}
              width={1280}
              height={800}
              loading="lazy"
              decoding="async"
              className="proj-image"
            />
          </ClipImage>
        </button>
      </InteractiveCard>

      <div className="proj-grid-body">
        <div className="proj-meta-row">
          <span className="proj-num">{project.num}</span>
          <span className="proj-meta-sep" aria-hidden="true">
            /
          </span>
          <span className="proj-category">{project.category}</span>
        </div>

        <h3 className="proj-grid-title">{project.shortName}</h3>
        <p className="proj-grid-desc">{project.description}</p>
        <p className="proj-stack-line proj-stack-line--compact" aria-label="Technologies used">
          {project.tags.slice(0, 6).join(' / ')}
        </p>

        <div className="proj-links proj-links--compact">
          <button
            type="button"
            className="animated-link proj-details-btn"
            onClick={() => onOpenSpotlight(project)}
          >
            <span>Inspect</span>
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" className="animated-link-arrow" />
          </button>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="animated-link proj-source-link"
          >
            <GithubIcon size={16} />
            <span>Repository</span>
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" className="animated-link-arrow" />
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="animated-link proj-source-link"
            >
              <span>Demo</span>
              <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" className="animated-link-arrow" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

interface ProjectsProps {
  onOpenSpotlight: (project: Project) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onOpenSpotlight }) => {
  const flagshipProjects = projectsData.filter((p) => p.featured);
  const additionalProjects = projectsData.filter((p) => !p.featured);

  return (
    <section className="sp-section" id="projects" aria-labelledby="projects-heading">
      <div className="sp-container">
        <SectionHeader
          id="projects-heading"
          index={projectsContent.index}
          label={projectsContent.label}
          heading={projectsContent.heading}
          italicWord={projectsContent.italicWord}
          intro={projectsContent.intro}
        />

        <div className="proj-flagship-list">
          {flagshipProjects.map((project, i) => (
            <FlagshipSpread
              key={project.id}
              project={project}
              index={i}
              onOpenSpotlight={onOpenSpotlight}
            />
          ))}
        </div>

        {additionalProjects.length > 0 && (
          <div className="proj-additional">
            <div className="proj-additional-head">
              <span className="proj-additional-kicker">
                03–{String(projectsData.length).padStart(2, '0')} / Additional engineering work
              </span>
            </div>
            <div className="proj-grid">
              {additionalProjects.map((project, i) => (
                <CompactProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onOpenSpotlight={onOpenSpotlight}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;

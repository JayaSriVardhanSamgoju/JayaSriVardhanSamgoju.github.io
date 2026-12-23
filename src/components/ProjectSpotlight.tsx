import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, MessageSquare, GitBranch } from 'lucide-react';
import { useLenis } from 'lenis/react';
import type { Project } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import { GithubIcon } from './Icons';
import FlowGraph from './FlowGraph';

interface ProjectSpotlightProps {
  project: Project | null;
  onClose: () => void;
  onAskAbout: (question: string) => void;
}

const ProjectSpotlight: React.FC<ProjectSpotlightProps> = ({
  project,
  onClose,
  onAskAbout,
}) => {
  const { reduced } = useMotion();
  const lenis = useLenis();
  const [tabState, setTabState] = useState<{ projectId: string | null; tab: 'overview' | 'flow' }>({
    projectId: null,
    tab: 'overview',
  });
  const tab = tabState.projectId === (project?.id ?? null) ? tabState.tab : 'overview';
  const setTab = (next: 'overview' | 'flow') =>
    setTabState({ projectId: project?.id ?? null, tab: next });
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      if (previousFocus && document.contains(previousFocus)) {
        window.requestAnimationFrame(() => previousFocus.focus());
      }
    };
  }, [project, onClose, lenis]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="spotlight-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.1 : 0.24 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`spotlight-title-${project.id}`}
            className="spotlight-dialog"
            data-lenis-prevent
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'inset(6% 0% 6% 0% round 16px)', y: 12 }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0 }
            }
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, clipPath: 'inset(4% 0% 4% 0% round 16px)', y: 8 }
            }
            transition={{ duration: reduced ? 0.12 : 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="spotlight-head">
              <div>
                <div className="spotlight-meta">
                  <span className="proj-num">{project.num}</span>
                  <span>/</span>
                  <span>{project.category}</span>
                  <span>·</span>
                  <span>{project.status}</span>
                </div>
                <h2 id={`spotlight-title-${project.id}`} className="spotlight-title">
                  {project.name}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="spotlight-close"
                onClick={onClose}
                aria-label="Close project details"
              >
                <X size={18} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {project.flow && (
              <div className="spotlight-tabs" role="tablist" aria-label="Project details views">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'overview'}
                  className={`spotlight-tab ${tab === 'overview' ? 'is-active' : ''}`}
                  onClick={() => setTab('overview')}
                >
                  Overview
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === 'flow'}
                  className={`spotlight-tab ${tab === 'flow' ? 'is-active' : ''}`}
                  onClick={() => setTab('flow')}
                >
                  <GitBranch size={14} strokeWidth={1.5} aria-hidden="true" />
                  <span>Pipeline Flow</span>
                </button>
              </div>
            )}

            <div className="spotlight-body" data-lenis-prevent>
              {tab === 'flow' && project.flow ? (
                <div className="spotlight-flow-box">
                  <FlowGraph
                    flow={project.flow}
                    active={true}
                    inline={true}
                    id={`spotlight-flow-${project.id}`}
                    title={project.shortName}
                  />
                </div>
              ) : (
                <>
                  <div className="spotlight-media">
                    <img
                      src={project.image}
                      alt={`${project.shortName} architecture preview`}
                      width="1280"
                      height="800"
                      className="spotlight-img"
                    />
                  </div>

                  {project.problem && (
                    <div className="spotlight-section">
                      <h3 className="spotlight-section-label">Problem</h3>
                      <p className="spotlight-text">{project.problem}</p>
                    </div>
                  )}

                  <div className="spotlight-section">
                    <h3 className="spotlight-section-label">What it does</h3>
                    <p className="spotlight-text">{project.description}</p>
                  </div>

                  {project.highlights && project.highlights.length > 0 && (
                    <div className="spotlight-section">
                      <h3 className="spotlight-section-label">Key implementation highlights</h3>
                      <ul className="spotlight-list">
                        {project.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.decisions && project.decisions.length > 0 && (
                    <div className="spotlight-section">
                      <h3 className="spotlight-section-label">Engineering decisions</h3>
                      <ul className="spotlight-list">
                        {project.decisions.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <p className="proj-stack-line">{project.tags.join(' / ')}</p>
                </>
              )}
            </div>

            <div className="spotlight-foot">
              <div className="spotlight-foot-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <GithubIcon size={16} />
                  <span>Repository</span>
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  onClose();
                  onAskAbout(`Tell me about the architecture and trade-offs in ${project.shortName}.`);
                }}
              >
                <MessageSquare size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>Ask Sri about {project.shortName}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectSpotlight;

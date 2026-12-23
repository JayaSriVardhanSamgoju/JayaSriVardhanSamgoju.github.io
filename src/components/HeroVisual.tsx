import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useMotion } from '../hooks/useMotion';
import InteractiveCard from './InteractiveCard';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface StageNode {
  id: string;
  num: string;
  title: string;
  sub: string;
  detail: string;
  x: number;
  y: number;
  w: number;
  h: number;
  hub?: boolean;
}

const STAGES: StageNode[] = [
  {
    id: 'ingest',
    num: '01',
    title: 'INGEST',
    sub: 'Docs · Logs · Query',
    detail: 'Parses PDFs, DOCX, telemetry, and user queries into normalized chunks.',
    x: 24,
    y: 28,
    w: 138,
    h: 58,
  },
  {
    id: 'retrieve',
    num: '02',
    title: 'RETRIEVE',
    sub: 'FAISS + BM25 Hybrid',
    detail: 'Combines dense vectors and lexical search via Reciprocal Rank Fusion.',
    x: 198,
    y: 28,
    w: 138,
    h: 58,
  },
  {
    id: 'plan',
    num: '03',
    title: 'ORCHESTRATE',
    sub: 'LangGraph State Graph',
    detail: 'Coordinates Planner, Retriever, Synthesizer, and Verifier nodes.',
    x: 78,
    y: 138,
    w: 204,
    h: 68,
    hub: true,
  },
  {
    id: 'verify',
    num: '04',
    title: 'VERIFY',
    sub: 'CrossEncoder + Rules',
    detail: 'Reranks evidence and enforces grounding checks and guardrails.',
    x: 24,
    y: 258,
    w: 138,
    h: 58,
  },
  {
    id: 'stream',
    num: '05',
    title: 'STREAM',
    sub: 'Cited Output · SSE',
    detail: 'Streams grounded answers token-by-token with source citations.',
    x: 198,
    y: 258,
    w: 138,
    h: 58,
  },
];

// Connector paths matching node edge midpoints
const EDGES: { d: string; from: number; to: number }[] = [
  { d: 'M 162 57 L 198 57', from: 0, to: 1 },
  { d: 'M 267 86 C 267 112, 214 112, 214 138', from: 1, to: 2 },
  { d: 'M 146 206 C 146 232, 93 232, 93 258', from: 2, to: 3 },
  { d: 'M 162 287 L 198 287', from: 3, to: 4 },
  // Feedback loop from STREAM back to ORCHESTRATE
  { d: 'M 267 258 C 267 232, 214 232, 214 206', from: 4, to: 2 },
  // Secondary direct route INGEST -> ORCHESTRATE
  { d: 'M 93 86 C 93 112, 146 112, 146 138', from: 0, to: 2 },
];

const CYCLE_ORDER = [0, 1, 2, 3, 4];

/**
 * Interactive technical editorial blueprint replacing the Hero portrait image.
 * Depicts the verified agentic RAG & verification loop used across flagship projects.
 */
const HeroVisual: React.FC = () => {
  const { reduced } = useMotion();
  const [activeIdx, setActiveIdx] = useState(2); // Start centered on ORCHESTRATE
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (reduced || pinnedIdx !== null) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => {
        const curPos = CYCLE_ORDER.indexOf(prev);
        return CYCLE_ORDER[(curPos + 1) % CYCLE_ORDER.length];
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, [reduced, pinnedIdx]);

  const currentIdx = pinnedIdx ?? activeIdx;
  const activeStage = STAGES[currentIdx];

  return (
    <InteractiveCard maxTilt={3.0} className="hero-blueprint-tilt">
      <div
        className="hero-blueprint"
        role="region"
        aria-label="Interactive agentic RAG architecture diagram"
        onPointerLeave={() => setPinnedIdx(null)}
      >
        {/* Top Drafting Bar */}
        <div className="hero-bp-head">
          <span className="hero-bp-kicker">SYS // AGENTIC PIPELINE</span>
          <span className="hero-bp-state">
            <span
              className={`hero-bp-dot ${pinnedIdx !== null ? 'is-inspect' : ''}`}
              aria-hidden="true"
            />
            <span>{pinnedIdx !== null ? 'INSPECT' : reduced ? 'STATIC' : 'LIVE LOOP'}</span>
          </span>
        </div>

        {/* SVG Drafting Stage */}
        <div className="hero-bp-canvas">
          <svg
            viewBox="0 0 360 344"
            className="hero-bp-svg"
            role="img"
            aria-label="Five-stage agentic pipeline: Ingest, Retrieve, Orchestrate, Verify, and Stream"
          >
            <defs>
              <pattern
                id="hero-bp-dots"
                x="0"
                y="0"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="1.5" cy="1.5" r="0.9" fill="currentColor" opacity="0.22" />
              </pattern>
            </defs>

            {/* Subtle drafting dot grid */}
            <rect width="360" height="344" fill="url(#hero-bp-dots)" className="hero-bp-grid" />

            {/* Subtle concentric orbital hairline rings centered on the hub */}
            <g className="hero-bp-orbits" aria-hidden="true">
              <circle
                cx="180"
                cy="172"
                r="116"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="2 7"
                opacity="0.22"
              />
              <motion.circle
                cx="180"
                cy="172"
                r="142"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="10 18 2 18"
                opacity="0.16"
                style={{ transformOrigin: '180px 172px' }}
                animate={reduced ? undefined : { rotate: 360 }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 48, repeat: Infinity, ease: 'linear' }
                }
              />
              {/* Fine crosshair axes behind hub */}
              <line x1="180" y1="16" x2="180" y2="328" stroke="currentColor" strokeWidth="0.6" opacity="0.1" />
              <line x1="16" y1="172" x2="344" y2="172" stroke="currentColor" strokeWidth="0.6" opacity="0.1" />
            </g>

            {/* Drawn Connectors */}
            {EDGES.map((edge, i) => {
              const isHighlighted = edge.from === currentIdx || edge.to === currentIdx;
              const isFeedback = i >= 4;
              return (
                <g key={edge.d}>
                  <motion.path
                    d={edge.d}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={isHighlighted ? 1.4 : 1}
                    strokeDasharray={isFeedback ? '4 4' : undefined}
                    className={`hero-bp-edge ${isHighlighted ? 'is-active' : ''}`}
                    initial={reduced ? { pathLength: 1, opacity: 0.45 } : { pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: 1,
                      opacity: isHighlighted ? 1 : isFeedback ? 0.28 : 0.42,
                    }}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : {
                            pathLength: { duration: 0.72, delay: 0.28 + i * 0.08, ease: EASE },
                            opacity: { duration: 0.28, ease: EASE },
                          }
                    }
                  />
                  {/* Traveling signal pulse on the active outgoing connector */}
                  {!reduced && isHighlighted && edge.from === currentIdx && i < 4 && (
                    <circle r="3" className="hero-bp-pulse">
                      <animateMotion dur="1.5s" repeatCount="indefinite" path={edge.d} />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Interactive Stage Nodes */}
            {STAGES.map((stage, i) => {
              const isActive = i === currentIdx;
              return (
                <motion.g
                  key={stage.id}
                  className={`hero-bp-node ${isActive ? 'is-active' : ''} ${stage.hub ? 'is-hub' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${stage.num} ${stage.title}: ${stage.detail}`}
                  aria-pressed={isActive}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'touch') setPinnedIdx(i);
                  }}
                  onClick={() => setPinnedIdx((prev) => (prev === i ? null : i))}
                  onFocus={() => setPinnedIdx(i)}
                  onBlur={() => setPinnedIdx(null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setPinnedIdx((prev) => (prev === i ? null : i));
                    }
                  }}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduced ? 0 : 0.54,
                    delay: reduced ? 0 : 0.18 + i * 0.07,
                    ease: EASE,
                  }}
                >
                  <rect
                    x={stage.x}
                    y={stage.y}
                    width={stage.w}
                    height={stage.h}
                    rx={stage.hub ? 8 : 6}
                    className="hero-bp-node-bg"
                  />
                  {/* Top hairline accent crown on active / hub */}
                  <motion.rect
                    x={stage.x}
                    y={stage.y}
                    width={stage.w}
                    height={stage.hub ? 2.5 : 2}
                    rx="1"
                    className="hero-bp-node-crown"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : stage.hub ? 0.55 : 0.15,
                      scaleX: isActive ? 1 : stage.hub ? 0.85 : 0.4,
                    }}
                    style={{ transformOrigin: `${stage.x}px ${stage.y}px` }}
                    transition={{ duration: reduced ? 0 : 0.28, ease: EASE }}
                  />
                  <text
                    x={stage.x + 12}
                    y={stage.y + (stage.hub ? 23 : 20)}
                    className="hero-bp-node-num"
                  >
                    {stage.num}
                  </text>
                  <text
                    x={stage.x + 32}
                    y={stage.y + (stage.hub ? 23 : 20)}
                    className="hero-bp-node-title"
                  >
                    {stage.title}
                  </text>
                  <text
                    x={stage.x + 12}
                    y={stage.y + (stage.hub ? 46 : 41)}
                    className="hero-bp-node-sub"
                  >
                    {stage.sub}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </div>

        {/* Bottom Caption Readout with Smooth Crossfade */}
        <div className="hero-bp-foot" aria-live="polite">
          <div className="hero-bp-steps" role="tablist" aria-label="Pipeline stages">
            {STAGES.map((stage, i) => (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={i === currentIdx}
                aria-label={`Inspect ${stage.title}`}
                className={`hero-bp-step-btn ${i === currentIdx ? 'is-active' : ''}`}
                onClick={() => setPinnedIdx((prev) => (prev === i ? null : i))}
              >
                {stage.num}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={activeStage.id}
              className="hero-bp-caption"
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: reduced ? 0 : 0.2, ease: EASE }}
            >
              <span className="hero-bp-cap-label">{activeStage.title}:</span> {activeStage.detail}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </InteractiveCard>
  );
};

export default HeroVisual;

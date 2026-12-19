import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import {
  Terminal, Cpu, Brain, MessageSquare, Search, Eye, Wrench, Layers,
} from 'lucide-react';
import { skillsContent, skillsCategories } from '../data/portfolioData';

const OUT_EXPO = [0.16, 1, 0.3, 1];

const CAT_ICONS = {
  1: Terminal,
  2: Cpu,
  3: Brain,
  4: MessageSquare,
  5: Search,
  6: Eye,
  7: Wrench,
  8: Layers,
};

/**
 * DPR-capped neural network canvas default view.
 * Reads colors from CSS tokens, pauses when off-screen or tab is hidden,
 * and shows static render under prefers-reduced-motion.
 */
const NeuralCanvas = () => {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const inView = useInView(wrapRef, { amount: 0.05 });
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let active = true;

    const readVar = (name, fallback) => {
      try {
        return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
      } catch {
        return fallback;
      }
    };

    const layers = [
      [{ x: 0.14, y: 0.28 }, { x: 0.14, y: 0.50 }, { x: 0.14, y: 0.72 }],
      [{ x: 0.42, y: 0.20 }, { x: 0.42, y: 0.40 }, { x: 0.42, y: 0.60 }, { x: 0.42, y: 0.80 }],
      [{ x: 0.68, y: 0.28 }, { x: 0.68, y: 0.50 }, { x: 0.68, y: 0.72 }],
      [{ x: 0.88, y: 0.38 }, { x: 0.88, y: 0.62 }],
    ];

    const labels = [
      { text: 'Python', x: 0.12, y: 0.13 },
      { text: 'RAG', x: 0.38, y: 0.10 },
      { text: 'Transformers', x: 0.66, y: 0.13 },
      { text: 'FAISS', x: 0.72, y: 0.86 },
      { text: 'FastAPI', x: 0.14, y: 0.88 },
      { text: 'Kafka', x: 0.42, y: 0.90 },
    ];

    const pulses = [];
    for (let l = 0; l < layers.length - 1; l++) {
      layers[l].forEach((a, i) => {
        layers[l + 1].forEach((b, j) => {
          pulses.push({ a, b, t: ((l * 0.23 + i * 0.19 + j * 0.31) % 1), speed: 0.004 + ((i + j) % 3) * 0.0012 });
        });
      });
    }

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(260, Math.floor(rect.width));
      const h = Math.max(260, Math.floor(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    };

    let dims = resize();
    const ro = new ResizeObserver(() => {
      dims = resize();
      if (prefersReduced || !inView) drawFrame(0);
    });
    ro.observe(wrap);

    const drawFrame = (time) => {
      const { w, h } = dims;
      const accent = readVar('--accent', '#FF7F50');
      const cream = '#F3EADB';
      const sage = '#7E9A84';
      ctx.clearRect(0, 0, w, h);

      // Edges
      ctx.lineWidth = 1;
      for (let l = 0; l < layers.length - 1; l++) {
        layers[l].forEach((a) => {
          layers[l + 1].forEach((b) => {
            ctx.beginPath();
            ctx.moveTo(a.x * w, a.y * h);
            ctx.lineTo(b.x * w, b.y * h);
            ctx.strokeStyle = 'rgba(126, 154, 132, 0.24)';
            ctx.stroke();
          });
        });
      }

      // Traveling coral signal pulses
      if (!prefersReduced) {
        pulses.forEach((p) => {
          const px = (p.a.x + (p.b.x - p.a.x) * p.t) * w;
          const py = (p.a.y + (p.b.y - p.a.y) * p.t) * h;
          ctx.beginPath();
          ctx.arc(px, py, 2.1, 0, Math.PI * 2);
          ctx.fillStyle = accent;
          ctx.globalAlpha = 0.78 * Math.sin(p.t * Math.PI);
          ctx.fill();
          ctx.globalAlpha = 1;
          p.t = (p.t + p.speed) % 1;
        });
      }

      // Nodes
      layers.forEach((layer, li) => {
        layer.forEach((n, ni) => {
          const breathe = prefersReduced ? 0 : Math.sin(time * 0.002 + li * 0.9 + ni * 1.1) * 1.1;
          ctx.beginPath();
          ctx.arc(n.x * w, n.y * h, 5.5 + breathe * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = li === 1 && ni === 1 ? accent : li === 3 ? cream : sage;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(n.x * w, n.y * h, 10 + breathe * 0.6, 0, Math.PI * 2);
          ctx.strokeStyle = li === 1 && ni === 1 ? accent : 'rgba(243, 234, 219, 0.2)';
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      });

      // Mono node tags
      ctx.font = '500 11px "Geist Mono Variable", "Geist Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(243, 234, 219, 0.56)';
      labels.forEach((lbl) => {
        ctx.fillText(lbl.text, lbl.x * w, lbl.y * h);
      });
    };

    const tick = (t) => {
      if (!active) return;
      if (!document.hidden && inView && !prefersReduced) {
        drawFrame(t);
      }
      if (!prefersReduced && inView) {
        rafId = requestAnimationFrame(tick);
      }
    };

    drawFrame(0);
    if (!prefersReduced && inView) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      active = false;
      ro.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, prefersReduced]);

  return (
    <div ref={wrapRef} className="skills-nn-wrap">
      <canvas ref={canvasRef} className="skills-nn-canvas" aria-hidden="true" />
      <p className="skills-nn-hint">
        Select a category to inspect tools and architecture
      </p>
    </div>
  );
};

const SkillsSection = () => {
  const [activeId, setActiveId] = useState(null);
  const prefersReduced = useReducedMotion();
  const activeCat = skillsCategories.find((c) => c.id === activeId) || null;
  const ActiveIcon = activeCat ? CAT_ICONS[activeCat.id] || Layers : null;
  const titleParts = skillsContent.heading.split(' ');

  return (
    <section className="sp-section" id="skills-section" aria-labelledby="skills-heading">
      <div className="sp-container">
        <header className="sp-section-header">
          <div className="sp-section-meta">
            <span className="sp-section-index">({skillsContent.index})</span>
            <span className="sp-section-label">{skillsContent.label}</span>
          </div>
          <motion.div
            className="sp-trace-divider"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: prefersReduced ? 0 : 0.8, ease: OUT_EXPO }}
            aria-hidden="true"
          />
          <h2 id="skills-heading" className="sp-section-title">
            {titleParts.map((w, i) => (
              <React.Fragment key={i}>
                {w === skillsContent.italicWord ? <em>{w}</em> : w}
                {i < titleParts.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </h2>
        </header>

        <div className="skills-layout">
          {/* Category Menu: large serif list on desktop, horizontal tab row on mobile */}
          <div
            className="skills-menu"
            role="tablist"
            aria-label="Skill categories"
            data-lenis-prevent
          >
            {skillsCategories.map((cat, idx) => {
              const isActive = activeId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="skills-detail-panel"
                  className={`skills-menu-btn ${isActive ? 'is-active' : ''} ${activeId !== null && !isActive ? 'is-dimmed' : ''}`}
                  onClick={() => setActiveId((prev) => (prev === cat.id ? null : cat.id))}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-active-bar"
                      className="skills-active-bar"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="skills-menu-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="skills-menu-label">{cat.label}</span>
                  <span className="skills-menu-count">{cat.skills.length}</span>
                </button>
              );
            })}
          </div>

          {/* Detail Panel (stays dark --panel in both themes for technical clarity) */}
          <div
            id="skills-detail-panel"
            className="skills-panel"
            role="tabpanel"
            aria-live="polite"
            data-lenis-prevent
          >
            <AnimatePresence mode="wait">
              {!activeCat ? (
                <motion.div
                  key="nn-default"
                  className="skills-panel-inner skills-panel-inner--nn"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReduced ? 0.15 : 0.3 }}
                >
                  <div className="skills-panel-kicker">NEURAL OVERVIEW</div>
                  <NeuralCanvas />
                </motion.div>
              ) : (
                <motion.div
                  key={activeCat.id}
                  className="skills-panel-inner"
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReduced ? 0.15 : 0.34, ease: OUT_EXPO }}
                >
                  <div className="skills-panel-kicker">
                    {String(activeCat.id).padStart(2, '0')} / {activeCat.skills.length} ITEMS
                  </div>

                  <div className="skills-panel-head">
                    <span className="skills-panel-icon" aria-hidden="true">
                      <ActiveIcon size={20} strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="skills-panel-title">{activeCat.title}</h3>
                      <p className="skills-panel-desc">{activeCat.desc}</p>
                    </div>
                  </div>

                  <div className="skills-list-rule" aria-hidden="true" />

                  <ul className="skills-item-grid">
                    {activeCat.skills.map((skillName) => {
                      const isHl = activeCat.highlight?.includes(skillName);
                      return (
                        <li
                          key={skillName}
                          className={`skills-item ${isHl ? 'is-highlighted' : ''}`}
                        >
                          <span className="skills-item-dot" aria-hidden="true" />
                          <span>{skillName}</span>
                        </li>
                      );
                    })}
                  </ul>

                  {activeCat.focusTags && activeCat.focusTags.length > 0 && (
                    <div className="skills-focus-row">
                      <span className="skills-focus-label">Applied Stack</span>
                      <p className="skills-focus-list">{activeCat.focusTags.join(' / ')}</p>
                    </div>
                  )}

                  {activeCat.viz === 'nodes' && (
                    <div className="skills-focus-row">
                      <span className="skills-focus-label">Flow Topology</span>
                      <svg viewBox="0 0 320 48" className="skills-mini-svg" aria-hidden="true">
                        <path d="M 30 14 L 110 24 L 190 14 L 280 24 M 30 34 L 110 24 L 190 34 L 280 24" stroke="#7E9A84" strokeWidth="1" fill="none" opacity="0.55" />
                        <circle cx="30" cy="14" r="4.5" fill="#FF7F50" />
                        <circle cx="30" cy="34" r="4.5" fill="#FF7F50" />
                        <circle cx="110" cy="24" r="5" fill="#7E9A84" />
                        <circle cx="190" cy="14" r="4.5" fill="#7E9A84" />
                        <circle cx="190" cy="34" r="4.5" fill="#7E9A84" />
                        <circle cx="280" cy="24" r="5.5" fill="#F3EADB" />
                      </svg>
                    </div>
                  )}

                  {activeCat.viz === 'particles' && (
                    <div className="skills-focus-row">
                      <span className="skills-focus-label">Active Ecosystem</span>
                      <div className="skills-signal-bars" aria-hidden="true">
                        {Array.from({ length: Math.min(activeCat.skills.length * 2, 16) }, (_, i) => (
                          <span
                            key={i}
                            className="skills-signal-bar"
                            style={{ animationDelay: `${i * 0.08}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

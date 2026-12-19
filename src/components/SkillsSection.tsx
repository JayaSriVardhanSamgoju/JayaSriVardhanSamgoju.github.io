import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { skillsCategories, skillsContent } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import StackMap from './StackMap';

const OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface SkillsSectionProps {
  onOpenProjectById: (id: string) => void;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ onOpenProjectById }) => {
  const { reduced } = useMotion();
  const [activeId, setActiveId] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const titleParts = skillsContent.heading.split(' ');

  const allTabs: (number | null)[] = [null, ...skillsCategories.map((c) => c.id)];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      next = (index + 1) % allTabs.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      next = (index - 1 + allTabs.length) % allTabs.length;
    } else if (e.key === 'Home') {
      e.preventDefault();
      next = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      next = allTabs.length - 1;
    } else {
      return;
    }
    setActiveId(allTabs[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="sp-section" id="skills" aria-labelledby="skills-heading">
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
            transition={{ duration: reduced ? 0 : 0.75, ease: OUT_EXPO }}
            aria-hidden="true"
          >
            <span className="sp-trace-head" />
          </motion.div>
          <h2 id="skills-heading" className="sp-section-title">
            {titleParts.map((w, i) => (
              <React.Fragment key={i}>
                {w === skillsContent.italicWord ? <em>{w}</em> : w}
                {i < titleParts.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </h2>
        </header>

        <div className="skills-filter-bar" role="tablist" aria-label="Skill categories" data-lenis-prevent>
          <button
            ref={(el) => {
              tabRefs.current[0] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeId === null}
            tabIndex={activeId === null ? 0 : -1}
            className={`skills-tab-btn ${activeId === null ? 'is-active' : ''}`}
            onClick={() => setActiveId(null)}
            onKeyDown={(e) => handleKeyDown(e, 0)}
          >
            All
          </button>
          {skillsCategories.map((cat, idx) => {
            const tabIdx = idx + 1;
            const active = activeId === cat.id;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[tabIdx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                className={`skills-tab-btn ${active ? 'is-active' : ''}`}
                onClick={() => setActiveId(cat.id)}
                onKeyDown={(e) => handleKeyDown(e, tabIdx)}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div role="tabpanel" className="skills-panel-wrap">
          <StackMap activeCategoryId={activeId} onOpenProjectById={onOpenProjectById} />
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

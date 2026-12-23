import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { skillsCategories, skillsContent } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import StackMap from './StackMap';
import SectionHeader from './SectionHeader';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SkillsSectionProps {
  onOpenProjectById: (id: string) => void;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ onOpenProjectById }) => {
  const { reduced } = useMotion();
  const [activeId, setActiveId] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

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
        <SectionHeader
          id="skills-heading"
          index={skillsContent.index}
          label={skillsContent.label}
          heading={skillsContent.heading}
          italicWord={skillsContent.italicWord}
          intro={skillsContent.intro}
        />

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
            <span>All</span>
            {activeId === null && (
              <motion.span
                layoutId="skills-tab-underline"
                className="skills-tab-underline"
                transition={reduced ? { duration: 0 } : { duration: 0.28, ease: EASE }}
                aria-hidden="true"
              />
            )}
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
                {active && (
                  <motion.span
                    layoutId="skills-tab-underline"
                    className="skills-tab-underline"
                    transition={reduced ? { duration: 0 } : { duration: 0.28, ease: EASE }}
                    aria-hidden="true"
                  />
                )}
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

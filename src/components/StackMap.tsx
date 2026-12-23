import React, { useState } from 'react';
import { motion } from 'motion/react';
import { projectsData, skillsCategories, type SkillItem } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface StackMapProps {
  activeCategoryId: number | null;
  onOpenProjectById: (id: string) => void;
}

const StackMap: React.FC<StackMapProps> = ({ activeCategoryId, onOpenProjectById }) => {
  const { reduced } = useMotion();
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const visibleSkills: (SkillItem & { categoryLabel: string })[] = (
    activeCategoryId === null
      ? skillsCategories
      : skillsCategories.filter((c) => c.id === activeCategoryId)
  ).flatMap((cat) =>
    cat.skills.map((s) => ({
      ...s,
      categoryLabel: cat.label,
    }))
  );

  const isProjectHighlighted = (projectId: string) => {
    if (selectedProject) return selectedProject === projectId;
    if (selectedSkill) {
      const sk = visibleSkills.find((s) => s.name === selectedSkill);
      return Boolean(sk?.usedIn.includes(projectId));
    }
    return false;
  };

  const isSkillHighlighted = (skill: SkillItem) => {
    if (selectedSkill) return selectedSkill === skill.name;
    if (selectedProject) return skill.usedIn.includes(selectedProject);
    return false;
  };

  const activeDimming = selectedSkill !== null || selectedProject !== null;

  return (
    <div className="stack-map">
      <div className="stack-map-head">
        <span className="stack-map-kicker">
          {activeCategoryId === null
            ? 'All categories · select a skill or project to trace evidence'
            : 'Filtered view · select a skill or project'}
        </span>
        {activeDimming && (
          <button
            type="button"
            className="stack-map-reset"
            onClick={() => {
              setSelectedSkill(null);
              setSelectedProject(null);
            }}
          >
            Clear highlight
          </button>
        )}
      </div>

      <div className="stack-map-grid">
        {/* Left: Skills */}
        <div className="stack-map-col">
          <div className="stack-map-col-label">Skills &amp; evidence</div>
          <motion.ul
            key={activeCategoryId ?? 'all'}
            className="stack-map-skills"
            initial={reduced ? false : { opacity: 0.35 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0 : 0.24, ease: EASE }}
          >
            {visibleSkills.map((sk) => {
              const hl = isSkillHighlighted(sk);
              const dim = activeDimming && !hl;
              return (
                <li key={`${sk.categoryLabel}-${sk.name}`}>
                  <button
                    type="button"
                    className={`sm-skill-btn ${hl ? 'is-active' : ''} ${dim ? 'is-dimmed' : ''}`}
                    aria-pressed={selectedSkill === sk.name}
                    onMouseEnter={() => {
                      setSelectedProject(null);
                      setSelectedSkill(sk.name);
                    }}
                    onFocus={() => {
                      setSelectedProject(null);
                      setSelectedSkill(sk.name);
                    }}
                    onClick={() => {
                      setSelectedProject(null);
                      setSelectedSkill((prev) => (prev === sk.name ? null : sk.name));
                    }}
                  >
                    <span className="sm-skill-name">{sk.name}</span>
                    <span className={`sm-evidence sm-evidence--${sk.evidence}`}>
                      {sk.usedIn.length > 0 ? `${sk.usedIn.length} proj` : sk.evidence}
                    </span>
                  </button>
                </li>
              );
            })}
          </motion.ul>
        </div>

        {/* Right: Projects */}
        <div className="stack-map-col">
          <div className="stack-map-col-label">Proven in projects</div>
          <ul className="stack-map-projects">
            {projectsData.map((proj) => {
              const hl = isProjectHighlighted(proj.id);
              const dim = activeDimming && !hl;
              return (
                <li key={proj.id}>
                  <motion.button
                    type="button"
                    layout="position"
                    className={`sm-proj-btn ${hl ? 'is-active' : ''} ${dim ? 'is-dimmed' : ''}`}
                    aria-pressed={selectedProject === proj.id}
                    onMouseEnter={() => {
                      setSelectedSkill(null);
                      setSelectedProject(proj.id);
                    }}
                    onFocus={() => {
                      setSelectedSkill(null);
                      setSelectedProject(proj.id);
                    }}
                    onClick={() => {
                      if (selectedProject === proj.id) {
                        onOpenProjectById(proj.id);
                      } else {
                        setSelectedSkill(null);
                        setSelectedProject(proj.id);
                      }
                    }}
                  >
                    <span className="sm-proj-num">{proj.num}</span>
                    <span className="sm-proj-body">
                      <span className="sm-proj-name">{proj.shortName}</span>
                      <span className="sm-proj-cat">{proj.category}</span>
                    </span>
                    {hl && (
                      <span
                        className="sm-proj-open"
                        aria-hidden="true"
                      >
                        {selectedProject === proj.id ? 'Open ↗' : '●'}
                      </span>
                    )}
                  </motion.button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default StackMap;

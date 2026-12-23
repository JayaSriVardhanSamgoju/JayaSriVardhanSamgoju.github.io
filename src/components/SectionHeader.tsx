import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useMotion } from '../hooks/useMotion';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SectionHeaderProps {
  id: string;
  index: string;
  label: string;
  heading: string;
  italicWord?: string;
  intro?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  id,
  index,
  label,
  heading,
  italicWord,
  intro,
}) => {
  const headerRef = useRef<HTMLElement>(null);
  const isInView = useInView(headerRef, { once: true, amount: 'some' });
  const { reduced } = useMotion();
  const words = heading.split(' ');
  const shown = reduced || isInView;

  return (
    <header ref={headerRef} className="sp-section-header">
      <motion.div
        className="sp-section-meta"
        initial={reduced ? false : { opacity: 0, y: 4 }}
        animate={shown ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: reduced ? 0 : 0.3, ease: EASE }}
      >
        <span className="sp-section-index">{index}</span>
        <span className="sp-section-sep" aria-hidden="true">
          /
        </span>
        <span className="sp-section-label">{label}</span>
      </motion.div>

      <motion.div
        className="sp-trace-divider"
        initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
        animate={shown ? { scaleX: 1 } : undefined}
        transition={{ duration: reduced ? 0 : 0.42, delay: reduced ? 0 : 0.04, ease: EASE }}
        aria-hidden="true"
      />

      <div className={`sp-section-head-row ${intro ? 'has-intro' : ''}`}>
        <div className="sp-title-mask">
          <h2 id={id} className="sp-section-title" aria-label={heading}>
            {words.map((word, i) => {
              const bare = word.replace(/[.,?!:;]+$/, '');
              const punct = word.slice(bare.length);
              const isHighlight = Boolean(
                italicWord && bare.toLowerCase() === italicWord.toLowerCase()
              );
              return (
                <React.Fragment key={`${word}-${i}`}>
                  <span className="sp-word-mask" aria-hidden="true">
                    <motion.span
                      className="sp-word-inner"
                      initial={reduced ? false : { y: '100%', opacity: 0 }}
                      animate={shown ? { y: '0%', opacity: 1 } : undefined}
                      transition={{
                        duration: reduced ? 0 : 0.46,
                        delay: reduced ? 0 : 0.06 + i * 0.04,
                        ease: EASE,
                      }}
                    >
                      {isHighlight ? (
                        <>
                          <em className="sp-title-accent">{bare}</em>
                          {punct}
                        </>
                      ) : (
                        word
                      )}
                    </motion.span>
                  </span>
                  {i < words.length - 1 ? ' ' : ''}
                </React.Fragment>
              );
            })}
          </h2>
        </div>
        {intro && (
          <motion.p
            className="sp-section-intro"
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={shown ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: reduced ? 0 : 0.38, delay: reduced ? 0 : 0.16, ease: EASE }}
          >
            {intro}
          </motion.p>
        )}
      </div>
    </header>
  );
};

export default SectionHeader;

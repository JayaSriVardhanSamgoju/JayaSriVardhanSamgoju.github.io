import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, useMotionValue, animate, useTransform, useScroll } from 'motion/react';
import { educationContent, educationData, type EducationItem } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import SectionHeader from './SectionHeader';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const EduCard: React.FC<{ item: EducationItem; index: number }> = ({ item, index }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, amount: 'some', margin: '0px 0px -8% 0px' });
  const { reduced } = useMotion();
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const motionValue = useMotionValue(0);
  const cgpaDisplay = useTransform(motionValue, (v) => v.toFixed(1));

  useEffect(() => {
    if (item.cgpa === null) return;
    if (reduced) {
      motionValue.set(item.cgpa);
      return;
    }
    if (inView) {
      const ctrl = animate(motionValue, item.cgpa, { duration: 0.65, ease: EASE });
      return () => ctrl.stop();
    }
  }, [inView, item.cgpa, motionValue, reduced]);

  const isLeft = item.side === 'left';
  const cardInitial = reduced
    ? false
    : isDesktop
      ? { opacity: 0, x: isLeft ? -16 : 16 }
      : { opacity: 0, y: 10 };

  return (
    <div ref={rowRef} className={`edu-row ${isLeft ? 'edu-row--left' : 'edu-row--right'}`}>
      <div className="edu-spacer" aria-hidden="true" />
      <div className="edu-node-col" aria-hidden="true">
        <motion.span
          className="edu-node-dot"
          initial={reduced ? false : { scale: 0, opacity: 0 }}
          animate={inView || reduced ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: reduced ? 0 : 0.28, delay: reduced ? 0 : index * 0.05, ease: EASE }}
        />
      </div>
      <div className="edu-card-col">
        <motion.article
          className="edu-card"
          initial={cardInitial}
          animate={inView || reduced ? { opacity: 1, x: 0, y: 0 } : undefined}
          transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : index * 0.05, ease: EASE }}
        >
          <div className="edu-card-top">
            <span className="edu-period">
              {item.period}
              {item.stage ? ` · ${item.stage}` : ''}
            </span>
            {(item.cgpa !== null || item.scoreValue) && (
              <span
                className="edu-cgpa"
                aria-label={
                  item.cgpa !== null
                    ? `CGPA ${item.cgpa} out of 10`
                    : `${item.scoreLabel ?? 'Score'} ${item.scoreValue}`
                }
              >
                <span className="edu-cgpa-label">
                  {item.cgpa !== null ? 'CGPA' : (item.scoreLabel ?? 'Score')}
                </span>
                {item.cgpa !== null ? (
                  <>
                    <motion.span className="edu-cgpa-num">{cgpaDisplay}</motion.span>
                    <span className="edu-cgpa-scale">/10</span>
                  </>
                ) : (
                  <span className="edu-cgpa-num">{item.scoreValue}</span>
                )}
              </span>
            )}
          </div>
          <h3 className="edu-degree">{item.degree}</h3>
          <p className="edu-institution">{item.institution}</p>
          <ul className="edu-highlights">
            {item.highlights.map((hl, i) => (
              <li key={i}>{hl}</li>
            ))}
          </ul>
          {item.coursework.length > 0 && (
            <p className="edu-coursework">
              <span className="edu-coursework-label">Coursework</span>
              <span>{item.coursework.join(' / ')}</span>
            </p>
          )}
        </motion.article>
      </div>
    </div>
  );
};

const Education: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 68%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="sp-section" id="education" aria-labelledby="education-heading">
      <div className="sp-container">
        <SectionHeader
          id="education-heading"
          index={educationContent.index}
          label={educationContent.label}
          heading={educationContent.heading}
          italicWord={educationContent.italicWord}
          intro={educationContent.intro}
        />

        <div className="edu-timeline" ref={timelineRef}>
          <div className="edu-spine-track" aria-hidden="true">
            <motion.div
              className="edu-spine-fill"
              style={{ scaleY: reduced ? 1 : spineScaleY, transformOrigin: 'top center' }}
            />
          </div>
          {educationData.map((item, i) => (
            <EduCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

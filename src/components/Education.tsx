import React, { useRef, useEffect } from 'react';
import { motion, useInView, useMotionValue, animate, useTransform, useScroll } from 'motion/react';
import { educationContent, educationData, type EducationItem } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import { usePointerSpotlight } from '../hooks/usePointerSpotlight';

const OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const EduCard: React.FC<{ item: EducationItem; index: number }> = ({ item, index }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const inView = useInView(rowRef, { once: true, amount: 'some', margin: '0px 0px -8% 0px' });
  const { reduced } = useMotion();
  usePointerSpotlight(cardRef);

  const motionValue = useMotionValue(0);
  const cgpaDisplay = useTransform(motionValue, (v) => v.toFixed(1));

  useEffect(() => {
    if (item.cgpa === null) return;
    if (reduced) {
      motionValue.set(item.cgpa);
      return;
    }
    if (inView) {
      const ctrl = animate(motionValue, item.cgpa, { duration: 1.25, ease: OUT_EXPO });
      return () => ctrl.stop();
    }
  }, [inView, item.cgpa, motionValue, reduced]);

  const isLeft = item.side === 'left';

  return (
    <div ref={rowRef} className={`edu-row ${isLeft ? 'edu-row--left' : 'edu-row--right'}`}>
      <div className="edu-spacer" aria-hidden="true" />
      <div className="edu-node-col" aria-hidden="true">
        <motion.span
          className="edu-node-dot"
          initial={reduced ? { opacity: 1 } : { scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.36, delay: index * 0.08, ease: OUT_EXPO }}
        />
      </div>
      <div className="edu-card-col">
        <motion.article
          ref={cardRef}
          className="edu-card sp-hairline-card spotlight-card"
          initial={reduced ? { opacity: 0 } : { opacity: 0, x: isLeft ? -24 : 24, y: 12 }}
          animate={inView ? { opacity: 1, x: 0, y: 0 } : undefined}
          transition={{ duration: reduced ? 0.2 : 0.64, delay: index * 0.08, ease: OUT_EXPO }}
        >
          <div className="edu-card-top">
            <span className="edu-period">
              {item.period}
              {item.stage ? ` · ${item.stage}` : ''}
            </span>
            {item.cgpa !== null && (
              <span className="edu-cgpa" aria-label={`CGPA ${item.cgpa} out of 10`}>
                <span className="edu-cgpa-label">CGPA</span>
                <motion.span className="edu-cgpa-num">{cgpaDisplay}</motion.span>
                <span className="edu-cgpa-scale">/10</span>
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
  const titleParts = educationContent.heading.split(' ');

  return (
    <section className="sp-section" id="education" aria-labelledby="education-heading">
      <div className="sp-container">
        <header className="sp-section-header">
          <div className="sp-section-meta">
            <span className="sp-section-index">({educationContent.index})</span>
            <span className="sp-section-label">{educationContent.label}</span>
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
          <h2 id="education-heading" className="sp-section-title">
            {titleParts.map((w, i) => (
              <React.Fragment key={i}>
                {w === educationContent.italicWord ? <em>{w}</em> : w}
                {i < titleParts.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </h2>
        </header>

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

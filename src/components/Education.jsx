import React, { useRef, useEffect } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  animate,
  useTransform,
  useScroll,
  useReducedMotion,
} from 'framer-motion';
import { educationContent, educationData } from '../data/portfolioData';

const OUT_EXPO = [0.16, 1, 0.3, 1];

const EduCard = ({ item, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some', margin: '0px 0px -10% 0px' });
  const prefersReduced = useReducedMotion();

  const motionValue = useMotionValue(0);
  const cgpaDisplay = useTransform(motionValue, (v) => v.toFixed(1));

  useEffect(() => {
    if (item.cgpa === null) return;
    if (prefersReduced) {
      motionValue.set(item.cgpa);
      return;
    }
    if (inView) {
      const controls = animate(motionValue, item.cgpa, {
        duration: 1.3,
        ease: [0.16, 1, 0.3, 1],
      });
      return () => controls.stop();
    }
  }, [inView, item.cgpa, motionValue, prefersReduced]);

  const isLeft = item.side === 'left';

  return (
    <div ref={ref} className={`edu-row ${isLeft ? 'edu-row--left' : 'edu-row--right'}`}>
      <div className="edu-spacer" aria-hidden="true" />

      <div className="edu-node-col" aria-hidden="true">
        <motion.span
          className="edu-node-dot"
          initial={prefersReduced ? { opacity: 1 } : { scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.4, delay: index * 0.08, ease: OUT_EXPO }}
        />
      </div>

      <div className="edu-card-col">
        <motion.article
          className="edu-card sp-hairline-card"
          initial={
            prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, x: isLeft ? -28 : 28, y: 16 }
          }
          animate={inView ? { opacity: 1, x: 0, y: 0 } : undefined}
          transition={{ duration: prefersReduced ? 0.25 : 0.68, delay: index * 0.08, ease: OUT_EXPO }}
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

          {item.coursework && item.coursework.length > 0 && (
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

const Education = () => {
  const timelineRef = useRef(null);
  const prefersReduced = useReducedMotion();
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
            transition={{ duration: prefersReduced ? 0 : 0.8, ease: OUT_EXPO }}
            aria-hidden="true"
          />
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
              style={{
                scaleY: prefersReduced ? 1 : spineScaleY,
                transformOrigin: 'top center',
              }}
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

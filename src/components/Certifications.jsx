import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, ArrowUpRight } from 'lucide-react';
import { certificationsContent, certificationsData } from '../data/portfolioData';
import ClipImage from './ClipImage';

const OUT_EXPO = [0.16, 1, 0.3, 1];

const CertRow = ({ cert, index }) => {
  const isEven = index % 2 === 0;
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      className={`cert-row ${isEven ? 'cert-row--even' : 'cert-row--odd'}`}
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: isEven ? -28 : 28, y: 16 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -8% 0px' }}
      transition={{ duration: prefersReduced ? 0.25 : 0.68, ease: OUT_EXPO }}
    >
      <div className="cert-media">
        <ClipImage duration={0.85} className="cert-clip">
          <img
            src={cert.image}
            alt={`${cert.title} certificate`}
            width="960"
            height="640"
            loading="lazy"
            decoding="async"
            className="cert-image"
          />
        </ClipImage>
      </div>

      <div className="cert-body">
        <div className="cert-meta">
          <span className="cert-idx">{String(index + 1).padStart(2, '0')}</span>
          <span className="cert-issuer">
            <Award size={13} aria-hidden="true" />
            <span>{cert.issuer}</span>
          </span>
        </div>
        <h3 className="cert-title">{cert.title}</h3>
        <p className="cert-desc">{cert.description}</p>
        <div className="cert-foot" aria-hidden="true">
          <span className="cert-arrow-wrap">
            <span>Verified</span>
            <ArrowUpRight size={14} className="cert-arrow" />
          </span>
        </div>
      </div>
    </motion.article>
  );
};

const Certifications = () => {
  const prefersReduced = useReducedMotion();
  const titleParts = certificationsContent.heading.split(' ');

  return (
    <section className="sp-section" id="certifications" aria-labelledby="certifications-heading">
      <div className="sp-container">
        <header className="sp-section-header">
          <div className="sp-section-meta">
            <span className="sp-section-index">({certificationsContent.index})</span>
            <span className="sp-section-label">{certificationsContent.label}</span>
          </div>
          <motion.div
            className="sp-trace-divider"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: prefersReduced ? 0 : 0.8, ease: OUT_EXPO }}
            aria-hidden="true"
          />
          <h2 id="certifications-heading" className="sp-section-title">
            {titleParts.map((w, i) => (
              <React.Fragment key={i}>
                {w === certificationsContent.italicWord ? <em>{w}</em> : w}
                {i < titleParts.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </h2>
        </header>

        <div className="cert-ledger">
          {certificationsData.map((cert, i) => (
            <CertRow key={cert.id} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;

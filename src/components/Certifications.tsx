import React from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { certificationsContent, certificationsData } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';

const OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Clean ledger rows (v4 Replacement J — no speculative ClipImage wrappers).
 */
const Certifications: React.FC = () => {
  const { reduced } = useMotion();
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
            transition={{ duration: reduced ? 0 : 0.75, ease: OUT_EXPO }}
            aria-hidden="true"
          >
            <span className="sp-trace-head" />
          </motion.div>
          <h2 id="certifications-heading" className="sp-section-title">
            {titleParts.map((w, i) => (
              <React.Fragment key={i}>
                {w === certificationsContent.italicWord ? <em>{w}</em> : w}
                {i < titleParts.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </h2>
        </header>

        <ol className="cert-ledger">
          {certificationsData.map((cert, i) => (
            <motion.li
              key={cert.id}
              className="cert-ledger-row"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: reduced ? 0.2 : 0.55, delay: i * 0.05, ease: OUT_EXPO }}
            >
              <span className="cert-idx">{String(i + 1).padStart(2, '0')}</span>
              <div className="cert-ledger-main">
                <span className="cert-issuer">
                  <Award size={13} aria-hidden="true" />
                  <span>{cert.issuer}</span>
                </span>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-desc">{cert.description}</p>
              </div>
              <span className="cert-status-tag">Verified</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Certifications;

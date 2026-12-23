import React from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { certificationsContent, certificationsData } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';
import SectionHeader from './SectionHeader';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Clean numbered certification ledger (no unlinked status badges or speculative images).
 */
const Certifications: React.FC = () => {
  const { reduced } = useMotion();

  return (
    <section className="sp-section" id="certifications" aria-labelledby="certifications-heading">
      <div className="sp-container">
        <SectionHeader
          id="certifications-heading"
          index={certificationsContent.index}
          label={certificationsContent.label}
          heading={certificationsContent.heading}
          italicWord={certificationsContent.italicWord}
          intro={certificationsContent.intro}
        />

        <ol className="cert-ledger">
          {certificationsData.map((cert, i) => (
            <motion.li
              key={cert.id}
              className="cert-ledger-row"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: reduced ? 0 : 0.36, delay: reduced ? 0 : i * 0.05, ease: EASE }}
            >
              <span className="cert-idx">{String(i + 1).padStart(2, '0')}</span>
              <div className="cert-issuer-col">
                <span className="cert-issuer">
                  <Award size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{cert.issuer}</span>
                </span>
              </div>
              <div className="cert-ledger-main">
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-desc">{cert.description}</p>
              </div>
              <motion.span
                className="cert-row-rule"
                initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : i * 0.05, ease: EASE }}
                aria-hidden="true"
              />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Certifications;

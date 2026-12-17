import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

const Footer = () => (
  <footer style={{
    background: 'var(--bg-primary)',
    borderTop: '1px solid var(--border-subtle)',
    padding: '40px 8%',
    textAlign: 'center',
    position: 'relative', zIndex: 1,
  }}>
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 22, fontWeight: 700,
        background: 'linear-gradient(135deg, var(--accent), #7c3aed)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: 8,
      }}>JSV</div>

      <p style={{ fontSize: 13, color: 'var(--text-dim)', marginBottom: 20, fontFamily: 'var(--font-body)' }}>
        {personalInfo.name} · B.Tech CSE, RGUKT Ongole · Full-Stack &amp; AI Systems
      </p>

      <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, var(--border-accent), transparent)', marginBottom: 20 }} />

      <p style={{ fontSize: 12, color: 'var(--text-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontFamily: 'var(--font-body)' }}>
        Built by <span style={{ color: 'var(--accent)' }}>{personalInfo.name}</span> · © {new Date().getFullYear()}
      </p>
    </motion.div>
  </footer>
);

export default Footer;

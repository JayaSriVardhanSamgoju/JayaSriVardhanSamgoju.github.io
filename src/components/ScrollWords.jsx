import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

function ScrollWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.32, 1]);
  return (
    <motion.span className="scroll-word" style={{ opacity }}>
      {word}{' '}
    </motion.span>
  );
}

const ScrollWords = ({ text, className = '' }) => {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 52%'],
  });

  const words = String(text || '').split(/\s+/).filter(Boolean);

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={`scroll-words ${className}`}>
      {words.map((word, i) => {
        const start = i / Math.max(words.length, 1);
        const end = Math.min(1, start + 1 / Math.max(words.length, 1) + 0.08);
        return (
          <ScrollWord
            key={`${i}-${word}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
};

export default ScrollWords;

import React from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

const ScrollProgress = ({ visible = true }) => {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  if (!visible) return null;

  return (
    <motion.div
      className="scroll-progress-trace"
      aria-hidden="true"
      style={{
        scaleX: prefersReduced ? scrollYProgress : scaleX,
      }}
    />
  );
};

export default ScrollProgress;

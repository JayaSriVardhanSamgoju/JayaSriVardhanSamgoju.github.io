import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useMotion } from '../hooks/useMotion';

const ScrollProgress: React.FC<{ visible?: boolean }> = ({ visible = true }) => {
  const { reduced } = useMotion();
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
      style={{ scaleX: reduced ? scrollYProgress : scaleX }}
    />
  );
};

export default ScrollProgress;

import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

const AmbientBackground = () => {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);

  return (
    <div className="ambient-bg-root" aria-hidden="true">
      <motion.div
        className="ambient-bg-layer"
        style={prefersReduced ? undefined : { y }}
      />
    </div>
  );
};

export default AmbientBackground;

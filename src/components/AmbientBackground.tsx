import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useMotion } from '../hooks/useMotion';

const AmbientBackground: React.FC = () => {
  const { reduced } = useMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);

  return (
    <div className="ambient-bg-root" aria-hidden="true">
      <motion.div className="ambient-bg-layer" style={reduced ? undefined : { y }} />
    </div>
  );
};

export default AmbientBackground;

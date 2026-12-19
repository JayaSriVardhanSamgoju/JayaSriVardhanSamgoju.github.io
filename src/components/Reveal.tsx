import React, { type ReactNode } from 'react';
import { motion } from 'motion/react';
import { useMotion } from '../hooks/useMotion';

const OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  y = 22,
  className = '',
}) => {
  const { reduced } = useMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -8% 0px' }}
      transition={{ duration: reduced ? 0.2 : duration, delay: reduced ? 0 : delay, ease: OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const OUT_EXPO = [0.16, 1, 0.3, 1];

const Reveal = ({
  children,
  delay = 0,
  duration = 0.7,
  y = 24,
  className = '',
  as = 'div',
}) => {
  const prefersReduced = useReducedMotion();
  const Component = motion[as] || motion.div;

  return (
    <Component
      className={className}
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -10% 0px' }}
      transition={{ duration: prefersReduced ? 0.25 : duration, delay, ease: OUT_EXPO }}
    >
      {children}
    </Component>
  );
};

export default Reveal;

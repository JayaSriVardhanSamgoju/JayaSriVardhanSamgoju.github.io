import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const OUT_EXPO = [0.16, 1, 0.3, 1];

const ClipImage = ({
  children,
  className = '',
  delay = 0,
  duration = 1.0,
  immediate = false,
}) => {
  const prefersReduced = useReducedMotion();

  const initial = prefersReduced
    ? { opacity: 0 }
    : { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.25 };

  const visible = prefersReduced
    ? { opacity: 1 }
    : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 };

  const innerInitial = prefersReduced ? { scale: 1 } : { scale: 1.12 };
  const innerVisible = { scale: 1 };

  const animProps = immediate
    ? { initial, animate: visible }
    : {
        initial,
        whileInView: visible,
        viewport: { once: true, amount: 'some', margin: '0px 0px -8% 0px' },
      };

  const innerAnimProps = immediate
    ? { initial: innerInitial, animate: innerVisible }
    : {
        initial: innerInitial,
        whileInView: innerVisible,
        viewport: { once: true, amount: 'some', margin: '0px 0px -8% 0px' },
      };

  return (
    <motion.div
      className={`clip-image ${className}`}
      {...animProps}
      transition={{ duration: prefersReduced ? 0.25 : duration, delay, ease: OUT_EXPO }}
    >
      <motion.div
        className="clip-image-inner"
        {...innerAnimProps}
        transition={{ duration: prefersReduced ? 0.25 : duration * 1.08, delay, ease: OUT_EXPO }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default ClipImage;

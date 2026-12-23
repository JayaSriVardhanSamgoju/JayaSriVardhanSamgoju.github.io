import React, { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useMotion } from '../hooks/useMotion';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

const SPRING = { stiffness: 320, damping: 24, mass: 0.4 };

/**
 * Restrained magnetic pull wrapper for primary CTAs.
 * Moves transform only via MotionValues (zero React re-renders).
 * Automatically disabled on touch pointers and reduced-motion mode.
 */
const Magnetic: React.FC<MagneticProps> = ({ children, className = '', strength = 0.2 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING);
  const y = useSpring(rawY, SPRING);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = Math.max(-7, Math.min(7, (e.clientX - (rect.left + rect.width / 2)) * strength));
    const dy = Math.max(-5, Math.min(5, (e.clientY - (rect.top + rect.height / 2)) * strength));
    rawX.set(dx);
    rawY.set(dy);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`magnetic-wrap ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={reduced ? undefined : { x, y }}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;

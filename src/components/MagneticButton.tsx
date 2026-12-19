import React, { useRef, useState, useEffect, type ReactNode } from 'react';
import { motion, useSpring } from 'motion/react';
import { useMotion } from '../hooks/useMotion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 8,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();
  const [finePointer, setFinePointer] = useState(false);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  const enabled = finePointer && !reduced;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * strength;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * strength;
    x.set(Math.max(-strength, Math.min(strength, dx)));
    y.set(Math.max(-strength, Math.min(strength, dy)));
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={enabled ? { x, y, display: 'inline-flex' } : { display: 'inline-flex' }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
};

export default MagneticButton;

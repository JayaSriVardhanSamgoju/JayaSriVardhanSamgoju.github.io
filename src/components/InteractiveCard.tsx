import React, { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useMotion } from '../hooks/useMotion';

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  spotlight?: boolean;
}

const SPRING = { stiffness: 260, damping: 26, mass: 0.5 };

/**
 * Lightweight 3D tilt + restrained cursor spotlight surface.
 * Uses MotionValues and direct CSS variable writes — zero React re-renders on pointermove.
 * Automatically inert on touch pointers and when reduced motion is enabled.
 */
const InteractiveCard: React.FC<InteractiveCardProps> = ({
  children,
  className = '',
  maxTilt = 3.2,
  spotlight = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, SPRING);
  const rotateY = useSpring(rawRotateY, SPRING);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    if (spotlight) {
      el.style.setProperty('--spot-x', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--spot-y', `${(py * 100).toFixed(1)}%`);
    }

    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === 'touch') return;
    ref.current?.setAttribute('data-hovered', 'true');
  };

  const handlePointerLeave = () => {
    ref.current?.removeAttribute('data-hovered');
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`interactive-card ${spotlight ? 'has-spotlight' : ''} ${className}`.trim()}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        reduced
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 960,
            }
      }
    >
      {children}
      {spotlight && !reduced && <span className="card-spotlight-sheen" aria-hidden="true" />}
    </motion.div>
  );
};

export default InteractiveCard;

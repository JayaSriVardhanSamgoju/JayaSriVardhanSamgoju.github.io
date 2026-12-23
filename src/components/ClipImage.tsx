import React, { type ReactNode } from 'react';
import { motion } from 'motion/react';
import { useMotion } from '../hooks/useMotion';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ClipImageProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
}

const ClipImage: React.FC<ClipImageProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
  immediate = false,
}) => {
  const { reduced } = useMotion();

  const initial = reduced
    ? { opacity: 0 }
    : { clipPath: 'inset(6% 0% 6% 0%)', opacity: 0.4 };
  const target = reduced
    ? { opacity: 1 }
    : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 };

  const innerInitial = reduced ? { scale: 1 } : { scale: 1.04 };
  const innerTarget = { scale: 1 };

  const props = immediate
    ? { initial, animate: target }
    : { initial, whileInView: target, viewport: { once: true, amount: 'some' as const } };
  const innerProps = immediate
    ? { initial: innerInitial, animate: innerTarget }
    : { initial: innerInitial, whileInView: innerTarget, viewport: { once: true, amount: 'some' as const } };

  return (
    <motion.div
      className={`clip-image ${className}`}
      {...props}
      transition={{ duration: reduced ? 0.16 : duration, delay: reduced ? 0 : delay, ease: EASE }}
    >
      <motion.div
        className="clip-image-inner"
        {...innerProps}
        transition={{ duration: reduced ? 0.16 : duration * 1.04, delay: reduced ? 0 : delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default ClipImage;

import React, { type ReactNode } from 'react';
import { motion } from 'motion/react';
import { useMotion } from '../hooks/useMotion';

const OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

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
  duration = 0.95,
  immediate = false,
}) => {
  const { reduced } = useMotion();

  const initial = reduced
    ? { opacity: 0 }
    : { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.3 };
  const target = reduced
    ? { opacity: 1 }
    : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 };

  const innerInitial = reduced ? { scale: 1 } : { scale: 1.1 };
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
      transition={{ duration: reduced ? 0.2 : duration, delay: reduced ? 0 : delay, ease: OUT_EXPO }}
    >
      <motion.div
        className="clip-image-inner"
        {...innerProps}
        transition={{ duration: reduced ? 0.2 : duration * 1.06, delay: reduced ? 0 : delay, ease: OUT_EXPO }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default ClipImage;

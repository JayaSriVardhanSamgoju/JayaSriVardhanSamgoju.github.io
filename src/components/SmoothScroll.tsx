import React, { useEffect, type ReactNode } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import { useMotion } from '../hooks/useMotion';

const ScrollGate: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  const lenis = useLenis();
  const { reduced } = useMotion();

  useEffect(() => {
    if (!lenis) return;
    if (enabled) {
      lenis.start();
    } else {
      lenis.stop();
    }
  }, [lenis, enabled, reduced]);

  return null;
};

interface SmoothScrollProps {
  enabled: boolean;
  children: ReactNode;
}

const SmoothScroll: React.FC<SmoothScrollProps> = ({ enabled, children }) => {
  const { reduced } = useMotion();

  return (
    <ReactLenis
      root
      options={{
        lerp: reduced ? 1 : 0.09,
        wheelMultiplier: 0.9,
        syncTouch: false,
      }}
    >
      <ScrollGate enabled={enabled} />
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;

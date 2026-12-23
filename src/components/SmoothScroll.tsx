import React, { useEffect, useMemo, type ReactNode } from 'react';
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
      lenis.resize();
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
  const options = useMemo(
    () => ({
      lerp: reduced ? 1 : 0.1,
      wheelMultiplier: 1,
      smoothWheel: !reduced,
      syncTouch: false,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    }),
    [reduced]
  );

  return (
    <ReactLenis root options={options}>
      <ScrollGate enabled={enabled} />
      {children}
    </ReactLenis>
  );
};

export default SmoothScroll;

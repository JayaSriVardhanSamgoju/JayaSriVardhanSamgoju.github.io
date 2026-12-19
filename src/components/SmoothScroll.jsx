import React, { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

function ScrollGate({ enabled }) {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (enabled) {
      lenis.start();
    } else {
      lenis.stop();
    }
  }, [lenis, enabled]);

  return null;
}

export default function SmoothScroll({ enabled, children }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        wheelMultiplier: 0.9,
        syncTouch: false,
      }}
    >
      <ScrollGate enabled={enabled} />
      {children}
    </ReactLenis>
  );
}

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useMotion } from '../hooks/useMotion';

const SESSION_KEY = 'oc-intro-seen';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const { reduced } = useMotion();
  const [counter, setCounter] = useState(0);
  const [fading, setFading] = useState(false);
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setFading(true);
    window.setTimeout(() => onCompleteRef.current(), 240);
  }, []);

  useEffect(() => {
    if (reduced) {
      const t = window.setTimeout(finish, 120);
      return () => window.clearTimeout(t);
    }

    const duration = 1200;
    const start = performance.now();
    let rafId: number | null = null;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setCounter(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(finish, 120);
      }
    };
    rafId = requestAnimationFrame(tick);

    const onKey = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      finish();
    };
    window.addEventListener('keydown', onKey, { once: true });
    // Hard safety net so intro can never block the page
    const safety = window.setTimeout(finish, 2200);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(safety);
    };
  }, [finish, reduced]);

  return (
    <div
      className="preloader"
      onClick={finish}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      style={{
        opacity: fading ? 0 : 1,
        pointerEvents: fading ? 'none' : 'auto',
        transition: 'opacity 220ms ease',
      }}
    >
      <div className="preloader-inner">
        <div className="preloader-text">Initialising Portfolio...</div>
        <div className="preloader-track" aria-hidden="true">
          <div className="preloader-bar" style={{ transform: `scaleX(${counter / 100})` }} />
        </div>
        <div className="preloader-meta" aria-hidden="true">
          <span className="preloader-counter">{String(counter).padStart(3, '0')}</span>
          <span className="preloader-skip">Click or press any key to skip</span>
        </div>
      </div>
    </div>
  );
};

export default Preloader;

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, animate } from 'motion/react';
import { useMotion } from '../hooks/useMotion';

const SESSION_KEY = 'oc-intro-seen';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const { reduced } = useMotion();
  const [counter, setCounter] = useState(0);
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (reduced) {
      const t = window.setTimeout(finish, 180);
      return () => window.clearTimeout(t);
    }

    const controls = animate(0, 100, {
      duration: 1.75,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (latest) => {
        setCounter(Math.round(latest));
        setProgress(latest / 100);
      },
      onComplete: () => {
        window.setTimeout(finish, 180);
      },
    });

    const onKey = () => {
      controls.stop();
      finish();
    };
    window.addEventListener('keydown', onKey, { once: true });
    const safety = window.setTimeout(finish, 3200);

    return () => {
      controls.stop();
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(safety);
    };
  }, [finish, reduced]);

  return (
    <motion.div
      className="preloader"
      onClick={finish}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
    >
      <div className="preloader-inner">
        <motion.div
          className="preloader-text"
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          Initialising Portfolio...
        </motion.div>
        <div className="preloader-track" aria-hidden="true">
          <div className="preloader-bar" style={{ transform: `scaleX(${progress})` }} />
        </div>
        <div className="preloader-meta" aria-hidden="true">
          <span className="preloader-counter">{String(counter).padStart(3, '0')}</span>
          <span className="preloader-skip">Click or press any key to skip</span>
        </div>
      </div>
    </motion.div>
  );
};

export default Preloader;

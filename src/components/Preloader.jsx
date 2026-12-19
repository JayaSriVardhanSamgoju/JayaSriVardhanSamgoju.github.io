import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';

const SESSION_KEY = 'sp-preloader-seen';

const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const barRef = useRef(null);
  const [counter, setCounter] = useState(0);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    if (onComplete) onComplete();
  }, [onComplete]);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let repeatVisit = false;
    try {
      repeatVisit = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      repeatVisit = false;
    }

    const totalDur = prefersReduced ? 0.25 : repeatVisit ? 0.8 : 1.9;
    const progressObj = { value: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        if (!containerRef.current) {
          finish();
          return;
        }
        gsap.to(containerRef.current, {
          opacity: 0,
          duration: prefersReduced ? 0.15 : 0.35,
          ease: 'power2.inOut',
          onComplete: finish,
        });
      },
    });

    if (textRef.current && !prefersReduced) {
      tl.fromTo(
        textRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: Math.min(0.45, totalDur * 0.35), ease: 'power3.out' },
        0
      );
    }

    tl.to(
      progressObj,
      {
        value: 100,
        duration: totalDur,
        ease: 'power2.inOut',
        onUpdate: () => {
          setCounter(Math.round(progressObj.value));
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${progressObj.value / 100})`;
          }
        },
      },
      0
    );

    const handleSkip = () => {
      tl.kill();
      finish();
    };

    window.addEventListener('keydown', handleSkip, { once: true });
    // Safety fallback so content is never stuck hidden if animation fails
    const safetyTimer = window.setTimeout(finish, (totalDur + 1.2) * 1000);

    return () => {
      tl.kill();
      window.removeEventListener('keydown', handleSkip);
      window.clearTimeout(safetyTimer);
    };
  }, [finish]);

  const padded = String(counter).padStart(3, '0');

  return (
    <div
      className="preloader"
      ref={containerRef}
      onClick={finish}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="preloader-inner" ref={textRef}>
        <div className="preloader-text">Initialising Portfolio...</div>
        <div className="preloader-track" aria-hidden="true">
          <div className="preloader-bar" ref={barRef} />
        </div>
        <div className="preloader-meta" aria-hidden="true">
          <span className="preloader-counter">{padded}</span>
          <span className="preloader-skip">Click or press any key to skip</span>
        </div>
      </div>
    </div>
  );
};

export default Preloader;

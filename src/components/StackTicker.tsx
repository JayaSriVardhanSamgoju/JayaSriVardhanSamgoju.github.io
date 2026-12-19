import React, { useRef, useEffect, useState } from 'react';
import { useMotion } from '../hooks/useMotion';
import { tickerTechnologies } from '../data/portfolioData';

/**
 * Transform-only stack ticker (F9): project-evidenced technologies only.
 * Velocity nudged subtly by scroll delta (clamped), pauses on hover/focus,
 * static under reduced motion.
 */
const StackTicker: React.FC = () => {
  const { reduced } = useMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduced) return;

    let offset = 0;
    let velocityBoost = 0;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let rafId: number | null = null;
    let active = true;

    const onScroll = () => {
      const y = window.scrollY;
      const dy = Math.abs(y - lastScrollY);
      lastScrollY = y;
      velocityBoost = Math.min(2.2, dy * 0.04);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const tick = (now: number) => {
      if (!active) return;
      const dt = Math.min(64, now - lastTime);
      lastTime = now;

      if (!paused && !document.hidden) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          offset += (0.04 + velocityBoost * 0.04) * dt;
          if (offset >= halfWidth) offset -= halfWidth;
          track.style.transform = `translate3d(-${offset}px, 0, 0)`;
        }
        velocityBoost *= 0.92;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      active = false;
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [paused, reduced]);

  if (reduced) {
    return (
      <div className="stack-ticker stack-ticker--static" aria-label="Verified project technologies">
        <div className="sp-container stack-ticker-static-row">
          {tickerTechnologies.map((tech, i) => (
            <React.Fragment key={tech}>
              <span className="ticker-item">{tech}</span>
              {i < tickerTechnologies.length - 1 && (
                <span className="ticker-sep" aria-hidden="true">/</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  const doubled = [...tickerTechnologies, ...tickerTechnologies];

  return (
    <div
      className="stack-ticker"
      aria-label="Verified project technologies"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="stack-ticker-track" ref={trackRef}>
        {doubled.map((tech, i) => (
          <React.Fragment key={`${tech}-${i}`}>
            <span className="ticker-item">{tech}</span>
            <span className="ticker-sep" aria-hidden="true">/</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default StackTicker;

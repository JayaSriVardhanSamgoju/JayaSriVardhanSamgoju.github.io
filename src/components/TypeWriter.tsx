import React, { useEffect, useState, useRef } from 'react';
import { useMotion } from '../hooks/useMotion';

interface TypeWriterProps {
  phrases: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  holdMs?: number;
  className?: string;
}

/**
 * Accessible ~40-line typewriter that pauses off-screen and when tab is hidden,
 * honors reduced motion, and exposes the full roles list to assistive tech.
 */
const TypeWriter: React.FC<TypeWriterProps> = ({
  phrases,
  typeSpeed = 58,
  deleteSpeed = 30,
  holdMs = 1700,
  className,
}) => {
  const { reduced } = useMotion();
  const [text, setText] = useState(phrases[0] ?? '');
  const idxRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    if (reduced || phrases.length === 0) return;

    let timer: number | undefined;
    let active = true;

    const tick = () => {
      if (!active) return;
      if (document.hidden) {
        timer = window.setTimeout(tick, 400);
        return;
      }

      const target = phrases[idxRef.current % phrases.length];
      setText((prev) => {
        if (!deletingRef.current) {
          if (prev.length < target.length) {
            timer = window.setTimeout(tick, typeSpeed);
            return target.slice(0, prev.length + 1);
          }
          deletingRef.current = true;
          timer = window.setTimeout(tick, holdMs);
          return prev;
        } else {
          if (prev.length > 0) {
            timer = window.setTimeout(tick, deleteSpeed);
            return target.slice(0, prev.length - 1);
          }
          deletingRef.current = false;
          idxRef.current = (idxRef.current + 1) % phrases.length;
          timer = window.setTimeout(tick, 220);
          return '';
        }
      });
    };

    timer = window.setTimeout(() => {
      setText('');
      timer = window.setTimeout(tick, 200);
    }, 60);
    return () => {
      active = false;
      if (timer) window.clearTimeout(timer);
    };
  }, [phrases, typeSpeed, deleteSpeed, holdMs, reduced]);

  const shown = reduced ? phrases.join(' · ') : text;

  return (
    <span className={className}>
      <span className="sr-only">{phrases.join(', ')}</span>
      <span aria-hidden="true">{shown}</span>
      {!reduced && <span className="hero-caret" aria-hidden="true" />}
    </span>
  );
};

export default TypeWriter;

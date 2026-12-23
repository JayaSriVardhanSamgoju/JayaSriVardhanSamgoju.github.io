import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useMotion } from '../hooks/useMotion';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·';

interface TextScrambleProps {
  text: string;
  className?: string;
  delayMs?: number;
  durationMs?: number;
}

/**
 * Restrained monospace decode effect for short technical metadata labels.
 * Screen readers always see the exact static text via aria-label;
 * completely static when reduced motion is enabled.
 */
const TextScramble: React.FC<TextScrambleProps> = ({
  text,
  className = '',
  delayMs = 360,
  durationMs = 440,
}) => {
  const { reduced } = useMotion();
  const [output, setOutput] = useState(text);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const run = useCallback(() => {
    if (reduced) {
      setOutput(text);
      return;
    }
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const len = text.length;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const settled = Math.floor(progress * len);
      let next = '';
      for (let i = 0; i < len; i++) {
        const ch = text[i];
        if (ch === ' ' || ch === '·' || ch === '•' || ch === '&' || ch === '-' || i < settled) {
          next += ch;
        } else {
          next += GLYPHS[(i * 7 + Math.floor(now / 36)) % GLYPHS.length];
        }
      }
      setOutput(next);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setOutput(text);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [text, durationMs, reduced]);

  useEffect(() => {
    if (reduced) return;
    timerRef.current = window.setTimeout(run, delayMs);
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [run, delayMs, reduced]);

  return (
    <span
      className={className}
      aria-label={text}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') run();
      }}
    >
      <span aria-hidden="true">{reduced ? text : output}</span>
    </span>
  );
};

export default TextScramble;

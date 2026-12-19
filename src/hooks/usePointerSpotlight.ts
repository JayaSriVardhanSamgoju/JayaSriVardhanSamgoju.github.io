import { useEffect, type RefObject } from 'react';
import { useMotion } from './useMotion';

/**
 * Fine-pointer spotlight effect: updates --mx and --my via rAF on hover.
 * Does NOT replace the native cursor.
 */
export function usePointerSpotlight<T extends HTMLElement>(ref: RefObject<T | null>): void {
  const { reduced } = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (!window.matchMedia?.('(pointer: fine)').matches) return;

    let rafId: number | null = null;
    let nextX = 0;
    let nextY = 0;

    const flush = () => {
      rafId = null;
      el.style.setProperty('--mx', `${nextX}px`);
      el.style.setProperty('--my', `${nextY}px`);
    };

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      nextX = e.clientX - rect.left;
      nextY = e.clientY - rect.top;
      if (rafId === null) rafId = requestAnimationFrame(flush);
    };

    el.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      el.removeEventListener('mousemove', onMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [ref, reduced]);
}

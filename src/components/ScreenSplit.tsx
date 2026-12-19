import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { useMotion } from '../hooks/useMotion';

interface ScreenSplitProps {
  onComplete: () => void;
}

const ScreenSplit: React.FC<ScreenSplitProps> = ({ onComplete }) => {
  const { reduced } = useMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const finishedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      onCompleteRef.current();
    };

    if (reduced) {
      const t = window.setTimeout(finish, 200);
      return () => window.clearTimeout(t);
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    let animFrame: number | null = null;
    let active = true;

    const readToken = (name: string, fallback: string) => {
      try {
        return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
      } catch {
        return fallback;
      }
    };

    const palette = [
      readToken('--accent', '#D4FF3F'),
      '#ECEAE4',
      readToken('--tone-2', '#1F7A72'),
    ];

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      life: number;
    }

    let particles: Particle[] = [];

    if (canvas && ctx) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = w / 2;
      const cy = h / 2;
      particles = Array.from({ length: 50 }, (_, i) => {
        const angle = (Math.PI * 2 * i) / 50 + (Math.random() - 0.5) * 0.45;
        const speed = 2.6 + Math.random() * 4.4;
        return {
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.2 + Math.random() * 2.1,
          color: palette[i % palette.length],
          life: 1,
        };
      });

      const tick = () => {
        if (!active) return;
        if (document.hidden) {
          animFrame = requestAnimationFrame(tick);
          return;
        }
        ctx.clearRect(0, 0, w, h);
        let alive = false;
        for (const p of particles) {
          if (p.life <= 0) continue;
          alive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.962;
          p.vy *= 0.962;
          p.life -= 0.02;

          ctx.globalAlpha = Math.max(0, p.life * 0.9);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        if (alive && active) {
          animFrame = requestAnimationFrame(tick);
        }
      };

      animFrame = requestAnimationFrame(tick);
    }

    const doneTimer = window.setTimeout(finish, 1050);

    return () => {
      active = false;
      window.clearTimeout(doneTimer);
      if (animFrame !== null) cancelAnimationFrame(animFrame);
    };
  }, [onComplete, reduced]);

  if (reduced) {
    return (
      <motion.div
        className="screen-split-overlay screen-split-reduced"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        aria-hidden="true"
      />
    );
  }

  return (
    <>
      <div className="screen-split-overlay" aria-hidden="true">
        <motion.div
          className="screen-split-top"
          initial={{ y: '0%', rotate: 0, opacity: 1 }}
          animate={{ y: '-110%', rotate: -8, opacity: 0 }}
          transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
        />
        <motion.div
          className="screen-split-bottom"
          initial={{ y: '0%', rotate: 0, opacity: 1 }}
          animate={{ y: '110%', rotate: 8, opacity: 0 }}
          transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
        />
      </div>
      <canvas className="sparkle-canvas" ref={canvasRef} aria-hidden="true" />
    </>
  );
};

export default ScreenSplit;

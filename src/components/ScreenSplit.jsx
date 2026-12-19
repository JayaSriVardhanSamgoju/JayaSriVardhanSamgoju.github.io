import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const ScreenSplit = ({ onComplete }) => {
  const overlayRef = useRef(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });
      tl.to(overlayRef.current, { opacity: 0, duration: 0.2, ease: 'power1.out' });
      return () => tl.kill();
    }

    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;
    let animFrame = null;
    let active = true;

    const getTokenColor = (name, fallback) => {
      try {
        const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
        return val || fallback;
      } catch {
        return fallback;
      }
    };

    const coral = getTokenColor('--accent', '#FF7F50');
    const cream = '#F3EADB';
    const sage = getTokenColor('--sage', '#7E9A84');
    const palette = [coral, cream, sage];

    let particles = [];
    const initCanvas = () => {
      if (!canvas || !ctx) return;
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
      const particleCount = 50;
      particles = Array.from({ length: particleCount }, (_, i) => {
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.45;
        const speed = 2.4 + Math.random() * 4.2;
        return {
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.2 + Math.random() * 2.2,
          color: palette[i % palette.length],
          life: 1,
        };
      });
    };

    initCanvas();

    const animateParticles = () => {
      if (!active || !ctx || !canvas) return;
      if (document.hidden) {
        animFrame = requestAnimationFrame(animateParticles);
        return;
      }
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let allDead = true;

      for (const p of particles) {
        if (p.life <= 0) continue;
        allDead = false;
        p.x += p.vx;
        p.y += p.vy;
        // Radial deceleration
        p.vx *= 0.965;
        p.vy *= 0.965;
        p.life -= 0.018;

        ctx.globalAlpha = Math.max(0, p.life * 0.9);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        ctx.globalAlpha = Math.max(0, p.life * 0.16);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3.2, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!allDead && active) {
        animFrame = requestAnimationFrame(animateParticles);
      }
    };

    const tl = gsap.timeline({
      onComplete: () => {
        active = false;
        if (animFrame) cancelAnimationFrame(animFrame);
        if (onComplete) onComplete();
      },
    });

    tl.to([topRef.current, bottomRef.current], { duration: 0.08, opacity: 1 });
    tl.to(
      topRef.current,
      {
        y: '-65%',
        rotation: -10,
        opacity: 0,
        duration: 1.15,
        ease: 'power3.inOut',
      },
      0.08
    );
    tl.to(
      bottomRef.current,
      {
        y: '65%',
        rotation: 10,
        opacity: 0,
        duration: 1.15,
        ease: 'power3.inOut',
      },
      0.08
    );
    tl.call(animateParticles, [], 0.08);

    const safety = window.setTimeout(() => {
      if (active) {
        active = false;
        tl.kill();
        if (animFrame) cancelAnimationFrame(animFrame);
        if (onComplete) onComplete();
      }
    }, 2000);

    return () => {
      active = false;
      tl.kill();
      window.clearTimeout(safety);
      if (animFrame) cancelAnimationFrame(animFrame);
    };
  }, [onComplete]);

  return (
    <>
      <div className="screen-split-overlay" ref={overlayRef} aria-hidden="true">
        <div className="screen-split-top" ref={topRef} />
        <div className="screen-split-bottom" ref={bottomRef} />
      </div>
      <canvas className="sparkle-canvas" ref={canvasRef} aria-hidden="true" />
    </>
  );
};

export default ScreenSplit;

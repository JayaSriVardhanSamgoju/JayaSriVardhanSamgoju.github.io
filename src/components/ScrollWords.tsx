import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useMotion } from '../hooks/useMotion';

const ScrollWord: React.FC<{
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.34, 1]);
  return (
    <motion.span className="scroll-word" style={{ opacity }}>
      {word}{' '}
    </motion.span>
  );
};

const ScrollWords: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { reduced } = useMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 86%', 'end 54%'],
  });

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  const words = text.split(/\s+/).filter(Boolean);
  return (
    <p ref={ref} className={`scroll-words ${className}`}>
      {words.map((word, i) => {
        const start = i / Math.max(words.length, 1);
        const end = Math.min(1, start + 1 / Math.max(words.length, 1) + 0.08);
        return <ScrollWord key={`${i}-${word}`} word={word} progress={scrollYProgress} range={[start, end]} />;
      })}
    </p>
  );
};

export default ScrollWords;

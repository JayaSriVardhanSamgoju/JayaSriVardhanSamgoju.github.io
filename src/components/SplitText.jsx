import React, { useMemo, useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const OUT_EXPO = [0.16, 1, 0.3, 1];

/**
 * Custom mask-reveal text primitive.
 * Keeps original text in an .sr-only span; split tokens are aria-hidden.
 * Supports splitting by words or explicit lines (via \n or array).
 */
const SplitText = ({
  text,
  lines,
  as = 'span',
  className = '',
  mode = 'words',
  delay = 0,
  stagger = 0.04,
  duration = 0.72,
  immediate = false,
  italicWord = null,
}) => {
  const prefersReduced = useReducedMotion();
  const [fontReadyTick, setFontReadyTick] = useState(0);

  useEffect(() => {
    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontReadyTick((n) => n + 1);
      });
    }
    let timer;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (active) setFontReadyTick((n) => n + 1);
      }, 180);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      active = false;
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const plainText = useMemo(() => {
    if (Array.isArray(lines)) return lines.join(' ');
    return text || '';
  }, [text, lines]);

  const tokens = useMemo(() => {
    if (Array.isArray(lines)) return lines;
    if (mode === 'lines') return String(text || '').split('\n');
    return String(text || '').split(/\s+/).filter(Boolean);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, lines, mode, fontReadyTick]);

  const Tag = as;

  const animProps = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 'some', margin: '0px 0px -8% 0px' },
      };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: prefersReduced ? 0 : mode === 'lines' ? 0.08 : stagger,
      },
    },
  };

  const tokenVariants = prefersReduced
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.25 } },
      }
    : {
        hidden: { y: '108%', opacity: 0.001 },
        visible: {
          y: '0%',
          opacity: 1,
          transition: { duration, ease: OUT_EXPO },
        },
      };

  return (
    <Tag className={className}>
      <span className="sr-only">{plainText}</span>
      <motion.span
        aria-hidden="true"
        className={`split-text split-text--${mode}`}
        variants={containerVariants}
        {...animProps}
      >
        {tokens.map((tok, i) => {
          const isItalic =
            italicWord &&
            tok.toLowerCase().replace(/[^a-z0-9]/g, '') ===
              italicWord.toLowerCase().replace(/[^a-z0-9]/g, '');

          return (
            <span
              key={`${i}-${tok}`}
              className={`split-mask ${mode === 'lines' ? 'split-mask--line' : 'split-mask--word'}`}
            >
              <motion.span
                className={`split-inner ${isItalic ? 'split-inner--italic' : ''}`}
                variants={tokenVariants}
              >
                {tok}
                {mode === 'words' && i < tokens.length - 1 ? '\u00A0' : ''}
              </motion.span>
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
};

export default SplitText;

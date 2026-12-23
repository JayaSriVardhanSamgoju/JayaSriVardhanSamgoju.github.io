import React from 'react';
import { motion } from 'motion/react';
import {
  Terminal,
  FileCode2,
  Atom,
  Server,
  Zap,
  Database,
  Box,
  GitBranch,
  Layers,
} from 'lucide-react';
import { useMotion } from '../hooks/useMotion';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface StackEntry {
  name: string;
  Icon: React.FC<{ size?: number; strokeWidth?: number; className?: string; 'aria-hidden'?: boolean }>;
}

/**
 * Single-row horizontal instrument bar matching Reference 2:
 * Strictly verified project technologies only (zero AWS or unverified entries).
 */
const VERIFIED_STACK_ITEMS: StackEntry[] = [
  { name: 'Python', Icon: Terminal },
  { name: 'TypeScript', Icon: FileCode2 },
  { name: 'React', Icon: Atom },
  { name: 'Node.js', Icon: Server },
  { name: 'FastAPI', Icon: Zap },
  { name: 'PostgreSQL', Icon: Database },
  { name: 'Docker', Icon: Box },
  { name: 'LangGraph', Icon: GitBranch },
  { name: 'FAISS', Icon: Layers },
];

const StackTicker: React.FC = () => {
  const { reduced } = useMotion();

  return (
    <section className="stack-bar" aria-label="Verified project technologies">
      <motion.span
        className="stack-bar-rule stack-bar-rule--top"
        initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: reduced ? 0 : 0.44, ease: EASE }}
        aria-hidden="true"
      />
      <div className="stack-bar-inner">
        <div className="stack-bar-label">
          <span className="stack-bar-index">00</span>
          <span>Stack index</span>
        </div>

        <ul className="stack-bar-list" data-lenis-prevent>
          {VERIFIED_STACK_ITEMS.map(({ name, Icon }) => (
            <li key={name} className="stack-bar-item">
              <Icon size={16} strokeWidth={1.5} className="stack-bar-icon" aria-hidden={true} />
              <span>{name}</span>
            </li>
          ))}
        </ul>

        <div className="stack-bar-status" aria-label="Portfolio status online">
          <span className="stack-bar-dot" aria-hidden="true" />
          <span>Online</span>
        </div>
      </div>
      <motion.span
        className="stack-bar-rule stack-bar-rule--bottom"
        initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: reduced ? 0 : 0.44, delay: reduced ? 0 : 0.05, ease: EASE }}
        aria-hidden="true"
      />
    </section>
  );
};

export default StackTicker;

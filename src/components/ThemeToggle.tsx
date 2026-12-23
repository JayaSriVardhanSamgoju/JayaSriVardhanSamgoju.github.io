import React from 'react';
import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useMotion } from '../hooks/useMotion';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
  tooltip?: boolean;
  layoutPosition?: boolean;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = '',
  showLabel = false,
  tooltip = true,
  layoutPosition = false,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { reduced } = useMotion();
  const isLight = theme === 'light';
  const label = isLight ? 'Switch to dark theme' : 'Switch to light theme';

  return (
    <motion.button
      layout={layoutPosition ? 'position' : undefined}
      transition={reduced ? { duration: 0 } : { duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
      type="button"
      onClick={(e) => toggleTheme(e)}
      className={`theme-toggle-btn ${className}`}
      aria-pressed={isLight}
      aria-label={`${label} (shortcut: T)`}
      title={label}
    >
      {isLight ? (
        <Moon size={18} strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Sun size={18} strokeWidth={1.5} aria-hidden="true" />
      )}
      {showLabel && <span className="theme-toggle-label">{isLight ? 'Obsidian' : 'Ivory'}</span>}
      {tooltip && !showLabel && (
        <span className="nav-dock-tooltip" aria-hidden="true">
          <span className="nav-dock-tooltip-idx">T</span>
          <span>{isLight ? 'Dark' : 'Light'}</span>
        </span>
      )}
      <span className="sr-only">{label}</span>
    </motion.button>
  );
};

export default ThemeToggle;

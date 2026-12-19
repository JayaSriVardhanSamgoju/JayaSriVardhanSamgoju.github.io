import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
  tooltip?: boolean;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = '',
  showLabel = false,
  tooltip = true,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';
  const label = isLight ? 'Switch to dark theme' : 'Switch to light theme';

  return (
    <button
      type="button"
      onClick={(e) => toggleTheme(e)}
      className={`theme-toggle-btn ${className}`}
      aria-pressed={isLight}
      aria-label={`${label} (shortcut: T)`}
      title={label}
    >
      {isLight ? (
        <Moon size={18} strokeWidth={1.7} aria-hidden="true" />
      ) : (
        <Sun size={18} strokeWidth={1.7} aria-hidden="true" />
      )}
      {showLabel && <span className="theme-toggle-label">{isLight ? 'Obsidian' : 'Cloud'}</span>}
      {tooltip && !showLabel && (
        <span className="nav-tooltip" aria-hidden="true">
          {isLight ? 'Dark (T)' : 'Light (T)'}
        </span>
      )}
      <span className="sr-only">{label}</span>
    </button>
  );
};

export default ThemeToggle;

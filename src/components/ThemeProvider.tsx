import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: (event?: React.MouseEvent<HTMLElement> | KeyboardEvent) => void;
  setTheme: (next: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  toggleTheme: () => {},
  setTheme: () => {},
});

const STORAGE_KEY = 'oc-theme';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark') return attr;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  if (window.matchMedia?.('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
}

function updateThemeMeta(theme: Theme) {
  const color = theme === 'light' ? '#F4F2EC' : '#0A0B0E';
  const meta =
    document.querySelector('meta[name="theme-color"]:not([media])') ||
    document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', color);
}

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    if (!document.documentElement.getAttribute('data-palette')) {
      document.documentElement.setAttribute('data-palette', 'A');
    }
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeMeta(theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const applyTheme = useCallback(
    (next: Theme, originEvent?: React.MouseEvent<HTMLElement> | KeyboardEvent) => {
      const reduced =
        document.documentElement.getAttribute('data-motion') === 'reduced' ||
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (reduced) {
        document.documentElement.setAttribute('data-theme', next);
        setThemeState(next);
        return;
      }

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };
      if (typeof doc.startViewTransition !== 'function') {
        document.documentElement.classList.add('theme-transitioning');
        document.documentElement.setAttribute('data-theme', next);
        setThemeState(next);
        window.setTimeout(() => {
          document.documentElement.classList.remove('theme-transitioning');
        }, 280);
        return;
      }

      let x = window.innerWidth - 48;
      let y = 48;
      if (originEvent && 'currentTarget' in originEvent && originEvent.currentTarget instanceof HTMLElement) {
        const rect = originEvent.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else if (originEvent && 'clientX' in originEvent && typeof originEvent.clientX === 'number') {
        x = originEvent.clientX;
        y = originEvent.clientY;
      }

      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(() => {
        document.documentElement.setAttribute('data-theme', next);
        setThemeState(next);
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 480,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {});
    },
    []
  );

  const toggleTheme = useCallback(
    (event?: React.MouseEvent<HTMLElement> | KeyboardEvent) => {
      applyTheme(theme === 'dark' ? 'light' : 'dark', event);
    },
    [theme, applyTheme]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key !== 't' && e.key !== 'T') return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      e.preventDefault();
      toggleTheme(e);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleTheme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme: (n) => applyTheme(n) }}>
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot,
  Menu,
  X,
  Search,
  SlidersHorizontal,
  Home,
  User,
  FolderGit2,
  GraduationCap,
  Cpu,
  Award,
  Mail,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useMotion } from '../hooks/useMotion';

const navItems = [
  { id: 'hero', label: 'Home', index: '00', Icon: Home },
  { id: 'about', label: 'About', index: '01', Icon: User },
  { id: 'projects', label: 'Projects', index: '02', Icon: FolderGit2 },
  { id: 'education', label: 'Education', index: '03', Icon: GraduationCap },
  { id: 'skills', label: 'Skills', index: '04', Icon: Cpu },
  { id: 'certifications', label: 'Certifications', index: '05', Icon: Award },
  { id: 'contact', label: 'Contact', index: '06', Icon: Mail },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DOCK_SCROLL_THRESHOLD = 220;
const NAV_LONG_EDGE = 546;
const NAV_SHORT_EDGE = 58;

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenPalette: () => void;
  onToggleChat: () => void;
  chatOpen: boolean;
}

/**
 * Glass Floating Morphing Navbar:
 * - Desktop >= 1024px at Hero: centered horizontal symbols-only frosted glass capsule at top.
 * - Desktop >= 1024px scrolled past Hero: glides cleanly (zero-scale box + layout="position" slots)
 *   to a left-side vertical floating symbol stack with right-hand glass tooltips.
 * - Mobile / Tablet < 1024px: top-center frosted glass bar with slide-down glass drawer.
 */
const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenPalette,
  onToggleChat,
  chatOpen,
}) => {
  const { reduced, manualReduced, toggleReduced } = useMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [viewport, setViewport] = useState<{ w: number; h: number }>(() =>
    typeof window !== 'undefined'
      ? { w: window.innerWidth, h: window.innerHeight }
      : { w: 1440, h: 900 }
  );
  const [scrolledPastHero, setScrolledPastHero] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.scrollY > DOCK_SCROLL_THRESHOLD : false
  );

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const passed = window.scrollY > DOCK_SCROLL_THRESHOLD;
      setScrolledPastHero((prev) => (prev === passed ? prev : passed));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  const isDesktop = viewport.w >= 1024;
  const isDocked = isDesktop && (scrolledPastHero || activeSection !== 'hero');
  const morphTransition = reduced ? { duration: 0 } : { duration: 0.46, ease: EASE };

  const desktopTarget = isDocked
    ? {
        top: Math.max(16, Math.round((viewport.h - NAV_LONG_EDGE) / 2)),
        left: 16,
        width: NAV_SHORT_EDGE,
        height: NAV_LONG_EDGE,
        borderRadius: 20,
      }
    : {
        top: 16,
        left: Math.max(16, Math.round((viewport.w - NAV_LONG_EDGE) / 2)),
        width: NAV_LONG_EDGE,
        height: NAV_SHORT_EDGE,
        borderRadius: 18,
      };

  return (
    <header className="site-header-anchor">
      <motion.div
        initial={false}
        animate={isDesktop ? desktopTarget : undefined}
        transition={morphTransition}
        className={`glass-nav-shell ${isDocked ? 'glass-nav-shell--docked' : 'glass-nav-shell--top'}`}
      >
        {/* Brand Symbol */}
        <button
          type="button"
          className="brand-lockup"
          onClick={() => handleNavClick('hero')}
          aria-label="Samgoju — Home"
        >
          <span className="brand-code-mark" aria-hidden="true">
            &lt;/&gt;
          </span>
          {!isDesktop && <span className="brand-wordmark">Samgoju</span>}
          {isDesktop && (
            <span className="nav-dock-tooltip" aria-hidden="true">
              <span>Samgoju</span>
            </span>
          )}
        </button>

        <span className="glass-nav-divider" aria-hidden="true" />

        {/* Desktop Section Symbols (Top-Center Pill -> Left Vertical Stack) */}
        <nav
          className={`header-nav ${isDocked ? 'header-nav--vertical' : ''}`}
          aria-label="Primary navigation"
        >
          {navItems.map(({ id, label, index, Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                className={`header-nav-link ${isActive ? 'is-active' : ''} ${
                  isDocked ? 'is-docked' : 'is-top-pill'
                }`}
                onClick={() => handleNavClick(id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={`${label} (section ${index})`}
              >
                {isActive && (
                  <motion.span
                    layoutId="header-active-pill"
                    className="header-nav-pill"
                    transition={reduced ? { duration: 0 } : { duration: 0.28, ease: EASE }}
                    aria-hidden="true"
                  />
                )}
                <Icon size={17} strokeWidth={1.5} className="header-nav-icon" aria-hidden="true" />
                <span className="nav-dock-tooltip" aria-hidden="true">
                  <span className="nav-dock-tooltip-idx">{index}</span>
                  <span>{label}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <span className="glass-nav-divider" aria-hidden="true" />

        {/* Utility Symbols */}
        <div className={`header-controls ${isDocked ? 'header-controls--vertical' : ''}`}>
          <button
            type="button"
            className="header-icon-btn header-cmdk-btn"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K or Cmd+K)"
          >
            <Search size={17} strokeWidth={1.5} aria-hidden="true" />
            {isDesktop && (
              <span className="nav-dock-tooltip" aria-hidden="true">
                <span className="nav-dock-tooltip-idx">⌘K</span>
                <span>Command</span>
              </span>
            )}
          </button>

          <ThemeToggle
            className="header-icon-btn header-theme-btn"
            tooltip={isDesktop}
            layoutPosition={false}
          />

          <button
            type="button"
            className={`header-ask-btn ${chatOpen ? 'is-open' : ''} ${
              isDesktop ? 'is-compact-icon' : ''
            } ${isDocked ? 'is-docked' : ''}`}
            onClick={onToggleChat}
            aria-expanded={chatOpen}
            aria-controls="ask-sri-dialog"
            aria-label={chatOpen ? 'Close Ask Sri assistant' : 'Open Ask Sri assistant'}
          >
            <Bot size={17} strokeWidth={1.5} aria-hidden="true" className="header-ask-icon" />
            <span className="header-ask-dot" aria-hidden="true" />
            {isDesktop && (
              <span className="nav-dock-tooltip" aria-hidden="true">
                <span>Ask Sri</span>
              </span>
            )}
          </button>

          <button
            type="button"
            className="header-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? (
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Floating Glass Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              className="mobile-drawer"
              aria-label="Mobile navigation"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduced ? 0.12 : 0.22, ease: EASE }}
            >
              <div className="mobile-drawer-links">
                {navItems.map(({ id, label, Icon }) => {
                  const isActive = activeSection === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      className={`mobile-drawer-link ${isActive ? 'is-active' : ''}`}
                      onClick={() => handleNavClick(id)}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <span className="mobile-drawer-link-lead">
                        <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
                        <span>{label}</span>
                      </span>
                      {isActive && <span className="mobile-drawer-dot" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <div className="mobile-drawer-actions">
                <button
                  type="button"
                  className="mobile-drawer-util"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenPalette();
                  }}
                >
                  <Search size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Command palette</span>
                </button>
                <button
                  type="button"
                  className="mobile-drawer-util"
                  onClick={toggleReduced}
                  aria-pressed={manualReduced}
                >
                  <SlidersHorizontal size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{manualReduced ? 'Enable full motion' : 'Reduce motion'}</span>
                </button>
                <button
                  type="button"
                  className="mobile-drawer-ask"
                  onClick={() => {
                    setMenuOpen(false);
                    onToggleChat();
                  }}
                >
                  <Bot size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Ask Sri</span>
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
};

export default Navbar;

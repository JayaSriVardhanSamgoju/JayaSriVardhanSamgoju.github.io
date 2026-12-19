import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Home,
  User,
  Briefcase,
  GraduationCap,
  Code2,
  Award,
  Mail,
  Search,
  Sparkles,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useMotion } from '../hooks/useMotion';

const navItems = [
  { id: 'hero', icon: Home, label: 'Home' },
  { id: 'about', icon: User, label: 'About' },
  { id: 'projects', icon: Briefcase, label: 'Projects' },
  { id: 'education', icon: GraduationCap, label: 'Education' },
  { id: 'skills', icon: Code2, label: 'Skills' },
  { id: 'certifications', icon: Award, label: 'Certifications' },
  { id: 'contact', icon: Mail, label: 'Contact' },
];

const OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenPalette: () => void;
}

/**
 * Three-layout responsive dock (v4 Replacement B):
 * - >=1440px: centered top dock over hero, glides to left rail after hero exits
 * - 768–1439px: compact top dock that auto-hides on scroll down, returns on scroll up
 * - <768px: bottom dock with >=44px touch targets
 */
const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate, onOpenPalette }) => {
  const { reduced, manualReduced, toggleReduced } = useMotion();
  const [viewport, setViewport] = useState<'mobile' | 'tablet' | 'wide'>('wide');
  const [hidden, setHidden] = useState(false);
  const isHero = activeSection === 'hero';

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w >= 1440) setViewport('wide');
      else if (w >= 768) setViewport('tablet');
      else setViewport('mobile');
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  // Auto-hide top dock on scroll down on tablet/laptop (768–1439px)
  useEffect(() => {
    if (viewport !== 'tablet') return;
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) {
        setHidden(false);
      } else if (y > lastY + 10) {
        setHidden(true);
      } else if (y < lastY - 8) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [viewport]);

  const modeClass =
    viewport === 'wide'
      ? isHero
        ? 'nav-dock--wide-top'
        : 'nav-dock--wide-rail'
      : viewport === 'tablet'
        ? `nav-dock--tablet-top ${hidden ? 'is-hidden' : ''}`
        : 'nav-dock--mobile-bottom';

  return (
    <motion.nav
      className={`nav-dock ${modeClass}`}
      layout={!reduced && viewport === 'wide'}
      transition={{ layout: { duration: 0.5, ease: OUT_EXPO } }}
      aria-label="Primary navigation"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`nav-icon-btn ${isActive ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
          >
            {isActive && (
              <motion.span
                layoutId="nav-active-indicator"
                className="nav-active-indicator"
                transition={{ type: 'spring', stiffness: 320, damping: 30, mass: 0.6 }}
                aria-hidden="true"
              />
            )}
            <Icon size={18} strokeWidth={isActive ? 2.2 : 1.6} aria-hidden="true" className="nav-icon-svg" />
            <span className="nav-tooltip" aria-hidden="true">
              {item.label}
            </span>
          </button>
        );
      })}

      <span className="nav-divider" aria-hidden="true" />

      <button
        type="button"
        className="nav-icon-btn nav-cmdk-btn"
        onClick={onOpenPalette}
        aria-label="Open command palette (Ctrl+K or Cmd+K)"
      >
        <Search size={17} strokeWidth={1.7} aria-hidden="true" className="nav-icon-svg" />
        <span className="nav-tooltip" aria-hidden="true">
          Command (⌘K)
        </span>
      </button>

      <button
        type="button"
        className={`nav-icon-btn ${manualReduced ? 'is-muted' : ''}`}
        onClick={toggleReduced}
        aria-pressed={manualReduced}
        aria-label={manualReduced ? 'Enable full motion' : 'Reduce motion'}
      >
        <Sparkles size={17} strokeWidth={1.7} aria-hidden="true" className="nav-icon-svg" />
        <span className="nav-tooltip" aria-hidden="true">
          {manualReduced ? 'Full motion' : 'Reduce motion'}
        </span>
      </button>

      <ThemeToggle className="nav-icon-btn nav-theme-btn" tooltip={true} />
    </motion.nav>
  );
};

export default Navbar;

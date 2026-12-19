import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Home, User, Briefcase, GraduationCap, Code2, Award, Mail } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'about', icon: User, label: 'About' },
  { id: 'projects', icon: Briefcase, label: 'Projects' },
  { id: 'education', icon: GraduationCap, label: 'Education' },
  { id: 'skills', icon: Code2, label: 'Skills' },
  { id: 'certifications', icon: Award, label: 'Certifications' },
  { id: 'contact', icon: Mail, label: 'Contact' },
];

const OUT_EXPO = [0.16, 1, 0.3, 1];

const Navbar = ({ visible, position, activeSection, onNavigate, isHero }) => {
  const prefersReduced = useReducedMotion();

  if (!visible) return null;

  return (
    <motion.nav
      className={`nav-dock nav-dock--${position} ${isHero ? 'nav-dock--hero' : ''}`}
      layout={!prefersReduced}
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        layout: { duration: 0.55, ease: OUT_EXPO },
        opacity: { duration: 0.35 },
        scale: { duration: 0.35, ease: OUT_EXPO },
      }}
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
            <span className="nav-tooltip" aria-hidden="true">{item.label}</span>
          </button>
        );
      })}

      <span className="nav-divider" aria-hidden="true" />
      <ThemeToggle className="nav-icon-btn nav-theme-btn" tooltip={true} />
    </motion.nav>
  );
};

export default Navbar;

import React from 'react';
import { motion } from 'framer-motion';
import { Home, User, Briefcase, GraduationCap, Code2, Award, Mail } from 'lucide-react';

const navItems = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'about', icon: User, label: 'About' },
  { id: 'projects', icon: Briefcase, label: 'Projects' },
  { id: 'education', icon: GraduationCap, label: 'Education' },
  { id: 'skills', icon: Code2, label: 'Skills' },
  { id: 'certifications', icon: Award, label: 'Certifications' },
  { id: 'contact', icon: Mail, label: 'Contact' },
];

const Navbar = ({ visible, activeSection, onNavigate }) => {
  if (!visible) return null;

  return (
    <nav className="vertical-navbar" aria-label="Primary navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;

        return (
          <motion.button
            key={item.id}
            type="button"
            className={`nav-icon-btn ${isActive ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon size={18} strokeWidth={isActive ? 2.4 : 1.6} aria-hidden="true" />
            <span className="nav-tooltip">{item.label}</span>
          </motion.button>
        );
      })}
    </nav>
  );
};

export default Navbar;

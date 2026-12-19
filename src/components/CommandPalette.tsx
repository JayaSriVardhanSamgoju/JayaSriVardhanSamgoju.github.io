import React, { useEffect, useState } from 'react';
import { Command } from 'cmdk';
import {
  User,
  Briefcase,
  GraduationCap,
  Code2,
  Award,
  Mail,
  FileText,
  Copy,
  Sun,
  Moon,
  Sparkles,
  MessageSquare,
  RotateCcw,
  ArrowUpRight,
  Search,
} from 'lucide-react';
import { personalInfo, projectsData, type Project } from '../data/portfolioData';
import { useTheme } from './ThemeProvider';
import { useMotion } from '../hooks/useMotion';
import { GithubIcon, LinkedinIcon } from './Icons';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (sectionId: string) => void;
  onOpenProject: (project: Project) => void;
  onOpenChat: () => void;
  onReplayIntro: () => void;
  onCopyEmail: () => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  onNavigate,
  onOpenProject,
  onOpenChat,
  onReplayIntro,
  onCopyEmail,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { manualReduced, toggleReduced } = useMotion();
  const [search, setSearch] = useState('');

  const handleOpenChange = (next: boolean) => {
    if (!next) setSearch('');
    onOpenChange(next);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) setSearch('');
        onOpenChange(!open);
      }
      if (e.key === 'Escape' && open) {
        e.preventDefault();
        setSearch('');
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  const run = (fn: () => void) => {
    handleOpenChange(false);
    fn();
  };

  return (
    <div
      className="cmdk-backdrop"
      onClick={() => onOpenChange(false)}
      role="presentation"
    >
      <div
        className="cmdk-shell"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        data-lenis-prevent
      >
        <Command label="Command palette" loop>
          <div className="cmdk-input-wrap">
            <Search size={16} aria-hidden="true" className="cmdk-search-icon" />
            <Command.Input
              autoFocus
              value={search}
              onValueChange={setSearch}
              placeholder="Jump to a section, project, or action..."
              className="cmdk-input"
            />
            <button
              type="button"
              className="cmdk-esc"
              onClick={() => onOpenChange(false)}
              aria-label="Close command palette"
            >
              ESC
            </button>
          </div>

          <Command.List className="cmdk-list" data-lenis-prevent>
            <Command.Empty className="cmdk-empty">No matching commands.</Command.Empty>

            <Command.Group heading="Navigate" className="cmdk-group">
              <Command.Item onSelect={() => run(() => onNavigate('about'))} className="cmdk-item">
                <User size={15} aria-hidden="true" /> <span>About</span>
              </Command.Item>
              <Command.Item onSelect={() => run(() => onNavigate('projects'))} className="cmdk-item">
                <Briefcase size={15} aria-hidden="true" /> <span>Projects</span>
              </Command.Item>
              <Command.Item onSelect={() => run(() => onNavigate('education'))} className="cmdk-item">
                <GraduationCap size={15} aria-hidden="true" /> <span>Education</span>
              </Command.Item>
              <Command.Item onSelect={() => run(() => onNavigate('skills'))} className="cmdk-item">
                <Code2 size={15} aria-hidden="true" /> <span>Skills &amp; Stack Map</span>
              </Command.Item>
              <Command.Item
                onSelect={() => run(() => onNavigate('certifications'))}
                className="cmdk-item"
              >
                <Award size={15} aria-hidden="true" /> <span>Certifications</span>
              </Command.Item>
              <Command.Item onSelect={() => run(() => onNavigate('contact'))} className="cmdk-item">
                <Mail size={15} aria-hidden="true" /> <span>Contact</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Projects" className="cmdk-group">
              {projectsData.map((proj) => (
                <Command.Item
                  key={proj.id}
                  value={`${proj.shortName} ${proj.category} ${proj.tags.join(' ')}`}
                  onSelect={() => run(() => onOpenProject(proj))}
                  className="cmdk-item"
                >
                  <Briefcase size={15} aria-hidden="true" />
                  <span>{proj.shortName}</span>
                  <span className="cmdk-item-hint">{proj.category}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Actions" className="cmdk-group">
              <Command.Item
                onSelect={() =>
                  run(() => window.open(personalInfo.resumePath, '_blank', 'noopener,noreferrer'))
                }
                className="cmdk-item"
              >
                <FileText size={15} aria-hidden="true" /> <span>Open Resume (PDF)</span>
              </Command.Item>
              <Command.Item onSelect={() => run(onCopyEmail)} className="cmdk-item">
                <Copy size={15} aria-hidden="true" /> <span>Copy email ({personalInfo.email})</span>
              </Command.Item>
              <Command.Item onSelect={() => run(() => toggleTheme())} className="cmdk-item">
                {theme === 'light' ? (
                  <Moon size={15} aria-hidden="true" />
                ) : (
                  <Sun size={15} aria-hidden="true" />
                )}
                <span>Switch to {theme === 'light' ? 'dark' : 'light'} theme</span>
                <kbd className="cmdk-kbd">T</kbd>
              </Command.Item>
              <Command.Item onSelect={() => run(toggleReduced)} className="cmdk-item">
                <Sparkles size={15} aria-hidden="true" />
                <span>{manualReduced ? 'Enable full motion' : 'Reduce motion'}</span>
              </Command.Item>
              <Command.Item onSelect={() => run(onOpenChat)} className="cmdk-item">
                <MessageSquare size={15} aria-hidden="true" /> <span>Open Ask Sri Assistant</span>
              </Command.Item>
              <Command.Item onSelect={() => run(onReplayIntro)} className="cmdk-item">
                <RotateCcw size={15} aria-hidden="true" /> <span>Replay intro sequence</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Links" className="cmdk-group">
              <Command.Item
                onSelect={() =>
                  run(() => window.open(personalInfo.github, '_blank', 'noopener,noreferrer'))
                }
                className="cmdk-item"
              >
                <GithubIcon size={15} /> <span>GitHub Profile</span>
                <ArrowUpRight size={13} className="cmdk-item-hint" aria-hidden="true" />
              </Command.Item>
              <Command.Item
                onSelect={() =>
                  run(() => window.open(personalInfo.linkedin, '_blank', 'noopener,noreferrer'))
                }
                className="cmdk-item"
              >
                <LinkedinIcon size={15} /> <span>LinkedIn Profile</span>
                <ArrowUpRight size={13} className="cmdk-item-hint" aria-hidden="true" />
              </Command.Item>
            </Command.Group>
          </Command.List>

          <div className="cmdk-footer" aria-live="polite">
            <span>Use ↑↓ arrows to select · Enter to run · Esc to close</span>
          </div>
        </Command>
      </div>
    </div>
  );
};

export default CommandPalette;

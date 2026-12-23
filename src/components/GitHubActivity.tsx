import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, GitCommitHorizontal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useMotion } from '../hooks/useMotion';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  pushed_at: string;
  fork: boolean;
}

const CACHE_KEY = 'oc-gh-repos-v1';
const CACHE_TTL_MS = 30 * 60 * 1000;

function formatRelativeDate(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days <= 0) return 'pushed today';
  if (days === 1) return 'pushed 1 day ago';
  if (days < 30) return `pushed ${days} days ago`;
  const months = Math.floor(days / 30);
  if (months === 1) return 'pushed 1 month ago';
  if (months < 12) return `pushed ${months} months ago`;
  const years = Math.floor(months / 12);
  return years === 1 ? 'pushed 1 year ago' : `pushed ${years} years ago`;
}

interface GitHubActivityProps {
  onRepoCount?: (count: number) => void;
}

const GitHubActivity: React.FC<GitHubActivityProps> = ({ onRepoCount }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { reduced } = useMotion();
  const [repos, setRepos] = useState<GitHubRepo[] | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'hidden'>('idle');

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const load = async () => {
      try {
        const cached = sessionStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached) as {
            ts: number;
            repos: GitHubRepo[];
            publicCount?: number;
          };
          if (Date.now() - parsed.ts < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
            setRepos(parsed.repos);
            setStatus('ready');
            if (typeof parsed.publicCount === 'number' && onRepoCount) {
              onRepoCount(parsed.publicCount);
            }
            return;
          }
        }
      } catch {
        // ignore cache errors
      }

      setStatus('loading');
      try {
        const [reposRes, userRes] = await Promise.all([
          fetch(
            `https://api.github.com/users/${personalInfo.githubUsername}/repos?sort=pushed&per_page=8&type=owner`
          ),
          fetch(`https://api.github.com/users/${personalInfo.githubUsername}`),
        ]);

        if (!reposRes.ok) {
          setStatus('hidden');
          return;
        }
        const rawRepos = (await reposRes.json()) as GitHubRepo[];
        const topFive = rawRepos.filter((r) => !r.fork).slice(0, 5);

        let publicCount: number | undefined;
        if (userRes.ok) {
          const userData = (await userRes.json()) as { public_repos?: number };
          if (typeof userData.public_repos === 'number') {
            publicCount = userData.public_repos;
            onRepoCount?.(publicCount);
          }
        }

        if (topFive.length === 0) {
          setStatus('hidden');
          return;
        }

        setRepos(topFive);
        setStatus('ready');
        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ ts: Date.now(), repos: topFive, publicCount })
          );
        } catch {
          // ignore storage quota errors
        }
      } catch {
        setStatus('hidden');
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          void load();
        }
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onRepoCount]);

  if (status === 'hidden') return null;

  return (
    <div ref={wrapRef} className="gh-panel" aria-live="polite">
      <div className="gh-panel-head">
        <span className="gh-panel-title">
          <GitCommitHorizontal size={15} aria-hidden="true" />
          <span>Recent GitHub activity</span>
        </span>
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="gh-panel-all animated-link"
        >
          <span>@{personalInfo.githubUsername}</span>
          <ArrowUpRight size={13} aria-hidden="true" className="animated-link-arrow" />
        </a>
      </div>

      {status === 'loading' || status === 'idle' ? (
        <div className="gh-skeleton-list" aria-label="Loading recent repositories">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="gh-skeleton-row" />
          ))}
        </div>
      ) : (
        <ul className="gh-repo-list">
          {repos?.map((repo, index) => (
            <motion.li
              key={repo.id}
              className="gh-repo-row"
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.3, delay: reduced ? 0 : index * 0.04, ease: EASE }}
            >
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="gh-repo-link"
              >
                <div className="gh-repo-top">
                  <span className="gh-repo-name">{repo.name}</span>
                  <ArrowUpRight size={14} className="gh-repo-arrow" aria-hidden="true" />
                </div>
                {repo.description && <p className="gh-repo-desc">{repo.description}</p>}
                <div className="gh-repo-meta">
                  {repo.language && <span className="gh-repo-lang">{repo.language}</span>}
                  <span>{formatRelativeDate(repo.pushed_at)}</span>
                </div>
              </a>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default GitHubActivity;

import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  personalInfo,
  projectsData,
  educationData,
  certificationsData,
} from '../data/portfolioData';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '../../public');

describe('portfolioData integrity', () => {
  it('has unique project IDs and valid GitHub links', () => {
    const ids = projectsData.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of projectsData) {
      expect(p.github).toMatch(/^https:\/\/github\.com\//);
    }
  });

  it('references existing public asset files for projects, portrait, and resume', () => {
    for (const p of projectsData) {
      const rel = p.image.replace(/^\//, '');
      expect(fs.existsSync(path.join(publicDir, rel)), `Missing ${rel}`).toBe(true);
    }
    const heroRel = personalInfo.heroImage.replace(/^\//, '');
    expect(fs.existsSync(path.join(publicDir, heroRel)), `Missing ${heroRel}`).toBe(true);
    const resumeRel = personalInfo.resumePath.replace(/^\//, '');
    expect(fs.existsSync(path.join(publicDir, resumeRel)), `Missing ${resumeRel}`).toBe(true);
  });

  it('contains verified education and certification entries', () => {
    expect(educationData.length).toBeGreaterThanOrEqual(3);
    expect(certificationsData.length).toBeGreaterThanOrEqual(1);
    expect(educationData[0].cgpa).toBe(9.1);
  });
});

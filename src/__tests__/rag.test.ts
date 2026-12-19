import { describe, it, expect } from 'vitest';
import { chunkMarkdown, rankChunksBM25, tokenize } from '../../../backend/lib/rag';
import { sanitizeHistory, stripControlChars } from '../../../backend/lib/memory';

describe('BM25 keyword retrieval (backend/lib/rag)', () => {
  const sampleMd = `
## Identity Profile
Jaya Sri Vardhan Samgoju is a B.Tech CSE student at RGUKT Ongole.

## SynoptiQ — Agentic Document Intelligence Engine
Built with LangGraph, FAISS dense vector search, BM25 lexical search, and CrossEncoder reranking.

## Real-Time Industrial Equipment Failure Detection
Uses Apache Kafka, Isolation Forest, adaptive thresholds, EvidentlyAI drift detection, and MLflow.

## CloudPulse AI — Predictive Infrastructure Autoscale
Uses XGBoost time-series forecasting to scale compute ahead of load spikes.

## Education
B.Tech Computer Science Engineering at RGUKT Ongole with CGPA 9.1.
`;

  it('splits markdown on H2 headings', () => {
    const chunks = chunkMarkdown(sampleMd);
    expect(chunks.length).toBe(5);
    expect(chunks[1].section).toContain('SynoptiQ');
  });

  it('ranks SynoptiQ #1 for LangGraph hybrid retrieval query and includes identity', () => {
    const chunks = chunkMarkdown(sampleMd);
    const ranked = rankChunksBM25(chunks, 'How does SynoptiQ use LangGraph and FAISS?', 2);
    expect(ranked[0].chunk.section).toContain('SynoptiQ');
    expect(ranked.some((r) => r.chunk.section.toLowerCase().includes('identity'))).toBe(true);
  });

  it('ranks Industrial Failure Detection #1 for Kafka Isolation Forest query', () => {
    const chunks = chunkMarkdown(sampleMd);
    const ranked = rankChunksBM25(chunks, 'Apache Kafka Isolation Forest drift', 2);
    expect(ranked[0].chunk.section).toContain('Industrial');
  });

  it('tokenizes while removing stop words', () => {
    expect(tokenize('What is the BM25 in SynoptiQ?')).toEqual(['bm25', 'synoptiq']);
  });
});

describe('History sanitization (backend/lib/memory)', () => {
  it('strips ASCII control chars and preserves newlines', () => {
    expect(stripControlChars('hello\x00\x07world\nline2')).toBe('helloworld\nline2');
  });

  it('keeps only the last 10 non-empty messages and caps content at 500 chars', () => {
    const input = Array.from({ length: 14 }, (_, i) => ({
      role: i % 2 === 0 ? 'user' : 'assistant',
      content: i === 13 ? 'a'.repeat(700) : `msg-${i}`,
    }));
    const out = sanitizeHistory(input);
    expect(out.length).toBe(10);
    expect(out[0].content).toBe('msg-4');
    expect(out[9].content.length).toBe(500);
  });
});

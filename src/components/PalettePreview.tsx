import React, { useState } from 'react';

type PaletteId = 'A' | 'B' | 'C';

const PALETTES: { id: PaletteId; label: string; swatch: string }[] = [
  { id: 'A', label: 'A · Obsidian & Citrine', swatch: '#D4FF3F' },
  { id: 'B', label: 'B · Graphite & Vermilion', swatch: '#FF4B1F' },
  { id: 'C', label: 'C · Midnight & Cyan', swatch: '#40E0FF' },
];

/**
 * Temporary palette comparison bar — renders ONLY when URL has ?palette-preview.
 */
const PalettePreview: React.FC = () => {
  const [visible] = useState<boolean>(() =>
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('palette-preview')
  );
  const [palette, setPalette] = useState<PaletteId>(() => {
    if (typeof document === 'undefined') return 'A';
    const initial = document.documentElement.getAttribute('data-palette');
    return initial === 'B' || initial === 'C' ? initial : 'A';
  });

  if (!visible) return null;

  const choose = (id: PaletteId) => {
    setPalette(id);
    document.documentElement.setAttribute('data-palette', id);
  };

  return (
    <div className="palette-preview-bar" role="region" aria-label="Palette preview switcher">
      <span className="palette-preview-title">Palette Preview</span>
      {PALETTES.map((p) => (
        <button
          key={p.id}
          type="button"
          className={`palette-preview-btn ${palette === p.id ? 'is-active' : ''}`}
          onClick={() => choose(p.id)}
          aria-pressed={palette === p.id}
        >
          <span className="palette-preview-swatch" style={{ background: p.swatch }} aria-hidden="true" />
          <span>{p.label}</span>
        </button>
      ))}
    </div>
  );
};

export default PalettePreview;

import { useEffect, useRef, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import {
  DEFAULT_TYPOGRAPHY,
  type DesktopWidthId,
  type HeadingFontId,
  type ReadingFontId,
  type ReadingLeadingId,
  type ReadingMeasureId,
  type ReadingSizeId,
  type ThemeId,
  type TypographySettings,
} from '../utils/storage';

interface TypographyPopoverProps {
  settings: TypographySettings;
  onChange: (next: TypographySettings) => void;
  theme: ThemeId;
  onSelectTheme: (t: ThemeId) => void;
}

const FONT_OPTIONS: { id: ReadingFontId; label: string }[] = [
  { id: 'newsreader', label: 'Newsreader' },
  { id: 'garamond', label: 'EB Garamond' },
  { id: 'spectral', label: 'Spectral' },
  { id: 'lora', label: 'Lora' },
  { id: 'baskerville', label: 'Baskerville' },
  { id: 'cormorant', label: 'Cormorant' },
  { id: 'merriweather', label: 'Merriweather' },
  { id: 'sans', label: 'Jakarta Sans' },
  { id: 'inter', label: 'Inter' },
  { id: 'atkinson', label: 'Atkinson' },
  { id: 'mono', label: 'IBM Plex Mono' },
];

const HEADING_OPTIONS: { id: HeadingFontId; label: string }[] = [
  { id: 'sans', label: 'Jakarta Sans' },
  { id: 'match', label: 'Match Body' },
  { id: 'newsreader', label: 'Newsreader' },
  { id: 'playfair', label: 'Playfair' },
  { id: 'garamond', label: 'Garamond' },
  { id: 'baskerville', label: 'Baskerville' },
];

const SIZES: { id: ReadingSizeId; label: string }[] = [
  { id: 'compact', label: 'S' },
  { id: 'standard', label: 'M' },
  { id: 'comfortable', label: 'L' },
  { id: 'large', label: 'XL' },
  { id: 'xlarge', label: 'XXL' },
];

const LEADINGS: { id: ReadingLeadingId; label: string }[] = [
  { id: 'snug', label: 'Snug' },
  { id: 'balanced', label: 'Balanced' },
  { id: 'airy', label: 'Airy' },
];

const MEASURES: { id: ReadingMeasureId; label: string }[] = [
  { id: 'focused', label: '56ch' },
  { id: 'standard', label: '66ch' },
  { id: 'wide', label: '76ch' },
];

const WIDTHS: { id: DesktopWidthId; label: string }[] = [
  { id: 'focused', label: 'Centered' },
  { id: 'wide', label: 'Wide' },
  { id: 'full', label: 'Full' },
];

export function TypographyPopover({
  settings,
  onChange,
  theme,
  onSelectTheme,
}: TypographyPopoverProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [open]);

  return (
    <div className="typo-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`topbar-typo-btn${open ? ' is-open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        title="Typography, Reading Measure & Studio Theme"
      >
        Aa
      </button>

      {open && (
        <div className="typo-popover" role="dialog" aria-label="Reading typography settings">
          <div className="typo-header">
            <span className="typo-title">Reading Studio</span>
            <div className="typo-header-actions">
              <button
                type="button"
                className="typo-reset-btn"
                onClick={() => onChange(DEFAULT_TYPOGRAPHY)}
                title="Reset typography defaults"
              >
                <RotateCcw size={13} /> Reset
              </button>
              <button
                type="button"
                className="typo-close-btn"
                onClick={() => setOpen(false)}
                aria-label="Close typography settings"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          <div className="typo-body">
            <div>
              <div className="typo-group-label">Theme</div>
              <div className="typo-segmented">
                {(['titanium', 'obsidian', 'vellum'] as ThemeId[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`typo-seg-btn${theme === t ? ' is-active' : ''}`}
                    onClick={() => onSelectTheme(t)}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="typo-group-label">Reading Typeface</div>
              <div className="typo-font-grid">
                {FONT_OPTIONS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`typo-font-btn${settings.font === f.id ? ' is-active' : ''}`}
                    onClick={() => onChange({ ...settings, font: f.id })}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="typo-group-label">Heading Face</div>
              <div className="typo-chip-row">
                {HEADING_OPTIONS.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    className={`typo-chip-btn${settings.headingFont === h.id ? ' is-active' : ''}`}
                    onClick={() => onChange({ ...settings, headingFont: h.id })}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="typo-group-label">Scale</div>
              <div className="typo-segmented">
                {SIZES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`typo-seg-btn${settings.size === s.id ? ' is-active' : ''}`}
                    onClick={() => onChange({ ...settings, size: s.id })}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="typo-two-col">
              <div>
                <div className="typo-group-label">Leading</div>
                <div className="typo-segmented">
                  {LEADINGS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      className={`typo-seg-btn${settings.leading === l.id ? ' is-active' : ''}`}
                      onClick={() => onChange({ ...settings, leading: l.id })}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="typo-group-label">Line Width</div>
                <div className="typo-segmented">
                  {MEASURES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`typo-seg-btn${settings.measure === m.id ? ' is-active' : ''}`}
                      onClick={() => onChange({ ...settings, measure: m.id })}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="typo-group-label">Canvas Width</div>
              <div className="typo-segmented">
                {WIDTHS.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    className={`typo-seg-btn${settings.layoutWidth === w.id ? ' is-active' : ''}`}
                    onClick={() => onChange({ ...settings, layoutWidth: w.id })}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

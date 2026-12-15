import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, FileCode2, Search, X } from 'lucide-react';
import type { CatalogCourse, CourseType, SemesterNumber } from '../types/duSuite';
import { SEMESTER_META } from '../data/syllabusIndex';
import { isSuiteAuthored } from '../data/suiteRegistry';
import type { ThemeId } from '../utils/storage';

interface CourseDrawerProps {
  open: boolean;
  onClose: () => void;
  courses: CatalogCourse[];
  activeCourseId: string;
  onSelectCourse: (courseId: string) => void;
  theme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
}

const THEMES: { id: ThemeId; label: string; swatches: [string, string, string] }[] = [
  { id: 'titanium', label: 'Titanium', swatches: ['#F5F5F7', '#FFFFFF', '#0071E3'] },
  { id: 'obsidian', label: 'Obsidian', swatches: ['#0B0B0D', '#161618', '#2997FF'] },
  { id: 'vellum', label: 'Vellum', swatches: ['#F6F3EC', '#FFFDF8', '#0A66C2'] },
];

export function CourseDrawer({
  open,
  onClose,
  courses,
  activeCourseId,
  onSelectCourse,
  theme,
  onSelectTheme,
}: CourseDrawerProps) {
  const [semFilter, setSemFilter] = useState<'all' | SemesterNumber>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | CourseType | 'authored'>('all');
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => searchRef.current?.focus(), 60);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((c) => {
      if (semFilter !== 'all' && c.semester !== semFilter) return false;
      if (typeFilter === 'authored' && !isSuiteAuthored(c.id)) return false;
      if (typeFilter !== 'all' && typeFilter !== 'authored' && c.type !== typeFilter) return false;
      if (!q) return true;
      return (
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.cbcsEquivalent.toLowerCase().includes(q) ||
        c.keywords.some((k) => k.toLowerCase().includes(q)) ||
        c.units.some((u) => u.title.toLowerCase().includes(q))
      );
    });
  }, [courses, semFilter, typeFilter, query]);

  const groupedBySem = useMemo(() => {
    const sems: SemesterNumber[] = [1, 2, 3, 4];
    return sems
      .map((s) => ({
        meta: SEMESTER_META.find((m) => m.semester === s)!,
        items: filtered.filter((c) => c.semester === s),
      }))
      .filter((g) => g.items.length > 0);
  }, [filtered]);

  if (!open) return null;

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <aside className="suite-rail" aria-label="Semester and Paper Library">
        <div className="drawer-header">
          <div>
            <h2 className="drawer-title">DU M.A. Curriculum</h2>
            <p className="drawer-sub tabular">
              {courses.length} Official Papers · 4 Semesters (NEP / PGCF)
            </p>
          </div>
          <button type="button" className="drawer-close-btn" onClick={onClose} aria-label="Close library">
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        <div className="rail-controls">
          <div className="rail-search-wrap">
            <Search size={14} className="rail-search-icon" />
            <input
              ref={searchRef}
              type="text"
              className="suite-search-input"
              placeholder="Search code, title, PHIL code, unit..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="suite-search-clear"
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <div className="rail-filter-row" role="group" aria-label="Filter by semester">
            {(['all', 1, 2, 3, 4] as const).map((sem) => (
              <button
                key={String(sem)}
                type="button"
                className={`filter-pill tabular${semFilter === sem ? ' is-active' : ''}`}
                onClick={() => setSemFilter(sem)}
              >
                {sem === 'all' ? 'All Sem' : `Sem ${sem}`}
              </button>
            ))}
          </div>

          <div className="rail-filter-row" role="group" aria-label="Filter by paper category">
            {(['all', 'DSC', 'DSE', 'GE', 'SBC', 'authored'] as const).map((t) => (
              <button
                key={t}
                type="button"
                className={`filter-pill${typeFilter === t ? ' is-active' : ''}`}
                onClick={() => setTypeFilter(t)}
              >
                {t === 'all' ? 'All' : t === 'authored' ? 'Full Suites' : t}
              </button>
            ))}
          </div>
        </div>

        <div className="rail-list">
          {groupedBySem.length === 0 ? (
            <div className="rail-empty">No matching DU papers found for this filter.</div>
          ) : (
            groupedBySem.map((grp) => (
              <div key={grp.meta.semester} className="rail-group">
                <div className="suite-group-label tabular">
                  <span>{grp.meta.label}</span>
                  <span>{grp.items.length}</span>
                </div>
                {grp.items.map((c) => {
                  const active = c.id === activeCourseId;
                  const ready = isSuiteAuthored(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className={`suite-item${active ? ' is-active' : ''}`}
                      onClick={() => {
                        onSelectCourse(c.id);
                        onClose();
                      }}
                    >
                      <div className="suite-item-top">
                        <span className="suite-item-code tabular">{c.code}</span>
                        <span className={`suite-item-badge${ready ? ' is-ready' : ''}`}>
                          {ready ? (
                            <>
                              <CheckCircle2 size={11} /> Suite Ready
                            </>
                          ) : (
                            <>
                              <FileCode2 size={11} /> {c.type}
                            </>
                          )}
                        </span>
                      </div>
                      <div className="suite-item-title">{c.title}</div>
                      <div className="suite-item-meta tabular">
                        {c.units.length} Units · {c.credits} Cr
                        {c.cbcsEquivalent ? ` · ${c.cbcsEquivalent}` : ''}
                      </div>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="rail-footer">
          <div className="theme-switcher" role="group" aria-label="Appearance theme">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`theme-btn${theme === t.id ? ' is-active' : ''}`}
                onClick={() => onSelectTheme(t.id)}
              >
                <span className="theme-swatches" aria-hidden="true">
                  {t.swatches.map((hex) => (
                    <span key={hex} className="theme-swatch" style={{ backgroundColor: hex }} />
                  ))}
                </span>
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}

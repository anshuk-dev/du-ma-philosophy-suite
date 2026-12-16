import { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Search } from 'lucide-react';
import type { CourseStudySuite, DifficultyTier } from '../../types/duSuite';
import { RichText } from '../RichText';

interface LayeredConceptsViewProps {
  suite: CourseStudySuite;
  language: StudyLanguage;
}

import type { StudyLanguage } from '../../utils/storage';

const TIER_CLASS: Record<DifficultyTier, string> = {
  Basic: 'is-valid',
  Intermediate: 'is-accent',
  Advanced: 'is-warn',
  Expert: 'is-danger',
};

export function LayeredConceptsView({ suite, language }: LayeredConceptsViewProps) {
  const [unitFilter, setUnitFilter] = useState<'all' | number>('all');
  const [tierFilter, setTierFilter] = useState<'all' | DifficultyTier>('all');
  const [query, setQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());

  const visibleUnits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return suite.unitsContent
      .filter((u) => unitFilter === 'all' || u.unitNumber === unitFilter)
      .map((u) => ({
        ...u,
        concepts: u.concepts.filter((c) => {
          if (tierFilter !== 'all' && c.tier !== tierFilter) return false;
          if (!q) return true;
          return (
            c.name.toLowerCase().includes(q) ||
            c.layer1_whatIsIt.toLowerCase().includes(q) ||
            c.layer3_deepMechanism.toLowerCase().includes(q) ||
            c.primarySource.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((u) => u.concepts.length > 0);
  }, [suite, unitFilter, tierFilter, query]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAllVisible = () => {
    const allIds = visibleUnits.flatMap((u) => u.concepts.map((c) => c.id));
    setExpandedIds(new Set(allIds));
  };

  return (
    <div className="workbench-stack">
      <div className="toolbar-panel">
        <div className="toolbar-row">
          <div className="filter-group">
            <button
              type="button"
              className={`filter-pill${unitFilter === 'all' ? ' is-active' : ''}`}
              onClick={() => setUnitFilter('all')}
            >
              All Units
            </button>
            {suite.unitsContent.map((u) => (
              <button
                key={u.unitNumber}
                type="button"
                className={`filter-pill tabular${unitFilter === u.unitNumber ? ' is-active' : ''}`}
                onClick={() => setUnitFilter(u.unitNumber)}
              >
                Unit {u.unitNumber}
              </button>
            ))}
          </div>

          <div className="filter-group">
            {(['all', 'Basic', 'Intermediate', 'Advanced', 'Expert'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                className={`filter-pill${tierFilter === tier ? ' is-active' : ''}`}
                onClick={() => setTierFilter(tier)}
              >
                {tier === 'all' ? 'All Tiers' : tier}
              </button>
            ))}
          </div>
        </div>

        <div className="toolbar-row">
          <div className="workbench-search-wrap">
            <Search size={15} className="workbench-search-icon" />
            <input
              type="text"
              className="workbench-search-input"
              placeholder="Search concepts, Sanskrit/Greek terms, arguments, sources..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="workbench-search-clear"
                onClick={() => setQuery('')}
              >
                ×
              </button>
            )}
          </div>
          <div className="filter-group">
            <button type="button" className="btn btn-ghost-surface btn-sm" onClick={expandAllVisible}>
              Expand All Layers
            </button>
            <button
              type="button"
              className="btn btn-ghost-surface btn-sm"
              onClick={() => setExpandedIds(new Set())}
            >
              Collapse All
            </button>
          </div>
        </div>
      </div>

      {visibleUnits.length === 0 ? (
        <div className="surface-panel empty-state">
          No concepts match the active unit, tier, or search query.
        </div>
      ) : (
        visibleUnits.map((unit) => (
          <section key={unit.unitNumber} className="unit-section">
            <div className="surface-panel unit-intro-card">
              <span className="unit-badge tabular">Unit {unit.unitNumber}</span>
              <h2 className="section-title">{unit.unitTitle}</h2>
              {language === 'hi' && unit.simpleIntroHi && (
                <div className="simple-primer-box" style={{ marginTop: 10, marginBottom: 8 }}>
                  <div className="simple-primer-head">
                    <span>सरल हिंदी में Unit {unit.unitNumber} की समझ (English Terms Included)</span>
                  </div>
                  <p className="prose-body">
                    <RichText text={unit.simpleIntroHi} />
                  </p>
                </div>
              )}
              <p className="prose-body">
                <RichText text={unit.whatThisUnitCovers} />
              </p>
            </div>

            <div className="concepts-list">
              {unit.concepts.map((c) => {
                const isOpen = expandedIds.has(c.id);
                return (
                  <article key={c.id} className="surface-panel concept-card">
                    <div className="concept-card-head">
                      <div>
                        <h3 className="concept-title">
                          <RichText text={c.name} />
                        </h3>
                        <span className="concept-source">{c.primarySource}</span>
                      </div>
                      <span className={`ledger-pill ${TIER_CLASS[c.tier]}`}>{c.tier}</span>
                    </div>

                    {language === 'hi' && c.simpleBasicsHi && (
                      <div className="simple-primer-box">
                        <div className="simple-primer-head">
                          <span>सरल हिंदी · Basics → Deep (English Terms Preserved)</span>
                        </div>
                        <p className="prose-body">
                          <strong>आसान समझ (Basics): </strong>
                          <RichText text={c.simpleBasicsHi} />
                        </p>
                        {c.simpleDeepHi && (
                          <p className="prose-body prose-sub">
                            <strong>गहरी समझ (Deep &amp; Debate): </strong>
                            <RichText text={c.simpleDeepHi} />
                          </p>
                        )}
                      </div>
                    )}

                    <div className="layer-grid-base">
                      <div className="concept-slot">
                        <div className="field-label">Layer 1 · What Is It?</div>
                        <p className="prose-body">
                          <RichText text={c.layer1_whatIsIt} />
                        </p>
                      </div>
                      <div className="concept-slot is-analogy">
                        <div className="field-label">Layer 2 · Why It Matters &amp; Analogy</div>
                        <p className="prose-body">
                          <RichText text={c.layer2_whyItMattersAndAnalogy} />
                        </p>
                      </div>
                    </div>

                    <div className="concept-footer-bar">
                      <span className="recall-anchor">
                        <strong>Anchor:</strong> <RichText text={c.recallAnchor} />
                      </span>
                      <button
                        type="button"
                        className="concept-disclosure-btn"
                        onClick={() => toggleExpand(c.id)}
                        aria-expanded={isOpen}
                      >
                        {isOpen ? (
                          <>
                            <ChevronDown size={14} /> Hide Deep Layers (3–5)
                          </>
                        ) : (
                          <>
                            <ChevronRight size={14} /> Open Deep Layers (3–5)
                          </>
                        )}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="concept-meta-grid">
                        <div className="concept-slot is-mechanism">
                          <div className="field-label">Layer 3 · Deep Operational Mechanism</div>
                          <p className="prose-body">
                            <RichText text={c.layer3_deepMechanism} />
                          </p>
                        </div>
                        <div className="concept-slot is-nuance">
                          <div className="field-label">Layer 4 · Dialectical Objections &amp; Replies</div>
                          <p className="prose-body">
                            <RichText text={c.layer4_dialecticalObjections} />
                          </p>
                        </div>
                        <div className="concept-slot is-trap">
                          <div className="field-label">Layer 5 · Expert Frontier &amp; Exam Trap Shield</div>
                          <p className="prose-body">
                            <RichText text={c.layer5_expertFrontierAndTrap} />
                          </p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

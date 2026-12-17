import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { CourseStudySuite } from '../../types/duSuite';
import type { StudyLanguage } from '../../utils/storage';
import { RichText } from '../RichText';

interface ArgumentsLexiconViewProps {
  suite: CourseStudySuite;
  language: StudyLanguage;
}

export function ArgumentsLexiconView({ suite, language }: ArgumentsLexiconViewProps) {
  const [unitFilter, setUnitFilter] = useState<'all' | number>('all');
  const [lexQuery, setLexQuery] = useState('');

  const visibleArgs = useMemo(() => {
    return suite.unitsContent
      .filter((u) => unitFilter === 'all' || u.unitNumber === unitFilter)
      .flatMap((u) =>
        u.argumentReconstructions.map((arg) => ({
          ...arg,
          unitNumber: u.unitNumber,
          unitTitle: u.unitTitle,
        })),
      );
  }, [suite, unitFilter]);

  const visibleLex = useMemo(() => {
    const q = lexQuery.trim().toLowerCase();
    return suite.unitsContent
      .filter((u) => unitFilter === 'all' || u.unitNumber === unitFilter)
      .flatMap((u) =>
        u.technicalLexicon.map((term) => ({
          ...term,
          unitNumber: u.unitNumber,
        })),
      )
      .filter((item) => {
        if (!q) return true;
        return (
          item.term.toLowerCase().includes(q) ||
          (item.transliteration ?? '').toLowerCase().includes(q) ||
          item.technicalMeaning.toLowerCase().includes(q) ||
          item.tradition.toLowerCase().includes(q)
        );
      });
  }, [suite, unitFilter, lexQuery]);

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
          <div className="workbench-search-wrap" style={{ maxWidth: 360 }}>
            <Search size={15} className="workbench-search-icon" />
            <input
              type="text"
              className="workbench-search-input"
              placeholder="Filter lexicon term, Sanskrit/Greek, school..."
              value={lexQuery}
              onChange={(e) => setLexQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <section>
        <h2 className="section-title" style={{ marginBottom: 12 }}>
          Primary-Text Argument Reconstructions ({visibleArgs.length})
        </h2>
        <div className="args-grid">
          {visibleArgs.map((arg) => (
            <article key={arg.id} className="surface-panel arg-card">
              <div className="concept-card-head">
                <div>
                  <h3 className="concept-title">{arg.title}</h3>
                  <span className="concept-source">
                    {arg.proponent} · {arg.sourceWork}
                  </span>
                </div>
                <span className="ledger-pill is-accent tabular">Unit {arg.unitNumber}</span>
              </div>

              {language === 'hi' && arg.simpleSummaryHi && (
                <div className="simple-primer-box" style={{ marginBottom: 14 }}>
                  <div className="field-label" style={{ color: 'var(--accent-primary)' }}>
                    सरल हिंदी में पूरा तर्क (Argument Summary · English Terms Included)
                  </div>
                  <p className="prose-body" style={{ marginTop: 4 }}>
                    <RichText text={arg.simpleSummaryHi} />
                  </p>
                </div>
              )}

              <ol className="premises-list">
                {arg.premises.map((p, idx) => (
                  <li key={idx}>
                    <span className="premise-num tabular">P{idx + 1}.</span> <RichText text={p} />
                  </li>
                ))}
              </ol>

              <div className="arg-bridge">
                <span className="field-label">
                  {language === 'hi' ? 'Bridge Inference (मुख्य अनुमान)' : 'Bridge Inference'}
                </span>
                <p className="prose-body">
                  <RichText text={arg.bridgeRule} />
                </p>
              </div>

              <div className="arg-conclusion">
                <span className="field-label">
                  {language === 'hi' ? 'Therefore (⊢ निष्कर्ष)' : 'Therefore (⊢)'}
                </span>
                <p className="prose-body">
                  <RichText text={arg.conclusion} />
                </p>
              </div>

              <div className="surface-grid-2">
                <div className="concept-slot is-nuance">
                  <div className="field-label">
                    {language === 'hi'
                      ? 'Classic Objection · आपत्ति (Pūrvapakṣa)'
                      : 'Classic Objection (Pūrvapakṣa)'}
                  </div>
                  <p className="prose-body">
                    <RichText text={arg.classicObjection} />
                  </p>
                </div>
                <div className="concept-slot is-mechanism">
                  <div className="field-label">
                    {language === 'hi'
                      ? 'Counter-Reply · जवाब (Siddhānta)'
                      : 'Counter-Reply (Siddhānta)'}
                  </div>
                  <p className="prose-body">
                    <RichText text={arg.counterReply} />
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title" style={{ marginBottom: 12 }}>
          Technical Lexicon &amp; Key Terms ({visibleLex.length})
        </h2>
        <div className="lexicon-grid">
          {visibleLex.map((term, i) => (
            <article key={`${term.term}-${i}`} className="surface-panel lexicon-card">
              <div className="concept-card-head">
                <div>
                  <h3 className="lex-term">{term.term}</h3>
                  {term.transliteration && (
                    <span className="lex-translit">{term.transliteration}</span>
                  )}
                </div>
                <span className="ledger-pill tabular">
                  U{term.unitNumber} · {term.tradition}
                </span>
              </div>
              <p className="lex-literal">
                <strong>Literal sense:</strong> {term.literalMeaning}
              </p>
              {language === 'hi' && term.simpleMeaningHi && (
                <div className="simple-primer-box" style={{ margin: '8px 0 10px' }}>
                  <div className="field-label" style={{ color: 'var(--accent-primary)' }}>
                    सरल हिंदी में अर्थ
                  </div>
                  <p className="prose-body" style={{ marginTop: 3 }}>
                    <RichText text={term.simpleMeaningHi} />
                  </p>
                </div>
              )}
              <p className="prose-body">
                <RichText text={term.technicalMeaning} />
              </p>
              {term.contrastTerm && (
                <p className="lex-contrast">
                  <strong>Contrast:</strong> {term.contrastTerm}
                </p>
              )}
              <div className="concept-source" style={{ marginTop: 6 }}>
                {term.sourceAnchor}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

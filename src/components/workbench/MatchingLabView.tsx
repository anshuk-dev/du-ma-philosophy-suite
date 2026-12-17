import { useMemo, useState } from 'react';
import { CheckCircle2, Eye, RotateCcw, XCircle } from 'lucide-react';
import type { CourseStudySuite, MatchingPair } from '../../types/duSuite';
import type { StudyLanguage } from '../../utils/storage';
import { RichText } from '../RichText';

interface MatchingLabViewProps {
  suite: CourseStudySuite;
  language: StudyLanguage;
  savedMatches: Record<string, Record<string, string>>;
  onSaveMatch: (setId: string, leftId: string, rightText: string) => void;
  onResetSet: (setId: string) => void;
}

function deterministicShuffle(pairs: MatchingPair[], seed: string): string[] {
  const arr = pairs.map((p) => p.right);
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  for (let i = arr.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) | 0;
    const j = Math.abs(h) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure at least one item moved if > 1
  if (arr.length > 1 && arr.every((val, idx) => val === pairs[idx].right)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export function MatchingLabView({
  suite,
  language,
  savedMatches,
  onSaveMatch,
  onResetSet,
}: MatchingLabViewProps) {
  const [unitFilter, setUnitFilter] = useState<'all' | number>('all');
  const [checkedSets, setCheckedSets] = useState<Record<string, boolean>>({});
  const [revealedSets, setRevealedSets] = useState<Record<string, boolean>>({});

  const visibleSets = useMemo(() => {
    return suite.assessments.matchingColumns.filter(
      (s) => unitFilter === 'all' || s.unitNumber === unitFilter,
    );
  }, [suite, unitFilter]);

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
              All Matching Sets ({suite.assessments.matchingColumns.length})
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
        </div>
      </div>

      {visibleSets.map((set) => {
        const shuffledRights = deterministicShuffle(set.pairs, set.id);
        const userMap = savedMatches[set.id] ?? {};
        const isChecked = Boolean(checkedSets[set.id]);
        const isRevealed = Boolean(revealedSets[set.id]);
        const correctCount = set.pairs.filter((p) => userMap[p.id] === p.right).length;

        return (
          <article key={set.id} className="surface-panel matching-card">
            <div className="concept-card-head">
              <div>
                <h2 className="section-title">{set.title}</h2>
                <p className="prose-body">
                  {language === 'hi' && set.instructionHi ? set.instructionHi : set.instruction}
                </p>
                {language === 'hi' && set.instructionHi && (
                  <details className="bilingual-peek" style={{ marginTop: 6 }}>
                    <summary>English Instruction भी देखें</summary>
                    <p className="prose-body" style={{ marginTop: 4 }}>
                      {set.instruction}
                    </p>
                  </details>
                )}
              </div>
              <div className="filter-group">
                <span className="ledger-pill is-accent tabular">Unit {set.unitNumber}</span>
                <span className="ledger-pill">{set.tier}</span>
              </div>
            </div>

            <div className="matching-table">
              <div className="matching-row matching-header-row">
                <div>{set.columnAHeader} (List I)</div>
                <div>Select Match from {set.columnBHeader} (List II)</div>
              </div>

              {set.pairs.map((pair, idx) => {
                const chosenRight = userMap[pair.id] ?? '';
                const correct = chosenRight === pair.right;
                return (
                  <div
                    key={pair.id}
                    className={`matching-row${
                      isChecked
                        ? correct
                          ? ' is-pair-correct'
                          : ' is-pair-wrong'
                        : ''
                    }`}
                  >
                    <div className="matching-left">
                      <span className="option-letter tabular">{idx + 1}</span>
                      <span>
                        <RichText text={pair.left} />
                      </span>
                    </div>
                    <div className="matching-right">
                      <select
                        aria-label={`Match for ${pair.left}`}
                        className="matching-select"
                        value={isRevealed ? pair.right : chosenRight}
                        onChange={(e) => {
                          setCheckedSets((p) => ({ ...p, [set.id]: false }));
                          onSaveMatch(set.id, pair.id, e.target.value);
                        }}
                      >
                        <option value="">-- Choose match --</option>
                        {shuffledRights.map((opt, oi) => (
                          <option key={oi} value={opt}>
                            ({String.fromCharCode(65 + oi)}) {opt}
                          </option>
                        ))}
                      </select>
                      {isChecked &&
                        (correct ? (
                          <CheckCircle2 size={17} className="match-status-ok" />
                        ) : (
                          <XCircle size={17} className="match-status-bad" />
                        ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="matching-actions">
              <div className="filter-group">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setCheckedSets((p) => ({ ...p, [set.id]: true }))}
                >
                  {language === 'hi' ? 'मिलान जाँचें (Check Matches)' : 'Check Matches'}
                </button>
                <button
                  type="button"
                  className="btn btn-ghost-surface btn-sm"
                  onClick={() => setRevealedSets((p) => ({ ...p, [set.id]: !p[set.id] }))}
                >
                  <Eye size={13} />{' '}
                  {language === 'hi'
                    ? isRevealed
                      ? 'उत्तर छुपाएँ (Hide Key)'
                      : 'सही जोड़े व तर्क देखें (Reveal Key)'
                    : isRevealed
                      ? 'Hide Canonical Key'
                      : 'Reveal Key & Rationales'}
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    onResetSet(set.id);
                    setCheckedSets((p) => ({ ...p, [set.id]: false }));
                    setRevealedSets((p) => ({ ...p, [set.id]: false }));
                  }}
                >
                  <RotateCcw size={13} /> Reset
                </button>
              </div>
              {isChecked && (
                <span className="ledger-pill is-valid tabular">
                  Score: {correctCount} / {set.pairs.length}
                </span>
              )}
            </div>

            {(isChecked || isRevealed) && (
              <div className="matching-rationales">
                <div className="field-label">Canonical Pairs &amp; Rationales</div>
                {set.pairs.map((p, idx) => (
                  <div key={p.id} className="matching-rationale-row">
                    <div>
                      <strong>
                        {idx + 1}. <RichText text={p.left} />
                      </strong>{' '}
                      → <span className="match-target">{p.right}</span>
                    </div>
                    <p className="prose-body">
                      {language === 'hi' && p.rationaleHi && (
                        <span className="bilingual-match-hi">
                          <strong>सरल हिंदी:</strong> <RichText text={p.rationaleHi} />
                        </span>
                      )}
                      <RichText text={p.rationale} />
                    </p>
                  </div>
                ))}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

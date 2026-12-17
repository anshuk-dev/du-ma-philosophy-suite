import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import type { CourseStudySuite, DifficultyTier } from '../../types/duSuite';
import type { StudyLanguage } from '../../utils/storage';
import { RichText } from '../RichText';

interface McqLabViewProps {
  suite: CourseStudySuite;
  language: StudyLanguage;
  answers: Record<string, number>;
  onSelectAnswer: (qId: string, optionIdx: number) => void;
  onResetAnswers: () => void;
}

export function McqLabView({
  suite,
  language,
  answers,
  onSelectAnswer,
  onResetAnswers,
}: McqLabViewProps) {
  const [unitFilter, setUnitFilter] = useState<'all' | number>('all');
  const [tierFilter, setTierFilter] = useState<'all' | DifficultyTier>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timedMode, setTimedMode] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  const filtered = useMemo(() => {
    return suite.assessments.mcqs.filter((q) => {
      if (unitFilter !== 'all' && q.unitNumber !== unitFilter) return false;
      if (tierFilter !== 'all' && q.tier !== tierFilter) return false;
      return true;
    });
  }, [suite, unitFilter, tierFilter]);

  useEffect(() => {
    setCurrentIdx(0);
  }, [unitFilter, tierFilter, suite.courseId]);

  useEffect(() => {
    if (!timedMode) return;
    const t = window.setInterval(() => setSecondsElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [timedMode]);

  const currentQ = filtered[currentIdx] ?? filtered[0] ?? null;
  const totalAnswered = filtered.filter((q) => answers[q.id] !== undefined).length;
  const totalCorrect = filtered.filter((q) => answers[q.id] === q.correctIndex).length;

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (!currentQ) {
    return (
      <div className="surface-panel empty-state">
        No MCQs match this unit and tier filter.
      </div>
    );
  }

  const chosen = answers[currentQ.id];
  const isRevealed = chosen !== undefined;

  return (
    <div className="workbench-stack">
      <div className="exam-toolbar">
        <div className="toolbar-row">
          <div className="filter-group">
            <button
              type="button"
              className={`filter-pill${unitFilter === 'all' ? ' is-active' : ''}`}
              onClick={() => setUnitFilter('all')}
            >
              All Units ({suite.assessments.mcqs.length})
            </button>
            {suite.unitsContent.map((u) => (
              <button
                key={u.unitNumber}
                type="button"
                className={`filter-pill tabular${unitFilter === u.unitNumber ? ' is-active' : ''}`}
                onClick={() => setUnitFilter(u.unitNumber)}
              >
                U{u.unitNumber}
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
          <div className="exam-stats tabular">
            <span>
              Score: <strong>{totalCorrect}</strong> / {totalAnswered} answered ({filtered.length} in set)
            </span>
          </div>
          <div className="filter-group">
            <button
              type="button"
              className={`btn btn-sm ${timedMode ? 'btn-primary' : 'btn-ghost-surface'}`}
              onClick={() => setTimedMode((t) => !t)}
            >
              <Clock size={13} />{' '}
              <span className="tabular">{timedMode ? formatTime(secondsElapsed) : 'Timed Mode'}</span>
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => {
                onResetAnswers();
                setSecondsElapsed(0);
              }}
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>
        </div>
      </div>

      <div className="question-matrix" aria-label="Question navigation matrix">
        {filtered.map((q, idx) => {
          const ans = answers[q.id];
          let cls = 'q-cell tabular';
          if (idx === currentIdx) cls += ' is-current';
          if (ans !== undefined) {
            cls += ans === q.correctIndex ? ' is-correct' : ' is-wrong';
          }
          return (
            <button
              key={q.id}
              type="button"
              className={cls}
              onClick={() => setCurrentIdx(idx)}
              title={`Q${idx + 1}: ${q.topic}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <article className="question-panel">
        <div className="question-head">
          <div className="filter-group">
            <span className="ledger-pill is-accent tabular">
              Q{currentIdx + 1} / {filtered.length}
            </span>
            <span className="ledger-pill tabular">Unit {currentQ.unitNumber}</span>
            <span className="ledger-pill">{currentQ.tier}</span>
            <span className="ledger-pill">{currentQ.questionType}</span>
          </div>
          <span className="concept-source">{currentQ.sourceAnchor}</span>
        </div>

        <div className="question-topic">
          <RichText text={currentQ.topic} />
        </div>
        <p className="question-stem">
          <RichText text={language === 'hi' && currentQ.stemHi ? currentQ.stemHi : currentQ.stem} />
        </p>
        {language === 'hi' && currentQ.stemHi && (
          <details className="bilingual-peek" style={{ marginBottom: 14 }}>
            <summary>English Question भी देखें (Compare English)</summary>
            <p className="prose-body" style={{ marginTop: 6 }}>
              <RichText text={currentQ.stem} />
            </p>
          </details>
        )}

        <div className="options-stack">
          {currentQ.options.map((opt, idx) => {
            const picked = chosen === idx;
            const isCorrect = idx === currentQ.correctIndex;
            const optHi = language === 'hi' ? currentQ.optionsHi?.[idx] : undefined;
            let cls = 'option-btn';
            if (isRevealed && isCorrect) cls += ' is-correct';
            else if (isRevealed && picked && !isCorrect) cls += ' is-wrong';
            else if (picked) cls += ' is-selected';
            return (
              <button
                key={idx}
                type="button"
                className={cls}
                onClick={() => onSelectAnswer(currentQ.id, idx)}
              >
                <span className="option-letter tabular">{String.fromCharCode(65 + idx)}</span>
                <span className="option-text">
                  <RichText text={optHi ?? opt} />
                  {optHi && (
                    <span className="bilingual-opt-en">
                      EN: <RichText text={opt} />
                    </span>
                  )}
                </span>
                {isRevealed && isCorrect && <CheckCircle2 size={17} className="opt-icon" />}
                {isRevealed && picked && !isCorrect && <XCircle size={17} className="opt-icon" />}
              </button>
            );
          })}
        </div>

        {isRevealed && (
          <div className="diagnosis-stack">
            {language === 'hi' && currentQ.explanationHi && (
              <div className="simple-primer-box">
                <div className="field-label" style={{ color: 'var(--accent-primary)' }}>
                  सरल हिंदी में उत्तर की व्याख्या (Option {String.fromCharCode(65 + currentQ.correctIndex)})
                </div>
                <p className="prose-body" style={{ marginTop: 4 }}>
                  <RichText text={currentQ.explanationHi} />
                </p>
              </div>
            )}
            <div className="analysis-correct">
              <div className="field-label">Canonical Explanation (Option {String.fromCharCode(65 + currentQ.correctIndex)})</div>
              <p className="prose-body">
                <RichText text={currentQ.correctExplanation} />
              </p>
              <p className="prose-body" style={{ marginTop: 8 }}>
                <strong>Key Takeaway:</strong> <RichText text={currentQ.teachingTakeaway} />
              </p>
            </div>

            <div className="distractor-table">
              <div className="field-label" style={{ marginBottom: 8 }}>
                Per-Distractor Failure Diagnosis
              </div>
              {currentQ.options.map((_, idx) => {
                if (idx === currentQ.correctIndex) return null;
                const d = currentQ.distractorAnalysis[idx];
                if (!d) return null;
                return (
                  <div
                    key={idx}
                    className={`distractor-row${chosen === idx ? ' is-chosen-trap' : ''}`}
                  >
                    <div className="distractor-head">
                      <span className="option-letter tabular">{String.fromCharCode(65 + idx)}</span>
                      <strong>
                        <RichText text={d.trapName} />
                      </strong>
                    </div>
                    <p className="distractor-why">
                      <em>Why tempting:</em> <RichText text={d.whyTempting} />
                    </p>
                    <p className="distractor-refute">
                      <em>Why it fails:</em> <RichText text={d.refutation} />
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="question-nav-footer">
          <button
            type="button"
            className="btn btn-ghost-surface"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          >
            Previous
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={currentIdx >= filtered.length - 1}
            onClick={() => setCurrentIdx((i) => Math.min(filtered.length - 1, i + 1))}
          >
            Next Question
          </button>
        </div>
      </article>
    </div>
  );
}

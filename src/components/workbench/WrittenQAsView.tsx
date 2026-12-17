import { useMemo, useState } from 'react';
import { CheckCircle2, Eye, EyeOff } from 'lucide-react';
import type { CourseStudySuite, WrittenLength } from '../../types/duSuite';
import type { StudyLanguage } from '../../utils/storage';
import { RichText } from '../RichText';

interface WrittenQAsViewProps {
  suite: CourseStudySuite;
  language: StudyLanguage;
  completedIds: string[];
  onToggleCompleted: (qaId: string) => void;
}

export function WrittenQAsView({
  suite,
  language,
  completedIds,
  onToggleCompleted,
}: WrittenQAsViewProps) {
  const [unitFilter, setUnitFilter] = useState<'all' | number>('all');
  const [lengthFilter, setLengthFilter] = useState<'all' | WrittenLength>('all');
  const [selfTestMode, setSelfTestMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(() => new Set());

  const visible = useMemo(() => {
    return suite.assessments.writtenQAs.filter((q) => {
      if (unitFilter !== 'all' && q.unitNumber !== unitFilter) return false;
      if (lengthFilter !== 'all' && q.length !== lengthFilter) return false;
      return true;
    });
  }, [suite, unitFilter, lengthFilter]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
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
              All Units ({suite.assessments.writtenQAs.length})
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
            {(['all', 'Short', 'Medium', 'Long'] as const).map((len) => (
              <button
                key={len}
                type="button"
                className={`filter-pill${lengthFilter === len ? ' is-active' : ''}`}
                onClick={() => setLengthFilter(len)}
              >
                {len === 'all'
                  ? 'All Lengths'
                  : len === 'Short'
                    ? 'Short (5m)'
                    : len === 'Medium'
                      ? 'Medium (10m)'
                      : 'Long Essay (20m)'}
              </button>
            ))}
          </div>
        </div>

        <div className="toolbar-row">
          <span className="exam-stats tabular">
            Showing <strong>{visible.length}</strong> model answers ·{' '}
            <strong>{completedIds.length}</strong> marked practiced
          </span>
          <button
            type="button"
            className={`btn btn-sm ${selfTestMode ? 'btn-primary' : 'btn-ghost-surface'}`}
            onClick={() => setSelfTestMode((m) => !m)}
          >
            {selfTestMode ? <EyeOff size={13} /> : <Eye size={13} />}
            {selfTestMode ? 'Self-Test Mode On (Answers Hidden)' : 'Enable Self-Test Mode'}
          </button>
        </div>
      </div>

      {visible.map((qa) => {
        const showAnswer = !selfTestMode || revealedIds.has(qa.id);
        const done = completedIds.includes(qa.id);

        return (
          <article key={qa.id} className="surface-panel qa-card">
            <div className="concept-card-head">
              <div className="filter-group">
                <span className="ledger-pill is-accent tabular">Unit {qa.unitNumber}</span>
                <span
                  className={`ledger-pill ${
                    qa.length === 'Long'
                      ? 'is-danger'
                      : qa.length === 'Medium'
                        ? 'is-warn'
                        : 'is-valid'
                  }`}
                >
                  {qa.marksLabel}
                </span>
                <span className="ledger-pill">{qa.tier}</span>
              </div>
              <button
                type="button"
                className={`btn btn-sm ${done ? 'btn-primary' : 'btn-ghost-surface'}`}
                onClick={() => onToggleCompleted(qa.id)}
              >
                <CheckCircle2 size={13} /> {done ? 'Practiced' : 'Mark Practiced'}
              </button>
            </div>

            <h3 className="qa-question">
              <RichText text={language === 'hi' && qa.questionHi ? qa.questionHi : qa.question} />
            </h3>
            {language === 'hi' && qa.questionHi && (
              <details className="bilingual-peek" style={{ marginBottom: 10 }}>
                <summary>English Question भी देखें (Compare English)</summary>
                <p className="prose-body" style={{ marginTop: 4 }}>
                  <RichText text={qa.question} />
                </p>
              </details>
            )}
            <div className="concept-source">{qa.sourceAnchor}</div>

            <div className="keywords-row">
              {qa.keyTermsToInclude.map((kt, idx) => (
                <span key={idx} className="kw-tag">
                  {kt}
                </span>
              ))}
            </div>

            <div className="concept-slot">
              <div className="field-label">Structured Answer Outline</div>
              <ol className="qa-outline-list">
                {qa.answerOutline.map((step, i) => (
                  <li key={i}>
                    <RichText text={step} />
                  </li>
                ))}
              </ol>
            </div>

            {selfTestMode && (
              <div>
                <button
                  type="button"
                  className="concept-disclosure-btn"
                  onClick={() => toggleReveal(qa.id)}
                >
                  {revealedIds.has(qa.id) ? 'Hide Model Answer' : 'Reveal Full Model Answer'}
                </button>
              </div>
            )}

            {showAnswer && (
              <div className="qa-answer-wrap">
                {language === 'hi' && qa.simpleAnswerHi && (
                  <div className="simple-primer-box" style={{ marginBottom: 16 }}>
                    <div className="field-label" style={{ color: 'var(--accent-primary)' }}>
                      सरल हिंदी में पूरा उत्तर समझें (Simple Hindi Answer Guide · English Terms Included)
                    </div>
                    <div className="qa-model-prose" style={{ marginTop: 6 }}>
                      {qa.simpleAnswerHi.split('\n\n').map((para, i) => (
                        <p key={i} className="prose-body">
                          <RichText text={para} />
                        </p>
                      ))}
                    </div>
                  </div>
                )}
                <div className="field-label">Model Examination Answer</div>
                <div className="qa-model-prose">
                  {qa.modelAnswer.split('\n\n').map((para, i) => (
                    <p key={i} className="prose-body">
                      <RichText text={para} />
                    </p>
                  ))}
                </div>
                <div className="concept-slot is-nuance" style={{ marginTop: 12 }}>
                  <div className="field-label">DU Examiner&apos;s Note</div>
                  <p className="prose-body">
                    <RichText text={qa.examinerNote} />
                  </p>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

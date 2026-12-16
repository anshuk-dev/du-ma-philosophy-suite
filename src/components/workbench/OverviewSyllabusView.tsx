import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronRight, FileText, Sparkles, XCircle } from 'lucide-react';
import type { CatalogCourse, CourseStudySuite, DifficultyTier, SemesterNumber } from '../../types/duSuite';
import type { WorkspaceTab } from '../../utils/storage';
import { isSuiteAuthored } from '../../data/suiteRegistry';
import { RichText } from '../RichText';

interface OverviewSyllabusViewProps {
  course: CatalogCourse;
  suite: CourseStudySuite | null;
  allCourses: CatalogCourse[];
  onSelectCourse: (courseId: string) => void;
  onNavigateTab: (tab: WorkspaceTab) => void;
}

const TIER_CLASS: Record<DifficultyTier, string> = {
  Basic: 'is-valid',
  Intermediate: 'is-accent',
  Advanced: 'is-warn',
  Expert: 'is-danger',
};

export function OverviewSyllabusView({
  course,
  suite,
  allCourses,
  onSelectCourse,
  onNavigateTab,
}: OverviewSyllabusViewProps) {
  const [specimenPick, setSpecimenPick] = useState<number | null>(null);
  const [openUnit, setOpenUnit] = useState<number | null>(1);
  const [activeSemGrid, setActiveSemGrid] = useState<SemesterNumber>(course.semester);

  const specimen = suite?.assessments.mcqs[0] ?? null;
  const semCourses = allCourses.filter((c) => c.semester === activeSemGrid);

  return (
    <div className="workbench-stack">
      {suite ? (
        <>
          <section className="surface-panel orientation-panel">
            <div className="orientation-grid">
              <div>
                <h2 className="section-title">What Is This Philosophy?</h2>
                <p className="prose-body">
                  <RichText text={suite.orientation.whatIsIt} />
                </p>
              </div>
              <div>
                <h2 className="section-title">Why It Matters &amp; Unit Arc</h2>
                <p className="prose-body">
                  <RichText text={suite.orientation.whyItMatters} />
                </p>
                <p className="prose-body prose-sub">
                  <RichText text={suite.orientation.unitArc} />
                </p>
              </div>
            </div>
            <div className="action-row">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigateTab('concepts')}
              >
                Explore 5-Layer Concepts <ArrowRight size={14} />
              </button>
              <button
                type="button"
                className="btn btn-ghost-surface"
                onClick={() => onNavigateTab('mcq')}
              >
                Practice {suite.assessments.mcqs.length} MCQs
              </button>
              <button
                type="button"
                className="btn btn-ghost-surface"
                onClick={() => onNavigateTab('matching')}
              >
                {suite.assessments.matchingColumns.length} Matching Columns
              </button>
              <button
                type="button"
                className="btn btn-ghost-surface"
                onClick={() => onNavigateTab('written')}
              >
                {suite.assessments.writtenQAs.length} Short→Long Q&amp;As
              </button>
            </div>
          </section>

          <section className="ladder-list" aria-label="Basic to Expert Mastery Ladder">
            {suite.orientation.progressionLadder.map((stage) => {
              const isExpert = stage.tier === 'Expert';
              return (
                <article
                  key={stage.tier}
                  className={`ladder-row${isExpert ? ' is-spotlight' : ''}`}
                >
                  <div className="ladder-top">
                    <span className={`ledger-pill ${TIER_CLASS[stage.tier]}`}>{stage.tier}</span>
                  </div>
                  <h3 className="ladder-focus">
                    <RichText text={stage.focus} />
                  </h3>
                  <p className="ladder-competency">
                    <RichText text={stage.competency} />
                  </p>
                  <div className="ladder-check">
                    <span className="field-label">Check</span>
                    <p>
                      <RichText text={stage.diagnosticCheck} />
                    </p>
                  </div>
                </article>
              );
            })}
          </section>

          {specimen && (
            <section className="specimen-panel" aria-label="Live diagnostic specimen">
              <div className="specimen-head">
                <div>
                  <h2 className="section-title">Live Diagnostic Specimen</h2>
                  <p className="specimen-sub tabular">
                    Unit {specimen.unitNumber} · {specimen.tier} · {specimen.questionType} ·{' '}
                    {specimen.sourceAnchor}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost-surface btn-sm"
                  onClick={() => onNavigateTab('mcq')}
                >
                  Open Full MCQ Lab <ArrowRight size={13} />
                </button>
              </div>
              <p className="specimen-stem">
                <RichText text={specimen.stem} />
              </p>
              <div className="specimen-options">
                {specimen.options.map((opt, idx) => {
                  const picked = specimenPick === idx;
                  const isCorrect = idx === specimen.correctIndex;
                  const showState = specimenPick !== null;
                  let cls = 'specimen-option';
                  if (showState && isCorrect) cls += ' is-correct';
                  else if (showState && picked && !isCorrect) cls += ' is-wrong';
                  else if (picked) cls += ' is-selected';
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={cls}
                      onClick={() => setSpecimenPick(idx)}
                    >
                      <span className="option-letter tabular">{String.fromCharCode(65 + idx)}</span>
                      <span className="option-text">
                        <RichText text={opt} />
                      </span>
                      {showState && isCorrect && <CheckCircle2 size={17} className="opt-icon" />}
                      {showState && picked && !isCorrect && <XCircle size={17} className="opt-icon" />}
                    </button>
                  );
                })}
              </div>
              {specimenPick !== null && (
                <div className="analysis-correct">
                  <div className="field-label">Canonical Diagnosis</div>
                  <p className="prose-body">
                    <RichText text={specimen.correctExplanation} />
                  </p>
                </div>
              )}
            </section>
          )}
        </>
      ) : (
        <section className="surface-panel syllabus-status-panel">
          <div className="status-banner-row">
            <div>
              <h2 className="section-title">Official PDF-to-Markdown Syllabus Ready</h2>
              <p className="prose-body">
                This paper&apos;s complete University of Delhi syllabus, unit topics, essential readings,
                suggested readings, and tutorial specifications have been extracted directly from{' '}
                <code>{course.sourcePdf}</code> (pp. {course.pageRange}). Full 5-layer study notes,
                MCQs, matching columns, and model essays are scheduled in our phased build roadmap.
              </p>
            </div>
            <span className="ledger-pill is-accent">
              <Sparkles size={12} /> Queued in Roadmap
            </span>
          </div>
        </section>
      )}

      <section className="surface-panel" aria-label="Official DU Syllabus Units and Readings">
        <div className="section-head-row">
          <div>
            <h2 className="section-title">Official DU Syllabus — Unit by Unit</h2>
            <p className="section-sub tabular">
              Source: {course.sourcePdf} (pp. {course.pageRange}) · {course.units.length} Official Units
            </p>
          </div>
          <span className="ledger-pill is-accent">
            <FileText size={12} /> Converted MD Ground Truth
          </span>
        </div>

        {(course.objectives.length > 0 || course.learningOutcomes.length > 0) && (
          <div className="syllabus-meta-grid">
            {course.objectives.length > 0 && (
              <div className="concept-slot">
                <div className="field-label">Course Objectives</div>
                <ul className="syllabus-list">
                  {course.objectives.slice(0, 6).map((obj, i) => (
                    <li key={i}>{obj}</li>
                  ))}
                </ul>
              </div>
            )}
            {course.learningOutcomes.length > 0 && (
              <div className="concept-slot">
                <div className="field-label">Learning Outcomes</div>
                <ul className="syllabus-list">
                  {course.learningOutcomes.slice(0, 6).map((lo, i) => (
                    <li key={i}>{lo}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="units-accordion">
          {course.units.map((u) => {
            const expanded = openUnit === u.unitNumber;
            return (
              <div key={u.unitNumber} className="unit-card">
                <button
                  type="button"
                  className="unit-card-toggle"
                  onClick={() => setOpenUnit(expanded ? null : u.unitNumber)}
                  aria-expanded={expanded}
                >
                  <div className="unit-card-head">
                    <span className="unit-badge tabular">Unit {u.unitNumber}</span>
                    <span className="unit-title">{u.title}</span>
                    {u.duration && <span className="unit-dur tabular">{u.duration}</span>}
                  </div>
                  {expanded ? <ChevronDown size={17} /> : <ChevronRight size={17} />}
                </button>
                {expanded && (
                  <div className="unit-card-body">
                    {u.topics.length > 0 && (
                      <div className="unit-block">
                        <div className="field-label">Prescribed Topics</div>
                        <ul className="syllabus-list">
                          {u.topics.map((t, i) => (
                            <li key={i}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {u.essentialReadings.length > 0 && (
                      <div className="unit-block">
                        <div className="field-label">Essential Readings</div>
                        <ul className="syllabus-list">
                          {u.essentialReadings.map((r, i) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {course.suggestedReadings.length > 0 && (
          <div className="concept-slot" style={{ marginTop: 14 }}>
            <div className="field-label">Suggested / Further Readings</div>
            <ul className="syllabus-list">
              {course.suggestedReadings.slice(0, 14).map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        )}

        {course.keywords.length > 0 && (
          <div className="keywords-row">
            {course.keywords.map((kw, i) => (
              <span key={i} className="kw-tag">
                {kw}
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="surface-panel" aria-label="All 4 Semesters Browser">
        <div className="section-head-row">
          <div>
            <h2 className="section-title">All 4 Semesters · 103 Official DU Papers</h2>
            <p className="section-sub">
              Select any Core (<code>DSC</code>), Core Elective (<code>DSE</code>), General Elective (
              <code>GE</code>), or Skill-Based Course (<code>SBC</code>) across Semesters I–IV.
            </p>
          </div>
          <div className="filter-group">
            {([1, 2, 3, 4] as SemesterNumber[]).map((sem) => (
              <button
                key={sem}
                type="button"
                className={`filter-pill tabular${activeSemGrid === sem ? ' is-active' : ''}`}
                onClick={() => setActiveSemGrid(sem)}
              >
                Sem {sem}
              </button>
            ))}
          </div>
        </div>

        <div className="course-directory-grid">
          {semCourses.map((c) => {
            const ready = isSuiteAuthored(c.id);
            const active = c.id === course.id;
            return (
              <button
                key={c.id}
                type="button"
                className={`directory-card${active ? ' is-active' : ''}`}
                onClick={() => {
                  onSelectCourse(c.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <div className="directory-card-top">
                  <span className="directory-code tabular">{c.code}</span>
                  <span className={`ledger-pill${ready ? ' is-valid' : ''}`}>
                    {ready ? 'Full Suite' : c.type}
                  </span>
                </div>
                <div className="directory-title">{c.title}</div>
                <div className="directory-meta tabular">
                  {c.units.length} Units · {c.credits} Credits
                  {c.cbcsEquivalent ? ` · ${c.cbcsEquivalent}` : ''}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

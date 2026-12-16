import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Languages,
  Lightbulb,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type {
  CatalogCourse,
  CourseStudySuite,
  DifficultyTier,
  ReadingGuideItem,
  SemesterNumber,
} from '../../types/duSuite';
import type { StudyLanguage, WorkspaceTab } from '../../utils/storage';
import { isSuiteAuthored } from '../../data/suiteRegistry';
import { RichText } from '../RichText';

interface OverviewSyllabusViewProps {
  course: CatalogCourse;
  suite: CourseStudySuite | null;
  allCourses: CatalogCourse[];
  onSelectCourse: (courseId: string) => void;
  onNavigateTab: (tab: WorkspaceTab) => void;
  language: StudyLanguage;
  onToggleLanguage: () => void;
}

type SyllabusReadingMode = 'complete' | 'basics' | 'outline';

const TIER_CLASS: Record<DifficultyTier, string> = {
  Basic: 'is-valid',
  Intermediate: 'is-accent',
  Advanced: 'is-warn',
  Expert: 'is-danger',
};

const TIER_ORDER: Record<DifficultyTier, number> = {
  Basic: 0,
  Intermediate: 1,
  Advanced: 2,
  Expert: 3,
};

function cleanSyllabusLines(rawItems: string[]): string[] {
  const out: string[] = [];
  for (const item of rawItems) {
    const trimmed = item.trim().replace(/^[●•◦▪]\s*/, '');
    if (!trimmed) continue;
    if (
      /^(?:\(?\d*\s*(?:\+\s*\d+)?\s*(?:Hrs?|Hours?)\)?|\d+\.\s*MAIN COURSE STRUCTURE|of this course are as follows:?)$/i.test(
        trimmed,
      )
    ) {
      continue;
    }
    const prev = out[out.length - 1];
    const isContinuation =
      prev &&
      !/[.:?!]$/.test(prev) &&
      (/^[a-z]/.test(trimmed) || /^(?:and|or|of|the|in|to|for|with|on|at|from|as|follows:?)\b/i.test(trimmed));
    if (isContinuation) {
      out[out.length - 1] = `${prev} ${trimmed}`.replace(/\s+/g, ' ').replace(/(?:\s*\.)+$/, '.');
    } else {
      out.push(trimmed.replace(/(?:\s*\.)+$/, '.'));
    }
  }
  return out;
}

function cleanUnitTitle(title: string): string {
  return title.replace(/\s*\(\d+\s*weeks?,?\s*\d*\s*$/i, '').trim();
}

function matchReadingGuide(
  readingText: string,
  idx: number,
  guides?: ReadingGuideItem[],
): ReadingGuideItem | null {
  if (!guides || guides.length === 0) return null;
  if (guides[idx]) return guides[idx];
  const lower = readingText.toLowerCase();
  return (
    guides.find((g) => {
      const surname = g.citation.split(/[,(\s]/)[0]?.toLowerCase() ?? '';
      return surname.length >= 3 && lower.includes(surname);
    }) ?? null
  );
}

export function OverviewSyllabusView({
  course,
  suite,
  allCourses,
  onSelectCourse,
  onNavigateTab,
  language,
  onToggleLanguage,
}: OverviewSyllabusViewProps) {
  const [specimenPick, setSpecimenPick] = useState<number | null>(null);
  const [openUnits, setOpenUnits] = useState<Set<number>>(() => new Set([1]));
  const [readingMode, setReadingMode] = useState<SyllabusReadingMode>('complete');
  const [activeSemGrid, setActiveSemGrid] = useState<SemesterNumber>(course.semester);

  const isHi = language === 'hi';
  const specimen = suite?.assessments.mcqs[0] ?? null;
  const semCourses = allCourses.filter((c) => c.semester === activeSemGrid);

  const cleanedObjectives = useMemo(() => cleanSyllabusLines(course.objectives), [course.objectives]);
  const cleanedOutcomes = useMemo(
    () => cleanSyllabusLines(course.learningOutcomes),
    [course.learningOutcomes],
  );

  const toggleUnit = (unitNum: number) => {
    setOpenUnits((prev) => {
      const next = new Set(prev);
      if (next.has(unitNum)) next.delete(unitNum);
      else next.add(unitNum);
      return next;
    });
  };

  const allUnitsOpen = course.units.length > 0 && course.units.every((u) => openUnits.has(u.unitNumber));

  const toggleExpandAllUnits = () => {
    if (allUnitsOpen) {
      setOpenUnits(new Set([1]));
    } else {
      setOpenUnits(new Set(course.units.map((u) => u.unitNumber)));
    }
  };

  return (
    <div className="workbench-stack">
      {suite ? (
        <>
          <section className="surface-panel orientation-panel">
            {(suite.orientation.simpleOverview || suite.orientation.simpleOverviewHi) && (
              <div className="simple-primer-box">
                <div className="simple-primer-head-row">
                  <div className="simple-primer-head">
                    <Lightbulb size={15} />
                    <span>
                      {isHi
                        ? 'सरल हिंदी में पूरी समझ · Big Picture (English Terms Preserved)'
                        : 'In Simple English · Big Picture Before Any Jargon'}
                    </span>
                  </div>
                  <button
                    type="button"
                    className={`lang-inline-chip${isHi ? ' is-active' : ''}`}
                    onClick={onToggleLanguage}
                  >
                    <Languages size={13} />
                    {isHi ? 'English में पढ़ें' : 'हिंदी + EN में समझें'}
                  </button>
                </div>

                {isHi && suite.orientation.simpleOverviewHi ? (
                  <>
                    <p className="prose-body">
                      <RichText text={suite.orientation.simpleOverviewHi} />
                    </p>
                    {suite.orientation.simpleOverview && (
                      <details className="bilingual-peek">
                        <summary>English Simple Summary भी देखें (Compare English)</summary>
                        <p className="prose-body prose-sub" style={{ marginTop: 6 }}>
                          <RichText text={suite.orientation.simpleOverview} />
                        </p>
                      </details>
                    )}
                  </>
                ) : (
                  suite.orientation.simpleOverview && (
                    <p className="prose-body">
                      <RichText text={suite.orientation.simpleOverview} />
                    </p>
                  )
                )}
              </div>
            )}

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
                <code>{course.sourcePdf}</code> (pp. {course.pageRange}).
              </p>
            </div>
            <span className="ledger-pill is-accent">
              <Sparkles size={12} /> Syllabus Archive
            </span>
          </div>
        </section>
      )}

      <section className="surface-panel" aria-label="Official DU Syllabus Units and Complete Study Reader">
        <div className="section-head-row">
          <div>
            <h2 className="section-title">
              {isHi
                ? 'Complete Syllabus Reader · सरल हिंदी + English (Basics → Deep)'
                : 'Complete Syllabus Reader — Unit by Unit (Basics → Deep)'}
            </h2>
            <p className="section-sub tabular">
              Source: {course.sourcePdf} (pp. {course.pageRange}) · {course.units.length} Official Units ·{' '}
              {isHi
                ? 'सरल हिंदी और English conceptual शब्दों के साथ पूरी तैयारी'
                : 'Plain-English Explanations Paired with Readings'}
            </p>
          </div>
          <span className="ledger-pill is-accent">
            <BookOpenCheck size={12} /> {isHi ? 'हिंदी + EN Bilingual' : 'Full Guided Reader'}
          </span>
        </div>

        <div className="syllabus-toolbar">
          <div className="filter-group" role="group" aria-label="Syllabus reading depth">
            <button
              type="button"
              className={`filter-pill${readingMode === 'complete' ? ' is-active' : ''}`}
              onClick={() => setReadingMode('complete')}
            >
              {isHi ? 'Complete (Basics → Deep · हिंदी + EN)' : 'Complete Guide (Basics → Deep)'}
            </button>
            <button
              type="button"
              className={`filter-pill${readingMode === 'basics' ? ' is-active' : ''}`}
              onClick={() => setReadingMode('basics')}
            >
              {isHi ? 'आसान Basics (सरल हिंदी)' : 'Simple English & Basics Only'}
            </button>
            <button
              type="button"
              className={`filter-pill${readingMode === 'outline' ? ' is-active' : ''}`}
              onClick={() => setReadingMode('outline')}
            >
              DU PDF Outline Only
            </button>
          </div>

          <div className="filter-group">
            <button
              type="button"
              className={`filter-pill${isHi ? ' is-active' : ''}`}
              onClick={onToggleLanguage}
            >
              <Languages size={13} style={{ marginRight: 4, verticalAlign: -2 }} />
              {isHi ? 'हिंदी + EN On' : 'सरल हिंदी On करें'}
            </button>
            <button type="button" className="btn btn-ghost-surface btn-sm" onClick={toggleExpandAllUnits}>
              {allUnitsOpen ? 'Collapse to Unit 1' : `Expand All ${course.units.length} Units`}
            </button>
          </div>
        </div>

        {(cleanedObjectives.length > 0 || cleanedOutcomes.length > 0) && (
          <div className="syllabus-meta-grid">
            {cleanedObjectives.length > 0 && (
              <div className="concept-slot">
                <div className="field-label">Course Objectives</div>
                <ul className="syllabus-list">
                  {cleanedObjectives.slice(0, 6).map((obj, i) => (
                    <li key={i}>{obj}</li>
                  ))}
                </ul>
              </div>
            )}
            {cleanedOutcomes.length > 0 && (
              <div className="concept-slot">
                <div className="field-label">Learning Outcomes</div>
                <ul className="syllabus-list">
                  {cleanedOutcomes.slice(0, 6).map((lo, i) => (
                    <li key={i}>{lo}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="units-accordion">
          {course.units.map((u) => {
            const expanded = openUnits.has(u.unitNumber);
            const unitStudy = suite?.unitsContent.find((m) => m.unitNumber === u.unitNumber) ?? null;
            const orderedConcepts = unitStudy
              ? [...unitStudy.concepts].sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier])
              : [];
            const cleanedTopics = cleanSyllabusLines(u.topics);
            const cleanedReadings = cleanSyllabusLines(u.essentialReadings);

            return (
              <div key={u.unitNumber} className="unit-card">
                <button
                  type="button"
                  className="unit-card-toggle"
                  onClick={() => toggleUnit(u.unitNumber)}
                  aria-expanded={expanded}
                >
                  <div className="unit-card-head">
                    <span className="unit-badge tabular">Unit {u.unitNumber}</span>
                    <span className="unit-title">{cleanUnitTitle(u.title)}</span>
                    {u.duration && <span className="unit-dur tabular">{u.duration}</span>}
                  </div>
                  {expanded ? <ChevronDown size={17} /> : <ChevronRight size={17} />}
                </button>

                {expanded && (
                  <div className="unit-card-body">
                    {unitStudy && readingMode !== 'outline' && (
                      <div className="simple-primer-box">
                        <div className="simple-primer-head">
                          <Lightbulb size={14} />
                          <span>
                            {isHi
                              ? `Step 1 · Unit ${u.unitNumber} को सरल हिंदी में समझें (English Terms Included)`
                              : `Step 1 · Understand Unit ${u.unitNumber} in Simple English (Basics)`}
                          </span>
                        </div>

                        {isHi && unitStudy.simpleIntroHi ? (
                          <>
                            <p className="prose-body">
                              <RichText text={unitStudy.simpleIntroHi} />
                            </p>
                            <details className="bilingual-peek">
                              <summary>English Intro &amp; Unit Overview देखें (Compare English)</summary>
                              <div style={{ marginTop: 6 }}>
                                {unitStudy.simpleIntro && (
                                  <p className="prose-body prose-sub">
                                    <RichText text={unitStudy.simpleIntro} />
                                  </p>
                                )}
                                <p className="prose-body prose-sub" style={{ marginTop: 6 }}>
                                  <RichText text={unitStudy.whatThisUnitCovers} />
                                </p>
                              </div>
                            </details>
                          </>
                        ) : (
                          <>
                            {unitStudy.simpleIntro && (
                              <p className="prose-body">
                                <RichText text={unitStudy.simpleIntro} />
                              </p>
                            )}
                            <p className={`prose-body${unitStudy.simpleIntro ? ' prose-sub' : ''}`}>
                              <RichText text={unitStudy.whatThisUnitCovers} />
                            </p>
                          </>
                        )}

                        {unitStudy.technicalLexicon.length > 0 && (
                          <div className="mini-glossary-wrap">
                            <div className="field-label">
                              {isHi
                                ? 'Key Words Made Simple · मुख्य Conceptual शब्द (पहले इन्हें समझें)'
                                : 'Key Words Made Simple (Read First)'}
                            </div>
                            <div className="mini-glossary-grid">
                              {unitStudy.technicalLexicon.map((lex, i) => (
                                <div key={i} className="mini-glossary-card">
                                  <div className="mini-glossary-top">
                                    <strong>{lex.term}</strong>
                                    {lex.literalMeaning && (
                                      <span className="mini-glossary-lit">{lex.literalMeaning}</span>
                                    )}
                                  </div>
                                  <p className="mini-glossary-desc">
                                    <RichText text={lex.technicalMeaning} />
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="syllabus-unit-official-grid">
                      {cleanedTopics.length > 0 && (
                        <div className="unit-block">
                          <div className="field-label">Official Syllabus Topics</div>
                          <ul className="syllabus-list">
                            {cleanedTopics.map((t, i) => (
                              <li key={i}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {cleanedReadings.length > 0 && (
                        <div className="unit-block">
                          <div className="field-label">
                            {readingMode === 'outline'
                              ? 'Essential Readings'
                              : isHi
                                ? 'Step 2 · हर Essential Reading का सरल हिंदी + Deep सार'
                                : 'Step 2 · What Each Essential Reading Actually Teaches'}
                          </div>
                          {readingMode !== 'outline' &&
                          unitStudy?.readingGuides &&
                          unitStudy.readingGuides.length > 0 ? (
                            <div className="reading-guide-stack">
                              {cleanedReadings.map((r, i) => {
                                const guide = matchReadingGuide(r, i, unitStudy.readingGuides);
                                return (
                                  <div key={i} className="reading-guide-card">
                                    <div className="reading-guide-citation">{r}</div>
                                    {guide && (
                                      <div className="reading-guide-notes">
                                        {isHi && guide.simpleTakeawayHi ? (
                                          <>
                                            <p className="prose-body">
                                              <strong>सरल हिंदी में: </strong>
                                              <RichText text={guide.simpleTakeawayHi} />
                                            </p>
                                            {readingMode === 'complete' && guide.deepInsightHi && (
                                              <p className="prose-body prose-sub">
                                                <strong>गहरी बात (Deep Insight): </strong>
                                                <RichText text={guide.deepInsightHi} />
                                              </p>
                                            )}
                                            <details className="bilingual-peek">
                                              <summary>English Notes देखें</summary>
                                              <div style={{ marginTop: 6 }}>
                                                <p className="prose-body prose-sub">
                                                  <strong>In Simple English: </strong>
                                                  <RichText text={guide.simpleTakeaway} />
                                                </p>
                                                {readingMode === 'complete' && (
                                                  <p className="prose-body prose-sub" style={{ marginTop: 4 }}>
                                                    <strong>Deeper Philosophical Point: </strong>
                                                    <RichText text={guide.deepInsight} />
                                                  </p>
                                                )}
                                              </div>
                                            </details>
                                          </>
                                        ) : (
                                          <>
                                            <p className="prose-body">
                                              <strong>In Simple English: </strong>
                                              <RichText text={guide.simpleTakeaway} />
                                            </p>
                                            {readingMode === 'complete' && (
                                              <p className="prose-body prose-sub">
                                                <strong>Deeper Philosophical Point: </strong>
                                                <RichText text={guide.deepInsight} />
                                              </p>
                                            )}
                                          </>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            <ul className="syllabus-list">
                              {cleanedReadings.map((r, i) => (
                                <li key={i}>{r}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>

                    {unitStudy && readingMode !== 'outline' && orderedConcepts.length > 0 && (
                      <div className="syllabus-reader-block">
                        <div className="field-label">
                          {isHi
                            ? readingMode === 'basics'
                              ? 'Step 3 · हर Concept सरल हिंदी में (Basics + Everyday Examples)'
                              : 'Step 3 · हर Concept Basics से Deep तक (सरल हिंदी + English Comparison)'
                            : readingMode === 'basics'
                              ? 'Step 3 · Core Ideas & Everyday Examples (Basics)'
                              : 'Step 3 · Complete Concept Walkthrough (From Simple Basics to Deep Mastery)'}
                        </div>
                        <div className="syllabus-concept-stack">
                          {orderedConcepts.map((c, idx) => (
                            <article key={c.id} className="syllabus-concept-card">
                              <div className="syllabus-concept-head">
                                <span className={`ledger-pill ${TIER_CLASS[c.tier]}`}>{c.tier}</span>
                                <h3 className="syllabus-concept-title">
                                  {idx + 1}. <RichText text={c.name} />
                                </h3>
                              </div>

                              {isHi && c.simpleBasicsHi && (
                                <div className="simple-primer-box">
                                  <div className="concept-slot">
                                    <div className="field-label">सरल हिंदी · आसान समझ (Basics &amp; Example)</div>
                                    <p className="prose-body">
                                      <RichText text={c.simpleBasicsHi} />
                                    </p>
                                  </div>
                                  {readingMode === 'complete' && c.simpleDeepHi && (
                                    <div className="concept-slot is-mechanism">
                                      <div className="field-label">गहरी समझ · Mechanism, Objections &amp; Deep Meaning</div>
                                      <p className="prose-body">
                                        <RichText text={c.simpleDeepHi} />
                                      </p>
                                    </div>
                                  )}
                                </div>
                              )}

                              {isHi && c.simpleBasicsHi ? (
                                <details className="bilingual-peek">
                                  <summary>
                                    Full English Explanation देखें (Original Layers 1–{readingMode === 'complete' ? '5' : '2'})
                                  </summary>
                                  <div className="syllabus-concept-layers" style={{ marginTop: 8 }}>
                                    <div className="concept-slot">
                                      <div className="field-label">Start Here · The Idea in Simple Words</div>
                                      <p className="prose-body">
                                        <RichText text={c.layer1_whatIsIt} />
                                      </p>
                                    </div>
                                    <div className="concept-slot is-analogy">
                                      <div className="field-label">Why It Matters &amp; Everyday Example</div>
                                      <p className="prose-body">
                                        <RichText text={c.layer2_whyItMattersAndAnalogy} />
                                      </p>
                                    </div>
                                    {readingMode === 'complete' && (
                                      <>
                                        <div className="concept-slot is-mechanism">
                                          <div className="field-label">Deep Dive · How It Works Step by Step</div>
                                          <p className="prose-body">
                                            <RichText text={c.layer3_deepMechanism} />
                                          </p>
                                        </div>
                                        <div className="concept-slot is-nuance">
                                          <div className="field-label">Critics &amp; Debate · Objections and Replies</div>
                                          <p className="prose-body">
                                            <RichText text={c.layer4_dialecticalObjections} />
                                          </p>
                                        </div>
                                        <div className="concept-slot is-trap">
                                          <div className="field-label">Scholarly Mastery &amp; Common Confusions</div>
                                          <p className="prose-body">
                                            <RichText text={c.layer5_expertFrontierAndTrap} />
                                          </p>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                </details>
                              ) : (
                                <div className="syllabus-concept-layers">
                                  <div className="concept-slot">
                                    <div className="field-label">Start Here · The Idea in Simple Words</div>
                                    <p className="prose-body">
                                      <RichText text={c.layer1_whatIsIt} />
                                    </p>
                                  </div>

                                  <div className="concept-slot is-analogy">
                                    <div className="field-label">Why It Matters &amp; Everyday Example</div>
                                    <p className="prose-body">
                                      <RichText text={c.layer2_whyItMattersAndAnalogy} />
                                    </p>
                                  </div>

                                  {readingMode === 'complete' && (
                                    <>
                                      <div className="concept-slot is-mechanism">
                                        <div className="field-label">Deep Dive · How It Works Step by Step</div>
                                        <p className="prose-body">
                                          <RichText text={c.layer3_deepMechanism} />
                                        </p>
                                      </div>

                                      <div className="concept-slot is-nuance">
                                        <div className="field-label">Critics &amp; Debate · Objections and Replies</div>
                                        <p className="prose-body">
                                          <RichText text={c.layer4_dialecticalObjections} />
                                        </p>
                                      </div>

                                      <div className="concept-slot is-trap">
                                        <div className="field-label">Scholarly Mastery &amp; Common Confusions</div>
                                        <p className="prose-body">
                                          <RichText text={c.layer5_expertFrontierAndTrap} />
                                        </p>
                                      </div>
                                    </>
                                  )}
                                </div>
                              )}

                              <div className="recall-anchor-bar">
                                <strong>Quick Memory Summary:</strong>{' '}
                                <RichText text={c.recallAnchor} />
                              </div>
                            </article>
                          ))}
                        </div>
                      </div>
                    )}

                    {unitStudy &&
                      readingMode === 'complete' &&
                      unitStudy.argumentReconstructions.length > 0 && (
                        <div className="syllabus-reader-block">
                          <div className="field-label">
                            Step 4 · Core Philosophical Arguments in Step-by-Step Form
                          </div>
                          <div className="syllabus-arg-grid">
                            {unitStudy.argumentReconstructions.map((arg) => (
                              <article key={arg.id} className="syllabus-concept-card">
                                <div className="syllabus-concept-head">
                                  <span className="ledger-pill is-accent">{arg.proponent}</span>
                                  <h4 className="syllabus-concept-title">
                                    <RichText text={arg.title} />
                                  </h4>
                                </div>
                                <ol className="syllabus-list">
                                  {arg.premises.map((p, pi) => (
                                    <li key={pi}>
                                      <RichText text={p} />
                                    </li>
                                  ))}
                                </ol>
                                <div className="concept-slot is-mechanism">
                                  <div className="field-label">Reasoning Link &amp; Conclusion</div>
                                  <p className="prose-body">
                                    <RichText text={arg.bridgeRule} /> →{' '}
                                    <strong>
                                      <RichText text={arg.conclusion} />
                                    </strong>
                                  </p>
                                </div>
                                <div className="concept-slot is-nuance">
                                  <div className="field-label">Objection &amp; Reply</div>
                                  <p className="prose-body">
                                    <strong>Objection:</strong> <RichText text={arg.classicObjection} />
                                  </p>
                                  <p className="prose-body prose-sub">
                                    <strong>Reply:</strong> <RichText text={arg.counterReply} />
                                  </p>
                                </div>
                              </article>
                            ))}
                          </div>
                        </div>
                      )}

                    {unitStudy && (
                      <div className="action-row" style={{ paddingTop: 4 }}>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => onNavigateTab('mcq')}
                        >
                          Practice MCQs <ArrowRight size={13} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost-surface btn-sm"
                          onClick={() => onNavigateTab('matching')}
                        >
                          Match Columns
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost-surface btn-sm"
                          onClick={() => onNavigateTab('written')}
                        >
                          Model Written Q&amp;As
                        </button>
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
              {cleanSyllabusLines(course.suggestedReadings)
                .slice(0, 14)
                .map((r, i) => (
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

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  Compass,
  Languages,
  Lightbulb,
  Search,
  Sparkles,
  User,
} from 'lucide-react';
import type { SemesterNumber } from '../../types/duSuite';
import type { PhilosopherProfile, PhilosopherTradition } from '../../types/philosopher';
import {
  SEMESTER_PHILOSOPHER_COUNTS,
  TOTAL_PHILOSOPHER_COUNT,
  loadAllPhilosophers,
  loadSemesterPhilosophers,
} from '../../data/philosopherRegistry';
import type { StudyLanguage } from '../../utils/storage';
import { RichText } from '../RichText';

interface PhilosophersViewProps {
  initialSemester: SemesterNumber;
  language: StudyLanguage;
  onToggleLanguage: () => void;
  onJumpToCourse: (courseId: string) => void;
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(/\(.*?\)/g, '')
    .replace(/[&–—]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (cleaned.length === 0) return 'Φ';
  if (cleaned.length === 1) return cleaned[0].slice(0, 2).toUpperCase();
  return (cleaned[0][0] + cleaned[cleaned.length - 1][0]).toUpperCase();
}

export function PhilosophersView({
  initialSemester,
  language,
  onToggleLanguage,
  onJumpToCourse,
}: PhilosophersViewProps) {
  const [semesterFilter, setSemesterFilter] = useState<'all' | SemesterNumber>(initialSemester);
  const [traditionFilter, setTraditionFilter] = useState<'all' | PhilosopherTradition>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [profiles, setProfiles] = useState<PhilosopherProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string>('');
  const detailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const loader =
      semesterFilter === 'all'
        ? loadAllPhilosophers()
        : loadSemesterPhilosophers(semesterFilter);
    loader.then((list) => {
      if (cancelled) return;
      setProfiles(list);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [semesterFilter]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return profiles.filter((p) => {
      if (traditionFilter !== 'all' && p.tradition !== traditionFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.school.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        p.relatedCourses.some(
          (c) => c.code.toLowerCase().includes(q) || c.title.toLowerCase().includes(q),
        ) ||
        p.majorConcepts.some((c) => c.term.toLowerCase().includes(q)) ||
        p.majorWorks.some((w) => w.title.toLowerCase().includes(q))
      );
    });
  }, [profiles, traditionFilter, searchQuery]);

  useEffect(() => {
    if (filtered.length === 0) return;
    if (!filtered.some((p) => p.id === selectedId)) {
      setSelectedId(filtered[0].id);
    }
  }, [filtered, selectedId]);

  const selectedIndex = filtered.findIndex((p) => p.id === selectedId);
  const activeProfile = selectedIndex >= 0 ? filtered[selectedIndex] : filtered[0] ?? null;
  const isHi = language === 'hi';

  const handleSelectProfile = (id: string) => {
    setSelectedId(id);
    if (window.innerWidth <= 900 && detailRef.current) {
      window.setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  return (
    <div className="workbench-stack phil-explorer">
      <section className="surface-panel phil-hero-banner">
        <div className="simple-primer-head-row">
          <div>
            <span className="ledger-pill is-accent" style={{ marginBottom: 8 }}>
              {isHi
                ? 'Semester-Wise Thinker Guide · सरल हिंदी + English Terms'
                : 'DU M.A. Curriculum · Semester-Wise Thinker Studio'}
            </span>
            <h1 className="phil-hero-title">
              {isHi
                ? 'Philosophers Gallery — जीवन, रचनाएँ, विचार, Concepts और Trivia'
                : 'Philosophers Explorer — Life, Works, Concepts, Contributions & Trivia'}
            </h1>
            <p className="prose-body" style={{ marginTop: 6, maxWidth: '72ch' }}>
              {isHi
                ? 'अपना Semester चुनें और किसी भी Philosopher पर क्लिक करें — उनकी ज़िंदगी, प्रमुख किताबें, बुनियादी से गहरे Ideas, हर ज़रूरी Philosophical Concept (बिना कोई technical शब्द छोड़े), योगदान और रोचक Trivia सब आसान भाषा में समझें।'
                : 'Pick your semester and choose any philosopher from the DU M.A. syllabus to understand their life story, masterworks, big ideas, essential conceptual terms (nothing omitted), lasting contributions, and memorable historical trivia in clear, accessible prose.'}
            </p>
          </div>
          <button
            type="button"
            className={`lang-inline-chip${isHi ? ' is-active' : ''}`}
            onClick={onToggleLanguage}
          >
            <Languages size={14} />
            <span>{isHi ? 'हिंदी + EN सक्रिय · Switch to EN' : 'सरल हिंदी + EN में पढ़ें'}</span>
          </button>
        </div>

        <div className="toolbar-row" style={{ marginTop: 16 }}>
          <div className="filter-group" role="tablist" aria-label="Pick semester">
            {([1, 2, 3, 4] as const).map((sem) => (
              <button
                key={sem}
                type="button"
                role="tab"
                aria-selected={semesterFilter === sem}
                className={`filter-pill tabular${semesterFilter === sem ? ' is-active' : ''}`}
                onClick={() => setSemesterFilter(sem)}
              >
                Semester {sem} ({SEMESTER_PHILOSOPHER_COUNTS[sem]})
              </button>
            ))}
            <button
              type="button"
              role="tab"
              aria-selected={semesterFilter === 'all'}
              className={`filter-pill tabular${semesterFilter === 'all' ? ' is-active' : ''}`}
              onClick={() => setSemesterFilter('all')}
            >
              All 4 Semesters ({TOTAL_PHILOSOPHER_COUNT})
            </button>
          </div>

          <div className="workbench-search-wrap" style={{ maxWidth: 340 }}>
            <Search size={15} className="workbench-search-icon" />
            <input
              type="text"
              className="workbench-search-input"
              placeholder={
                isHi
                  ? 'Philosopher, concept, किताब या DSC/DSE खोजें...'
                  : 'Search thinker, concept, book, or DSC/DSE...'
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="toolbar-row" style={{ marginTop: 10 }}>
          <div className="filter-group">
            {(['all', 'Indian', 'Western', 'Asian & Comparative'] as const).map((trad) => (
              <button
                key={trad}
                type="button"
                className={`filter-pill${traditionFilter === trad ? ' is-active' : ''}`}
                onClick={() => setTraditionFilter(trad)}
              >
                {trad === 'all' ? 'All Traditions' : trad}
              </button>
            ))}
          </div>
          <span className="exam-stats tabular">
            {loading
              ? 'Loading thinkers...'
              : `Showing ${filtered.length} philosopher${filtered.length === 1 ? '' : 's'}`}
          </span>
        </div>
      </section>

      {!loading && filtered.length === 0 ? (
        <div className="surface-panel empty-state">
          No philosophers matched your filter. Try clearing the search or switching semester.
        </div>
      ) : (
        <>
          <section aria-label="Choose a philosopher">
            <div className="phil-selector-grid">
              {filtered.map((p) => {
                const isSelected = activeProfile?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={`phil-card-btn${isSelected ? ' is-selected' : ''}`}
                    onClick={() => handleSelectProfile(p.id)}
                    aria-pressed={isSelected}
                  >
                    <div className="phil-card-top">
                      <span className="phil-monogram tabular" aria-hidden="true">
                        {getInitials(p.name)}
                      </span>
                      <div className="phil-card-meta">
                        <span className="phil-card-name">{p.name}</span>
                        <span className="phil-card-era">
                          {p.era} · {p.school}
                        </span>
                      </div>
                    </div>
                    <p className="phil-card-tagline">
                      {isHi ? p.taglineHi : p.tagline}
                    </p>
                    <div className="phil-card-chips">
                      <span className="ledger-pill tabular">Sem {p.semester}</span>
                      <span className="ledger-pill">{p.tradition}</span>
                      {p.relatedCourses.slice(0, 2).map((c) => (
                        <span key={c.courseId} className="ledger-pill is-accent tabular">
                          {c.code}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {activeProfile && (
            <article ref={detailRef} className="surface-panel phil-profile-sheet">
              <header className="phil-profile-head">
                <div className="phil-profile-identity">
                  <div className="phil-profile-monogram" aria-hidden="true">
                    {getInitials(activeProfile.name)}
                  </div>
                  <div>
                    <div className="filter-group" style={{ marginBottom: 8 }}>
                      <span className="ledger-pill is-accent tabular">
                        Semester {activeProfile.semester}
                      </span>
                      <span className="ledger-pill">{activeProfile.tradition}</span>
                      <span className="ledger-pill">{activeProfile.school}</span>
                    </div>
                    <h2 className="phil-profile-name">{activeProfile.name}</h2>
                    <p className="phil-profile-sub">
                      {activeProfile.era} · {activeProfile.region}
                    </p>
                    <p className="phil-profile-tagline">
                      <RichText text={isHi ? activeProfile.taglineHi : activeProfile.tagline} />
                    </p>
                  </div>
                </div>

                <div className="phil-nav-controls">
                  <button
                    type="button"
                    className="btn btn-ghost-surface btn-sm"
                    disabled={selectedIndex <= 0}
                    onClick={() => {
                      if (selectedIndex > 0) setSelectedId(filtered[selectedIndex - 1].id);
                    }}
                  >
                    <ArrowLeft size={14} /> Prev
                  </button>
                  <span className="exam-stats tabular">
                    {selectedIndex + 1} / {filtered.length}
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost-surface btn-sm"
                    disabled={selectedIndex < 0 || selectedIndex >= filtered.length - 1}
                    onClick={() => {
                      if (selectedIndex >= 0 && selectedIndex < filtered.length - 1) {
                        setSelectedId(filtered[selectedIndex + 1].id);
                      }
                    }}
                  >
                    Next <ArrowRight size={14} />
                  </button>
                </div>
              </header>

              {activeProfile.memorableQuote && (
                <blockquote className="phil-quote-box">
                  <p className="phil-quote-text">“{activeProfile.memorableQuote.text}”</p>
                  <footer className="phil-quote-src">— {activeProfile.memorableQuote.source}</footer>
                </blockquote>
              )}

              <div className="phil-course-links">
                <span className="field-label" style={{ marginBottom: 0 }}>
                  {isHi ? 'DU M.A. Papers (खोलने के लिए क्लिक करें):' : 'Study in DU M.A. Papers:'}
                </span>
                <div className="filter-group">
                  {activeProfile.relatedCourses.map((c) => (
                    <button
                      key={c.courseId}
                      type="button"
                      className="phil-course-jump-btn"
                      onClick={() => onJumpToCourse(c.courseId)}
                    >
                      <BookOpen size={13} />
                      <span className="tabular">{c.code}</span>
                      <span>· {c.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="phil-sections-grid">
                <section className="phil-section-card">
                  <div className="phil-section-head">
                    <User size={16} />
                    <h3>
                      {isHi
                        ? '1. जीवन और ऐतिहासिक पृष्ठभूमि (Life & Journey)'
                        : '1. Life & Historical Journey'}
                    </h3>
                  </div>
                  <p className="prose-body">
                    <RichText
                      text={isHi ? activeProfile.lifeAndContextHi : activeProfile.lifeAndContext}
                    />
                  </p>
                  {isHi && (
                    <details className="bilingual-peek" style={{ marginTop: 10 }}>
                      <summary>English Biography भी देखें (Compare English)</summary>
                      <p className="prose-body" style={{ marginTop: 6 }}>
                        <RichText text={activeProfile.lifeAndContext} />
                      </p>
                    </details>
                  )}
                </section>

                <section className="phil-section-card">
                  <div className="phil-section-head">
                    <Compass size={16} />
                    <h3>
                      {isHi
                        ? '2. मुख्य विचार और दृष्टिकोण (Core Ideas & Worldview)'
                        : '2. Core Ideas & Big Picture'}
                    </h3>
                  </div>
                  <p className="prose-body">
                    <RichText text={isHi ? activeProfile.coreIdeasHi : activeProfile.coreIdeas} />
                  </p>
                  {isHi && (
                    <details className="bilingual-peek" style={{ marginTop: 10 }}>
                      <summary>English Core Ideas भी देखें (Compare English)</summary>
                      <p className="prose-body" style={{ marginTop: 6 }}>
                        <RichText text={activeProfile.coreIdeas} />
                      </p>
                    </details>
                  )}
                </section>
              </div>

              <section className="phil-section-block">
                <div className="phil-section-head">
                  <BookMarked size={16} />
                  <h3>
                    {isHi
                      ? `3. प्रमुख रचनाएँ और किताबें (Major Works · ${activeProfile.majorWorks.length})`
                      : `3. Major Works & Key Texts (${activeProfile.majorWorks.length})`}
                  </h3>
                </div>
                <div className="phil-works-grid">
                  {activeProfile.majorWorks.map((w, idx) => (
                    <div key={idx} className="phil-work-card">
                      <div className="phil-work-head">
                        <h4>{w.title}</h4>
                        <span className="ledger-pill tabular">{w.yearOrEra}</span>
                      </div>
                      <p className="prose-body">
                        <RichText text={isHi ? w.easySummaryHi : w.easySummary} />
                      </p>
                      {isHi && (
                        <details className="bilingual-peek" style={{ marginTop: 8 }}>
                          <summary>English Summary भी देखें</summary>
                          <p className="prose-body" style={{ marginTop: 5 }}>
                            <RichText text={w.easySummary} />
                          </p>
                        </details>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section className="phil-section-block">
                <div className="phil-section-head">
                  <Lightbulb size={16} />
                  <h3>
                    {isHi
                      ? `4. प्रमुख दार्शनिक Concepts — आसान से गहरी समझ (${activeProfile.majorConcepts.length} Key Terms)`
                      : `4. Major Philosophical Concepts — Easy to Deep (${activeProfile.majorConcepts.length} Key Terms)`}
                  </h3>
                </div>
                <div className="phil-concepts-grid">
                  {activeProfile.majorConcepts.map((c, idx) => (
                    <div key={idx} className="phil-concept-card">
                      <div className="phil-concept-term-row">
                        <span className="option-letter tabular">{idx + 1}</span>
                        <h4>
                          <RichText text={c.term} />
                        </h4>
                      </div>
                      {isHi ? (
                        <>
                          <div className="simple-primer-box" style={{ margin: '10px 0 8px' }}>
                            <div className="field-label" style={{ color: 'var(--accent-primary)' }}>
                              सरल हिंदी में समझ (English Terms Included)
                            </div>
                            <p className="prose-body" style={{ marginTop: 4 }}>
                              <RichText text={c.simpleHi} />
                            </p>
                          </div>
                          <details className="bilingual-peek">
                            <summary>English Easy + Deep Explanation भी देखें</summary>
                            <div style={{ marginTop: 8, display: 'grid', gap: 8 }}>
                              <p className="prose-body">
                                <strong>Easy Way:</strong> <RichText text={c.plainMeaning} />
                              </p>
                              <p className="prose-body">
                                <strong>Deep Meaning:</strong>{' '}
                                <RichText text={c.deepSignificance} />
                              </p>
                            </div>
                          </details>
                        </>
                      ) : (
                        <div className="phil-concept-layers">
                          <div className="concept-slot">
                            <div className="field-label">Easy Understanding &amp; Example</div>
                            <p className="prose-body">
                              <RichText text={c.plainMeaning} />
                            </p>
                          </div>
                          <div className="concept-slot is-mechanism">
                            <div className="field-label">Deep Philosophical Significance</div>
                            <p className="prose-body">
                              <RichText text={c.deepSignificance} />
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <div className="phil-sections-grid">
                <section className="phil-section-card is-contrib">
                  <div className="phil-section-head">
                    <Award size={16} />
                    <h3>
                      {isHi
                        ? '5. दार्शनिक योगदान और प्रभाव (Major Contributions)'
                        : '5. Lasting Contributions & Philosophical Impact'}
                    </h3>
                  </div>
                  <p className="prose-body">
                    <RichText
                      text={isHi ? activeProfile.contributionsHi : activeProfile.contributions}
                    />
                  </p>
                  {isHi && (
                    <details className="bilingual-peek" style={{ marginTop: 10 }}>
                      <summary>English Contributions भी देखें (Compare English)</summary>
                      <p className="prose-body" style={{ marginTop: 6 }}>
                        <RichText text={activeProfile.contributions} />
                      </p>
                    </details>
                  )}
                </section>

                <section className="phil-section-card is-trivia">
                  <div className="phil-section-head">
                    <Sparkles size={16} />
                    <h3>
                      {isHi
                        ? '6. रोचक तथ्य और अनसुनी बातें (Fascinating Trivia)'
                        : '6. Fascinating Trivia & Human Moments'}
                    </h3>
                  </div>
                  <ul className="phil-trivia-list">
                    {(isHi ? activeProfile.triviaHi : activeProfile.trivia).map((fact, idx) => (
                      <li key={idx}>
                        <RichText text={fact} />
                      </li>
                    ))}
                  </ul>
                  {isHi && (
                    <details className="bilingual-peek" style={{ marginTop: 10 }}>
                      <summary>English Trivia भी देखें</summary>
                      <ul className="phil-trivia-list" style={{ marginTop: 8 }}>
                        {activeProfile.trivia.map((fact, idx) => (
                          <li key={idx}>
                            <RichText text={fact} />
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </section>
              </div>
            </article>
          )}
        </>
      )}
    </div>
  );
}

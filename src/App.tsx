import { useCallback, useEffect, useMemo, useState } from 'react';
import { COURSE_BY_ID, SYLLABUS_CATALOG } from './data/syllabusIndex';
import { isSuiteAuthored, loadStudySuite } from './data/suiteRegistry';
import type { CourseStudySuite } from './types/duSuite';
import {
  DESKTOP_WIDTH_VALUES,
  HEADING_FONT_VALUES,
  READING_FONT_VALUES,
  READING_LEADING_VALUES,
  READING_MEASURE_VALUES,
  READING_SIZE_VALUES,
  getCourseProgress,
  loadActiveCourseId,
  loadLanguage,
  loadProgressMap,
  loadTheme,
  loadTypography,
  saveActiveCourseId,
  saveLanguage,
  saveProgressMap,
  saveTheme,
  saveTypography,
  type ProgressMap,
  type StudyLanguage,
  type ThemeId,
  type TypographySettings,
  type WorkspaceTab,
} from './utils/storage';
import { TopBar } from './components/TopBar';
import { CourseDrawer } from './components/CourseDrawer';
import { SyllabusDrawer } from './components/SyllabusDrawer';
import { CourseHeader } from './components/workbench/CourseHeader';
import { OverviewSyllabusView } from './components/workbench/OverviewSyllabusView';
import { LayeredConceptsView } from './components/workbench/LayeredConceptsView';
import { ArgumentsLexiconView } from './components/workbench/ArgumentsLexiconView';
import { McqLabView } from './components/workbench/McqLabView';
import { MatchingLabView } from './components/workbench/MatchingLabView';
import { WrittenQAsView } from './components/workbench/WrittenQAsView';
import { PhilosophersView } from './components/workbench/PhilosophersView';

export function App() {
  const validIds = useMemo(() => SYLLABUS_CATALOG.map((c) => c.id), []);
  const [theme, setTheme] = useState<ThemeId>(() => loadTheme());
  const [language, setLanguage] = useState<StudyLanguage>(() => loadLanguage());
  const [typography, setTypography] = useState<TypographySettings>(() => loadTypography());
  const [activeCourseId, setActiveCourseId] = useState<string>(() => loadActiveCourseId(validIds));
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('overview');
  const [progressMap, setProgressMap] = useState<ProgressMap>(() => loadProgressMap());
  const [suiteCache, setSuiteCache] = useState<Record<string, CourseStudySuite | null>>({});
  const [courseDrawerOpen, setCourseDrawerOpen] = useState(false);
  const [syllabusDrawerOpen, setSyllabusDrawerOpen] = useState(false);

  const course = COURSE_BY_ID[activeCourseId] ?? SYLLABUS_CATALOG[0];
  const suite = suiteCache[activeCourseId] ?? null;
  const hasStudySuite = isSuiteAuthored(activeCourseId);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveLanguage(language);
  }, [language]);

  useEffect(() => {
    const root = document.documentElement;
    const proseFont = READING_FONT_VALUES[typography.font];
    const headingFont =
      typography.headingFont === 'match'
        ? proseFont
        : HEADING_FONT_VALUES[typography.headingFont];
    root.style.setProperty('--reading-font', proseFont);
    root.style.setProperty('--heading-font', headingFont);
    root.style.setProperty('--reading-scale', READING_SIZE_VALUES[typography.size]);
    root.style.setProperty('--reading-leading', READING_LEADING_VALUES[typography.leading]);
    root.style.setProperty('--reading-measure', READING_MEASURE_VALUES[typography.measure]);
    root.style.setProperty('--workbench-max-width', DESKTOP_WIDTH_VALUES[typography.layoutWidth]);
    saveTypography(typography);
  }, [typography]);

  useEffect(() => {
    saveProgressMap(progressMap);
  }, [progressMap]);

  useEffect(() => {
    saveActiveCourseId(activeCourseId);
    const desired = `#course=${activeCourseId}`;
    if (window.location.hash !== desired) {
      window.history.replaceState(null, '', desired);
    }
  }, [activeCourseId]);

  useEffect(() => {
    const onHashChange = () => {
      const nextId = loadActiveCourseId(validIds);
      if (nextId !== activeCourseId) {
        setActiveCourseId(nextId);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [activeCourseId, validIds]);

  useEffect(() => {
    if (!hasStudySuite) {
      setActiveTab('overview');
    }
    if (activeCourseId in suiteCache) return;
    let cancelled = false;
    loadStudySuite(activeCourseId).then((loaded) => {
      if (!cancelled) {
        setSuiteCache((prev) => ({ ...prev, [activeCourseId]: loaded }));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeCourseId, hasStudySuite, suiteCache]);

  // ⌘K / Ctrl+K opens curriculum drawer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCourseDrawerOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setCourseDrawerOpen(false);
        setSyllabusDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const courseProgress = getCourseProgress(progressMap, activeCourseId);

  const handleSelectMcq = useCallback(
    (qId: string, optionIdx: number) => {
      setProgressMap((prev) => {
        const cur = getCourseProgress(prev, activeCourseId);
        return {
          ...prev,
          [activeCourseId]: {
            ...cur,
            mcqAnswers: { ...cur.mcqAnswers, [qId]: optionIdx },
          },
        };
      });
    },
    [activeCourseId],
  );

  const handleResetMcq = useCallback(() => {
    setProgressMap((prev) => {
      const cur = getCourseProgress(prev, activeCourseId);
      return {
        ...prev,
        [activeCourseId]: { ...cur, mcqAnswers: {} },
      };
    });
  }, [activeCourseId]);

  const handleSaveMatch = useCallback(
    (setId: string, leftId: string, rightText: string) => {
      setProgressMap((prev) => {
        const cur = getCourseProgress(prev, activeCourseId);
        return {
          ...prev,
          [activeCourseId]: {
            ...cur,
            matchedSets: {
              ...cur.matchedSets,
              [setId]: { ...(cur.matchedSets[setId] ?? {}), [leftId]: rightText },
            },
          },
        };
      });
    },
    [activeCourseId],
  );

  const handleResetMatchSet = useCallback(
    (setId: string) => {
      setProgressMap((prev) => {
        const cur = getCourseProgress(prev, activeCourseId);
        const nextSets = { ...cur.matchedSets };
        delete nextSets[setId];
        return {
          ...prev,
          [activeCourseId]: { ...cur, matchedSets: nextSets },
        };
      });
    },
    [activeCourseId],
  );

  const handleToggleWritten = useCallback(
    (qaId: string) => {
      setProgressMap((prev) => {
        const cur = getCourseProgress(prev, activeCourseId);
        const exists = cur.completedWrittenIds.includes(qaId);
        return {
          ...prev,
          [activeCourseId]: {
            ...cur,
            completedWrittenIds: exists
              ? cur.completedWrittenIds.filter((x) => x !== qaId)
              : [...cur.completedWrittenIds, qaId],
          },
        };
      });
    },
    [activeCourseId],
  );

  const handleSelectTab = (tab: WorkspaceTab) => {
    if (!hasStudySuite && tab !== 'overview' && tab !== 'philosophers') {
      setActiveTab('overview');
      return;
    }
    setActiveTab(tab);
  };

  return (
    <div className="codex-shell">
      <TopBar
        course={course}
        hasStudySuite={hasStudySuite}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenCourseDrawer={() => setCourseDrawerOpen(true)}
        onOpenSyllabusDrawer={() => setSyllabusDrawerOpen(true)}
        mcqCount={suite?.assessments.mcqs.length ?? 0}
        mcqAnswered={Object.keys(courseProgress.mcqAnswers).length}
        matchCount={suite?.assessments.matchingColumns.length ?? 0}
        writtenCount={suite?.assessments.writtenQAs.length ?? 0}
        typography={typography}
        onChangeTypography={setTypography}
        theme={theme}
        onSelectTheme={setTheme}
        language={language}
        onToggleLanguage={() => setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'))}
      />

      <main className="codex-workbench">
        {activeTab !== 'philosophers' && (
          <CourseHeader
            course={course}
            suite={suite}
            onOpenDrawer={() => setCourseDrawerOpen(true)}
          />
        )}

        {activeTab === 'philosophers' && (
          <PhilosophersView
            initialSemester={course.semester}
            language={language}
            onToggleLanguage={() => setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'))}
            onJumpToCourse={(targetId) => {
              setActiveCourseId(targetId);
              setActiveTab('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'overview' && (
          <OverviewSyllabusView
            course={course}
            suite={suite}
            allCourses={SYLLABUS_CATALOG}
            onSelectCourse={setActiveCourseId}
            onNavigateTab={handleSelectTab}
            language={language}
            onToggleLanguage={() => setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'))}
          />
        )}

        {suite && activeTab === 'concepts' && (
          <LayeredConceptsView suite={suite} language={language} />
        )}
        {suite && activeTab === 'arguments' && (
          <ArgumentsLexiconView suite={suite} language={language} />
        )}
        {suite && activeTab === 'mcq' && (
          <McqLabView
            suite={suite}
            language={language}
            answers={courseProgress.mcqAnswers}
            onSelectAnswer={handleSelectMcq}
            onResetAnswers={handleResetMcq}
          />
        )}
        {suite && activeTab === 'matching' && (
          <MatchingLabView
            suite={suite}
            language={language}
            savedMatches={courseProgress.matchedSets}
            onSaveMatch={handleSaveMatch}
            onResetSet={handleResetMatchSet}
          />
        )}
        {suite && activeTab === 'written' && (
          <WrittenQAsView
            suite={suite}
            language={language}
            completedIds={courseProgress.completedWrittenIds}
            onToggleCompleted={handleToggleWritten}
          />
        )}
      </main>

      <CourseDrawer
        open={courseDrawerOpen}
        onClose={() => setCourseDrawerOpen(false)}
        courses={SYLLABUS_CATALOG}
        activeCourseId={activeCourseId}
        onSelectCourse={setActiveCourseId}
        theme={theme}
        onSelectTheme={setTheme}
      />

      <SyllabusDrawer
        open={syllabusDrawerOpen}
        onClose={() => setSyllabusDrawerOpen(false)}
        course={course}
        allCourses={SYLLABUS_CATALOG}
        onSelectCourse={setActiveCourseId}
      />
    </div>
  );
}

export default App;

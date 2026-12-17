import { BookOpen, ChevronDown, Columns3, FileText, GitBranch, Languages, Layers, ListChecks, Scale, Users } from 'lucide-react';
import type { CatalogCourse } from '../types/duSuite';
import type { StudyLanguage, ThemeId, TypographySettings, WorkspaceTab } from '../utils/storage';
import { TypographyPopover } from './TypographyPopover';

interface TopBarProps {
  course: CatalogCourse;
  hasStudySuite: boolean;
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  onOpenCourseDrawer: () => void;
  onOpenSyllabusDrawer: () => void;
  mcqCount: number;
  mcqAnswered: number;
  matchCount: number;
  writtenCount: number;
  typography: TypographySettings;
  onChangeTypography: (next: TypographySettings) => void;
  theme: ThemeId;
  onSelectTheme: (t: ThemeId) => void;
  language: StudyLanguage;
  onToggleLanguage: () => void;
}

export function TopBar({
  course,
  hasStudySuite,
  activeTab,
  onSelectTab,
  onOpenCourseDrawer,
  onOpenSyllabusDrawer,
  mcqCount,
  mcqAnswered,
  matchCount,
  writtenCount,
  typography,
  onChangeTypography,
  theme,
  onSelectTheme,
  language,
  onToggleLanguage,
}: TopBarProps) {
  const tabs: { id: WorkspaceTab; label: string; short: string; icon: typeof BookOpen; disabled?: boolean }[] = [
    { id: 'overview', label: 'Overview', short: 'Syllabus', icon: BookOpen },
    { id: 'concepts', label: 'Concepts', short: 'Concepts', icon: Layers, disabled: !hasStudySuite },
    { id: 'arguments', label: 'Args & Lexicon', short: 'Args', icon: Scale, disabled: !hasStudySuite },
    {
      id: 'mcq',
      label: hasStudySuite ? `MCQs ${mcqAnswered}/${mcqCount}` : 'MCQs',
      short: 'MCQ',
      icon: ListChecks,
      disabled: !hasStudySuite,
    },
    {
      id: 'matching',
      label: hasStudySuite ? `Match (${matchCount})` : 'Match',
      short: 'Match',
      icon: Columns3,
      disabled: !hasStudySuite,
    },
    {
      id: 'written',
      label: hasStudySuite ? `Q&A (${writtenCount})` : 'Q&A',
      short: 'Q&A',
      icon: FileText,
      disabled: !hasStudySuite,
    },
    {
      id: 'philosophers',
      label: 'Philosophers',
      short: 'Thinkers',
      icon: Users,
    },
  ];

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <button
            type="button"
            className="brand-btn"
            onClick={onOpenCourseDrawer}
            title="Browse all 4 Semesters & 103 Papers (⌘K)"
          >
            <span className="brand-mark" aria-hidden="true">
              DU
            </span>
            <span className="brand-title">MA Philosophy</span>
          </button>

          <button
            type="button"
            className="topbar-course-pill"
            onClick={onOpenCourseDrawer}
            title="Switch Semester or Paper (⌘K)"
          >
            <span className="pill-sem tabular">S{course.semester}</span>
            <span className="pill-code tabular">{course.code}</span>
            <span className="pill-name">{course.title}</span>
            <ChevronDown size={14} strokeWidth={1.9} />
          </button>
        </div>

        <nav className="topbar-tabs" aria-label="Study modes">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`topbar-tab${active ? ' is-active' : ''}${tab.disabled ? ' is-muted-tab' : ''}`}
                onClick={() => onSelectTab(tab.id)}
              >
                <Icon size={14} strokeWidth={1.8} />
                <span className="topbar-tab-full">{tab.label}</span>
                <span className="topbar-tab-short">{tab.short}</span>
              </button>
            );
          })}
        </nav>

        <div className="topbar-right">
          <button
            type="button"
            className={`topbar-lang-pill${language === 'hi' ? ' is-active' : ''}`}
            onClick={onToggleLanguage}
            aria-pressed={language === 'hi'}
            title="Toggle Simple Hindi + English Bilingual Mode (सरल हिंदी + English terms)"
          >
            <Languages size={14} strokeWidth={1.85} />
            <span>{language === 'hi' ? 'हिंदी + EN' : 'EN / हिंदी'}</span>
          </button>
          <TypographyPopover
            settings={typography}
            onChange={onChangeTypography}
            theme={theme}
            onSelectTheme={onSelectTheme}
          />
          <button
            type="button"
            className="topbar-roadmap-pill"
            onClick={onOpenSyllabusDrawer}
            title="Roadmap, Syllabus PDF-to-MD Archive & Guidelines"
          >
            <GitBranch size={14} strokeWidth={1.85} />
            <span className="roadmap-pill-label">Archive &amp; Map</span>
          </button>
        </div>
      </div>
    </header>
  );
}

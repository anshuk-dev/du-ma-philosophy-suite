export type ThemeId = 'titanium' | 'obsidian' | 'vellum';
export type StudyLanguage = 'en' | 'hi';
export type WorkspaceTab =
  | 'overview'
  | 'concepts'
  | 'arguments'
  | 'mcq'
  | 'matching'
  | 'written'
  | 'philosophers';

export type ReadingFontId =
  | 'newsreader'
  | 'garamond'
  | 'spectral'
  | 'lora'
  | 'baskerville'
  | 'cormorant'
  | 'merriweather'
  | 'sans'
  | 'inter'
  | 'atkinson'
  | 'mono';

export type HeadingFontId =
  | 'match'
  | 'newsreader'
  | 'playfair'
  | 'cormorant'
  | 'baskerville'
  | 'garamond'
  | 'merriweather'
  | 'sans';

export type ReadingSizeId = 'compact' | 'standard' | 'comfortable' | 'large' | 'xlarge';
export type ReadingMeasureId = 'focused' | 'standard' | 'wide';
export type DesktopWidthId = 'focused' | 'wide' | 'full';
export type ReadingLeadingId = 'snug' | 'balanced' | 'airy';

export interface TypographySettings {
  font: ReadingFontId;
  headingFont: HeadingFontId;
  size: ReadingSizeId;
  measure: ReadingMeasureId;
  leading: ReadingLeadingId;
  layoutWidth: DesktopWidthId;
}

export const DEFAULT_TYPOGRAPHY: TypographySettings = {
  font: 'newsreader',
  headingFont: 'sans',
  size: 'standard',
  measure: 'standard',
  leading: 'balanced',
  layoutWidth: 'focused',
};

export const READING_FONT_VALUES: Record<ReadingFontId, string> = {
  newsreader: "'Newsreader', 'EB Garamond', Georgia, serif",
  garamond: "'EB Garamond', Georgia, serif",
  spectral: "'Spectral', Georgia, serif",
  lora: "'Lora', Georgia, serif",
  baskerville: "'Libre Baskerville', Georgia, serif",
  cormorant: "'Cormorant Garamond', Georgia, serif",
  merriweather: "'Merriweather', Georgia, serif",
  sans: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
  inter: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  atkinson: "'Atkinson Hyperlegible', sans-serif",
  mono: "'IBM Plex Mono', 'JetBrains Mono', ui-monospace, monospace",
};

export const HEADING_FONT_VALUES: Record<Exclude<HeadingFontId, 'match'>, string> = {
  newsreader: "'Newsreader', Georgia, serif",
  playfair: "'Playfair Display', Georgia, serif",
  cormorant: "'Cormorant Garamond', Georgia, serif",
  baskerville: "'Libre Baskerville', Georgia, serif",
  garamond: "'EB Garamond', Georgia, serif",
  merriweather: "'Merriweather', Georgia, serif",
  sans: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
};

export const READING_SIZE_VALUES: Record<ReadingSizeId, string> = {
  compact: '0.93',
  standard: '1',
  comfortable: '1.08',
  large: '1.16',
  xlarge: '1.25',
};

export const READING_MEASURE_VALUES: Record<ReadingMeasureId, string> = {
  focused: '56ch',
  standard: '66ch',
  wide: '76ch',
};

export const READING_LEADING_VALUES: Record<ReadingLeadingId, string> = {
  snug: '1.46',
  balanced: '1.62',
  airy: '1.78',
};

export const DESKTOP_WIDTH_VALUES: Record<DesktopWidthId, string> = {
  focused: '1160px',
  wide: '1440px',
  full: '100%',
};

export interface CourseProgress {
  mcqAnswers: Record<string, number>;
  matchedSets: Record<string, Record<string, string>>;
  completedWrittenIds: string[];
}

export type ProgressMap = Record<string, CourseProgress>;

const KEY_THEME = 'du_ma_phil_theme_v1';
const KEY_LANG = 'du_ma_phil_lang_v1';
const KEY_TYPO = 'du_ma_phil_typo_v1';
const KEY_ACTIVE_COURSE = 'du_ma_phil_active_course_v1';
const KEY_PROGRESS = 'du_ma_phil_progress_v1';

export function loadTheme(): ThemeId {
  try {
    const raw = localStorage.getItem(KEY_THEME);
    if (raw === 'titanium' || raw === 'obsidian' || raw === 'vellum') return raw;
  } catch {
    // ignore storage errors
  }
  return 'titanium';
}

export function saveTheme(theme: ThemeId): void {
  try {
    localStorage.setItem(KEY_THEME, theme);
  } catch {
    // ignore
  }
}

export function loadTypography(): TypographySettings {
  try {
    const raw = localStorage.getItem(KEY_TYPO);
    if (!raw) return DEFAULT_TYPOGRAPHY;
    const parsed = JSON.parse(raw) as Partial<TypographySettings>;
    return { ...DEFAULT_TYPOGRAPHY, ...parsed };
  } catch {
    return DEFAULT_TYPOGRAPHY;
  }
}

export function saveTypography(typo: TypographySettings): void {
  try {
    localStorage.setItem(KEY_TYPO, JSON.stringify(typo));
  } catch {
    // ignore
  }
}

export function loadActiveCourseId(validIds: string[]): string {
  try {
    const hash = window.location.hash;
    const m = hash.match(/course=([^&]+)/);
    if (m && validIds.includes(m[1])) return m[1];
    const saved = localStorage.getItem(KEY_ACTIVE_COURSE);
    if (saved && validIds.includes(saved)) return saved;
  } catch {
    // ignore
  }
  return validIds[0] || 'sem1_dsc_1';
}

export function saveActiveCourseId(id: string): void {
  try {
    localStorage.setItem(KEY_ACTIVE_COURSE, id);
  } catch {
    // ignore
  }
}

export function loadProgressMap(): ProgressMap {
  try {
    const raw = localStorage.getItem(KEY_PROGRESS);
    if (raw) return JSON.parse(raw) as ProgressMap;
  } catch {
    // ignore
  }
  return {};
}

export function saveProgressMap(map: ProgressMap): void {
  try {
    localStorage.setItem(KEY_PROGRESS, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function getCourseProgress(map: ProgressMap, courseId: string): CourseProgress {
  return (
    map[courseId] ?? {
      mcqAnswers: {},
      matchedSets: {},
      completedWrittenIds: [],
    }
  );
}

export function loadLanguage(): StudyLanguage {
  try {
    const raw = localStorage.getItem(KEY_LANG);
    if (raw === 'en' || raw === 'hi') return raw;
  } catch {
    // ignore
  }
  return 'en';
}

export function saveLanguage(lang: StudyLanguage): void {
  try {
    localStorage.setItem(KEY_LANG, lang);
  } catch {
    // ignore
  }
}

# DU M.A. Philosophy Mastery Studio — Visual & Architectural Specification (`DESIGN.md`)

This document records the implemented visual system, typography tokens, layout breakpoints, and interaction architecture in `src/`.

## 1. Visual Themes (`src/styles/studio.css`)

The studio supports three high-contrast reading themes toggled via `CourseDrawer.tsx` or `TypographyPopover.tsx` and persisted on `<html data-theme="...">`:

| Theme (`data-theme`) | Ground (`--bg-ground`) | Surface (`--bg-surface`) | Primary Ink (`--ink-primary`) | Primary Accent (`--accent-primary`) |
|---|---|---|---|---|
| **Titanium** (`titanium`, default light) | `#F5F5F7` | `#FFFFFF` | `#1D1D1F` | `#0071E3` |
| **Obsidian** (`obsidian`, dark) | `#0B0B0D` | `#161618` | `#F5F5F7` | `#3DA3FF` |
| **Vellum** (`vellum`, warm paper light) | `#F6F3EC` | `#FFFDF8` | `#1C1917` | `#0A66C2` |

- Semantic status tokens use `--accent-valid` (`#1B7A43` light / `#34D399` dark), `--accent-danger` (`#C92A2A` / `#FF6B6B`), and `--accent-warn` (`#945600` / `#FBBF24`) paired with soft tints (`--accent-*-soft`) and high-contrast solid fills (`--accent-fill-*` + `--on-accent-ink: #FFFFFF`).
- The Expert Mastery tier and key spotlight callouts use `--spotlight-bg`, `--spotlight-surface`, `--spotlight-ink`, and `--spotlight-accent`.

## 2. Adaptive Reading Typography (`TypographyPopover.tsx` + `src/App.tsx`)

Typography controls dynamically update CSS custom properties on `document.documentElement`:

- **Font families (`studio.css`)**: `--font-serif` (`Newsreader`, `EB Garamond`, Georgia, serif), `--font-sans` (`Plus Jakarta Sans`, `-apple-system`, BlinkMacSystemFont, sans-serif), `--font-mono` (`JetBrains Mono`, `IBM Plex Mono`, ui-monospace, monospace).
- **Dynamic variables**: `--reading-font`, `--heading-font`, `--reading-scale` (`1`), `--reading-leading` (`1.62`), `--reading-measure` (`66ch`), and `--workbench-max-width` (`1160px`).
- **Tabular telemetry**: `.tabular` enables `font-variant-numeric: tabular-nums` on course badges, MCQ counters, and curriculum metadata.

## 3. Navigation, Routing, and Workbench Architecture

- **Sticky `TopBar.tsx` (`.topbar-inner`, `max-width: 1440px`)**:
  - Left group: `MA Philosophy` brand button and `.topbar-course-pill` (displays Semester + single-line `.pill-code` + truncated Title + `⌘K` drawer trigger).
  - Center group: `.topbar-tabs` segmented navigation across all 7 modes (`Overview`/`Syllabus`, `Concepts`, `Args & Lexicon`/`Args`, `MCQs`/`MCQ`, `Match`, `Q&A`, `Philosophers`/`Thinkers`).
  - Right group: `.topbar-lang-pill` (`EN / हिंदी` ↔ `हिंदी + EN` bilingual toggle persisted to `localStorage`), `TypographyPopover` (`Aa` reading & theme menu), and Syllabus/Archive drawer button.
- **URL Deep-Linking (`src/App.tsx`)**: Syncs active paper to `#course=<courseId>` via `window.history.replaceState` and listens for `hashchange` events for live course switching without page reload.
- **Slide-Over Drawers**:
  - `CourseDrawer.tsx`: Search (`⌘K` / `Ctrl+K`) + Semester filters (`All Sem`, `Sem 1`..`Sem 4`: 16 / 28 / 28 / 31 papers) + Category/Status filters (`All`, `DSC`, `DSE`, `GE`, `SBC`, `Full Suites`) + footer theme switcher.
  - `SyllabusDrawer.tsx`: Project archive map, roadmap overview, and PDF provenance inspector.
- **Lazy-Loaded Workbench Views (`src/components/workbench/` + `src/data/suiteRegistry.ts`)**:
  - Each of the 103 course suites in `src/data/suites/*.ts` and 21 semester philosopher packs in `src/data/philosophers/sem1..4*.ts` (`244` bilingual profiles: `56` Sem 1, `68` Sem 2, `60` Sem 3, `60` Sem 4) is code-split via dynamic `import()` (`vite.config.ts` `manualChunks`: `suite-<id>`, `philosophers-<stem>`, `syllabus-catalog`, `vendor`).
  - Views: `OverviewSyllabusView.tsx` (with integrated **Complete Syllabus Reader — Basics → Deep** in English or Simple Hindi + preserved English conceptual words via `EN / हिंदी`: `simpleOverview` / `simpleOverviewHi`, unit `simpleIntro` / `simpleIntroHi`, reading-by-reading `readingGuides`, ordered `Basic → Expert` concept cards with `simpleBasicsHi` / `simpleDeepHi`, collapsible `.bilingual-peek` English comparisons, `Complete` / `Basics Only` / `PDF Outline` mode selector, and `Expand All Units` reader), `LayeredConceptsView.tsx` (with `.simple-primer-box` Hindi Basics → Deep primer when `language === 'hi'`), `ArgumentsLexiconView.tsx` (`simpleSummaryHi` argument summaries, `simpleMeaningHi` lexicon notes, bilingual argument labels), `McqLabView.tsx` (`stemHi`, bilingual `optionsHi` + `.bilingual-opt-en` English lines, `explanationHi`, `.bilingual-peek` English stem toggle), `MatchingLabView.tsx` (`instructionHi`, bilingual action labels, `.bilingual-match-hi` pair rationales), `WrittenQAsView.tsx` (`questionHi`, `simpleAnswerHi` structured Hindi answer guide above the English Model Examination Answer), and `PhilosophersView.tsx` (semester-wise Thinkers Gallery covering `244` DU M.A. philosophers with dynamic counts, Life, Core Ideas, Major Works, Easy → Deep Concepts, Contributions, Historical Trivia, bilingual `EN / हिंदी` toggle, and direct paper jump links).
  - Inline markup: `RichText.tsx` safely renders inline `**bold**`, `***bold italic***`, `*italic*`, and `` `code` `` spans alongside native Unicode logic/Sanskrit symbols without fragile LaTeX dependencies.

## 4. Responsive Breakpoints (`studio.css`)

- `<= 1460px`: Full desktop tab labels collapse to short labels (`.topbar-tab-full` hidden, `.topbar-tab-short` shown: `Syllabus | Concepts | Args | MCQ | Match | Q&A | Thinkers`) and `.topbar-course-pill` tightens to `185px`, keeping all 7 tabs plus `.topbar-lang-pill`, `Aa`, and `Archive & Map` cleanly unclipped across `1440px` and `1280px` viewports; below `1200px`, `.roadmap-pill-label` hides for extra breathing room.
- `<= 1023px`: `.topbar-tabs` wraps cleanly onto a centered full-width row (`border-radius: 14px`); 4-column Mastery Ladder collapses to 2 columns; multi-column grids collapse to 1 column.
- `<= 699px`: Workbench padding tightens (`16px 14px 44px`), secondary topbar labels hide cleanly, and ladder/MCQ options/matching pairs stack in 1 column with zero horizontal overflow (`390px` mobile verified).
- `prefers-reduced-motion: reduce`: Disables transitions and animations (`0.01ms !important`).

import { ExternalLink, FileText, Layers, X } from 'lucide-react';
import type { CatalogCourse } from '../types/duSuite';
import { AUTHORED_COURSE_IDS } from '../data/suiteRegistry';

interface SyllabusDrawerProps {
  open: boolean;
  onClose: () => void;
  course: CatalogCourse;
  allCourses: CatalogCourse[];
  onSelectCourse: (courseId: string) => void;
}

const REPO_BLOB = 'https://github.com/anshuk-dev/du-ma-philosophy-suite/blob/main';

export function SyllabusDrawer({
  open,
  onClose,
  course,
  allCourses,
  onSelectCourse,
}: SyllabusDrawerProps) {
  if (!open) return null;

  const authoredCount = AUTHORED_COURSE_IDS.size;
  const dscCourses = allCourses.filter((c) => c.type === 'DSC');

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <aside className="scholia-rail" aria-label="Archive, Roadmap and Syllabus Sources">
        <div className="drawer-header">
          <div>
            <h2 className="drawer-title">Archive &amp; Live Roadmap</h2>
            <p className="drawer-sub tabular">
              {authoredCount} / {allCourses.length} Deep Suites Ready · 103 PDF→MD Specs Live
            </p>
          </div>
          <button type="button" className="drawer-close-btn" onClick={onClose} aria-label="Close drawer">
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        <div className="scholia-body">
          <section className="scholia-section">
            <h3 className="field-label">Active Paper Ground Truth</h3>
            <div className="scholia-card">
              <div className="scholia-card-title">
                {course.code} — {course.title}
              </div>
              <p className="scholia-card-meta">
                Semester {course.semester} · {course.type} · {course.credits} Credits
                {course.cbcsEquivalent ? ` · CBCS: ${course.cbcsEquivalent}` : ''}
              </p>
              <p className="scholia-card-meta">
                PDF Source: <code>{course.sourcePdf}</code> (pp. {course.pageRange})
              </p>
              <div className="scholia-links">
                <a
                  href={`${REPO_BLOB}/${course.courseMdPath}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost-surface btn-sm"
                >
                  <FileText size={13} /> View Course MD on GitHub <ExternalLink size={12} />
                </a>
                <a
                  href={`${REPO_BLOB}/00_SOURCE_PDFS/${course.sourcePdf}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost-surface btn-sm"
                >
                  Official Source PDF <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </section>

          <section className="scholia-section">
            <h3 className="field-label">Plan, Guideline &amp; Roadmap Docs</h3>
            <div className="scholia-links-stack">
              <a
                href={`${REPO_BLOB}/01_PLAN_GUIDELINE_ROADMAP/MASTER_PLAN.md`}
                target="_blank"
                rel="noreferrer"
                className="scholia-link-row"
              >
                <span>Master Plan &amp; Architecture</span>
                <ExternalLink size={13} />
              </a>
              <a
                href={`${REPO_BLOB}/01_PLAN_GUIDELINE_ROADMAP/CONTENT_GUIDELINES.md`}
                target="_blank"
                rel="noreferrer"
                className="scholia-link-row"
              >
                <span>5-Layer Content &amp; Q&amp;A Guidelines</span>
                <ExternalLink size={13} />
              </a>
              <a
                href={`${REPO_BLOB}/01_PLAN_GUIDELINE_ROADMAP/ROADMAP.md`}
                target="_blank"
                rel="noreferrer"
                className="scholia-link-row"
              >
                <span>Live Phased Build Roadmap</span>
                <ExternalLink size={13} />
              </a>
              <a
                href={`${REPO_BLOB}/00_SYLLABUS_PDF_TO_MD/semesters/CBCS_2018_19_Crosswalk.md`}
                target="_blank"
                rel="noreferrer"
                className="scholia-link-row"
              >
                <span>CBCS (2018–19) → NEP (2025–26) Crosswalk</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </section>

          <section className="scholia-section">
            <h3 className="field-label">10 Compulsory Main Papers (DSC 1–10)</h3>
            <div className="scholia-dsc-list">
              {dscCourses.map((d) => {
                const ready = AUTHORED_COURSE_IDS.has(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    className={`scholia-dsc-item${d.id === course.id ? ' is-current' : ''}`}
                    onClick={() => {
                      onSelectCourse(d.id);
                      onClose();
                    }}
                  >
                    <span className="tabular">
                      S{d.semester} · {d.code}
                    </span>
                    <span className="dsc-item-title">{d.title}</span>
                    <span className={`ledger-pill${ready ? ' is-valid' : ''}`}>
                      {ready ? 'Ready' : 'Syllabus'}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="scholia-section">
            <h3 className="field-label">Curriculum Breakdown (103 Courses)</h3>
            <div className="scholia-card">
              <div className="coverage-row tabular">
                <span>
                  <Layers size={13} /> Core Compulsory (DSC)
                </span>
                <strong>10 Papers</strong>
              </div>
              <div className="coverage-row tabular">
                <span>Discipline Specific Electives (DSE)</span>
                <strong>71 Papers</strong>
              </div>
              <div className="coverage-row tabular">
                <span>General Electives (GE)</span>
                <strong>11 Papers</strong>
              </div>
              <div className="coverage-row tabular">
                <span>Skill-Based Courses (SBC)</span>
                <strong>11 Papers</strong>
              </div>
            </div>
          </section>
        </div>
      </aside>
    </>
  );
}

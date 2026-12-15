import { BookOpenCheck, FileCode2, FolderOpen } from 'lucide-react';
import type { CatalogCourse, CourseStudySuite } from '../../types/duSuite';

interface CourseHeaderProps {
  course: CatalogCourse;
  suite: CourseStudySuite | null;
  onOpenDrawer: () => void;
}

export function CourseHeader({ course, suite, onOpenDrawer }: CourseHeaderProps) {
  const ready = Boolean(suite);
  return (
    <section className="suite-header" aria-label="Active paper header">
      <h1 className="suite-header-title">{course.title}</h1>
      <div className="suite-header-meta tabular">
        <span className="meta-chip is-code">
          Semester {course.semester} · {course.code}
        </span>
        <span className="meta-chip">{course.type === 'DSC' ? 'Main Core (DSC)' : course.type}</span>
        <span className="meta-chip">{course.credits} Credits</span>
        <span className="meta-chip">{course.units.length} Units</span>
        {course.cbcsEquivalent && (
          <span className="meta-chip">CBCS: {course.cbcsEquivalent}</span>
        )}
        <span className={`meta-chip ${ready ? 'is-ready-chip' : 'is-syllabus-chip'}`}>
          {ready ? (
            <>
              <BookOpenCheck size={13} /> Full Suite Ready
            </>
          ) : (
            <>
              <FileCode2 size={13} /> Official PDF→MD Syllabus
            </>
          )}
        </span>
        <button type="button" className="meta-switch-btn" onClick={onOpenDrawer}>
          <FolderOpen size={13} /> Switch Paper (⌘K)
        </button>
      </div>
    </section>
  );
}

import rawCatalog from './syllabusCatalog.json';
import type { CatalogCourse, SemesterNumber } from '../types/duSuite';

export const SYLLABUS_CATALOG: CatalogCourse[] = rawCatalog as CatalogCourse[];

export const COURSE_BY_ID: Record<string, CatalogCourse> = Object.fromEntries(
  SYLLABUS_CATALOG.map((course) => [course.id, course]),
);

export function getCoursesBySemester(sem: SemesterNumber): CatalogCourse[] {
  return SYLLABUS_CATALOG.filter((c) => c.semester === sem);
}

export const SEMESTER_META: {
  semester: SemesterNumber;
  label: string;
  subtitle: string;
  ordinance: string;
}[] = [
  {
    semester: 1,
    label: 'Semester I',
    subtitle: 'Foundational Core & Classical Metaphysics',
    ordinance: 'NEP / PGCF Notification 31.07.2025',
  },
  {
    semester: 2,
    label: 'Semester II',
    subtitle: 'Pramāṇa Epistemology, Modern Western & Ethics',
    ordinance: 'NEP / PGCF Notification 31.07.2025',
  },
  {
    semester: 3,
    label: 'Semester III',
    subtitle: 'Analytic, Continental & Specialized Electives',
    ordinance: 'EC (1282) Resolution 4-1-3 · 29.04.2026',
  },
  {
    semester: 4,
    label: 'Semester IV',
    subtitle: 'Critical Readings, Contemporary Indian & Frontiers',
    ordinance: 'EC (1282) Resolution 4-1-3 · 29.04.2026',
  },
];

import type { CourseStudySuite } from '../types/duSuite';

type SuiteLoader = () => Promise<{ default: CourseStudySuite }>;

const SUITE_LOADERS: Record<string, SuiteLoader> = {};

export const AUTHORED_COURSE_IDS: Set<string> = new Set(Object.keys(SUITE_LOADERS));

export function isSuiteAuthored(courseId: string): boolean {
  return AUTHORED_COURSE_IDS.has(courseId);
}

export async function loadStudySuite(courseId: string): Promise<CourseStudySuite | null> {
  const loader = SUITE_LOADERS[courseId];
  if (!loader) return null;
  const mod = await loader();
  return mod.default;
}

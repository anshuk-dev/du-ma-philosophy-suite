import type { SemesterNumber } from '../types/duSuite';
import type { PhilosopherProfile } from '../types/philosopher';

const semesterLoaders: Record<SemesterNumber, () => Promise<PhilosopherProfile[]>> = {
  1: () => import('./philosophers/sem1').then((m) => m.SEM1_PHILOSOPHERS),
  2: () => import('./philosophers/sem2').then((m) => m.SEM2_PHILOSOPHERS),
  3: () => import('./philosophers/sem3').then((m) => m.SEM3_PHILOSOPHERS),
  4: () => import('./philosophers/sem4').then((m) => m.SEM4_PHILOSOPHERS),
};

const cache: Partial<Record<SemesterNumber, PhilosopherProfile[]>> = {};

export async function loadSemesterPhilosophers(sem: SemesterNumber): Promise<PhilosopherProfile[]> {
  if (cache[sem]) return cache[sem]!;
  const loaded = await semesterLoaders[sem]();
  cache[sem] = loaded;
  return loaded;
}

export async function loadAllPhilosophers(): Promise<PhilosopherProfile[]> {
  const all = await Promise.all(([1, 2, 3, 4] as const).map((s) => loadSemesterPhilosophers(s)));
  return all.flat();
}

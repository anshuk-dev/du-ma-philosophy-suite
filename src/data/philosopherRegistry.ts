import type { SemesterNumber } from '../types/duSuite';
import type { PhilosopherProfile } from '../types/philosopher';

export const SEMESTER_PHILOSOPHER_COUNTS: Record<SemesterNumber, number> = {
  1: 56,
  2: 68,
  3: 60,
  4: 60,
};

export const TOTAL_PHILOSOPHER_COUNT =
  SEMESTER_PHILOSOPHER_COUNTS[1] +
  SEMESTER_PHILOSOPHER_COUNTS[2] +
  SEMESTER_PHILOSOPHER_COUNTS[3] +
  SEMESTER_PHILOSOPHER_COUNTS[4];

const semesterLoaders: Record<SemesterNumber, () => Promise<PhilosopherProfile[]>> = {
  1: async () => {
    const [base, a, b, c, d] = await Promise.all([
      import('./philosophers/sem1').then((m) => m.SEM1_PHILOSOPHERS),
      import('./philosophers/sem1_ext_a').then((m) => m.SEM1_EXT_A_PHILOSOPHERS),
      import('./philosophers/sem1_ext_b').then((m) => m.SEM1_EXT_B_PHILOSOPHERS),
      import('./philosophers/sem1_ext_c').then((m) => m.SEM1_EXT_C_PHILOSOPHERS),
      import('./philosophers/sem1_ext_d').then((m) => m.SEM1_EXT_D_PHILOSOPHERS),
    ]);
    return [...base, ...a, ...b, ...c, ...d];
  },
  2: async () => {
    const [base, a, b, c, d, e] = await Promise.all([
      import('./philosophers/sem2').then((m) => m.SEM2_PHILOSOPHERS),
      import('./philosophers/sem2_ext_a').then((m) => m.SEM2_EXT_A_PHILOSOPHERS),
      import('./philosophers/sem2_ext_b').then((m) => m.SEM2_EXT_B_PHILOSOPHERS),
      import('./philosophers/sem2_ext_c').then((m) => m.SEM2_EXT_C_PHILOSOPHERS),
      import('./philosophers/sem2_ext_d').then((m) => m.SEM2_EXT_D_PHILOSOPHERS),
      import('./philosophers/sem2_ext_e').then((m) => m.SEM2_EXT_E_PHILOSOPHERS),
    ]);
    return [...base, ...a, ...b, ...c, ...d, ...e];
  },
  3: async () => {
    const [base, a, b, c, d] = await Promise.all([
      import('./philosophers/sem3').then((m) => m.SEM3_PHILOSOPHERS),
      import('./philosophers/sem3_ext_a').then((m) => m.SEM3_EXT_A_PHILOSOPHERS),
      import('./philosophers/sem3_ext_b').then((m) => m.SEM3_EXT_B_PHILOSOPHERS),
      import('./philosophers/sem3_ext_c').then((m) => m.SEM3_EXT_C_PHILOSOPHERS),
      import('./philosophers/sem3_ext_d').then((m) => m.SEM3_EXT_D_PHILOSOPHERS),
    ]);
    return [...base, ...a, ...b, ...c, ...d];
  },
  4: async () => {
    const [base, a, b, c, d] = await Promise.all([
      import('./philosophers/sem4').then((m) => m.SEM4_PHILOSOPHERS),
      import('./philosophers/sem4_ext_a').then((m) => m.SEM4_EXT_A_PHILOSOPHERS),
      import('./philosophers/sem4_ext_b').then((m) => m.SEM4_EXT_B_PHILOSOPHERS),
      import('./philosophers/sem4_ext_c').then((m) => m.SEM4_EXT_C_PHILOSOPHERS),
      import('./philosophers/sem4_ext_d').then((m) => m.SEM4_EXT_D_PHILOSOPHERS),
    ]);
    return [...base, ...a, ...b, ...c, ...d];
  },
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

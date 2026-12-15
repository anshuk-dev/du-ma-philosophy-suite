import type { CourseStudySuite } from '../types/duSuite';

type SuiteLoader = () => Promise<{ default: CourseStudySuite }>;

const SUITE_LOADERS: Record<string, SuiteLoader> = {
  sem1_dsc_1: () => import('./suites/sem1_dsc_1'),
  sem1_dsc_2: () => import('./suites/sem1_dsc_2'),
  sem1_dsc_3: () => import('./suites/sem1_dsc_3'),
  sem1_dse_1: () => import('./suites/sem1_dse_1'),
  sem1_dse_2: () => import('./suites/sem1_dse_2'),
  sem1_dse_3: () => import('./suites/sem1_dse_3'),
  sem1_dse_4: () => import('./suites/sem1_dse_4'),
  sem1_dse_5: () => import('./suites/sem1_dse_5'),
  sem1_dse_6: () => import('./suites/sem1_dse_6'),
  sem1_dse_7: () => import('./suites/sem1_dse_7'),
  sem1_ge_1: () => import('./suites/sem1_ge_1'),
  sem1_ge_2: () => import('./suites/sem1_ge_2'),
  sem1_sbc_1: () => import('./suites/sem1_sbc_1'),
  sem1_sbc_2: () => import('./suites/sem1_sbc_2'),
  sem1_sbc_3: () => import('./suites/sem1_sbc_3'),
  sem1_sbc_4: () => import('./suites/sem1_sbc_4'),
  sem2_dsc_4: () => import('./suites/sem2_dsc_4'),
  sem2_dsc_5: () => import('./suites/sem2_dsc_5'),
  sem2_dsc_6: () => import('./suites/sem2_dsc_6'),
  sem2_dse_8: () => import('./suites/sem2_dse_8'),
  sem2_dse_9: () => import('./suites/sem2_dse_9'),
  sem2_dse_10: () => import('./suites/sem2_dse_10'),
  sem2_dse_11: () => import('./suites/sem2_dse_11'),
  sem2_dse_12: () => import('./suites/sem2_dse_12'),
  sem2_dse_13: () => import('./suites/sem2_dse_13'),
  sem2_dse_14: () => import('./suites/sem2_dse_14'),
  sem2_dse_15: () => import('./suites/sem2_dse_15'),
  sem2_dse_16: () => import('./suites/sem2_dse_16'),
  sem2_dse_17: () => import('./suites/sem2_dse_17'),
  sem2_dse_18: () => import('./suites/sem2_dse_18'),
  sem2_dse_19: () => import('./suites/sem2_dse_19'),
  sem2_dse_20: () => import('./suites/sem2_dse_20'),
  sem2_dse_21: () => import('./suites/sem2_dse_21'),
  sem2_dse_22: () => import('./suites/sem2_dse_22'),
  sem2_dse_23: () => import('./suites/sem2_dse_23'),
  sem2_ge_3: () => import('./suites/sem2_ge_3'),
  sem2_ge_4: () => import('./suites/sem2_ge_4'),
  sem2_ge_5: () => import('./suites/sem2_ge_5'),
  sem2_ge_6: () => import('./suites/sem2_ge_6'),
  sem2_ge_7: () => import('./suites/sem2_ge_7'),
  sem2_ge_8: () => import('./suites/sem2_ge_8'),
  sem2_sbc_5: () => import('./suites/sem2_sbc_5'),
  sem2_sbc_6: () => import('./suites/sem2_sbc_6'),
  sem2_sbc_7: () => import('./suites/sem2_sbc_7'),
  sem3_dsc_7: () => import('./suites/sem3_dsc_7'),
  sem3_dsc_8: () => import('./suites/sem3_dsc_8'),
  sem3_dse_24: () => import('./suites/sem3_dse_24'),
  sem3_dse_25: () => import('./suites/sem3_dse_25'),
  sem3_dse_26: () => import('./suites/sem3_dse_26'),
  sem3_dse_27: () => import('./suites/sem3_dse_27'),
  sem3_dse_28: () => import('./suites/sem3_dse_28'),
  sem3_dse_29: () => import('./suites/sem3_dse_29'),
  sem3_dse_30: () => import('./suites/sem3_dse_30'),
  sem3_dse_31: () => import('./suites/sem3_dse_31'),
  sem3_dse_32: () => import('./suites/sem3_dse_32'),
  sem3_dse_33: () => import('./suites/sem3_dse_33'),
  sem3_dse_34: () => import('./suites/sem3_dse_34'),
  sem3_dse_35: () => import('./suites/sem3_dse_35'),
  sem3_dse_36: () => import('./suites/sem3_dse_36'),
  sem3_dse_37: () => import('./suites/sem3_dse_37'),
  sem3_dse_38: () => import('./suites/sem3_dse_38'),
  sem3_dse_39: () => import('./suites/sem3_dse_39'),
  sem3_dse_40: () => import('./suites/sem3_dse_40'),
  sem3_dse_41: () => import('./suites/sem3_dse_41'),
  sem3_dse_42: () => import('./suites/sem3_dse_42'),
  sem3_dse_43: () => import('./suites/sem3_dse_43'),
  sem3_dse_44: () => import('./suites/sem3_dse_44'),
  sem3_dse_45: () => import('./suites/sem3_dse_45'),
  sem3_ge_9: () => import('./suites/sem3_ge_9'),
  sem3_ge_10: () => import('./suites/sem3_ge_10'),
  sem3_sbc_8: () => import('./suites/sem3_sbc_8'),
  sem3_sbc_9: () => import('./suites/sem3_sbc_9'),
  sem4_dsc_9: () => import('./suites/sem4_dsc_9'),
  sem4_dsc_10: () => import('./suites/sem4_dsc_10'),
  sem4_dse_46: () => import('./suites/sem4_dse_46'),
  sem4_dse_47: () => import('./suites/sem4_dse_47'),
  sem4_dse_48: () => import('./suites/sem4_dse_48'),
  sem4_dse_49: () => import('./suites/sem4_dse_49'),
};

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

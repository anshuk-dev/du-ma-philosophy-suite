export type DifficultyTier = 'Basic' | 'Intermediate' | 'Advanced' | 'Expert';
export type CourseType = 'DSC' | 'DSE' | 'GE' | 'SBC';
export type SemesterNumber = 1 | 2 | 3 | 4;

export interface OfficialUnit {
  unitNumber: number;
  title: string;
  duration: string;
  topics: string[];
  essentialReadings: string[];
}

export interface CatalogCourse {
  id: string;
  semester: SemesterNumber;
  code: string;
  type: CourseType;
  title: string;
  credits: number;
  cbcsEquivalent: string;
  sourcePdf: string;
  pageRange: string;
  courseMdPath: string;
  objectives: string[];
  learningOutcomes: string[];
  units: OfficialUnit[];
  suggestedReadings: string[];
  tutorialActivities: string[];
  keywords: string[];
}

export interface ProgressionStage {
  tier: DifficultyTier;
  focus: string;
  competency: string;
  diagnosticCheck: string;
}

export interface LayeredConcept {
  id: string;
  name: string;
  tier: DifficultyTier;
  layer1_whatIsIt: string;
  layer2_whyItMattersAndAnalogy: string;
  layer3_deepMechanism: string;
  layer4_dialecticalObjections: string;
  layer5_expertFrontierAndTrap: string;
  simpleBasicsHi?: string;
  simpleDeepHi?: string;
  primarySource: string;
  recallAnchor: string;
}

export interface ArgumentReconstruction {
  id: string;
  title: string;
  proponent: string;
  sourceWork: string;
  premises: string[];
  bridgeRule: string;
  conclusion: string;
  classicObjection: string;
  counterReply: string;
  simpleSummaryHi?: string;
}

export interface LexiconEntry {
  term: string;
  transliteration?: string;
  tradition: string;
  literalMeaning: string;
  technicalMeaning: string;
  simpleMeaningHi?: string;
  contrastTerm?: string;
  sourceAnchor: string;
}

export interface ReadingGuideItem {
  citation: string;
  simpleTakeaway: string;
  deepInsight: string;
  simpleTakeawayHi?: string;
  deepInsightHi?: string;
}

export interface UnitStudyModule {
  unitNumber: number;
  unitTitle: string;
  simpleIntro?: string;
  simpleIntroHi?: string;
  whatThisUnitCovers: string;
  readingGuides?: ReadingGuideItem[];
  concepts: LayeredConcept[];
  argumentReconstructions: ArgumentReconstruction[];
  technicalLexicon: LexiconEntry[];
}

export type MCQType =
  | 'Conceptual'
  | 'Assertion-Reason'
  | 'Multi-Statement'
  | 'Formal-Logic'
  | 'Primary-Text';

export interface DistractorDetail {
  trapName: string;
  whyTempting: string;
  refutation: string;
}

export interface MCQItem {
  id: string;
  unitNumber: number;
  tier: DifficultyTier;
  questionType: MCQType;
  topic: string;
  sourceAnchor: string;
  stem: string;
  stemHi?: string;
  options: [string, string, string, string];
  optionsHi?: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  correctExplanation: string;
  teachingTakeaway: string;
  explanationHi?: string;
  distractorAnalysis: Record<number, DistractorDetail>;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
  rationale: string;
  rationaleHi?: string;
}

export interface MatchingSet {
  id: string;
  unitNumber: number;
  tier: DifficultyTier;
  title: string;
  instruction: string;
  instructionHi?: string;
  columnAHeader: string;
  columnBHeader: string;
  pairs: MatchingPair[];
}

export type WrittenLength = 'Short' | 'Medium' | 'Long';

export interface WrittenQAItem {
  id: string;
  unitNumber: number;
  tier: DifficultyTier;
  length: WrittenLength;
  marksLabel: string;
  question: string;
  questionHi?: string;
  keyTermsToInclude: string[];
  answerOutline: string[];
  modelAnswer: string;
  simpleAnswerHi?: string;
  examinerNote: string;
  sourceAnchor: string;
}

export interface CourseStudySuite {
  courseId: string;
  code: string;
  semester: SemesterNumber;
  title: string;
  guideWords: string;
  orientation: {
    simpleOverview?: string;
    simpleOverviewHi?: string;
    whatIsIt: string;
    whyItMatters: string;
    unitArc: string;
    progressionLadder: [ProgressionStage, ProgressionStage, ProgressionStage, ProgressionStage];
  };
  unitsContent: UnitStudyModule[];
  assessments: {
    mcqs: MCQItem[];
    matchingColumns: MatchingSet[];
    writtenQAs: WrittenQAItem[];
  };
}

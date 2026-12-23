export type LessonStepType =
  | "opening"
  | "reading"
  | "theology"
  | "reflection"
  | "assessment"
  | "closing";

export interface LessonStep {
  id: LessonStepType;
  title: string;
  durationMinutes: number;
  optional: boolean;
}

export interface Lesson {
  code: string;
  moduleCode: string;
  title: string;
  reading: string;
  chapters: number;
  durationMinutes: number;
  objectives: string[];
  topics: string[];
  steps: LessonStep[];
}

export interface StudyModule {
  code: string;
  title: string;
  description: string;
}

export const institution = {
  name: "Nordisk Teologisk Akademi",
  abbreviation: "NTA",
  englishName: "Nordic Theological Academy",
  platform: "NTA Campus",
  timezone: "Europe/Copenhagen",
  language: "da",
  accredited: false,
  fictional: true
} as const;

export const programme = {
  code: "BT-2026/27",
  title:
    "Årskursus i bibelkundskab og kristen teologi",
  version: 1,
  totalLessons: 365,
  totalBooks: 66,
  totalChapters: 1189,
  minutesPerLesson: 45,
  totalMinutes: 16425,
  theologicalFoundation:
    "Evangelisk-luthersk kristendom",
  level: "Begynder til avanceret"
} as const;

export const modules: StudyModule[] = [
  {
    code: "M01",
    title: "Bibelens fundament",
    description:
      "Skabelsen, syndefaldet og de tidlige bibelske fortællinger."
  },
  {
    code: "M02",
    title: "Israels historie",
    description:
      "Pagterne, loven, kongedømmet og Israels historie."
  },
  {
    code: "M03",
    title: "Visdom og poesi",
    description:
      "Salmerne, visdomslitteraturen og menneskets livsvilkår."
  },
  {
    code: "M04",
    title: "Profeterne",
    description:
      "Profetisk litteratur, dom, håb og frelsesforventning."
  },
  {
    code: "M05",
    title: "Jesus Kristus og evangelierne",
    description:
      "Jesu liv, lære, død og opstandelse."
  },
  {
    code: "M06",
    title: "Apostlene og den tidlige kirke",
    description:
      "Kirkens begyndelse og apostlenes mission."
  },
  {
    code: "M07",
    title: "Kristen lære og teologi",
    description:
      "Paulus, dogmatik og evangelisk-luthersk teologi."
  },
  {
    code: "M08",
    title: "Eskatologi og evigheden",
    description:
      "Kristent håb, dom, opstandelse og evigt liv."
  },
  {
    code: "M09",
    title: "Teologisk fordybelse",
    description:
      "Sammenfatning, repetition og afsluttende evaluering."
  }
];

export const standardSteps: LessonStep[] = [
  {
    id: "opening",
    title: "Indledende bøn og repetition",
    durationMinutes: 5,
    optional: true
  },
  {
    id: "reading",
    title: "Bibellæsning",
    durationMinutes: 12,
    optional: false
  },
  {
    id: "theology",
    title: "Teologisk undervisning",
    durationMinutes: 10,
    optional: false
  },
  {
    id: "reflection",
    title: "Personlig refleksion",
    durationMinutes: 5,
    optional: true
  },
  {
    id: "assessment",
    title: "Faglig prøve",
    durationMinutes: 10,
    optional: false
  },
  {
    id: "closing",
    title: "Afsluttende bøn",
    durationMinutes: 3,
    optional: true
  }
];

export const lessons: Lesson[] = [
  {
    code: "BT-M01-L01",
    moduleCode: "M01",
    title: "I begyndelsen skabte Gud",
    reading: "Første Mosebog 1–3",
    chapters: 3,
    durationMinutes: 45,
    objectives: [
      "Redegøre for skabelsens seks dage.",
      "Sammenligne skabelsesberetningerne.",
      "Redegøre for syndefaldets forløb.",
      "Forklare centrale lutherske begreber."
    ],
    topics: [
      "Skabelsen",
      "Imago Dei",
      "Syndefaldet",
      "Arvesynd",
      "Handlingssynd",
      "Sola Gratia",
      "Sola Fide",
      "Hermeneutik"
    ],
    steps: standardSteps
  },
  {
    code: "BT-M01-L02",
    moduleCode: "M01",
    title: "Kain, Abel og Noas ark",
    reading: "Første Mosebog 4–7",
    chapters: 4,
    durationMinutes: 45,
    objectives: [
      "Redegøre for fortællingen om Kain og Abel.",
      "Analysere menneskets moralske ansvar.",
      "Forklare syndens udvikling.",
      "Redegøre for fortællingen om Noa."
    ],
    topics: [
      "Kain og Abel",
      "Misundelse",
      "Brodermord",
      "Moralsk ansvar",
      "Syndens udvikling",
      "Noa",
      "Guds dom",
      "Syndfloden"
    ],
    steps: standardSteps
  }
];

export function getLesson(code: string) {
  return lessons.find((lesson) => lesson.code === code);
}

export function getModule(code: string) {
  return modules.find((module) => module.code === code);
}

export function getModuleLessons(code: string) {
  return lessons.filter(
    (lesson) => lesson.moduleCode === code
  );
}

export function calculateProgress(
  completed: number,
  total: number
): number {
  if (!Number.isFinite(completed) ||
      !Number.isFinite(total) ||
      total <= 0) {
    return 0;
  }

  return Math.min(
    100,
    Math.max(0, (completed / total) * 100)
  );
}

export const gradingScale = [
  { grade: 12, label: "Den fremragende præstation" },
  { grade: 10, label: "Den fortrinlige præstation" },
  { grade: 7, label: "Den gode præstation" },
  { grade: 4, label: "Den jævne præstation" },
  { grade: 2, label: "Den tilstrækkelige præstation" },
  { grade: 0, label: "Den utilstrækkelige præstation" },
  { grade: -3, label: "Den ringe præstation" }
] as const;

export function isPassingGrade(grade: number) {
  return gradingScale.some(
    (item) => item.grade === grade
  ) && grade >= 2;
}

export const defaultAssessmentWeights = {
  bibleKnowledge: 30,
  theologicalUnderstanding: 30,
  analysis: 25,
  argumentation: 15
} as const;

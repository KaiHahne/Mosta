export const LOCALES = ["ru", "de", "en"] as const;

export type Locale = (typeof LOCALES)[number];
export type LocalizedText = Record<Locale, string>;
export type CefrLevel = "A1" | "A2" | "B1" | "B2";
export type LessonType = "vocabulary" | "cloze" | "roleplay";

interface LessonBase {
  id: string;
  month: number;
  level: CefrLevel;
  type: LessonType;
  title: LocalizedText;
  description: LocalizedText;
  durationMinutes: number;
  xpReward: number;
}

export interface VocabularyPair {
  id: string;
  german: string;
  russian: string;
  english: string;
  example: LocalizedText;
}

export interface VocabularyLesson extends LessonBase {
  type: "vocabulary";
  pairs: VocabularyPair[];
}

export interface ClozeBlank {
  id: string;
  /** German-only alternatives; the first entry is the canonical solution. Translations stay in LocalizedText. */
  acceptedGermanAnswers: string[];
  hint: LocalizedText;
}

export interface ClozeLesson extends LessonBase {
  type: "cloze";
  /** Blank identifiers are embedded as [[blank-id]] in each localized text. */
  text: LocalizedText;
  blanks: ClozeBlank[];
}

export interface RoleplayResponse {
  keywords: string[];
  reply: LocalizedText;
  /** Optional editorial intent boost for messages containing several topics. */
  priority?: number;
}

export interface RoleplayLesson extends LessonBase {
  type: "roleplay";
  partnerRole: "patient" | "doctor";
  partnerName: LocalizedText;
  context: LocalizedText;
  initialMessage: LocalizedText;
  suggestions: LocalizedText[];
  responses: RoleplayResponse[];
  fallbackReply: LocalizedText;
}

export type Lesson = VocabularyLesson | ClozeLesson | RoleplayLesson;

export interface CurriculumMonth {
  month: number;
  level: CefrLevel;
  title: LocalizedText;
  description: LocalizedText;
  lessons: Lesson[];
}

export type CountryId = "armenia" | "turkey";
export type CityId = "yerevan" | "istanbul" | "ankara" | "izmir";
export type ExamLevel = "B1" | "B2" | "TELC_CARE";
export type ExamStatus = "available" | "few" | "full";
export type ExamProvider = "Goethe" | "telc" | "SLZ";

export interface ExamTerm {
  id: string;
  provider: ExamProvider;
  country: CountryId;
  city: CityId;
  level: ExamLevel;
  examDate: string;
  registrationDeadline: string;
  status: ExamStatus;
  bookingUrl: string;
  lastCheckedAt: string;
}

export interface ExamFilters {
  country: CountryId | "all";
  city: CityId | "all";
  level: ExamLevel | "all";
  status: ExamStatus | "all";
}

export interface GuideStep {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  officialUrl?: string;
  linkLabel: LocalizedText;
}

export interface EmployerCard {
  id: string;
  name: string;
  city: string;
  description: LocalizedText;
  tags: LocalizedText[];
  sponsored?: boolean;
  url?: string;
}

export interface OfficialLink {
  id: string;
  name: string;
  description: LocalizedText;
  url: string;
}

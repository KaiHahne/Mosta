import type { LocalizedText } from "@/types/domain";

/**
 * Domain types for the offline-first orientation modules that extend the
 * twelve-month language curriculum: nursing propedeutics (`/ausbildung`),
 * "Leben in Deutschland" (`/leben-in-deutschland`) and the foreword
 * (`/vorwort`). All user-facing copy is a full LocalizedText (DE/EN/RU).
 */

/* ------------------------------------------------------------------ */
/* Ausbildungs-Modul: propädeutische Pflegeinhalte                     */
/* ------------------------------------------------------------------ */

export type NursingTopicId =
  "anatomy" | "nursing-process" | "hygiene" | "communication" | "roles-ethics";

/** Zweisprachiges Glossar: Fachbegriff plus Alltagsformulierung. */
export interface NursingGlossaryEntry {
  id: string;
  term: LocalizedText;
  plain: LocalizedText;
  example?: LocalizedText;
}

export interface NursingMcOption {
  id: string;
  text: LocalizedText;
}

export interface NursingMcQuestion {
  id: string;
  question: LocalizedText;
  options: NursingMcOption[];
  correctOptionId: string;
  explanation: LocalizedText;
}

/** Lückentext-Frage; [[id]] wird in jeder lokalisierten Variante ersetzt. */
export interface NursingClozeItem {
  id: string;
  text: LocalizedText;
  /** German-only accepted answers; the first entry is canonical. */
  acceptedGermanAnswers: string[];
  hint: LocalizedText;
}

export type NursingCheck =
  | { type: "multiple-choice"; questions: NursingMcQuestion[] }
  | { type: "cloze"; items: NursingClozeItem[] };

export interface NursingVignette {
  title: LocalizedText;
  text: LocalizedText;
}

export interface NursingLesson {
  id: string;
  topicId: NursingTopicId;
  title: LocalizedText;
  description: LocalizedText;
  durationMinutes: number;
  xpReward: number;
  objectives: LocalizedText[];
  glossary: NursingGlossaryEntry[];
  vignette: NursingVignette;
  check: NursingCheck;
}

export interface NursingTopic {
  id: NursingTopicId;
  title: LocalizedText;
  description: LocalizedText;
  lessons: NursingLesson[];
}

/* ------------------------------------------------------------------ */
/* Leben in Deutschland: Vokabeln, Fragen & Antworten (LiD-Auszug)     */
/* ------------------------------------------------------------------ */

/** ISO-artige Kurz-IDs der 16 Bundesländer. */
export type BundeslandId =
  | "bw"
  | "by"
  | "be"
  | "bb"
  | "hb"
  | "hh"
  | "he"
  | "mv"
  | "ni"
  | "nw"
  | "rp"
  | "sl"
  | "sn"
  | "st"
  | "sh"
  | "th";

export interface Bundesland {
  id: BundeslandId;
  name: LocalizedText;
}

/**
 * Provenienz einer Frage. "auszug" kennzeichnet Platzhalter-/Auszugsdaten;
 * ein Vollimport des offiziellen BAMF-Katalogs ist separat freizugeben.
 */
export type LidQuestionOrigin = "auszug";

export interface LidQuestion {
  id: string;
  /** "all" = allgemeine Frage; sonst landesspezifische Frage des Bundeslands. */
  bundesland: BundeslandId | "all";
  topic: LocalizedText;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
  origin: LidQuestionOrigin;
}

export type LidVocabCategory = "fach" | "politik";

export interface LidVocabularyEntry {
  id: string;
  german: string;
  russian: string;
  english: string;
  definition: LocalizedText;
  category: LidVocabCategory;
}

/* ------------------------------------------------------------------ */
/* Vorwort: redaktioneller Essay                                        */
/* ------------------------------------------------------------------ */

export interface ForewordSection {
  id: string;
  title: LocalizedText;
  paragraphs: LocalizedText[];
}

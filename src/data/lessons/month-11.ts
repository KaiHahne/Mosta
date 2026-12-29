import type { Lesson } from "@/types/domain";

/** Lektionen für Monat 11: schriftlicher B2-Ausdruck und telc-Pflegebericht. */
export const month11Lessons: Lesson[] = [
  {
    id: "m11-vocabulary-exam-writing",
    month: 11,
    level: "B2",
    type: "vocabulary",
    title: {
      ru: "Лексика для письменного экзамена",
      de: "Wortschatz für den schriftlichen Ausdruck",
      en: "Vocabulary for written expression",
    },
    description: {
      ru: "Стройте позицию, аргументацию и вывод ясно и используйте точные формулировки.",
      de: "Strukturieren Sie Stellungnahme, Argumentation und Schlussfolgerung klar und präzise.",
      en: "Structure your position, argumentation and conclusion clearly and precisely.",
    },
    durationMinutes: 50,
    xpReward: 100,
    pairs: [
      {
        id: "m11-stellungnahme",
        german: "die Stellungnahme",
        russian: "изложение позиции, мнение",
        english: "position statement",
        example: {
          ru: "В изложении позиции о ночной смене сначала назовите свою точку зрения, затем два аргумента.",
          de: "In der Stellungnahme zur Nachtschicht nennen Sie zuerst Ihre Position und danach zwei Argumente.",
          en: "In your position statement on the night shift, state your view first and then give two arguments.",
        },
      },
      {
        id: "m11-argumentation",
        german: "die Argumentation",
        russian: "аргументация",
        english: "argumentation",
        example: {
          ru: "Ясная аргументация связывает наблюдение, обоснование и следствие для ухода.",
          de: "Eine klare Argumentation verbindet Beobachtung, Begründung und Konsequenz für die Pflege.",
          en: "Clear argumentation connects an observation, a reason and a consequence for care.",
        },
      },
      {
        id: "m11-schlussfolgerung",
        german: "die Schlussfolgerung",
        russian: "вывод, заключение",
        english: "conclusion",
        example: {
          ru: "В выводе кратко указывается, какую меру команда проверит следующей.",
          de: "Die Schlussfolgerung fasst zusammen, welche Maßnahme das Team als Nächstes prüft.",
          en: "The conclusion summarises which intervention the team will consider next.",
        },
      },
      {
        id: "m11-formulierung",
        german: "die Formulierung",
        russian: "формулировка",
        english: "wording",
        example: {
          ru: "Формулировка «Пациентка сказала, что она недовольна» точнее, чем «Она трудная».",
          de: "Die Formulierung „Die Patientin sagte, sie sei unzufrieden“ ist präziser als „Sie ist schwierig“.",
          en: "The wording ‘The patient said she was dissatisfied’ is more precise than ‘She is difficult’.",
        },
      },
    ],
  },
  {
    id: "m11-cloze-telc-care-report",
    month: 11,
    level: "B2",
    type: "cloze",
    title: {
      ru: "telc B2 по уходу: отчёт по уходу — симуляция письменного экзамена",
      de: "telc B2 Pflege: Pflegebericht – Schreibsimulation",
      en: "telc B2 care: care report – writing simulation",
    },
    description: {
      ru: "Собственное письменное упражнение в стиле telc Deutsch B2·Pflege; это не оригинальный экзамен и не официальный материал telc.",
      de: "Eigene Schreibübung im Stil von telc Deutsch B2·Pflege; keine Originalprüfung und kein offizielles telc-Material.",
      en: "A self-created writing exercise in the style of telc Deutsch B2·Pflege; not an official telc examination or material.",
    },
    durationMinutes: 50,
    xpReward: 100,
    text: {
      ru: "Отчёт по уходу должен оставаться [[sachlich]]. Сначала опишите [[beobachtung]], затем проведённое [[massnahme]]. Избегайте оценок и делайте вывод только в конце.",
      de: "Der Pflegebericht soll [[sachlich]] bleiben. Beschreiben Sie zunächst die [[beobachtung]], danach die durchgeführte [[massnahme]]. Vermeiden Sie Wertungen und ziehen Sie erst am Ende eine Schlussfolgerung.",
      en: "The care report should remain [[sachlich]]. First describe the [[beobachtung]], then the [[massnahme]] that was carried out. Avoid judgements and draw a conclusion only at the end.",
    },
    blanks: [
      {
        id: "sachlich",
        acceptedGermanAnswers: ["sachlich"],
        hint: {
          ru: "Какое слово означает стиль, основанный на фактах, а не на личной оценке?",
          de: "Welches Wort beschreibt einen Stil, der auf Fakten statt auf persönlicher Bewertung beruht?",
          en: "Which word describes a style based on facts rather than personal judgement?",
        },
      },
      {
        id: "beobachtung",
        acceptedGermanAnswers: ["Beobachtung"],
        hint: {
          ru: "Что вы непосредственно заметили у пациентки и должны описать первым?",
          de: "Was haben Sie bei der Patientin unmittelbar wahrgenommen und beschreiben zuerst?",
          en: "What did you directly notice about the patient and describe first?",
        },
      },
      {
        id: "massnahme",
        acceptedGermanAnswers: ["Maßnahme"],
        hint: {
          ru: "Как называется действие по уходу, которое было выполнено после наблюдения?",
          de: "Wie heißt die Pflegehandlung, die nach der Beobachtung durchgeführt wurde?",
          en: "What is the care action called that was carried out after the observation?",
        },
      },
    ],
  },
];

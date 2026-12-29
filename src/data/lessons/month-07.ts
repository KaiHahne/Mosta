import type { Lesson } from "@/types/domain";

/** Lektionen für Monat 7: Pflegeberichte und Dokumentation auf B1-Niveau. */
export const month07Lessons: Lesson[] = [
  {
    id: "m07-vocabulary-care-documentation",
    month: 7,
    level: "B1",
    type: "vocabulary",
    title: {
      ru: "Отчёт по уходу",
      de: "Der Pflegebericht",
      en: "The care report",
    },
    description: {
      ru: "Научитесь документировать наблюдения и меры объективно, с указанием времени.",
      de: "Lernen Sie, Beobachtungen und Maßnahmen objektiv und mit Zeitangabe zu dokumentieren.",
      en: "Learn to document observations and interventions objectively and with times.",
    },
    durationMinutes: 40,
    xpReward: 80,
    pairs: [
      {
        id: "m07-pflegebericht",
        german: "der Pflegebericht",
        russian: "отчёт по уходу",
        english: "care report",
        example: {
          ru: "В отчёте по уходу фиксируется наблюдение с указанием времени, а не предположение.",
          de: "Der Pflegebericht hält eine Beobachtung mit Uhrzeit fest, statt eine Vermutung zu formulieren.",
          en: "The care report records an observation with a time rather than stating an assumption.",
        },
      },
      {
        id: "m07-dokumentieren",
        german: "dokumentieren",
        russian: "документировать",
        english: "to document",
        example: {
          ru: "Каждое выполненное мероприятие следует своевременно документировать.",
          de: "Jede durchgeführte Maßnahme wird zeitnah dokumentiert.",
          en: "Every intervention carried out is documented promptly.",
        },
      },
      {
        id: "m07-beobachtung",
        german: "die Beobachtung",
        russian: "наблюдение",
        english: "observation",
        example: {
          ru: "Конкретное наблюдение: госпожа Кляйн выглядела бледной.",
          de: "Eine konkrete Beobachtung ist, dass Frau Klein blass wirkte.",
          en: "A specific observation is that Ms Klein looked pale.",
        },
      },
      {
        id: "m07-massnahme",
        german: "die Maßnahme",
        russian: "мероприятие, мера",
        english: "intervention",
        example: {
          ru: "В качестве меры пациентке подали стакан воды.",
          de: "Als Maßnahme wurde der Patientin ein Glas Wasser gereicht.",
          en: "As an intervention, the patient was given a glass of water.",
        },
      },
    ],
  },
  {
    id: "m07-cloze-care-report",
    month: 7,
    level: "B1",
    type: "cloze",
    title: {
      ru: "Объективная запись в отчёте",
      de: "Objektiv im Pflegebericht formulieren",
      en: "Writing objectively in the care report",
    },
    description: {
      ru: "Дополните отчёт наблюдением, поддерживающей мерой и сообщением врачу.",
      de: "Ergänzen Sie einen Bericht um Beobachtung, unterstützende Maßnahme und Arztinformation.",
      en: "Complete a report with an observation, supportive intervention and doctor notification.",
    },
    durationMinutes: 40,
    xpReward: 80,
    text: {
      ru: "В 14:00 мы документируем, что у госпожи Кляйн при вставании было [[beobachtung]]. Мы [[massnahme]] и [[arztinfo]] врача.",
      de: "Um 14 Uhr dokumentieren wir, dass Frau Klein beim Aufstehen [[beobachtung]] hatte. Wir haben [[massnahme]] und die Ärztin [[arztinfo]].",
      en: "At 2 p.m., we document that Ms Klein felt [[beobachtung]] when getting up. We [[massnahme]] and [[arztinfo]] the doctor.",
    },
    blanks: [
      {
        id: "beobachtung",
        acceptedGermanAnswers: ["Schwindel"],
        hint: {
          ru: "Какое состояние описывает ощущение, что всё вокруг кружится?",
          de: "Welches Symptom beschreibt das Gefühl, dass sich alles dreht?",
          en: "Which symptom describes the feeling that everything is spinning?",
        },
      },
      {
        id: "massnahme",
        acceptedGermanAnswers: ["ihr beim Hinsetzen geholfen"],
        hint: {
          ru: "Какая поддержка помогла пациентке безопасно сесть?",
          de: "Welche Unterstützung half der Patientin, sicher Platz zu nehmen?",
          en: "Which support helped the patient sit down safely?",
        },
      },
      {
        id: "arztinfo",
        acceptedGermanAnswers: ["informiert"],
        hint: {
          ru: "Что мы сделали, чтобы врач узнал о наблюдении?",
          de: "Was haben wir getan, damit die Ärztin von der Beobachtung erfährt?",
          en: "What did we do so that the doctor learned about the observation?",
        },
      },
    ],
  },
];

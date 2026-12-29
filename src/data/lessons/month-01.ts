import type { Lesson } from "@/types/domain";

/** Lektionen für Monat 1: erste Pflegekontakte auf A1-Niveau. */
export const month01Lessons: Lesson[] = [
  {
    id: "m01-vocabulary-care-greetings",
    month: 1,
    level: "A1",
    type: "vocabulary",
    title: {
      ru: "Приветствие и первые вопросы",
      de: "Begrüßung und erste Fragen",
      en: "Greetings and first questions",
    },
    description: {
      ru: "Выучите четыре вежливых выражения для первого контакта с пациентами и жителями дома престарелых.",
      de: "Lernen Sie vier höfliche Ausdrücke für den ersten Kontakt mit Patientinnen, Patienten und Bewohnerinnen.",
      en: "Learn four polite expressions for first contact with patients and care-home residents.",
    },
    durationMinutes: 20,
    xpReward: 40,
    pairs: [
      {
        id: "m01-guten-morgen",
        german: "Guten Morgen",
        russian: "Доброе утро",
        english: "Good morning",
        example: {
          ru: "Доброе утро, госпожа Кляйн. Как вы спали?",
          de: "Guten Morgen, Frau Klein. Wie haben Sie geschlafen?",
          en: "Good morning, Ms Klein. How did you sleep?",
        },
      },
      {
        id: "m01-wie-geht-es-ihnen",
        german: "Wie geht es Ihnen?",
        russian: "Как вы себя чувствуете?",
        english: "How are you feeling?",
        example: {
          ru: "Как вы себя чувствуете сегодня утром?",
          de: "Wie geht es Ihnen heute Morgen?",
          en: "How are you feeling this morning?",
        },
      },
      {
        id: "m01-ich-helfe-ihnen",
        german: "Ich helfe Ihnen.",
        russian: "Я помогу вам.",
        english: "I will help you.",
        example: {
          ru: "Не волнуйтесь, я помогу вам встать с кровати.",
          de: "Keine Sorge, ich helfe Ihnen beim Aufstehen.",
          en: "Don't worry, I will help you get out of bed.",
        },
      },
      {
        id: "m01-bitte-kommen-sie-mit",
        german: "Bitte kommen Sie mit.",
        russian: "Пожалуйста, идите со мной.",
        english: "Please come with me.",
        example: {
          ru: "Пожалуйста, идите со мной в ванную комнату.",
          de: "Bitte kommen Sie mit ins Badezimmer.",
          en: "Please come with me to the bathroom.",
        },
      },
    ],
  },
  {
    id: "m01-cloze-morning-care",
    month: 1,
    level: "A1",
    type: "cloze",
    title: {
      ru: "Утро в палате",
      de: "Der Morgen im Bewohnerzimmer",
      en: "Morning in the resident's room",
    },
    description: {
      ru: "Дополните короткий диалог о утреннем уходе и потренируйте три важных слова.",
      de: "Ergänzen Sie den kurzen Text zur Morgenpflege und üben Sie drei zentrale Wörter.",
      en: "Complete the short morning-care text and practise three key words.",
    },
    durationMinutes: 25,
    xpReward: 50,
    text: {
      ru: "Доброе утро, госпожа Кляйн. Меня зовут Анна. Я помогу вам с [[pflege]]. Сначала мы [[oeffnen]] окно, а затем я подам вам [[handtuch]].",
      de: "Guten Morgen, Frau Klein. Ich bin Anna. Ich helfe Ihnen bei der [[pflege]]. Zuerst [[oeffnen]] wir das Fenster, danach reiche ich Ihnen das [[handtuch]].",
      en: "Good morning, Ms Klein. I am Anna. I will help you with [[pflege]]. First we [[oeffnen]] the window, and then I will give you the [[handtuch]].",
    },
    blanks: [
      {
        id: "pflege",
        acceptedGermanAnswers: ["Körperpflege", "Pflege"],
        hint: {
          ru: "Как называется помощь при мытье и уходе за телом?",
          de: "Welches Wort beschreibt die Hilfe beim Waschen und bei der Körperhygiene?",
          en: "Which word describes help with washing and personal hygiene?",
        },
      },
      {
        id: "oeffnen",
        acceptedGermanAnswers: ["öffnen"],
        hint: {
          ru: "Какое действие мы выполняем с окном, чтобы впустить свежий воздух?",
          de: "Welches Verb passt zu dem Fenster, damit frische Luft hereinkommt?",
          en: "Which verb describes what we do to the window to let in fresh air?",
        },
      },
      {
        id: "handtuch",
        acceptedGermanAnswers: ["Handtuch"],
        hint: {
          ru: "Что нужно после мытья, чтобы вытереть руки?",
          de: "Welcher Gegenstand wird nach dem Waschen zum Abtrocknen gebraucht?",
          en: "Which item is used to dry your hands after washing?",
        },
      },
    ],
  },
];

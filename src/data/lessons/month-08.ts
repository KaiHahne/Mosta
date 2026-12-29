import type { Lesson } from "@/types/domain";

/** Lektionen für Monat 8: dringende Beobachtungen und Eskalation auf B1-Niveau. */
export const month08Lessons: Lesson[] = [
  {
    id: "m08-vocabulary-urgent-care",
    month: 8,
    level: "B1",
    type: "vocabulary",
    title: {
      ru: "Срочные ситуации в уходе",
      de: "Dringende Situationen in der Pflege",
      en: "Urgent situations in care",
    },
    description: {
      ru: "Освойте термины для одышки, витальных показателей и быстрого экстренного вызова.",
      de: "Lernen Sie die Begriffe für Atemnot, Vitalzeichen und einen raschen Notruf.",
      en: "Learn the terms for shortness of breath, vital signs and a rapid emergency call.",
    },
    durationMinutes: 40,
    xpReward: 80,
    pairs: [
      {
        id: "m08-atemnot",
        german: "die Atemnot",
        russian: "одышка",
        english: "shortness of breath",
        example: {
          ru: "При впервые возникшей одышке немедленно запрашивают медицинскую помощь.",
          de: "Bei neu aufgetretener Atemnot wird umgehend ärztliche Hilfe angefordert.",
          en: "New shortness of breath requires prompt medical assistance.",
        },
      },
      {
        id: "m08-notruf",
        german: "der Notruf",
        russian: "экстренный вызов",
        english: "emergency call",
        example: {
          ru: "При экстренном вызове сообщают имя, местоположение и текущее состояние.",
          de: "Beim Notruf werden Name, Standort und aktueller Zustand genannt.",
          en: "During an emergency call, you give your name, location and the current condition.",
        },
      },
      {
        id: "m08-vitalzeichen",
        german: "die Vitalzeichen",
        russian: "витальные показатели",
        english: "vital signs",
        example: {
          ru: "Перед звонком измеряют давление, пульс и сатурацию, если это не задерживает помощь.",
          de: "Vor dem Anruf werden Blutdruck, Puls und Sauerstoffsättigung gemessen, sofern dies die Hilfe nicht verzögert.",
          en: "Before calling, blood pressure, pulse and oxygen saturation are measured if this does not delay help.",
        },
      },
      {
        id: "m08-sofort",
        german: "sofort",
        russian: "немедленно",
        english: "immediately",
        example: {
          ru: "Изменение состояния немедленно фиксируется в отчёте по уходу.",
          de: "Die Veränderung wird sofort im Pflegebericht festgehalten.",
          en: "The change is recorded in the care report immediately.",
        },
      },
    ],
  },
  {
    id: "m08-roleplay-doctor-deterioration",
    month: 8,
    level: "B1",
    type: "roleplay",
    title: {
      ru: "Сообщение врачу об ухудшении состояния",
      de: "Arztinformation bei einer Zustandsverschlechterung",
      en: "Reporting a deterioration to the doctor",
    },
    description: {
      ru: "Передайте врачу изменения, измеренные значения и начатые экстренные меры.",
      de: "Berichten Sie über Veränderungen, Messwerte und eingeleitete Notfallmaßnahmen.",
      en: "Report changes, measured values and the emergency actions already started.",
    },
    durationMinutes: 45,
    xpReward: 90,
    partnerRole: "doctor",
    partnerName: {
      ru: "Врач доктор Бергер",
      de: "Dr. Berger, Ärztin",
      en: "Dr Berger, doctor",
    },
    context: {
      ru: "После передачи смены г-н Йылмаз стал заметно сонливее, у него появилась одышка. Вы находитесь у него, измерили показатели и звоните врачу.",
      de: "Herr Yilmaz ist seit der Übergabe auffällig schläfriger und hat neue Atemnot. Sie sind bei ihm, haben Werte gemessen und rufen die Ärztin an.",
      en: "Mr Yilmaz has become markedly drowsy since handover and has new shortness of breath. You are with him, have taken measurements and are calling the doctor.",
    },
    initialMessage: {
      ru: "Что изменилось у г-на Йылмаза и какие у него сейчас витальные показатели?",
      de: "Was hat sich bei Herrn Yilmaz verändert, und wie sind die aktuellen Vitalzeichen?",
      en: "What has changed in Mr Yilmaz, and what are his current vital signs?",
    },
    suggestions: [
      {
        ru: "После передачи смены он стал заметно сонливее, появилась одышка. Сатурация снизилась с 96 до 89 процентов.",
        de: "Seit der Übergabe ist er deutlich schläfriger und hat neue Atemnot. Die Sauerstoffsättigung ist von 96 auf 89 Prozent gesunken.",
        en: "Since handover, he has become much drowsier and has new shortness of breath. His oxygen saturation has fallen from 96 to 89 per cent.",
      },
      {
        ru: "Давление 100 на 60, пульс 112, частота дыхания 28. Значения измерены в 14:10.",
        de: "Blutdruck 100 zu 60, Puls 112, Atemfrequenz 28. Die Werte habe ich um 14.10 Uhr gemessen.",
        en: "Blood pressure is 100 over 60, pulse 112 and respiratory rate 28. I took the readings at 2.10 p.m.",
      },
      {
        ru: "Я остаюсь с ним и немедленно вызываю скорую по плану действий в экстренной ситуации. Значения также передаю диспетчеру.",
        de: "Ich bleibe bei ihm und alarmiere gemäß Notfallplan sofort den Rettungsdienst. Die Werte gebe ich auch dort durch.",
        en: "I am staying with him and immediately calling the emergency services according to the emergency plan. I will pass on the readings there too.",
      },
    ],
    responses: [
      {
        keywords: ["notruf", "rettungsdienst", "emergency", "скор", "экстренн", "112"],
        reply: {
          ru: "Хорошо. Оставайтесь с ним и сообщайте о каждом новом изменении. Я информирую принимающую клинику.",
          de: "Gut. Bleiben Sie bei ihm und melden Sie jede weitere Veränderung. Ich informiere die aufnehmende Klinik.",
          en: "Good. Stay with him and report any further change. I will inform the receiving hospital.",
        },
      },
      {
        keywords: ["atemnot", "sauerstoff", "oxygen", "одышк", "сатурац", "saturation", "breath"],
        reply: {
          ru: "Какие сейчас сатурация и частота дыхания и с какого времени появилась одышка?",
          de: "Wie sind Sauerstoffsättigung und Atemfrequenz, und seit wann besteht die Atemnot?",
          en: "What are the oxygen saturation and respiratory rate, and when did the breathlessness start?",
        },
      },
      {
        keywords: [
          "blutdruck",
          "puls",
          "vitalzeichen",
          "vital signs",
          "давление",
          "пульс",
          "blood pressure",
        ],
        reply: {
          ru: "Повторите, пожалуйста, давление, пульс и точное время измерения.",
          de: "Wiederholen Sie bitte Blutdruck, Puls und die genaue Messzeit.",
          en: "Please repeat the blood pressure, pulse and exact measurement time.",
        },
      },
      {
        keywords: ["schläfrig", "müde", "drowsy", "sleepy", "сонлив", "реагир", "ansprech"],
        reply: {
          ru: "С какого времени он стал сонливее и реагирует ли он ещё на обращённую к нему речь?",
          de: "Seit wann ist er schläfriger, und lässt er sich noch ansprechen?",
          en: "Since when has he been drowsier, and can he still be roused and engaged in conversation?",
        },
      },
    ],
    fallbackReply: {
      ru: "Сначала назовите текущие витальные показатели и время измерения.",
      de: "Bitte nennen Sie zuerst die aktuellen Vitalzeichen und die Messzeit.",
      en: "Please start with the current vital signs and the measurement time.",
    },
  },
];

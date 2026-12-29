import type { Lesson } from "@/types/domain";

/** Lektionen für Monat 6: Medikamente und Arztkommunikation auf B1-Niveau. */
export const month06Lessons: Lesson[] = [
  {
    id: "m06-vocabulary-medication",
    month: 6,
    level: "B1",
    type: "vocabulary",
    title: {
      ru: "Лекарства и наблюдение",
      de: "Medikamente und Beobachtung",
      en: "Medication and observation",
    },
    description: {
      ru: "Научитесь говорить о приёме лекарств, дозировке и побочных эффектах без собственных назначений.",
      de: "Lernen Sie, über Einnahme, Dosis und Nebenwirkungen zu sprechen, ohne selbst Anordnungen zu verändern.",
      en: "Learn to discuss administration, dosage and side effects without changing prescriptions yourself.",
    },
    durationMinutes: 35,
    xpReward: 70,
    pairs: [
      {
        id: "m06-tablette",
        german: "die Tablette",
        russian: "таблетка",
        english: "tablet",
        example: {
          ru: "В плане лекарств указано, когда следует принять таблетку.",
          de: "Im Medikamentenplan ist vermerkt, wann die Tablette eingenommen wird.",
          en: "The medication plan states when the tablet is to be taken.",
        },
      },
      {
        id: "m06-einnahme",
        german: "die Einnahme",
        russian: "приём лекарства",
        english: "taking medication",
        example: {
          ru: "Медсестра документирует приём лекарства и последующие наблюдения.",
          de: "Die Pflegekraft dokumentiert die Einnahme und anschließende Beobachtungen.",
          en: "The care worker documents the administration and subsequent observations.",
        },
      },
      {
        id: "m06-dosis",
        german: "die Dosis",
        russian: "доза, дозировка",
        english: "dose",
        example: {
          ru: "Назначенную дозировку нельзя менять самостоятельно.",
          de: "Die verordnete Dosis darf nicht eigenmächtig verändert werden.",
          en: "The prescribed dose must not be changed without authorisation.",
        },
      },
      {
        id: "m06-nebenwirkung",
        german: "die Nebenwirkung",
        russian: "побочный эффект",
        english: "side effect",
        example: {
          ru: "Тошнота может быть побочным эффектом; о ней следует сообщить врачу.",
          de: "Übelkeit kann eine Nebenwirkung sein; sie wird der Ärztin oder dem Arzt gemeldet.",
          en: "Nausea can be a side effect; it should be reported to the doctor.",
        },
      },
    ],
  },
  {
    id: "m06-roleplay-doctor-medication",
    month: 6,
    level: "B1",
    type: "roleplay",
    title: {
      ru: "Телефонный разговор с врачом о лекарстве",
      de: "Telefonat mit der Ärztin über ein Medikament",
      en: "Phone call with the doctor about medication",
    },
    description: {
      ru: "Передайте врачу наблюдения после нового лекарства: время, симптомы и витальные показатели.",
      de: "Berichten Sie der Ärztin nach einem neuen Medikament über Zeitpunkt, Symptome und Vitalzeichen.",
      en: "Report the time, symptoms and vital signs to the doctor after a new medication.",
    },
    durationMinutes: 40,
    xpReward: 80,
    partnerRole: "doctor",
    partnerName: {
      ru: "Врач доктор Бергер",
      de: "Dr. Berger, Ärztin",
      en: "Dr Berger, doctor",
    },
    context: {
      ru: "Вы звоните врачу по поводу г-на Йылмаза. После новой таблетки у него появилась тошнота. Вы задокументировали приём и измерили витальные показатели.",
      de: "Sie rufen wegen Herrn Yilmaz an. Nach einer neuen Tablette hat er Übelkeit. Sie haben die Einnahme dokumentiert und die Vitalzeichen kontrolliert.",
      en: "You are calling about Mr Yilmaz. He has developed nausea after a new tablet. You have documented the administration and checked his vital signs.",
    },
    initialMessage: {
      ru: "Добрый день. Что вы наблюдаете у г-на Йылмаза после новой таблетки?",
      de: "Guten Tag, was beobachten Sie bei Herrn Yilmaz seit der neuen Tablette?",
      en: "Good day. What have you observed in Mr Yilmaz since the new tablet?",
    },
    suggestions: [
      {
        ru: "После приёма в 8 часов у него появилась лёгкая тошнота. Давление стабильное; значения записаны.",
        de: "Seit der Einnahme um 8 Uhr hat er leichte Übelkeit. Der Blutdruck ist stabil; ich habe die Werte notiert.",
        en: "Since the 8 a.m. dose, he has had mild nausea. His blood pressure is stable; I have noted the readings.",
      },
      {
        ru: "Тошнота началась около 9 часов. Его не рвало, и он всё ещё может пить.",
        de: "Die Übelkeit begann gegen 9 Uhr. Er musste nicht erbrechen und kann noch trinken.",
        en: "The nausea started at about 9 a.m. He has not vomited and can still drink.",
      },
      {
        ru: "Всё записано в отчёте по уходу. Как поступить со следующим запланированным приёмом?",
        de: "Ich habe alles im Pflegebericht dokumentiert. Wie sollen wir mit der nächsten geplanten Einnahme umgehen?",
        en: "I have documented everything in the care report. How should we handle the next scheduled dose?",
      },
    ],
    responses: [
      {
        keywords: ["übelkeit", "nausea", "тошнота", "тошноту", "erbrechen", "vomit"],
        reply: {
          ru: "С какого времени длится тошнота, и была ли уже рвота?",
          de: "Seit wann besteht die Übelkeit, und hat er bereits erbrochen?",
          en: "How long has the nausea been present, and has he vomited yet?",
        },
      },
      {
        keywords: ["blutdruck", "blood pressure", "давление", "puls", "пульс", "stabil"],
        reply: {
          ru: "Назовите, пожалуйста, точные значения давления и пульса, а также время измерения.",
          de: "Nennen Sie mir bitte die genauen Blutdruckwerte, den Puls und die Messzeit.",
          en: "Please give me the exact blood-pressure and pulse readings and the time of measurement.",
        },
      },
      {
        keywords: [
          "tablette",
          "tablet",
          "medikament",
          "медикамент",
          "лекарств",
          "таблетк",
          "dosis",
          "доз",
        ],
        reply: {
          ru: "Какой препарат и в какой дозе он получил в 8 часов?",
          de: "Welches Präparat und welche Dosis hat er um 8 Uhr erhalten?",
          en: "Which medication and which dose did he receive at 8 a.m.?",
        },
      },
      {
        keywords: ["dokumentiert", "notiert", "documented", "noted", "документ", "запис"],
        reply: {
          ru: "Спасибо. Немедленно сообщите мне, если появится одышка или состояние сильно изменится.",
          de: "Danke. Bitte melden Sie sich sofort, wenn Atemnot oder eine starke Veränderung dazukommt.",
          en: "Thank you. Please contact me immediately if shortness of breath or a marked change develops.",
        },
      },
    ],
    fallbackReply: {
      ru: "Сначала ответьте на один вопрос: какой препарат и когда был принят?",
      de: "Bitte beantworten Sie zuerst eine Frage: Welches Präparat wurde wann eingenommen?",
      en: "Please answer one question first: which medication was taken, and when?",
    },
  },
];

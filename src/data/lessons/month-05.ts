import type { Lesson } from "@/types/domain";

/** Lektionen für Monat 5: Übergabe und Teamkommunikation auf B1-Niveau. */
export const month05Lessons: Lesson[] = [
  {
    id: "m05-vocabulary-handover",
    month: 5,
    level: "B1",
    type: "vocabulary",
    title: {
      ru: "Передача смены",
      de: "Die Übergabe im Pflegeteam",
      en: "Handover in the care team",
    },
    description: {
      ru: "Освойте лексику для короткой и полной передачи информации следующей смене.",
      de: "Lernen Sie die Wörter für eine kurze, vollständige Übergabe an das nächste Team.",
      en: "Learn the vocabulary for a concise, complete handover to the next team.",
    },
    durationMinutes: 35,
    xpReward: 70,
    pairs: [
      {
        id: "m05-uebergabe",
        german: "die Übergabe",
        russian: "передача смены",
        english: "handover",
        example: {
          ru: "Во время передачи смены предыдущая смена сообщает следующей о невыполненных задачах.",
          de: "Bei der Übergabe berichtet das abgebende Team dem übernehmenden Team über offene Aufgaben.",
          en: "During handover, the outgoing team informs the incoming team about outstanding tasks.",
        },
      },
      {
        id: "m05-pflegebedarf",
        german: "der Pflegebedarf",
        russian: "потребность в уходе",
        english: "care needs",
        example: {
          ru: "Потребность в уходе изменилась после операции пациентки.",
          de: "Der Pflegebedarf hat sich seit der Operation der Patientin verändert.",
          en: "The patient's care needs have changed since her operation.",
        },
      },
      {
        id: "m05-besonderheit",
        german: "die Besonderheit",
        russian: "особенность",
        english: "special feature",
        example: {
          ru: "Согласно плану ухода, особенность заключается в том, что госпоже Кляйн ночью нужна помощь при вставании.",
          de: "Eine Besonderheit laut Pflegeplan ist, dass Frau Klein nachts Unterstützung beim Aufstehen braucht.",
          en: "According to the care plan, one special feature is that Ms Klein needs support when getting up at night.",
        },
      },
      {
        id: "m05-verlauf",
        german: "der Verlauf",
        russian: "течение, динамика",
        english: "course",
        example: {
          ru: "Динамика боли кратко описывается при передаче смены.",
          de: "Der Verlauf der Schmerzen wird in der Übergabe kurz beschrieben.",
          en: "The course of the pain is briefly described during handover.",
        },
      },
    ],
  },
  {
    id: "m05-cloze-handover-sbar",
    month: 5,
    level: "B1",
    type: "cloze",
    title: {
      ru: "Структурированная передача смены",
      de: "Die strukturierte Übergabe",
      en: "The structured handover",
    },
    description: {
      ru: "Дополните передачу в стиле SBAR: идентификация, особенность и согласованный контроль.",
      de: "Ergänzen Sie eine Übergabe im Stil von SBAR: Identifikation, Besonderheit und vereinbarte Kontrolle.",
      en: "Complete an SBAR-style handover: identification, special issue and agreed check.",
    },
    durationMinutes: 35,
    xpReward: 70,
    text: {
      ru: "Во время [[uebergabe]] я сначала называю имя пациентки. Затем описываю [[besonderheit]]: ночью у госпожи Кляйн были сильные боли. В конце мы договариваемся о [[kontrolle]] на 14 часов.",
      de: "Bei der [[uebergabe]] nenne ich zuerst den Namen der Patientin. Dann beschreibe ich die [[besonderheit]]: Frau Klein hatte nachts starke Schmerzen. Zum Schluss vereinbaren wir eine [[kontrolle]] für 14 Uhr.",
      en: "During [[uebergabe]], I first state the patient's name. Then I describe the [[besonderheit]]: Ms Klein had severe pain during the night. Finally, we arrange a [[kontrolle]] at 2 p.m.",
    },
    blanks: [
      {
        id: "uebergabe",
        acceptedGermanAnswers: ["Übergabe"],
        hint: {
          ru: "Как называется передача ответственности и информации между сменами?",
          de: "Wie heißt die Weitergabe von Verantwortung und Informationen zwischen den Schichten?",
          en: "What is the transfer of responsibility and information between shifts called?",
        },
      },
      {
        id: "besonderheit",
        acceptedGermanAnswers: ["Besonderheit"],
        hint: {
          ru: "Какое слово обозначает важное отклонение от обычной ситуации?",
          de: "Welches Wort bezeichnet einen wichtigen Umstand, der vom Üblichen abweicht?",
          en: "Which word describes an important circumstance that differs from the usual situation?",
        },
      },
      {
        id: "kontrolle",
        acceptedGermanAnswers: ["Kontrolle"],
        hint: {
          ru: "Как называется запланированная повторная проверка состояния пациентки?",
          de: "Wie heißt die vereinbarte erneute Überprüfung des Zustands der Patientin?",
          en: "What is the agreed repeat assessment of the patient's condition called?",
        },
      },
    ],
  },
];

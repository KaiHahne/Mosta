import type { Lesson } from "@/types/domain";

/** Lektionen für Monat 3: Patientenaufnahme auf A2-Niveau. */
export const month03Lessons: Lesson[] = [
  {
    id: "m03-vocabulary-patient-admission",
    month: 3,
    level: "A2",
    type: "vocabulary",
    title: {
      ru: "Приём пациента",
      de: "Die Patientenaufnahme",
      en: "Patient admission",
    },
    description: {
      ru: "Подготовьтесь к приёмному разговору: документы, аллергии, предыдущие заболевания и контакты.",
      de: "Bereiten Sie sich auf das Aufnahmegespräch vor: Unterlagen, Allergien, Vorerkrankungen und Kontakte.",
      en: "Prepare for an admission interview: documents, allergies, medical history and contacts.",
    },
    durationMinutes: 30,
    xpReward: 60,
    pairs: [
      {
        id: "m03-patientenaufnahme",
        german: "die Patientenaufnahme",
        russian: "приём пациента",
        english: "patient admission",
        example: {
          ru: "Во время приёма пациента мы проверяем имеющиеся документы.",
          de: "Bei der Patientenaufnahme prüfen wir die vorliegenden Unterlagen.",
          en: "During patient admission, we check the available documents.",
        },
      },
      {
        id: "m03-allergie",
        german: "die Allergie",
        russian: "аллергия",
        english: "allergy",
        example: {
          ru: "Пожалуйста, скажите, на какие лекарства у вас аллергия.",
          de: "Bitte sagen Sie mir, gegen welche Medikamente Sie allergisch sind.",
          en: "Please tell me which medicines you are allergic to.",
        },
      },
      {
        id: "m03-vorerkrankung",
        german: "die Vorerkrankung",
        russian: "ранее перенесённое заболевание",
        english: "pre-existing condition",
        example: {
          ru: "Есть ли у вас заболевания, которые важны для дальнейшего ухода?",
          de: "Haben Sie Vorerkrankungen, die für die weitere Pflege wichtig sind?",
          en: "Do you have any pre-existing conditions that are important for further care?",
        },
      },
      {
        id: "m03-kontaktperson",
        german: "die Kontaktperson",
        russian: "контактное лицо",
        english: "contact person",
        example: {
          ru: "Как мы можем связаться с вашим контактным лицом в экстренной ситуации?",
          de: "Wie können wir Ihre Kontaktperson im Notfall erreichen?",
          en: "How can we reach your contact person in an emergency?",
        },
      },
    ],
  },
  {
    id: "m03-cloze-admission-interview",
    month: 3,
    level: "A2",
    type: "cloze",
    title: {
      ru: "Разговор при госпитализации",
      de: "Das Aufnahmegespräch",
      en: "The admission interview",
    },
    description: {
      ru: "Заполните пропуски в приёмном разговоре и потренируйте точную регистрацию медицинских сведений.",
      de: "Ergänzen Sie das Aufnahmegespräch und üben Sie die genaue Erfassung pflegerelevanter Angaben.",
      en: "Complete the admission interview and practise recording care-relevant information accurately.",
    },
    durationMinutes: 30,
    xpReward: 60,
    text: {
      ru: "Во время [[aufnahme]] я спрашиваю о ваших [[allergien]] и перенесённых заболеваниях. Пожалуйста, назовите также данные вашего [[kontaktperson]]. Затем я внесу сведения в документацию по уходу.",
      de: "Bei der [[aufnahme]] frage ich nach Ihren [[allergien]] und früheren Erkrankungen. Bitte nennen Sie mir auch Ihre [[kontaktperson]]. Danach trage ich die Angaben in die Pflegedokumentation ein.",
      en: "During [[aufnahme]], I ask about your [[allergien]] and previous illnesses. Please also tell me your [[kontaktperson]]. Afterwards, I enter the information in the care documentation.",
    },
    blanks: [
      {
        id: "aufnahme",
        acceptedGermanAnswers: ["Patientenaufnahme", "Aufnahme"],
        hint: {
          ru: "Как называется процесс оформления и первого знакомства с пациентом в отделении?",
          de: "Wie heißt der Vorgang, bei dem ein Patient in einer Einrichtung aufgenommen wird?",
          en: "What is the process called when a patient is admitted to a facility?",
        },
      },
      {
        id: "allergien",
        acceptedGermanAnswers: ["Allergien"],
        hint: {
          ru: "О каких непереносимостях лекарств или других веществ нужно спросить?",
          de: "Nach welchen Unverträglichkeiten gegenüber Medikamenten oder anderen Stoffen wird gefragt?",
          en: "Which intolerances to medicines or other substances must be asked about?",
        },
      },
      {
        id: "kontaktperson",
        acceptedGermanAnswers: ["Kontaktperson"],
        hint: {
          ru: "С кем можно связаться, если пациент не может сам ответить?",
          de: "Wer kann erreicht werden, wenn die Patientin oder der Patient nicht selbst Auskunft geben kann?",
          en: "Who can be reached if the patient cannot answer for themselves?",
        },
      },
    ],
  },
];

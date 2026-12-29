import type { Lesson } from "@/types/domain";

/** Lektionen für Monat 4: Schmerzen und Beschwerden auf A2-Niveau. */
export const month04Lessons: Lesson[] = [
  {
    id: "m04-vocabulary-pain-symptoms",
    month: 4,
    level: "A2",
    type: "vocabulary",
    title: {
      ru: "Боль и жалобы",
      de: "Schmerzen und Beschwerden",
      en: "Pain and symptoms",
    },
    description: {
      ru: "Научитесь точно расспрашивать о боли, тошноте и головокружении.",
      de: "Lernen Sie, präzise nach Schmerzen, Übelkeit und Schwindel zu fragen.",
      en: "Learn to ask precisely about pain, nausea and dizziness.",
    },
    durationMinutes: 30,
    xpReward: 60,
    pairs: [
      {
        id: "m04-schmerz",
        german: "der Schmerz",
        russian: "боль",
        english: "pain",
        example: {
          ru: "Боль усилилась после того, как пациент встал с кровати.",
          de: "Der Schmerz ist nach dem Aufstehen stärker geworden.",
          en: "The pain became stronger after the patient got up.",
        },
      },
      {
        id: "m04-schmerzskala",
        german: "die Schmerzskala",
        russian: "шкала боли",
        english: "pain scale",
        example: {
          ru: "По шкале боли от нуля до десяти, пожалуйста, назовите число.",
          de: "Auf der Schmerzskala von null bis zehn nennen Sie bitte eine Zahl.",
          en: "On the pain scale from zero to ten, please give a number.",
        },
      },
      {
        id: "m04-uebelkeit",
        german: "die Übelkeit",
        russian: "тошнота",
        english: "nausea",
        example: {
          ru: "После завтрака пациентка пожаловалась на тошноту.",
          de: "Nach dem Frühstück hat die Patientin über Übelkeit geklagt.",
          en: "After breakfast, the patient complained of nausea.",
        },
      },
      {
        id: "m04-schwindel",
        german: "der Schwindel",
        russian: "головокружение",
        english: "dizziness",
        example: {
          ru: "При головокружении пациентке сначала следует остаться сидеть.",
          de: "Bei Schwindel sollte die Patientin zunächst sitzen bleiben.",
          en: "If she feels dizzy, the patient should first remain seated.",
        },
      },
    ],
  },
  {
    id: "m04-roleplay-patient-pain",
    month: 4,
    level: "A2",
    type: "roleplay",
    title: {
      ru: "Разговор с пациентом о боли",
      de: "Patientengespräch über Schmerzen",
      en: "Patient conversation about pain",
    },
    description: {
      ru: "Уточните локализацию, силу и продолжительность боли, прежде чем сообщить врачу.",
      de: "Klären Sie Lokalisation, Stärke und Dauer der Schmerzen, bevor Sie die Ärztin informieren.",
      en: "Clarify the location, intensity and duration of the pain before informing the doctor.",
    },
    durationMinutes: 35,
    xpReward: 70,
    partnerRole: "patient",
    partnerName: {
      ru: "Пациент г-н Йылмаз",
      de: "Herr Yilmaz, Patient",
      en: "Mr Yilmaz, patient",
    },
    context: {
      ru: "Г-н Йылмаз сообщает о новой боли в животе. Вы собираете наблюдения для последующего сообщения врачу и не ставите диагноз.",
      de: "Herr Yilmaz berichtet über neue Bauchschmerzen. Sie sammeln Beobachtungen für die anschließende Arztinformation und stellen keine Diagnose.",
      en: "Mr Yilmaz reports new abdominal pain. You gather observations for the subsequent report to the doctor and do not make a diagnosis.",
    },
    initialMessage: {
      ru: "У меня уже час болит живот. По шкале от нуля до десяти я бы сказал семь.",
      de: "Mein Bauch schmerzt seit einer Stunde. Auf der Skala von null bis zehn würde ich sieben sagen.",
      en: "My stomach has hurt for an hour. On a scale from zero to ten, I would say seven.",
    },
    suggestions: [
      {
        ru: "Где именно болит, и когда боль началась?",
        de: "Wo genau ist der Schmerz, und wann hat er begonnen?",
        en: "Where exactly is the pain, and when did it start?",
      },
      {
        ru: "Можете оценить боль по шкале от нуля до десяти?",
        de: "Können Sie den Schmerz auf einer Skala von null bis zehn bewerten?",
        en: "Can you rate the pain on a scale from zero to ten?",
      },
      {
        ru: "Я измерю ваши витальные показатели и сообщу врачу о сильной боли.",
        de: "Ich kontrolliere Ihre Vitalzeichen und informiere die Ärztin über die starken Schmerzen.",
        en: "I will check your vital signs and inform the doctor about the severe pain.",
      },
    ],
    responses: [
      {
        keywords: ["wo", "where", "где", "location", "unterleib", "bauch", "abdomen", "stomach"],
        reply: {
          ru: "Боль находится внизу живота и усиливается, когда я кашляю.",
          de: "Der Schmerz sitzt im Unterbauch und wird beim Husten stärker.",
          en: "The pain is in my lower abdomen and gets worse when I cough.",
        },
      },
      {
        keywords: ["skala", "scale", "шкал", "sieben", "seven", "семь"],
        reply: {
          ru: "Я бы сказал семь из десяти. Час назад было ещё пять.",
          de: "Ich würde sieben von zehn sagen. Vor einer Stunde waren es noch fünf.",
          en: "I would say seven out of ten. An hour ago it was still five.",
        },
      },
      {
        keywords: ["seit", "since", "stunde", "hour", "час"],
        reply: {
          ru: "Примерно час. После таблетки боль не стала слабее.",
          de: "Seit etwa einer Stunde. Nach der Tablette ist er nicht besser geworden.",
          en: "For about an hour. It has not improved since the tablet.",
        },
      },
      {
        keywords: ["ärzt", "arzt", "doctor", "врач", "informier"],
        reply: {
          ru: "Пожалуйста, скажите врачу также, что меня тошнит.",
          de: "Bitte sagen Sie der Ärztin auch, dass mir übel ist.",
          en: "Please also tell the doctor that I feel nauseous.",
        },
      },
    ],
    fallbackReply: {
      ru: "Извините, я не понял вопрос. Можете сформулировать его короче?",
      de: "Entschuldigung, ich habe die Frage nicht verstanden. Können Sie sie kürzer formulieren?",
      en: "Sorry, I did not understand the question. Could you phrase it more briefly?",
    },
  },
];

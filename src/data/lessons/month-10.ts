import type { Lesson } from "@/types/domain";

/** Lektionen für Monat 10: telc-Pflegekommunikation und eigene B2-Sprechsimulation. */
export const month10Lessons: Lesson[] = [
  {
    id: "m10-vocabulary-telc-care-speaking",
    month: 10,
    level: "B2",
    type: "vocabulary",
    title: {
      ru: "Уважительное общение для telc по уходу",
      de: "Respektvolle Kommunikation für telc Pflege",
      en: "Respectful communication for telc care",
    },
    description: {
      ru: "Тренируйте уточняющие вопросы, согласие, самостоятельность и защиту личного пространства.",
      de: "Üben Sie Rückfragen, Einwilligung, Selbstständigkeit und den Schutz der Privatsphäre.",
      en: "Practise clarifying questions, consent, independence and privacy.",
    },
    durationMinutes: 45,
    xpReward: 90,
    pairs: [
      {
        id: "m10-rueckfrage",
        german: "die Rückfrage",
        russian: "уточняющий вопрос",
        english: "clarifying question",
        example: {
          ru: "С помощью уточняющего вопроса вы убеждаетесь, что правильно поняли беспокойство пациентки.",
          de: "Durch eine Rückfrage stellen Sie sicher, dass Sie die Sorge der Patientin richtig verstanden haben.",
          en: "A clarifying question ensures that you have understood the patient's concern correctly.",
        },
      },
      {
        id: "m10-einwilligung",
        german: "die Einwilligung",
        russian: "согласие",
        english: "consent",
        example: {
          ru: "Прежде чем помочь с мытьём, вы получаете её согласие.",
          de: "Vor der Unterstützung beim Waschen holen Sie ihre Einwilligung ein.",
          en: "Before helping with washing, you obtain her consent.",
        },
      },
      {
        id: "m10-selbststaendigkeit",
        german: "die Selbstständigkeit",
        russian: "самостоятельность",
        english: "independence",
        example: {
          ru: "Самостоятельности способствует то, что пациентка сама выполняет отдельные шаги.",
          de: "Die Selbstständigkeit wird gefördert, indem die Patientin einzelne Schritte selbst übernimmt.",
          en: "Independence is promoted when the patient carries out individual steps herself.",
        },
      },
      {
        id: "m10-privatsphaere",
        german: "die Privatsphäre",
        russian: "личное пространство, приватность",
        english: "privacy",
        example: {
          ru: "Во время гигиенических процедур приватность сохраняется с помощью ширмы.",
          de: "Während der Körperpflege wird die Privatsphäre durch einen Sichtschutz gewahrt.",
          en: "During personal care, privacy is maintained by using a screen.",
        },
      },
    ],
  },
  {
    id: "m10-roleplay-telc-patient",
    month: 10,
    level: "B2",
    type: "roleplay",
    title: {
      ru: "telc B2 по уходу: разговор с пациенткой — симуляция экзамена",
      de: "telc B2 Pflege: Patientengespräch – Prüfungssimulation",
      en: "telc B2 care: patient conversation – exam simulation",
    },
    description: {
      ru: "Собственная устная практика в стиле telc Deutsch B2·Pflege; это не оригинальный экзамен и не официальный материал telc.",
      de: "Eigene mündliche Übung im Stil von telc Deutsch B2·Pflege; keine Originalprüfung und kein offizielles telc-Material.",
      en: "A self-created speaking exercise in the style of telc Deutsch B2·Pflege; not an official telc examination or material.",
    },
    durationMinutes: 50,
    xpReward: 100,
    partnerRole: "patient",
    partnerName: {
      ru: "Пациентка г-жа Демир",
      de: "Frau Demir, Patientin",
      en: "Ms Demir, patient",
    },
    context: {
      ru: "Вы обсуждаете с г-жой Демир помощь при одевании. Она хочет оставаться самостоятельной и беспокоится о личном пространстве. Отвечайте развёрнуто, уточняйте и получайте согласие.",
      de: "Sie besprechen mit Frau Demir die Unterstützung beim Anziehen. Sie möchte selbstständig bleiben und sorgt sich um ihre Privatsphäre. Antworten Sie ausführlich, stellen Sie Rückfragen und holen Sie Einwilligung ein.",
      en: "You discuss dressing support with Ms Demir. She wants to remain independent and is concerned about privacy. Respond in detail, ask clarifying questions and obtain consent.",
    },
    initialMessage: {
      ru: "Я хочу по возможности одеваться сама. Кто будет присутствовать и может ли дверь оставаться открытой?",
      de: "Ich möchte mich möglichst selbst anziehen. Wer wird dabei sein, und kann die Tür offen bleiben?",
      en: "I would like to dress myself as much as possible. Who will be present, and can the door stay open?",
    },
    suggestions: [
      {
        ru: "Вы решаете, какие шаги выполняете сами. Я помогаю только после вашего согласия.",
        de: "Sie bestimmen, welche Schritte Sie selbst übernehmen. Ich helfe nur nach Ihrer Einwilligung.",
        en: "You decide which steps you do yourself. I will help only with your consent.",
      },
      {
        ru: "Мы установим ширму, и в комнате будет только знакомая вам медсестра.",
        de: "Wir sorgen für einen Sichtschutz. Nur die Pflegekraft, die Sie bereits kennen, ist im Zimmer.",
        en: "We will provide a privacy screen, and only the care worker you already know will be in the room.",
      },
      {
        ru: "Хотите сначала самостоятельно надеть верх? Я подожду, пока вы дадите мне знак.",
        de: "Möchten Sie das Oberteil zuerst selbst anziehen? Ich warte, bis Sie mir ein Zeichen geben.",
        en: "Would you like to put on your top yourself first? I will wait until you give me a signal.",
      },
    ],
    responses: [
      {
        keywords: [
          "privatsphäre",
          "privacy",
          "sichtschutz",
          "ширм",
          "двер",
          "личн",
          "door",
          "screen",
        ],
        reply: {
          ru: "Пожалуйста, стучите перед входом. Для меня важно, чтобы за процессом не наблюдало много людей.",
          de: "Bitte klopfen Sie, bevor Sie hereinkommen. Mir ist wichtig, dass nicht viele Personen zusehen.",
          en: "Please knock before coming in. It is important to me that not many people watch.",
        },
      },
      {
        keywords: ["selbst", "сам", "сама", "independent", "yourself", "selbstständig"],
        reply: {
          ru: "Пуговицы я хочу застегнуть сама. При надевании куртки мне, возможно, понадобится помощь.",
          de: "Die Knöpfe möchte ich selbst schließen. Beim Anziehen der Jacke brauche ich vielleicht Hilfe.",
          en: "I would like to do the buttons myself. I may need help putting on my jacket.",
        },
      },
      {
        keywords: ["einwilligung", "consent", "соглас", "hilfe", "help", "помощ"],
        reply: {
          ru: "Пожалуйста, спрашивайте меня перед каждым шагом. Тогда я буду чувствовать себя увереннее.",
          de: "Fragen Sie mich bitte vor jedem Schritt. Dann fühle ich mich sicherer.",
          en: "Please ask me before each step. Then I will feel more secure.",
        },
      },
      {
        keywords: ["zusammenfass", "summary", "резюм", "кратко", "zusammen"],
        reply: {
          ru: "Да, я поняла: я делаю всё возможное сама, а вы спрашиваете разрешения перед помощью.",
          de: "Ja, ich habe verstanden: Ich mache so viel wie möglich selbst, und Sie fragen vor der Hilfe nach.",
          en: "Yes, I understand: I do as much as possible myself, and you ask before helping.",
        },
      },
    ],
    fallbackReply: {
      ru: "Можете сформулировать вопрос ещё раз по-другому? Я хочу быть уверенной, что правильно вас поняла.",
      de: "Können Sie Ihre Frage noch einmal anders formulieren? Ich möchte sichergehen, dass ich Sie richtig verstehe.",
      en: "Could you phrase your question differently? I want to make sure that I understand you correctly.",
    },
  },
];

import type { Lesson } from "@/types/domain";

/** Lektionen für Monat 12: B2-Fachkommunikation und eigene Goethe-Sprechübung. */
export const month12Lessons: Lesson[] = [
  {
    id: "m12-vocabulary-exam-communication",
    month: 12,
    level: "B2",
    type: "vocabulary",
    title: {
      ru: "Общение на экзамене",
      de: "Kommunikation in der Prüfung",
      en: "Communication in the examination",
    },
    description: {
      ru: "Используйте обратную связь, вопросы на понимание и краткие резюме для уверенного диалога.",
      de: "Nutzen Sie Rückmeldung, Verständnisfragen und Zusammenfassungen für ein sicheres Gespräch.",
      en: "Use feedback, comprehension questions and summaries for a confident conversation.",
    },
    durationMinutes: 50,
    xpReward: 100,
    pairs: [
      {
        id: "m12-rueckmeldung",
        german: "die Rückmeldung",
        russian: "обратная связь",
        english: "feedback",
        example: {
          ru: "Конкретная обратная связь называет удачную формулировку и следующий шаг для практики.",
          de: "Eine konkrete Rückmeldung nennt eine gelungene Formulierung und einen nächsten Übungsschritt.",
          en: "Specific feedback identifies a successful phrase and a next practice step.",
        },
      },
      {
        id: "m12-verstaendnisfrage",
        german: "die Verständnisfrage",
        russian: "вопрос на уточнение понимания",
        english: "comprehension question",
        example: {
          ru: "С помощью вопроса на понимание вы уточняете, правильно ли поняли задание.",
          de: "Mit einer Verständnisfrage klären Sie, ob Sie die Aufgabe richtig verstanden haben.",
          en: "A comprehension question clarifies whether you have understood the task correctly.",
        },
      },
      {
        id: "m12-zusammenfassung",
        german: "die Zusammenfassung",
        russian: "краткое резюме",
        english: "summary",
        example: {
          ru: "В конце кратко изложите главные пункты разговора в двух предложениях.",
          de: "Fassen Sie am Ende die wichtigsten Punkte des Gesprächs in zwei Sätzen zusammen.",
          en: "At the end, summarise the main points of the conversation in two sentences.",
        },
      },
      {
        id: "m12-pruefungsangst",
        german: "die Prüfungsangst",
        russian: "экзаменационное волнение",
        english: "exam anxiety",
        example: {
          ru: "Об экзаменационном волнении можно открыто говорить в учебной группе и целенаправленно тренироваться.",
          de: "Über Prüfungsangst können Sie im Lernteam offen sprechen und gezielt üben.",
          en: "You can talk openly about exam anxiety in your study group and practise strategies in a targeted way.",
        },
      },
    ],
  },
  {
    id: "m12-roleplay-goethe-patient-conversation",
    month: 12,
    level: "B2",
    type: "roleplay",
    title: {
      ru: "Goethe B2: профессиональный разговор — собственная симуляция экзамена",
      de: "Goethe B2: Fachgespräch – eigene Prüfungssimulation",
      en: "Goethe B2: professional conversation – self-created exam simulation",
    },
    description: {
      ru: "Собственная практика B2 для свободной речи, уточняющих вопросов и резюме в контексте ухода; это не официальный формат Goethe и не оригинальный материал.",
      de: "Eigene B2-Übung zu freiem Sprechen, Rückfragen und Zusammenfassen im Pflegekontext; kein offizieller Goethe-Prüfungsablauf und kein Originalmaterial.",
      en: "A self-created B2 exercise in free speaking, clarifying questions and summarising in a care context; not an official Goethe exam format or original material.",
    },
    durationMinutes: 55,
    xpReward: 110,
    partnerRole: "patient",
    partnerName: {
      ru: "Пациентка г-жа Вебер",
      de: "Frau Weber, Patientin",
      en: "Ms Weber, patient",
    },
    context: {
      ru: "Вы обсуждаете изменение плана ухода. Г-жа Вебер обеспокоена и хочет понять изменения. Тренируйте уважительный диалог, уточнения и короткое резюме.",
      de: "Sie besprechen eine Anpassung des Pflegeplans. Frau Weber ist verunsichert und möchte die Änderung verstehen. Trainieren Sie einen respektvollen Dialog, Rückfragen und eine kurze Zusammenfassung.",
      en: "You discuss an adjustment to the care plan. Ms Weber is uncertain and wants to understand the change. Practise a respectful dialogue, clarifying questions and a brief summary.",
    },
    initialMessage: {
      ru: "Я слышала, что мой план ухода должен измениться. Можете объяснить мне это простыми словами?",
      de: "Ich habe gehört, dass sich mein Pflegeplan ändern soll. Können Sie mir das bitte in einfachen Worten erklären?",
      en: "I heard that my care plan is going to change. Could you explain that to me in simple terms?",
    },
    suggestions: [
      {
        ru: "С удовольствием. Раньше вы могли проходить короткие дистанции с роллатором. Сейчас мы проверяем, нужна ли вам дополнительная поддержка для безопасности.",
        de: "Gern. Bisher konnten Sie kurze Strecken mit dem Rollator gehen. Wir prüfen jetzt, ob Sie dabei noch mehr Sicherheit brauchen.",
        en: "Of course. Until now, you have been able to walk short distances with a rollator. We are now checking whether you need more support to do this safely.",
      },
      {
        ru: "Вы прежде всего беспокоитесь, что станете менее самостоятельной. Так ли это?",
        de: "Habe ich Sie richtig verstanden: Sie machen sich vor allem Sorgen, dass Sie weniger selbstständig werden?",
        en: "Have I understood you correctly: you are mainly worried that you will become less independent?",
      },
      {
        ru: "Кратко: мы наблюдаем за вашей подвижностью, обсуждаем с вами результаты и ничего не меняем без вашего согласия.",
        de: "Zusammenfassend: Wir beobachten Ihre Mobilität, besprechen das Ergebnis mit Ihnen und ändern nichts ohne Ihr Einverständnis.",
        en: "In summary: we observe your mobility, discuss the results with you and change nothing without your consent.",
      },
    ],
    responses: [
      {
        keywords: [
          "pflegeplan",
          "care plan",
          "план",
          "мобильн",
          "mobilität",
          "rollator",
          "роллатор",
        ],
        reply: {
          ru: "Это звучит разумно. Будут ли упражнения затем обсуждаться с физиотерапевтом?",
          de: "Das klingt vernünftig. Werden die Übungen dann mit einer Physiotherapeutin besprochen?",
          en: "That sounds sensible. Will the exercises then be discussed with a physiotherapist?",
        },
      },
      {
        keywords: ["verstanden", "understood", "понял", "поняла", "richtig", "right", "klar"],
        reply: {
          ru: "Да, теперь понятнее. Могу я сначала попробовать новое упражнение вместе с вами?",
          de: "Ja, jetzt ist es klarer. Kann ich die neue Übung zuerst zusammen mit Ihnen ausprobieren?",
          en: "Yes, that is clearer now. Can I try the new exercise together with you first?",
        },
      },
      {
        priority: 10,
        keywords: ["zusammenfass", "summary", "резюм", "кратко", "zusammen"],
        reply: {
          ru: "Спасибо за резюме. Теперь я чувствую себя лучше информированной.",
          de: "Danke für die Zusammenfassung. Ich fühle mich besser informiert.",
          en: "Thank you for the summary. I feel better informed now.",
        },
      },
      {
        keywords: [
          "einverständnis",
          "consent",
          "соглас",
          "selbstständig",
          "independent",
          "самостоятель",
          "sorge",
          "беспок",
        ],
        reply: {
          ru: "Для меня важно оставаться настолько самостоятельной, насколько это возможно.",
          de: "Wichtig ist mir, dass ich so selbstständig wie möglich bleibe.",
          en: "What matters to me is staying as independent as possible.",
        },
      },
    ],
    fallbackReply: {
      ru: "Я не совсем это поняла. Можете объяснить с помощью конкретного примера?",
      de: "Das habe ich nicht ganz verstanden. Können Sie es mit einem konkreten Beispiel erklären?",
      en: "I did not quite understand that. Could you explain it with a concrete example?",
    },
  },
];

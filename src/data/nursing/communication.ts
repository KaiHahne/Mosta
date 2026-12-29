import type { NursingTopic } from "@/types/modules";

/** Themenfeld 4: Kommunikation & Dokumentation (SBAR-Übergabe, Pflegeberichte, Gespräche mit Angehörigen/Ärzten). */
export const communicationTopic: NursingTopic = {
  id: "communication",
  title: {
    de: "Kommunikation & Dokumentation",
    en: "Communication & documentation",
    ru: "Коммуникация и документация",
  },
  description: {
    de: "SBAR-Übergabe, Pflegeberichte und Gespräche mit Angehörigen und Ärzten.",
    en: "SBAR handover, nursing reports and talks with relatives and doctors.",
    ru: "Передача по SBAR, сестринские отчёты и разговоры с родственниками и врачами.",
  },
  lessons: [
    {
      id: "nursing-communication-sbar",
      topicId: "communication",
      title: {
        de: "Die SBAR-Übergabe",
        en: "The SBAR handover",
        ru: "Передача по SBAR",
      },
      description: {
        de: "Strukturierte Übergabe mit Situation, Background, Assessment und Recommendation.",
        en: "Structured handover: Situation, Background, Assessment, Recommendation.",
        ru: "Структурированная передача: ситуация, предыстория, оценка, рекомендация.",
      },
      durationMinutes: 25,
      xpReward: 60,
      objectives: [
        {
          de: "Die vier SBAR-Schritte erklären.",
          en: "Explain the four SBAR steps.",
          ru: "Объяснять четыре шага SBAR.",
        },
        {
          de: "Eine kurze Übergabe strukturiert durchführen.",
          en: "Deliver a short, structured handover.",
          ru: "Проводить короткую структурированную передачу смены.",
        },
      ],
      glossary: [
        {
          id: "sbar-s",
          term: { de: "S – Situation", en: "S – Situation", ru: "S — ситуация" },
          plain: {
            de: "Was ist gerade passiert?",
            en: "What is happening right now?",
            ru: "Что происходит прямо сейчас?",
          },
        },
        {
          id: "sbar-b",
          term: { de: "B – Background", en: "B – Background", ru: "B — предыстория" },
          plain: {
            de: "Was ist die Vorgeschichte?",
            en: "What is the background?",
            ru: "Какова предыстория?",
          },
        },
        {
          id: "sbar-a",
          term: { de: "A – Assessment", en: "A – Assessment", ru: "A — оценка" },
          plain: {
            de: "Wie schätze ich die Lage ein?",
            en: "How do I assess the situation?",
            ru: "Как я оцениваю ситуацию?",
          },
        },
        {
          id: "sbar-r",
          term: { de: "R – Recommendation", en: "R – Recommendation", ru: "R — рекомендация" },
          plain: { de: "Was empfehle ich?", en: "What do I recommend?", ru: "Что я рекомендую?" },
        },
      ],
      vignette: {
        title: {
          de: "Übergabe an die Spätschicht",
          en: "Handover to the late shift",
          ru: "Передача вечерней смене",
        },
        text: {
          de: "„Situation: Frau Kaya hat seit 14 Uhr Fieber, 38,2 °C. Background: Lungenentzündung bekannt. Assessment: Sie ist müde, trinkt wenig. Empfehlung: Temperatur kontrollieren und Flüssigkeit anbieten.“ So strukturiert ist die Übergabe vollständig.",
          en: "“Situation: Mrs Kaya has had a fever since 2 pm, 38.2 °C. Background: known pneumonia. Assessment: she is tired and drinks little. Recommendation: check temperature and offer fluids.” Structured like this, the handover is complete.",
          ru: "«Ситуация: у госпожи Kaya с 14:00 температура 38,2 °C. Предыстория: известно воспаление лёгких. Оценка: она устала, пьёт мало. Рекомендация: контролировать температуру и предлагать жидкость». В такой структуре передача полная.",
        },
      },
      check: {
        type: "multiple-choice",
        questions: [
          {
            id: "q-sbar-order",
            question: {
              de: "Wie lautet die richtige SBAR-Reihenfolge?",
              en: "What is the correct SBAR order?",
              ru: "Какой правильный порядок SBAR?",
            },
            options: [
              {
                id: "sbar",
                text: {
                  de: "Situation – Background – Assessment – Recommendation",
                  en: "Situation – Background – Assessment – Recommendation",
                  ru: "Ситуация — предыстория — оценка — рекомендация",
                },
              },
              {
                id: "bras",
                text: {
                  de: "Background – Recommendation – Assessment – Situation",
                  en: "Background – Recommendation – Assessment – Situation",
                  ru: "Предыстория — рекомендация — оценка — ситуация",
                },
              },
              {
                id: "arbs",
                text: {
                  de: "Assessment – Recommendation – Background – Situation",
                  en: "Assessment – Recommendation – Background – Situation",
                  ru: "Оценка — рекомендация — предыстория — ситуация",
                },
              },
              {
                id: "random",
                text: {
                  de: "Die Reihenfolge ist egal",
                  en: "The order does not matter",
                  ru: "Порядок не важен",
                },
              },
            ],
            correctOptionId: "sbar",
            explanation: {
              de: "SBAR: erst die aktuelle Situation, dann Hintergrund, Einschätzung und Empfehlung.",
              en: "SBAR: current situation first, then background, assessment and recommendation.",
              ru: "SBAR: сначала ситуация, затем предыстория, оценка и рекомендация.",
            },
          },
          {
            id: "q-sbar-r",
            question: {
              de: "Was gehört zum „R“ in SBAR?",
              en: "What belongs to the “R” in SBAR?",
              ru: "Что относится к «R» в SBAR?",
            },
            options: [
              {
                id: "rec",
                text: {
                  de: "Die Empfehlung: Was soll als Nächstes geschehen?",
                  en: "The recommendation: what should happen next?",
                  ru: "Рекомендация: что должно произойти дальше?",
                },
              },
              {
                id: "raum",
                text: {
                  de: "Der Raum des Patienten",
                  en: "The patient's room",
                  ru: "Палата пациента",
                },
              },
              {
                id: "ruhe",
                text: { de: "Die Ruhepause", en: "The break", ru: "Перерыв на отдых" },
              },
              { id: "rezept", text: { de: "Das Rezept", en: "The prescription", ru: "Рецепт" } },
            ],
            correctOptionId: "rec",
            explanation: {
              de: "R = Recommendation: die empfohlene nächste Maßnahme.",
              en: "R = Recommendation: the recommended next step.",
              ru: "R = рекомендация: рекомендуемый следующий шаг.",
            },
          },
          {
            id: "q-sbar-s",
            question: {
              de: "Was gehört zum „S“ in SBAR?",
              en: "What belongs to the “S” in SBAR?",
              ru: "Что относится к «S» в SBAR?",
            },
            options: [
              {
                id: "sit",
                text: {
                  de: "Die aktuelle Situation: Was ist gerade passiert?",
                  en: "The current situation: what is happening now?",
                  ru: "Текущая ситуация: что происходит сейчас?",
                },
              },
              {
                id: "schlaf",
                text: {
                  de: "Der Schlaf des Patienten",
                  en: "The patient's sleep",
                  ru: "Сон пациента",
                },
              },
              {
                id: "schmerzen",
                text: { de: "Nur die Schmerzen", en: "Pain only", ru: "Только боль" },
              },
              { id: "sekret", text: { de: "Ein Geheimnis", en: "A secret", ru: "Секрет" } },
            ],
            correctOptionId: "sit",
            explanation: {
              de: "S = Situation: das aktuelle Problem knapp benennen.",
              en: "S = Situation: name the current problem briefly.",
              ru: "S = ситуация: кратко назвать текущую проблему.",
            },
          },
        ],
      },
    },
    {
      id: "nursing-communication-documentation",
      topicId: "communication",
      title: {
        de: "Pflegeberichte und Gespräche",
        en: "Nursing documentation and conversations",
        ru: "Сестринские отчёты и разговоры",
      },
      description: {
        de: "Sachlich dokumentieren und mit Angehörigen und Ärzten wertschätzend sprechen.",
        en: "Document objectively and talk respectfully with relatives and doctors.",
        ru: "Объективно документировать и уважительно разговаривать с родственниками и врачами.",
      },
      durationMinutes: 20,
      xpReward: 50,
      objectives: [
        {
          de: "Kriterien einer guten Pflegedokumentation benennen.",
          en: "Name the criteria of good nursing documentation.",
          ru: "Называть критерии хорошей сестринской документации.",
        },
        {
          de: "Gesprächsregeln mit Angehörigen anwenden.",
          en: "Apply conversation rules with relatives.",
          ru: "Применять правила разговора с родственниками.",
        },
      ],
      glossary: [
        {
          id: "documentation",
          term: {
            de: "die Pflegedokumentation",
            en: "the nursing documentation",
            ru: "сестринская документация",
          },
          plain: {
            de: "die schriftliche Erfassung von Pflege und Verlauf",
            en: "the written record of care and progress",
            ru: "письменная фиксация ухода и течения",
          },
        },
        {
          id: "objective",
          term: { de: "sachlich", en: "objective / factual", ru: "объективно, по фактам" },
          plain: {
            de: "ohne Bewertung und ohne Gefühle",
            en: "without judgement or emotions",
            ru: "без оценки и эмоций",
          },
        },
        {
          id: "relatives",
          term: { de: "die Angehörigen", en: "the relatives", ru: "родственники" },
          plain: {
            de: "Familie und nahestehende Personen des Patienten",
            en: "family and close persons of the patient",
            ru: "семья и близкие люди пациента",
          },
        },
        {
          id: "handover",
          term: { de: "die Übergabe", en: "the handover", ru: "передача смены" },
          plain: {
            de: "die strukturierte Weitergabe von Patienteninformationen an die nächste Schicht",
            en: "the structured passing-on of patient information to the next shift",
            ru: "структурированная передача информации о пациентах следующей смене",
          },
        },
      ],
      vignette: {
        title: {
          de: "Die Tochter von Herrn Weber fragt",
          en: "Mr Weber's daughter asks",
          ru: "Спрашивает дочь господина Вебера",
        },
        text: {
          de: "Die Tochter fragt: „Hat mein Vater heute etwas gegessen?“ Sie antworten sachlich: „Ja, zum Mittagessen etwa die Hälfte der Mahlzeit, dokumentiert um 12:30 Uhr.“ Danach hören Sie zu und fragen nach den Wünschen der Familie.",
          en: "The daughter asks: “Did my father eat anything today?” You answer factually: “Yes, about half of lunch, documented at 12:30.” Then you listen and ask about the family's wishes.",
          ru: "Дочь спрашивает: «Отец сегодня что-нибудь ел?» Вы отвечаете по существу: «Да, на обед примерно половину порции, задокументировано в 12:30». Затем вы внимательно слушаете и спрашиваете о пожеланиях семьи.",
        },
      },
      check: {
        type: "cloze",
        items: [
          {
            id: "sachlich",
            text: {
              de: "Eine gute Pflegedokumentation ist [[sachlich]], zeitnah und nachvollziehbar.",
              en: "Good nursing documentation is [[sachlich]], timely and traceable.",
              ru: "Хорошая сестринская документация [[sachlich]], своевременна и воспроизводима.",
            },
            acceptedGermanAnswers: ["sachlich"],
            hint: {
              de: "Ohne Bewertung, nur Fakten.",
              en: "Without judgement, facts only.",
              ru: "Без оценки, только факты.",
            },
          },
          {
            id: "angehoerigen",
            text: {
              de: "Familie und nahestehende Personen nennt man die [[angehoerigen]].",
              en: "Family and close persons are called the [[angehoerigen]].",
              ru: "Семью и близких людей называют [[angehoerigen]].",
            },
            acceptedGermanAnswers: ["Angehörigen", "Angehoerigen"],
            hint: {
              de: "Die Familie des Patienten.",
              en: "The patient's family.",
              ru: "Семья пациента.",
            },
          },
        ],
      },
    },
  ],
};

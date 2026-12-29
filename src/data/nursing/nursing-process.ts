import type { NursingTopic } from "@/types/modules";

/** Themenfeld 2: Pflegeprozess & Vitalzeichen (RR, Puls, Temperatur, Atmung, SpO₂, Schmerz-, Sturz-, Dekubitus-Konzepte). */
export const nursingProcessTopic: NursingTopic = {
  id: "nursing-process",
  title: {
    de: "Pflegeprozess & Vitalzeichen",
    en: "Nursing process & vital signs",
    ru: "Процесс ухода и жизненные показатели",
  },
  description: {
    de: "RR, Puls, Temperatur, Atmung, SpO₂ sowie Schmerz-, Sturz- und Dekubitus-Konzepte.",
    en: "BP, pulse, temperature, breathing, SpO₂ plus pain, fall and pressure-ulcer concepts.",
    ru: "АД, пульс, температура, дыхание, SpO₂, а также концепции боли, риска падения и пролежней.",
  },
  lessons: [
    {
      id: "nursing-process-vital-signs",
      topicId: "nursing-process",
      title: {
        de: "Vitalzeichen messen und dokumentieren",
        en: "Measuring and documenting vital signs",
        ru: "Измерение и документирование жизненных показателей",
      },
      description: {
        de: "Blutdruck, Puls, Temperatur, Atmung und SpO₂ sicher messen und eintragen.",
        en: "Measure and record blood pressure, pulse, temperature, breathing and SpO₂ reliably.",
        ru: "Надёжно измерять и записывать давление, пульс, температуру, дыхание и SpO₂.",
      },
      durationMinutes: 30,
      xpReward: 70,
      objectives: [
        {
          de: "Die fünf klassischen Vitalzeichen benennen.",
          en: "Name the five classic vital signs.",
          ru: "Называть пять классических жизненных показателей.",
        },
        {
          de: "Messwerte korrekt dokumentieren.",
          en: "Document readings correctly.",
          ru: "Правильно документировать измерения.",
        },
        {
          de: "Auffällige Werte erkennen und weitermelden.",
          en: "Recognise abnormal values and report them.",
          ru: "Распознавать отклонения и передавать их дальше.",
        },
      ],
      glossary: [
        {
          id: "pulse",
          term: { de: "der Puls", en: "the pulse", ru: "пульс" },
          plain: {
            de: "die Herzschläge pro Minute",
            en: "the heartbeats per minute",
            ru: "удары сердца в минуту",
          },
        },
        {
          id: "spo2",
          term: {
            de: "SpO₂ (Sauerstoffsättigung)",
            en: "SpO₂ (oxygen saturation)",
            ru: "SpO₂ (насыщение кислородом)",
          },
          plain: {
            de: "der Sauerstoffanteil im Blut in Prozent",
            en: "the percentage of oxygen in the blood",
            ru: "процент кислорода в крови",
          },
        },
        {
          id: "temperature",
          term: { de: "die Körpertemperatur", en: "body temperature", ru: "температура тела" },
          plain: {
            de: "die Wärme des Körpers, meist in °C",
            en: "the body's warmth, usually in °C",
            ru: "тепло тела, обычно в °C",
          },
        },
        {
          id: "breathing",
          term: { de: "die Atmung", en: "breathing / respiration", ru: "дыхание" },
          plain: {
            de: "Ein- und Ausatmen pro Minute",
            en: "Breaths per minute",
            ru: "вдохи и выдохи в минуту",
          },
        },
      ],
      vignette: {
        title: { de: "Kontrolle um 14 Uhr", en: "Check at 2 pm", ru: "Контроль в 14:00" },
        text: {
          de: "Bei Frau Kaya messen Sie: Blutdruck 135/85, Puls 88, Temperatur 37,9 °C, SpO₂ 96 %. Die Temperatur ist leicht erhöht. Notieren Sie alle Werte mit Uhrzeit und melden Sie die Temperatur der diensthabenden Pflegefachkraft.",
          en: "For Mrs Kaya you measure: BP 135/85, pulse 88, temperature 37.9 °C, SpO₂ 96%. The temperature is slightly raised. Record all values with the time and report the temperature to the nurse on duty.",
          ru: "У госпожи Kaya вы измеряете: давление 135/85, пульс 88, температура 37,9 °C, SpO₂ 96 %. Температура слегка повышена. Запишите все значения со временем и сообщите температуру дежурной медсестре.",
        },
      },
      check: {
        type: "multiple-choice",
        questions: [
          {
            id: "q-vital-five",
            question: {
              de: "Welche Gruppe gehört zu den klassischen Vitalzeichen?",
              en: "Which group belongs to the classic vital signs?",
              ru: "Какая группа относится к классическим жизненным показателям?",
            },
            options: [
              {
                id: "rr-puls-temp",
                text: {
                  de: "Blutdruck, Puls, Temperatur, Atmung, SpO₂",
                  en: "Blood pressure, pulse, temperature, breathing, SpO₂",
                  ru: "Давление, пульс, температура, дыхание, SpO₂",
                },
              },
              {
                id: "gewicht",
                text: {
                  de: "Gewicht, Größe, BMI, Schuhgröße",
                  en: "Weight, height, BMI, shoe size",
                  ru: "Вес, рост, ИМТ, размер обуви",
                },
              },
              {
                id: "blutgruppe",
                text: {
                  de: "Blutgruppe, Allergien, Impfstatus, Religion",
                  en: "Blood group, allergies, vaccinations, religion",
                  ru: "Группа крови, аллергии, прививки, религия",
                },
              },
              {
                id: "schlaf",
                text: {
                  de: "Schlafdauer, Appetit, Stimmung, Hobbys",
                  en: "Sleep, appetite, mood, hobbies",
                  ru: "Сон, аппетит, настроение, хобби",
                },
              },
            ],
            correctOptionId: "rr-puls-temp",
            explanation: {
              de: "Zu den Vitalzeichen zählen Blutdruck, Puls, Temperatur, Atmung und Sauerstoffsättigung.",
              en: "Vital signs include blood pressure, pulse, temperature, breathing and oxygen saturation.",
              ru: "К жизненным показателям относятся давление, пульс, температура, дыхание и насыщение кислородом.",
            },
          },
          {
            id: "q-spo2",
            question: {
              de: "Was zeigt SpO₂ an?",
              en: "What does SpO₂ show?",
              ru: "Что показывает SpO₂?",
            },
            options: [
              {
                id: "sauerstoff",
                text: {
                  de: "Den Sauerstoffgehalt des Blutes in Prozent",
                  en: "The oxygen content of the blood in percent",
                  ru: "Содержание кислорода в крови в процентах",
                },
              },
              {
                id: "zucker",
                text: { de: "Den Blutzucker", en: "Blood sugar", ru: "Сахар в крови" },
              },
              {
                id: "druck",
                text: { de: "Den Blutdruck", en: "Blood pressure", ru: "Кровяное давление" },
              },
              {
                id: "puls",
                text: {
                  de: "Die Herzfrequenz allein",
                  en: "The heart rate alone",
                  ru: "Только частоту сердечных сокращений",
                },
              },
            ],
            correctOptionId: "sauerstoff",
            explanation: {
              de: "SpO₂ ist die Sauerstoffsättigung des Blutes.",
              en: "SpO₂ is the oxygen saturation of the blood.",
              ru: "SpO₂ — это насыщение крови кислородом.",
            },
          },
          {
            id: "q-report",
            question: {
              de: "Ein Wert ist auffällig. Was tun Sie zuerst?",
              en: "A reading is abnormal. What do you do first?",
              ru: "Значение отклоняется от нормы. Что вы делаете в первую очередь?",
            },
            options: [
              {
                id: "weitermelden",
                text: {
                  de: "Die zuständige Pflegefachkraft informieren",
                  en: "Inform the responsible nurse",
                  ru: "Сообщить ответственной медсестре",
                },
              },
              {
                id: "selbst",
                text: {
                  de: "Selbst eine Maßnahme geben",
                  en: "Administer a measure yourself",
                  ru: "Самостоятельно провести мероприятие",
                },
              },
              {
                id: "ignorieren",
                text: { de: "Nichts tun", en: "Do nothing", ru: "Ничего не делать" },
              },
              {
                id: "nicht-doku",
                text: {
                  de: "Nicht dokumentieren",
                  en: "Don't document it",
                  ru: "Не документировать",
                },
              },
            ],
            correctOptionId: "weitermelden",
            explanation: {
              de: "Auffällige Werte werden dokumentiert und der zuständigen Fachkraft gemeldet – nicht selbst behandelt.",
              en: "Abnormal values are documented and reported to the responsible nurse – never self-treated.",
              ru: "Отклонения документируются и передаются ответственному специалисту — а не устраняются самостоятельно.",
            },
          },
        ],
      },
    },
    {
      id: "nursing-process-risk-scales",
      topicId: "nursing-process",
      title: {
        de: "Schmerzskala, Sturz- und Dekubitus-Risiko",
        en: "Pain scale, fall and pressure-ulcer risk",
        ru: "Шкала боли, риск падения и пролежней",
      },
      description: {
        de: "Schmerz einschätzen, Sturzgefahr erkennen und Dekubitus vorbeugen.",
        en: "Assess pain, recognise fall risk and prevent pressure ulcers.",
        ru: "Оценивать боль, распознавать риск падения и предупреждать пролежни.",
      },
      durationMinutes: 25,
      xpReward: 60,
      objectives: [
        {
          de: "Die numerische Schmerzskala anwenden.",
          en: "Apply the numeric pain scale.",
          ru: "Применять числовую шкалу боли.",
        },
        {
          de: "Begriffe Sturzrisiko und Dekubitus erklären.",
          en: "Explain the terms fall risk and pressure ulcer.",
          ru: "Объяснять понятия «риск падения» и «пролежень».",
        },
      ],
      glossary: [
        {
          id: "pain-scale",
          term: {
            de: "die Schmerzskala (0–10)",
            en: "the pain scale (0–10)",
            ru: "шкала боли (0–10)",
          },
          plain: {
            de: "0 = keine Schmerzen, 10 = stärkste vorstellbare Schmerzen",
            en: "0 = no pain, 10 = worst imaginable pain",
            ru: "0 = нет боли, 10 = сильнейшая вообразимая боль",
          },
        },
        {
          id: "fall-risk",
          term: { de: "das Sturzrisiko", en: "the fall risk", ru: "риск падения" },
          plain: {
            de: "die Wahrscheinlichkeit, dass eine Person stürzt",
            en: "the likelihood that a person will fall",
            ru: "вероятность того, что человек упадёт",
          },
        },
        {
          id: "decubitus",
          term: {
            de: "der Dekubitus (Druckgeschwür)",
            en: "the pressure ulcer (decubitus)",
            ru: "пролежень (декубитальная язва)",
          },
          plain: {
            de: "eine Hautschädigung durch dauerhaften Druck, z. B. am Gesäß",
            en: "skin damage from lasting pressure, e.g. on the buttocks",
            ru: "повреждение кожи от длительного давления, например на ягодицах",
          },
        },
        {
          id: "mobilisation",
          term: { de: "die Mobilisation", en: "mobilisation", ru: "мобилизация" },
          plain: {
            de: "das Fördern von Bewegung, z. B. Aufstehen und Gehen",
            en: "encouraging movement, e.g. standing up and walking",
            ru: "стимулирование движения, например вставание и ходьба",
          },
        },
      ],
      vignette: {
        title: {
          de: "Herr Schneider ist unruhig",
          en: "Mr Schneider is restless",
          ru: "Господин Шнайдер беспокоен",
        },
        text: {
          de: "Herr Schneider, 84, steht nachts oft allein auf. Er sagt: „Das Bein tut weh, Schmerz 6 von 10.“ Das linke Bein ist schwach. Bewerten Sie das Sturzrisiko als erhöht und besprechen Sie Maßnahmen wie Bettgitter und Nachtlicht.",
          en: "Mr Schneider, 84, often gets up alone at night. He says: “The leg hurts, pain 6 out of 10.” His left leg is weak. Assess his fall risk as elevated and discuss measures such as bed rails and a night light.",
          ru: "Господину Шнайдеру, 84 года, ночью часто приходится вставать одному. Он говорит: «Нога болит, боль 6 из 10». Левая нога слабая. Оцените риск падения как повышенный и обсудите меры — например, бортик кровати и ночник.",
        },
      },
      check: {
        type: "cloze",
        items: [
          {
            id: "schmerzen",
            text: {
              de: "Auf der Schmerzskala bedeutet 0 „keine [[schmerzen]]“ und 10 „stärkste Schmerzen“.",
              en: "On the pain scale, 0 means “no [[schmerzen]]” and 10 “worst pain”.",
              ru: "По шкале боли 0 означает «нет [[schmerzen]]», а 10 — «сильнейшая боль».",
            },
            acceptedGermanAnswers: ["Schmerzen"],
            hint: {
              de: "Das Gegenteil von Schmerz.",
              en: "The opposite of pain.",
              ru: "Противоположность боли.",
            },
          },
          {
            id: "sturz",
            text: {
              de: "Ein [[sturz]] ist ein unfreiwilliges Hinfallen auf den Boden oder eine niedrigere Ebene.",
              en: "A [[sturz]] is an involuntary fall to the floor or a lower level.",
              ru: "[[sturz]] — это непроизвольное падение на пол или на более низкий уровень.",
            },
            acceptedGermanAnswers: ["Sturz"],
            hint: {
              de: "Unfreiwilliges Hinfallen.",
              en: "Involuntary falling down.",
              ru: "Непроизвольное падение.",
            },
          },
          {
            id: "dekubitus",
            text: {
              de: "Langes Liegen ohne Lagewechsel erhöht das Risiko für einen [[dekubitus]].",
              en: "Lying for a long time without repositioning increases the risk of a [[dekubitus]].",
              ru: "Долгое лежание без смены положения повышает риск [[dekubitus]].",
            },
            acceptedGermanAnswers: ["Dekubitus"],
            hint: {
              de: "Druckgeschwür der Haut.",
              en: "Pressure ulcer of the skin.",
              ru: "Пролежень, язва от давления.",
            },
          },
        ],
      },
    },
  ],
};

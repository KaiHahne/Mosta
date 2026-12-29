import type { NursingTopic } from "@/types/modules";

/** Themenfeld 1: Anatomie & Physiologie (Herz-Kreislauf, Atmung, Bewegungsapparat, Niere, Verdauung). */
export const anatomyTopic: NursingTopic = {
  id: "anatomy",
  title: {
    de: "Anatomie & Physiologie",
    en: "Anatomy & Physiology",
    ru: "Анатомия и физиология",
  },
  description: {
    de: "Herz-Kreislauf, Atmung, Bewegungsapparat, Niere und Verdauung – Fachbegriffe und Alltagsformulierungen.",
    en: "Heart, circulation, breathing, musculoskeletal system, kidneys and digestion – technical terms and everyday wording.",
    ru: "Сердце и кровообращение, дыхание, опорно-двигательный аппарат, почки и пищеварение — термины и повседневные формулировки.",
  },
  lessons: [
    {
      id: "nursing-anatomy-cardiovascular",
      topicId: "anatomy",
      title: {
        de: "Herz, Kreislauf und Atmung",
        en: "Heart, circulation and breathing",
        ru: "Сердце, кровообращение и дыхание",
      },
      description: {
        de: "Die wichtigsten Begriffe für Herz, Kreislauf und Lunge – so, wie sie im Stationsalltag vorkommen.",
        en: "The key terms for heart, circulation and lungs as they appear on the ward.",
        ru: "Главные термины сердца, кровообращения и лёгких в том виде, в каком они встречаются в отделении.",
      },
      durationMinutes: 25,
      xpReward: 60,
      objectives: [
        {
          de: "Fachbegriffe für Herz, Kreislauf und Atmung sicher verwenden.",
          en: "Use technical terms for the heart, circulation and breathing confidently.",
          ru: "Уверенно использовать термины сердца, кровообращения и дыхания.",
        },
        {
          de: "Alltagsformulierungen für Patientengespräche zuordnen.",
          en: "Match everyday phrasing for conversations with patients.",
          ru: "Подбирать повседневные формулировки для разговоров с пациентами.",
        },
        {
          de: "Einfache Veränderungen beim Patienten beobachten und benennen.",
          en: "Observe and name simple changes in a patient.",
          ru: "Замечать и называть простые изменения в состоянии пациента.",
        },
      ],
      glossary: [
        {
          id: "heart",
          term: { de: "das Herz", en: "the heart", ru: "сердце" },
          plain: {
            de: "das Organ, das das Blut durch den Körper pumpt",
            en: "the organ that pumps blood through the body",
            ru: "орган, который качает кровь по телу",
          },
          example: {
            de: "„Das Herz schlägt kräftig.“",
            en: "“The heart is beating strongly.”",
            ru: "«Сердце бьётся сильно.»",
          },
        },
        {
          id: "circulation",
          term: { de: "der Kreislauf", en: "the circulation", ru: "кровообращение" },
          plain: {
            de: "der Transport von Blut, Sauerstoff und Nährstoffen",
            en: "the transport of blood, oxygen and nutrients",
            ru: "транспорт крови, кислорода и питательных веществ",
          },
        },
        {
          id: "lung",
          term: { de: "die Lunge", en: "the lung", ru: "лёгкое" },
          plain: {
            de: "das Organ, das Sauerstoff aufnimmt und Kohlendioxid abgibt",
            en: "the organ that takes in oxygen and releases carbon dioxide",
            ru: "орган, который забирает кислород и выводит углекислый газ",
          },
        },
        {
          id: "blood-pressure",
          term: { de: "der Blutdruck", en: "blood pressure", ru: "кровяное давление" },
          plain: {
            de: "der Druck des Blutes in den Gefäßen, gemessen in mmHg",
            en: "the pressure of the blood in the vessels, measured in mmHg",
            ru: "давление крови в сосудах, измеряется в мм рт. ст.",
          },
          example: {
            de: "„Der Blutdruck ist 120 zu 80.“",
            en: "“Blood pressure is 120 over 80.”",
            ru: "«Давление 120 на 80.»",
          },
        },
      ],
      vignette: {
        title: {
          de: "Frau Demir atmet schneller",
          en: "Mrs Demir is breathing faster",
          ru: "Госпожа Демир дышит чаще",
        },
        text: {
          de: "Frau Demir sitzt aufrecht im Bett und atmet sichtbar schneller als gestern. Sie sagt: „Mir ist ein bisschen schwer ums Herz.“ Sie haben den Blutdruck gemessen: 150 zu 95. Melden Sie die Beobachtung weiter und dokumentieren Sie sie.",
          en: "Mrs Demir is sitting upright in bed, breathing visibly faster than yesterday. She says: “My chest feels a bit heavy.” You measured her blood pressure: 150 over 95. Report the observation and document it.",
          ru: "Госпожа Демир сидит прямо в постели и дышит заметно чаще, чем вчера. Она говорит: «У меня немного тяжело в груди». Вы измерили давление: 150 на 95. Передайте наблюдение дальше и задокументируйте его.",
        },
      },
      check: {
        type: "multiple-choice",
        questions: [
          {
            id: "q-heart",
            question: {
              de: "Was pumpt das Herz durch den Körper?",
              en: "What does the heart pump through the body?",
              ru: "Что сердце качает по телу?",
            },
            options: [
              { id: "blood", text: { de: "Blut", en: "Blood", ru: "Кровь" } },
              { id: "air", text: { de: "Luft", en: "Air", ru: "Воздух" } },
              { id: "urin", text: { de: "Urin", en: "Urine", ru: "Моча" } },
              { id: "gall", text: { de: "Galle", en: "Bile", ru: "Желчь" } },
            ],
            correctOptionId: "blood",
            explanation: {
              de: "Das Herz pumpt Blut durch den Kreislauf.",
              en: "The heart pumps blood through the circulation.",
              ru: "Сердце качает кровь по кровообращению.",
            },
          },
          {
            id: "q-lung",
            question: {
              de: "Welche Aufgabe hat die Lunge hauptsächlich?",
              en: "What is the main job of the lungs?",
              ru: "Какая главная задача лёгких?",
            },
            options: [
              {
                id: "oxygen",
                text: {
                  de: "Sauerstoff aufnehmen",
                  en: "Take in oxygen",
                  ru: "Забирать кислород",
                },
              },
              {
                id: "digest",
                text: { de: "Nahrung verdauen", en: "Digest food", ru: "Переваривать пищу" },
              },
              {
                id: "filter-urin",
                text: { de: "Urin filtern", en: "Filter urine", ru: "Фильтровать мочу" },
              },
              { id: "pump", text: { de: "Blut pumpen", en: "Pump blood", ru: "Качать кровь" } },
            ],
            correctOptionId: "oxygen",
            explanation: {
              de: "Die Lunge nimmt Sauerstoff auf und gibt CO₂ ab.",
              en: "The lungs take in oxygen and release CO₂.",
              ru: "Лёгкие забирают кислород и выводят CO₂.",
            },
          },
          {
            id: "q-bp",
            question: {
              de: "Was bedeutet „150 zu 95“ beim Blutdruck?",
              en: "What does “150 over 95” mean for blood pressure?",
              ru: "Что значит «150 на 95» при измерении давления?",
            },
            options: [
              {
                id: "sys-dia",
                text: {
                  de: "Oberer (systolischer) und unterer (diastolischer) Wert in mmHg",
                  en: "Upper (systolic) and lower (diastolic) value in mmHg",
                  ru: "Верхнее (систолическое) и нижнее (диастолическое) значение в мм рт. ст.",
                },
              },
              {
                id: "pulse",
                text: {
                  de: "Puls und Temperatur",
                  en: "Pulse and temperature",
                  ru: "Пульс и температура",
                },
              },
              {
                id: "weight",
                text: { de: "Gewicht und Größe", en: "Weight and height", ru: "Вес и рост" },
              },
              {
                id: "sugar",
                text: {
                  de: "Blutzucker zweimal",
                  en: "Blood sugar twice",
                  ru: "Сахар крови дважды",
                },
              },
            ],
            correctOptionId: "sys-dia",
            explanation: {
              de: "„Zu“ trennt systolischen und diastolischen Wert.",
              en: "“Over” separates the systolic and diastolic values.",
              ru: "«на» разделяет систолическое и диастолическое значения.",
            },
          },
        ],
      },
    },
    {
      id: "nursing-anatomy-body-systems",
      topicId: "anatomy",
      title: {
        de: "Bewegungsapparat, Niere und Verdauung",
        en: "Musculoskeletal system, kidneys and digestion",
        ru: "Опорно-двигательный аппарат, почки и пищеварение",
      },
      description: {
        de: "Gelenke, Wirbelsäule, Niere und Darm – Begriffe für Mobilisation und Ausscheidung.",
        en: "Joints, spine, kidneys and bowel – terms for mobilisation and elimination.",
        ru: "Суставы, позвоночник, почки и кишечник — термины для мобилизации и выделения.",
      },
      durationMinutes: 25,
      xpReward: 60,
      objectives: [
        {
          de: "Begriffe zum Bewegungsapparat sicher anwenden.",
          en: "Apply musculoskeletal terms confidently.",
          ru: "Уверенно применять термины опорно-двигательного аппарата.",
        },
        {
          de: "Niere und Verdauung in einfachen Worten erklären.",
          en: "Explain kidneys and digestion in simple words.",
          ru: "Простыми словами объяснять почки и пищеварение.",
        },
      ],
      glossary: [
        {
          id: "joint",
          term: { de: "das Gelenk", en: "the joint", ru: "сустав" },
          plain: {
            de: "die bewegliche Verbindung zweier Knochen",
            en: "the movable connection between two bones",
            ru: "подвижное соединение двух костей",
          },
        },
        {
          id: "spine",
          term: { de: "die Wirbelsäule", en: "the spine", ru: "позвоночник" },
          plain: {
            de: "das „Rückgrat“ aus vielen Wirbeln",
            en: "the “backbone” made of many vertebrae",
            ru: "«хребет» из множества позвонков",
          },
        },
        {
          id: "kidney",
          term: { de: "die Niere", en: "the kidney", ru: "почка" },
          plain: {
            de: "das Organ, das das Blut filtert und Urin bildet",
            en: "the organ that filters blood and forms urine",
            ru: "орган, который фильтрует кровь и образует мочу",
          },
        },
        {
          id: "bowel",
          term: { de: "der Darm", en: "the bowel", ru: "кишечник" },
          plain: {
            de: "das Organ, in dem die Verdauung endet",
            en: "the organ where digestion ends",
            ru: "орган, где заканчивается пищеварение",
          },
        },
      ],
      vignette: {
        title: {
          de: "Herr Yilmaz kann das Knie nicht mehr gut beugen",
          en: "Mr Yilmaz can no longer bend his knee well",
          ru: "Господин Йылмаз больше не может хорошо сгибать колено",
        },
        text: {
          de: "Beim Anziehen braucht Herr Yilmaz Hilfe. Sein rechtes Knie ist geschwollen und tut beim Beugen weh. Die Wirbelsäule ist beim Vorbeugen wenig beweglich. Dokumentieren Sie: „Knie rechts schmerzhaft bei Beugung.“",
          en: "Mr Yilmaz needs help getting dressed. His right knee is swollen and hurts when bending. His spine is stiff when leaning forward. Document: “Right knee painful on flexion.”",
          ru: "Господину Йылмазу нужна помощь при одевании. Правое колено опухло и болит при сгибании. Позвоночник при наклоне малоподвижен. Задокументируйте: «Правое колено болезненно при сгибании».",
        },
      },
      check: {
        type: "cloze",
        items: [
          {
            id: "gelenk",
            text: {
              de: "Das Knie ist ein [[gelenk]]. Es verbindet Oberschenkel und Unterschenkel.",
              en: "The knee is a [[gelenk]]. It connects the thigh and the lower leg.",
              ru: "Колено — это [[gelenk]]. Оно соединяет бедро и голень.",
            },
            acceptedGermanAnswers: ["Gelenk"],
            hint: {
              de: "Bewegliche Verbindung zweier Knochen.",
              en: "Movable connection between two bones.",
              ru: "Подвижное соединение двух костей.",
            },
          },
          {
            id: "niere",
            text: {
              de: "Die [[niere]] filtert das Blut und bildet Urin.",
              en: "The [[niere]] filters the blood and forms urine.",
              ru: "[[niere]] фильтрует кровь и образует мочу.",
            },
            acceptedGermanAnswers: ["Niere"],
            hint: {
              de: "Filterorgan des Körpers.",
              en: "The body's filter organ.",
              ru: "Фильтрующий орган тела.",
            },
          },
          {
            id: "wirbelsaeule",
            text: {
              de: "Die [[wirbelsaeule]] besteht aus vielen Wirbeln und stützt den Rücken.",
              en: "The [[wirbelsaeule]] consists of many vertebrae and supports the back.",
              ru: "[[wirbelsaeule]] состоит из множества позвонков и поддерживает спину.",
            },
            acceptedGermanAnswers: ["Wirbelsäule", "Wirbelsaeule"],
            hint: { de: "Das „Rückgrat“.", en: "The “backbone”.", ru: "«Хребет»." },
          },
        ],
      },
    },
  ],
};

import type { NursingTopic } from "@/types/modules";

/** Themenfeld 3: Hygiene & Infektionsschutz (Grundprinzipien, Händehygiene-Kontext, Isolations-Vokabular). */
export const hygieneTopic: NursingTopic = {
  id: "hygiene",
  title: {
    de: "Hygiene & Infektionsschutz",
    en: "Hygiene & infection control",
    ru: "Гигиена и защита от инфекций",
  },
  description: {
    de: "Grundprinzipien, Händehygiene-Kontext und Isolations-Vokabular.",
    en: "Basic principles, hand-hygiene context and isolation vocabulary.",
    ru: "Основные принципы, контекст гигиены рук и терминология изоляции.",
  },
  lessons: [
    {
      id: "nursing-hygiene-basics",
      topicId: "hygiene",
      title: {
        de: "Grundprinzipien der Hygiene",
        en: "Basic principles of hygiene",
        ru: "Основные принципы гигиены",
      },
      description: {
        de: "Händehygiene, Schutzkittel und saubere Arbeitsweise im Pflegealltag.",
        en: "Hand hygiene, protective gowns and clean working routines in care.",
        ru: "Гигиена рук, защитный халат и чистая работа в уходе.",
      },
      durationMinutes: 20,
      xpReward: 50,
      objectives: [
        {
          de: "Die wichtigsten Hygieneregeln im Stationsalltag benennen.",
          en: "Name the most important hygiene rules on the ward.",
          ru: "Называть важнейшие правила гигиены в отделении.",
        },
        {
          de: "Den Kontext der Händehygiene erklären.",
          en: "Explain the context of hand hygiene.",
          ru: "Объяснять, когда и зачем моют руки.",
        },
      ],
      glossary: [
        {
          id: "hand-hygiene",
          term: { de: "die Händedesinfektion", en: "hand disinfection", ru: "дезинфекция рук" },
          plain: {
            de: "das Einreiben der Hände mit Desinfektionsmittel",
            en: "rubbing disinfectant into the hands",
            ru: "втирание дезинфицирующего средства в руки",
          },
        },
        {
          id: "pathogen",
          term: {
            de: "der Krankheitserreger",
            en: "the pathogen / germ",
            ru: "возбудитель болезни",
          },
          plain: {
            de: "ein Mikroorganismus, der Krankheiten auslösen kann",
            en: "a microorganism that can cause disease",
            ru: "микроорганизм, способный вызывать болезни",
          },
        },
        {
          id: "protective-gown",
          term: { de: "der Schutzkittel", en: "the protective gown", ru: "защитный халат" },
          plain: {
            de: "die Schürze, die die Kleidung vor Kontamination schützt",
            en: "the gown that protects clothing from contamination",
            ru: "фартук, защищающий одежду от загрязнения",
          },
        },
        {
          id: "contamination",
          term: { de: "die Kontamination", en: "contamination", ru: "контаминация (загрязнение)" },
          plain: {
            de: "die Verunreinigung mit Erregern",
            en: "being soiled with pathogens",
            ru: "загрязнение возбудителями",
          },
        },
      ],
      vignette: {
        title: {
          de: "Vor dem Zimmer von Zimmer 12",
          en: "Outside room 12",
          ru: "Перед палатой 12",
        },
        text: {
          de: "An der Tür hängt ein Schild: „Händedesinfektion vor Betreten“. Nach der Körperpflege bei Herrn Bauer desinfizieren Sie sich die Hände, bevor Sie den Raum verlassen, und werfen die Handschuhe in den Abwurf.",
          en: "A sign on the door says: “Disinfect hands before entering.” After washing Mr Bauer, you disinfect your hands before leaving the room and drop the gloves into the waste bin.",
          ru: "На двери табличка: «Дезинфекция рук перед входом». После мытья господина Бауэра вы дезинфицируете руки, прежде чем выйти из палаты, и бросаете перчатки в контейнер для отходов.",
        },
      },
      check: {
        type: "multiple-choice",
        questions: [
          {
            id: "q-hand-first",
            question: {
              de: "Wann desinfizieren Sie sich die Hände?",
              en: "When do you disinfect your hands?",
              ru: "Когда вы дезинфицируете руки?",
            },
            options: [
              {
                id: "before-after",
                text: {
                  de: "Vor und nach jedem Patientenkontakt",
                  en: "Before and after every patient contact",
                  ru: "До и после каждого контакта с пациентом",
                },
              },
              {
                id: "only-morning",
                text: {
                  de: "Nur morgens am Dienstbeginn",
                  en: "Only in the morning at the start of the shift",
                  ru: "Только утром в начале смены",
                },
              },
              {
                id: "only-eating",
                text: {
                  de: "Nur vor dem Essen",
                  en: "Only before eating",
                  ru: "Только перед едой",
                },
              },
              {
                id: "only-visible",
                text: {
                  de: "Nur bei sichtbar schmutzigen Händen",
                  en: "Only when hands are visibly dirty",
                  ru: "Только при видимом загрязнении рук",
                },
              },
            ],
            correctOptionId: "before-after",
            explanation: {
              de: "Die Händedesinfektion gehört vor und nach jedem Patientenkontakt zum Standard.",
              en: "Hand disinfection before and after every patient contact is standard.",
              ru: "Дезинфекция рук до и после каждого контакта с пациентом — стандарт.",
            },
          },
          {
            id: "q-pathogen",
            question: {
              de: "Was ist ein Krankheitserreger?",
              en: "What is a pathogen?",
              ru: "Что такое возбудитель болезни?",
            },
            options: [
              {
                id: "micro",
                text: {
                  de: "Ein Mikroorganismus, der Krankheiten auslösen kann",
                  en: "A microorganism that can cause disease",
                  ru: "Микроорганизм, способный вызывать заболевания",
                },
              },
              { id: "vitamin", text: { de: "Ein Vitamin", en: "A vitamin", ru: "Витамин" } },
              { id: "mineral", text: { de: "Ein Mineralstoff", en: "A mineral", ru: "Минерал" } },
              {
                id: "bloodcell",
                text: { de: "Eine Blutzelle", en: "A blood cell", ru: "Клетка крови" },
              },
            ],
            correctOptionId: "micro",
            explanation: {
              de: "Krankheitserreger sind Mikroorganismen wie Bakterien, Viren oder Pilze.",
              en: "Pathogens are microorganisms such as bacteria, viruses or fungi.",
              ru: "Возбудители — это микроорганизмы: бактерии, вирусы, грибки.",
            },
          },
          {
            id: "q-gown",
            question: {
              de: "Wozu dient der Schutzkittel?",
              en: "What is the protective gown for?",
              ru: "Зачем нужен защитный халат?",
            },
            options: [
              {
                id: "protect",
                text: {
                  de: "Er schützt die Kleidung vor Kontamination",
                  en: "It protects clothing from contamination",
                  ru: "Он защищает одежду от загрязнения",
                },
              },
              {
                id: "warm",
                text: {
                  de: "Er hält nur warm",
                  en: "It only keeps you warm",
                  ru: "Он только греет",
                },
              },
              {
                id: "uniform",
                text: {
                  de: "Nur als Berufskleidung",
                  en: "Uniform only",
                  ru: "Только как спецодежда",
                },
              },
              {
                id: "ident",
                text: {
                  de: "Damit Patienten einen erkennen",
                  en: "So patients recognise you",
                  ru: "Чтобы пациенты узнавали вас",
                },
              },
            ],
            correctOptionId: "protect",
            explanation: {
              de: "Der Schutzkittel schützt Dienstkleidung und Haut vor Erregern.",
              en: "The gown protects uniform and skin from pathogens.",
              ru: "Защитный халат оберегает одежду и кожу от возбудителей.",
            },
          },
        ],
      },
    },
    {
      id: "nursing-hygiene-isolation",
      topicId: "hygiene",
      title: {
        de: "Isolation und Infektionsschutz-Vokabular",
        en: "Isolation and infection-control vocabulary",
        ru: "Изоляция и терминология инфекционного контроля",
      },
      description: {
        de: "Schutzisolierung, Kontaktisolierung und Tröpfchenisolierung unterscheiden.",
        en: "Distinguish protective, contact and droplet isolation.",
        ru: "Различать защитную, контактную и капельную изоляцию.",
      },
      durationMinutes: 20,
      xpReward: 50,
      objectives: [
        {
          de: "Die drei Isolationsarten zuordnen.",
          en: "Match the three types of isolation.",
          ru: "Соотносить три вида изоляции.",
        },
        {
          de: "Vokabular zur Isolierung verwenden.",
          en: "Use isolation vocabulary.",
          ru: "Использовать терминологию изоляции.",
        },
      ],
      glossary: [
        {
          id: "isolation",
          term: { de: "die Isolierung", en: "isolation", ru: "изоляция" },
          plain: {
            de: "die räumliche Trennung bei Infektionsgefahr",
            en: "separating a person when there is a risk of infection",
            ru: "пространственное разделение при риске инфекции",
          },
        },
        {
          id: "contact-isolation",
          term: { de: "die Kontaktisolierung", en: "contact isolation", ru: "контактная изоляция" },
          plain: {
            de: "bei Erregern, die durch Berührung übertragen werden",
            en: "for germs spread by touch",
            ru: "при возбудителях, передающихся при контакте",
          },
        },
        {
          id: "droplet-isolation",
          term: {
            de: "die Tröpfchenisolierung",
            en: "droplet isolation",
            ru: "капельная изоляция",
          },
          plain: {
            de: "bei Erregern, die durch Husten und Niesen übertragen werden",
            en: "for germs spread by coughing and sneezing",
            ru: "при возбудителях, передающихся при кашле и чихании",
          },
        },
        {
          id: "mouth-nose-protection",
          term: {
            de: "der Mund-Nasen-Schutz (MNS)",
            en: "the surgical mask",
            ru: "маска (рот–нос)",
          },
          plain: {
            de: "die Maske über Mund und Nase",
            en: "the mask covering mouth and nose",
            ru: "маска на рот и нос",
          },
        },
      ],
      vignette: {
        title: {
          de: "Zimmer 8: Tröpfchenisolierung",
          en: "Room 8: droplet isolation",
          ru: "Палата 8: капельная изоляция",
        },
        text: {
          de: "Frau Ali hat Husten und Fieber. Am Bett steht: „Tröpfchenisolierung – Mund-Nasen-Schutz anlegen“. Sie ziehen vor dem Betreten des Zimmers eine Maske an und desinfizieren sich nach dem Verlassen die Hände.",
          en: "Mrs Ali has a cough and fever. The bed sign says: “Droplet isolation – wear a mask.” You put on a mask before entering the room and disinfect your hands after leaving it.",
          ru: "У госпожи Али кашель и температура. У кровати табличка: «Капельная изоляция — надеть маску». Вы надеваете маску перед входом в палату и дезинфицируете руки после выхода.",
        },
      },
      check: {
        type: "cloze",
        items: [
          {
            id: "isolierung",
            text: {
              de: "Bei Infektionsgefahr gibt es die räumliche Trennung: die [[isolierung]].",
              en: "When there is an infection risk, people are separated spatially: [[isolierung]].",
              ru: "При риске инфекции есть пространственное разделение: [[isolierung]].",
            },
            acceptedGermanAnswers: ["Isolierung"],
            hint: {
              de: "Räumliche Trennung bei Infektionsgefahr.",
              en: "Spatial separation during infection risk.",
              ru: "Пространственное разделение при риске инфекции.",
            },
          },
          {
            id: "mns",
            text: {
              de: "Vor Mund und Nase trägt man bei Tröpfchenisolierung einen [[mns]].",
              en: "For droplet isolation you wear a [[mns]] over mouth and nose.",
              ru: "При капельной изоляции на рот и нос надевают [[mns]].",
            },
            acceptedGermanAnswers: ["Mund-Nasen-Schutz", "MNS", "Mund-Nasen-Schutz (MNS)"],
            hint: {
              de: "Maske über Mund und Nase.",
              en: "Mask over mouth and nose.",
              ru: "Маска на рот и нос.",
            },
          },
        ],
      },
    },
  ],
};

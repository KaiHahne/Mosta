import type { NursingTopic } from "@/types/modules";

/** Themenfeld 5: Rollen, Ethik & Systemverständnis (Pflege vs. Medizin, Schweigepflicht, Datenschutz, Schule/Praxis). */
export const rolesEthicsTopic: NursingTopic = {
  id: "roles-ethics",
  title: {
    de: "Rollen, Ethik & Systemverständnis",
    en: "Roles, ethics & understanding the system",
    ru: "Роли, этика и понимание системы",
  },
  description: {
    de: "Pflege vs. Medizin, Schweigepflicht, Datenschutz und Aufbau von Schule und Praxis.",
    en: "Nursing vs. medicine, confidentiality, data protection and how school and practice work.",
    ru: "Уход vs медицина, обязанность молчания, защита данных и устройство школы и практики.",
  },
  lessons: [
    {
      id: "nursing-roles-confidentiality",
      topicId: "roles-ethics",
      title: {
        de: "Pflege vs. Medizin, Schweigepflicht und Datenschutz",
        en: "Nursing vs. medicine, confidentiality and data protection",
        ru: "Уход vs медицина, обязанность молчания и защита данных",
      },
      description: {
        de: "Wer darf was? Was bleibt vertraulich? Grundlagen von Schweigepflicht und Datenschutz.",
        en: "Who may do what? What stays confidential? Basics of confidentiality and data protection.",
        ru: "Кто что имеет право делать? Что остаётся конфиденциальным? Основы тайны и защиты данных.",
      },
      durationMinutes: 25,
      xpReward: 60,
      objectives: [
        {
          de: "Den Unterschied zwischen Pflege und ärztlicher Tätigkeit einordnen.",
          en: "Place the difference between nursing and medical work.",
          ru: "Определять разницу между уходом и врачебной деятельностью.",
        },
        {
          de: "Schweigepflicht und Datenschutz im Alltag anwenden.",
          en: "Apply confidentiality and data protection in daily work.",
          ru: "Применять тайну и защиту данных в повседневной работе.",
        },
      ],
      glossary: [
        {
          id: "confidentiality",
          term: {
            de: "die Schweigepflicht",
            en: "the duty of confidentiality",
            ru: "обязанность соблюдать тайну",
          },
          plain: {
            de: "die Pflicht, über Patienten und deren Daten zu schweigen",
            en: "the duty to keep silent about patients and their data",
            ru: "обязанность молчать о пациентах и их данных",
          },
        },
        {
          id: "data-protection",
          term: { de: "der Datenschutz", en: "data protection", ru: "защита данных" },
          plain: {
            de: "der Schutz personenbezogener Daten",
            en: "the protection of personal data",
            ru: "защита персональных данных",
          },
        },
        {
          id: "nursing-vs-medicine",
          term: { de: "Pflege vs. Medizin", en: "nursing vs. medicine", ru: "уход vs медицина" },
          plain: {
            de: "Pflege begleitet und unterstützt; Ärztinnen und Ärzte diagnostizieren und verordnen",
            en: "nursing supports and accompanies; doctors diagnose and prescribe",
            ru: "уход сопровождает и поддерживает; врачи диагностируют и назначают",
          },
        },
        {
          id: "personal-data",
          term: { de: "personenbezogene Daten", en: "personal data", ru: "персональные данные" },
          plain: {
            de: "alle Angaben, die eine Person betreffen, z. B. Name, Diagnose",
            en: "all information about a person, e.g. name, diagnosis",
            ru: "все сведения о человеке, например имя, диагноз",
          },
        },
      ],
      vignette: {
        title: {
          de: "Die Nachbarin fragt nach Frau Kaya",
          en: "The neighbour asks about Mrs Kaya",
          ru: "Соседка спрашивает о госпоже Kaya",
        },
        text: {
          de: "Eine Nachbarin fragt: „Ist Frau Kaya noch im Krankenhaus?“ Wegen der Schweigepflicht antworten Sie: „Dazu darf ich keine Auskunft geben.“ Auch über Diagnosen sprechen Sie nicht – weder mit Angehörigen ohne Einwilligung noch mit Fremden.",
          en: "A neighbour asks: “Is Mrs Kaya still in hospital?” Because of confidentiality you answer: “I cannot give any information about that.” You also never discuss diagnoses – not with relatives without consent, not with strangers.",
          ru: "Соседка спрашивает: «Госпожа Kaya ещё в больнице?» Из-за обязанности молчания вы отвечаете: «Я не могу давать такую информацию». О диагнозах вы тоже не говорите — ни с родственниками без согласия, ни с посторонними.",
        },
      },
      check: {
        type: "multiple-choice",
        questions: [
          {
            id: "q-confidentiality",
            question: {
              de: "Was bedeutet Schweigepflicht?",
              en: "What does the duty of confidentiality mean?",
              ru: "Что означает обязанность молчания?",
            },
            options: [
              {
                id: "silent",
                text: {
                  de: "Über Patienten und ihre Daten gegenüber Dritten zu schweigen",
                  en: "Keeping silent about patients and their data towards third parties",
                  ru: "Молчать о пациентах и их данных перед третьими лицами",
                },
              },
              {
                id: "quiet-room",
                text: {
                  de: "Im Zimmer leise sprechen",
                  en: "Speaking quietly in the room",
                  ru: "Тихо разговаривать в палате",
                },
              },
              {
                id: "no-phone",
                text: {
                  de: "Das Telefon nicht benutzen",
                  en: "Not using the phone",
                  ru: "Не пользоваться телефоном",
                },
              },
              {
                id: "shift-end",
                text: {
                  de: "Nach der Schicht alles vergessen",
                  en: "Forgetting everything after the shift",
                  ru: "Забыть всё после смены",
                },
              },
            ],
            correctOptionId: "silent",
            explanation: {
              de: "Schweigepflicht: Informationen über Patienten bleiben vertraulich.",
              en: "Confidentiality: information about patients stays confidential.",
              ru: "Тайна: информация о пациентах остаётся конфиденциальной.",
            },
          },
          {
            id: "q-pflege-vs-med",
            question: {
              de: "Welche Aussage zur Arbeitsteilung ist richtig?",
              en: "Which statement about the division of work is correct?",
              ru: "Какое утверждение о разделении труда верно?",
            },
            options: [
              {
                id: "doctor",
                text: {
                  de: "Ärztinnen und Ärzte diagnostizieren und verordnen; die Pflege begleitet, unterstützt und dokumentiert",
                  en: "Doctors diagnose and prescribe; nursing accompanies, supports and documents",
                  ru: "Врачи ставят диагноз и назначают; уход сопровождает, поддерживает и документирует",
                },
              },
              {
                id: "nurse-all",
                text: {
                  de: "Die Pflege macht alles allein",
                  en: "Nursing does everything alone",
                  ru: "Уход делает всё сам",
                },
              },
              {
                id: "doctor-none",
                text: {
                  de: "Ärzte sind im Krankenhaus nicht zuständig",
                  en: "Doctors are not responsible in hospital",
                  ru: "В больнице врачи не отвечают",
                },
              },
              {
                id: "same",
                text: {
                  de: "Pflege und Medizin sind genau dasselbe",
                  en: "Nursing and medicine are exactly the same",
                  ru: "Уход и медицина — это одно и то же",
                },
              },
            ],
            correctOptionId: "doctor",
            explanation: {
              de: "Pflege und Medizin sind verschiedene, eng verzahnte Aufgaben.",
              en: "Nursing and medicine are different but closely interlinked tasks.",
              ru: "Уход и медицина — разные, но тесно связанные задачи.",
            },
          },
          {
            id: "q-datenschutz",
            question: {
              de: "Was sind personenbezogene Daten im Pflegebereich?",
              en: "What counts as personal data in care?",
              ru: "Что относится к персональным данным в уходе?",
            },
            options: [
              {
                id: "name-diag",
                text: {
                  de: "Zum Beispiel Name, Adresse und Diagnose einer Person",
                  en: "For example a person's name, address and diagnosis",
                  ru: "Например, имя, адрес и диагноз человека",
                },
              },
              { id: "weather", text: { de: "Das Wetter", en: "The weather", ru: "Погода" } },
              {
                id: "menu",
                text: {
                  de: "Der Speiseplan der Kantine",
                  en: "The canteen menu",
                  ru: "Меню столовой",
                },
              },
              {
                id: "room-temp",
                text: {
                  de: "Die Zimmertemperatur",
                  en: "The room temperature",
                  ru: "Температура в палате",
                },
              },
            ],
            correctOptionId: "name-diag",
            explanation: {
              de: "Personenbezogene Daten betreffen eine identifizierbare Person – sie müssen geschützt werden.",
              en: "Personal data concerns an identifiable person and must be protected.",
              ru: "Персональные данные касаются конкретного человека и должны быть защищены.",
            },
          },
        ],
      },
    },
    {
      id: "nursing-roles-system",
      topicId: "roles-ethics",
      title: {
        de: "Aufbau von Schule und Praxis",
        en: "How school and practice are structured",
        ru: "Устройство школы и практики",
      },
      description: {
        de: "Lernorte in der Ausbildung: Berufsfachschule, Pflegeschule und Praxiseinsatz.",
        en: "Learning places in training: vocational school, nursing school and practical placement.",
        ru: "Места обучения: профессиональная школа, школа ухода и практика.",
      },
      durationMinutes: 20,
      xpReward: 50,
      objectives: [
        {
          de: "Die Lernorte der Pflegeausbildung benennen.",
          en: "Name the learning places of nursing training.",
          ru: "Называть места обучения профессии ухода.",
        },
        {
          de: "Den Praxisanleiter als Ansprechperson einordnen.",
          en: "Place the practice instructor as the contact person.",
          ru: "Определять инструктора практики как контактное лицо.",
        },
      ],
      glossary: [
        {
          id: "berufsfachschule",
          term: {
            de: "die Berufsfachschule",
            en: "the vocational school",
            ru: "профессиональная школа",
          },
          plain: {
            de: "die Schule, in der der theoretische Unterricht stattfindet",
            en: "the school where classroom theory takes place",
            ru: "школа, где проходит теоретическое обучение",
          },
        },
        {
          id: "praxis",
          term: { de: "der Praxiseinsatz", en: "the practical placement", ru: "практика" },
          plain: {
            de: "das Lernen direkt in der Klinik, im Heim oder in der Ambulanz",
            en: "learning directly in a hospital, care home or outpatient service",
            ru: "обучение прямо в клинике, доме престарелых или амбулатории",
          },
        },
        {
          id: "praxisanleiter",
          term: {
            de: "der Praxisanleiter / die Praxisanleiterin",
            en: "the practice instructor",
            ru: "инструктор практики",
          },
          plain: {
            de: "die erfahrene Pflegekraft, die Auszubildende in der Praxis betreut",
            en: "the experienced nurse who supervises trainees in practice",
            ru: "опытная медсестра, которая курирует учащихся на практике",
          },
        },
        {
          id: "ausbildung",
          term: {
            de: "die Ausbildung",
            en: "the vocational training",
            ru: "профессиональное обучение",
          },
          plain: {
            de: "die geregelte Berufsausbildung, z. B. zur Pflegefachkraft",
            en: "regulated vocational training, e.g. to become a nurse",
            ru: "регламентированное профобучение, например на медсестру",
          },
        },
      ],
      vignette: {
        title: {
          de: "Erster Tag in der Praxis",
          en: "First day in practice",
          ru: "Первый день на практике",
        },
        text: {
          de: "Am ersten Tag in der Klinik stellt sich Ihnen Frau Dräger vor: „Ich bin Ihre Praxisanleiterin. In der Schule lernen Sie die Theorie, hier in der Praxis üben Sie am Patienten.“ Fragen Sie sie nach dem Stationsalltag.",
          en: "On your first day in hospital, Mrs Dräger introduces herself: “I am your practice instructor. At school you learn the theory; here in practice you practise on patients.” Ask her about daily life on the ward.",
          ru: "В первый день в клинике представляется госпожа Дрегер: «Я ваша инструктор практики. В школе вы изучаете теорию, здесь, на практике, отрабатываете на пациентах». Спросите её о повседневной жизни отделения.",
        },
      },
      check: {
        type: "cloze",
        items: [
          {
            id: "berufsfachschule",
            text: {
              de: "Den theoretischen Unterricht macht man in der [[berufsfachschule]].",
              en: "Classroom theory takes place at the [[berufsfachschule]].",
              ru: "Теоретические занятия проходят в [[berufsfachschule]].",
            },
            acceptedGermanAnswers: ["Berufsfachschule"],
            hint: {
              de: "Die Schule der Ausbildung.",
              en: "The school of the training.",
              ru: "Школа обучения.",
            },
          },
          {
            id: "praxiseinsatz",
            text: {
              de: "Das Üben direkt am Patienten nennt man [[praxiseinsatz]].",
              en: "Practising directly on patients is called the [[praxiseinsatz]].",
              ru: "Отработку прямо на пациентах называют [[praxiseinsatz]].",
            },
            acceptedGermanAnswers: ["Praxiseinsatz", "Praxis"],
            hint: {
              de: "Der praktische Teil der Ausbildung.",
              en: "The practical part of the training.",
              ru: "Практическая часть обучения.",
            },
          },
        ],
      },
    },
  ],
};

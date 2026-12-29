import type { Lesson } from "@/types/domain";

/** Lektionen für Monat 9: Pflegeplanung und Goethe-B2-Leseübung. */
export const month09Lessons: Lesson[] = [
  {
    id: "m09-vocabulary-care-planning",
    month: 9,
    level: "B2",
    type: "vocabulary",
    title: {
      ru: "Планирование ухода",
      de: "Die Pflegeplanung",
      en: "Care planning",
    },
    description: {
      ru: "Формулируйте цели ухода с учётом ресурсов, ограничений и последующей оценки.",
      de: "Formulieren Sie Pflegeziele unter Berücksichtigung von Ressourcen, Einschränkungen und Evaluation.",
      en: "Formulate care goals by considering resources, limitations and evaluation.",
    },
    durationMinutes: 45,
    xpReward: 90,
    pairs: [
      {
        id: "m09-pflegeziel",
        german: "das Pflegeziel",
        russian: "цель ухода",
        english: "care goal",
        example: {
          ru: "Цель ухода формулируется совместно с пациенткой и регулярно проверяется.",
          de: "Das Pflegeziel wird gemeinsam mit der Patientin formuliert und regelmäßig überprüft.",
          en: "The care goal is formulated together with the patient and reviewed regularly.",
        },
      },
      {
        id: "m09-ressourcen",
        german: "die Ressourcen",
        russian: "ресурсы, сохранные возможности",
        english: "resources",
        example: {
          ru: "К её ресурсам относится то, что она может самостоятельно проходить короткие дистанции с роллатором.",
          de: "Zu ihren Ressourcen gehört, dass sie mit einem Rollator kurze Strecken selbst gehen kann.",
          en: "One of her resources is that she can walk short distances independently with a rollator.",
        },
      },
      {
        id: "m09-einschraenkung",
        german: "die Einschränkung",
        russian: "ограничение",
        english: "limitation",
        example: {
          ru: "Из-за ограничения при захватывании предметов ей нужна помощь с открытием бутылки.",
          de: "Wegen der Einschränkung beim Greifen braucht sie Hilfe beim Öffnen der Flasche.",
          en: "Because of her difficulty grasping objects, she needs help opening the bottle.",
        },
      },
      {
        id: "m09-evaluieren",
        german: "evaluieren",
        russian: "оценивать, анализировать результативность",
        english: "to evaluate",
        example: {
          ru: "Через две недели мы оценим, поддерживают ли согласованные меры достижение цели ухода.",
          de: "Wir evaluieren nach zwei Wochen, ob die vereinbarten Maßnahmen das Pflegeziel unterstützen.",
          en: "After two weeks, we will evaluate whether the agreed interventions support the care goal.",
        },
      },
    ],
  },
  {
    id: "m09-cloze-goethe-b2-reading",
    month: 9,
    level: "B2",
    type: "cloze",
    title: {
      ru: "Goethe B2: понимание текста — симуляция экзамена",
      de: "Goethe B2: Leseverstehen – Prüfungssimulation",
      en: "Goethe B2: reading – exam simulation",
    },
    description: {
      ru: "Собственное упражнение для подготовки к Goethe-Zertifikat B2; это не оригинальный экзаменационный материал.",
      de: "Eigene Übung zur Vorbereitung auf das Goethe-Zertifikat B2; kein Originalprüfungsmaterial.",
      en: "A self-created practice exercise for Goethe-Zertifikat B2 preparation; not official exam material.",
    },
    durationMinutes: 45,
    xpReward: 90,
    text: {
      ru: "Хорошая [[uebergabe]] предотвращает потерю информации. Поэтому команда должна не только называть диагнозы, но и учитывать [[ressourcen]] пациенток. Только так можно планировать уход [[individuell]].",
      de: "Eine gute [[uebergabe]] verhindert Informationsverluste. Das Team sollte deshalb nicht nur Diagnosen nennen, sondern auch die [[ressourcen]] der Patientinnen berücksichtigen. Nur so lässt sich die Pflege [[individuell]] planen.",
      en: "A good [[uebergabe]] prevents information loss. The team should therefore not only mention diagnoses but also consider patients' [[ressourcen]]. Only then can care be planned in an [[individuell]] way.",
    },
    blanks: [
      {
        id: "uebergabe",
        acceptedGermanAnswers: ["Übergabe"],
        hint: {
          ru: "Какой процесс передачи информации между сотрудниками помогает избежать её потери?",
          de: "Welcher Prozess der Informationsweitergabe im Team verhindert Informationsverluste?",
          en: "Which team process for passing on information prevents information loss?",
        },
      },
      {
        id: "ressourcen",
        acceptedGermanAnswers: ["Ressourcen"],
        hint: {
          ru: "Какие сохранные умения и возможности пациентов следует учитывать наряду с диагнозами?",
          de: "Welche vorhandenen Fähigkeiten und Möglichkeiten der Patientinnen sollen neben Diagnosen berücksichtigt werden?",
          en: "Which existing abilities and strengths of patients should be considered alongside diagnoses?",
        },
      },
      {
        id: "individuell",
        acceptedGermanAnswers: ["individuell"],
        hint: {
          ru: "Как наречие описывает план ухода, адаптированный к конкретному человеку?",
          de: "Welches Adverb beschreibt eine auf die einzelne Person abgestimmte Pflegeplanung?",
          en: "Which word describes care planning adapted to the individual person?",
        },
      },
    ],
  },
];

import type { Lesson } from "@/types/domain";

/** Lektionen für Monat 2: Körperpflege und Mobilität auf A1-Niveau. */
export const month02Lessons: Lesson[] = [
  {
    id: "m02-vocabulary-personal-care",
    month: 2,
    level: "A1",
    type: "vocabulary",
    title: {
      ru: "Личная гигиена и движение",
      de: "Körperpflege und Bewegung",
      en: "Personal care and movement",
    },
    description: {
      ru: "Освойте слова для мытья, одевания и безопасной помощи при движении.",
      de: "Lernen Sie Wörter für Waschen, Anziehen und sichere Hilfe bei Bewegungen.",
      en: "Learn words for washing, dressing and safe support with movement.",
    },
    durationMinutes: 25,
    xpReward: 50,
    pairs: [
      {
        id: "m02-sich-waschen",
        german: "sich waschen",
        russian: "умываться, мыться",
        english: "to wash oneself",
        example: {
          ru: "Сегодня вы можете сами умыться, а я помогу вам со спиной.",
          de: "Heute können Sie sich selbst waschen; ich helfe Ihnen beim Waschen des Rückens.",
          en: "Today you can wash yourself; I will help you with your back.",
        },
      },
      {
        id: "m02-das-handtuch",
        german: "das Handtuch",
        russian: "полотенце",
        english: "towel",
        example: {
          ru: "Я подам вам чистое полотенце.",
          de: "Ich reiche Ihnen ein sauberes Handtuch.",
          en: "I will hand you a clean towel.",
        },
      },
      {
        id: "m02-sich-anziehen",
        german: "sich anziehen",
        russian: "одеваться",
        english: "to get dressed",
        example: {
          ru: "После мытья я помогу вам одеться.",
          de: "Nach dem Waschen helfe ich Ihnen beim Anziehen.",
          en: "After washing, I will help you get dressed.",
        },
      },
      {
        id: "m02-sich-umdrehen",
        german: "sich umdrehen",
        russian: "поворачиваться",
        english: "to turn over",
        example: {
          ru: "Пожалуйста, повернитесь на бок, чтобы подушку можно было поправить.",
          de: "Bitte drehen Sie sich auf die Seite, damit ich das Kissen zurechtrücken kann.",
          en: "Please turn onto your side so that I can adjust the pillow.",
        },
      },
    ],
  },
  {
    id: "m02-roleplay-patient-washing",
    month: 2,
    level: "A1",
    type: "roleplay",
    title: {
      ru: "Разговор с пациенткой перед мытьём",
      de: "Patientengespräch vor dem Waschen",
      en: "Patient conversation before washing",
    },
    description: {
      ru: "Поддержите пациентку, которая хочет сохранить самостоятельность и боится поскользнуться.",
      de: "Unterstützen Sie eine Patientin, die selbstständig bleiben möchte und Angst vor dem Ausrutschen hat.",
      en: "Support a patient who wants to remain independent and is afraid of slipping.",
    },
    durationMinutes: 30,
    xpReward: 60,
    partnerRole: "patient",
    partnerName: {
      ru: "Пациентка г-жа Кляйн",
      de: "Frau Klein, Patientin",
      en: "Ms Klein, patient",
    },
    context: {
      ru: "Вы помогаете госпоже Кляйн с утренней гигиеной. Она хочет делать как можно больше сама, но боится упасть в ванной.",
      de: "Sie begleiten Frau Klein bei der Morgenpflege. Sie möchte möglichst viel selbst machen, hat aber Angst vor einem Sturz im Bad.",
      en: "You are assisting Ms Klein with her morning routine. She wants to do as much as possible herself but is afraid of falling in the bathroom.",
    },
    initialMessage: {
      ru: "Доброе утро. Могу я сегодня сама помыться? Я боюсь поскользнуться.",
      de: "Guten Morgen. Kann ich mich heute selbst waschen? Ich habe Angst, auszurutschen.",
      en: "Good morning. Can I wash myself today? I am afraid of slipping.",
    },
    suggestions: [
      {
        ru: "Мы постелем противоскользящий коврик. Что вы хотите сделать сначала сами?",
        de: "Wir legen eine rutschfeste Matte bereit. Was möchten Sie zuerst selbst machen?",
        en: "We will put down a non-slip mat. What would you like to do yourself first?",
      },
      {
        ru: "Я останусь рядом и помогу только там, где вам нужна поддержка.",
        de: "Ich bleibe in Ihrer Nähe und helfe nur dort, wo Sie Unterstützung brauchen.",
        en: "I will stay nearby and help only where you need support.",
      },
      {
        ru: "Если вы почувствуете боль или головокружение, сразу скажите мне.",
        de: "Wenn Sie Schmerzen oder Schwindel bekommen, sagen Sie mir bitte sofort Bescheid.",
        en: "If you feel pain or dizziness, please tell me straight away.",
      },
    ],
    responses: [
      {
        keywords: ["matte", "rutschfest", "коврик", "противоскольз", "mat", "non-slip"],
        reply: {
          ru: "Коврик — хорошая идея. Подайте мне, пожалуйста, полотенце.",
          de: "Die Matte ist gut. Reichen Sie mir bitte das Handtuch.",
          en: "The mat is a good idea. Please hand me the towel.",
        },
      },
      {
        keywords: ["schmerz", "weh", "боль", "болит", "pain", "hurt"],
        reply: {
          ru: "У меня болит спина. Можем мы делать всё медленнее?",
          de: "Mein Rücken tut weh. Können wir alles langsamer machen?",
          en: "My back hurts. Could we do everything more slowly?",
        },
      },
      {
        keywords: [
          "hilfe",
          "helf",
          "helfen",
          "unterstütz",
          "поддержк",
          "помощь",
          "помоги",
          "помог",
          "help",
          "support",
        ],
        reply: {
          ru: "Пожалуйста, помогите мне вытереться. Сегодня мои руки очень устали.",
          de: "Bitte helfen Sie mir beim Abtrocknen. Meine Arme sind heute müde.",
          en: "Please help me dry myself. My arms are tired today.",
        },
      },
      {
        keywords: ["selbst", "сама", "сам", "yourself", "independent", "selbstständig"],
        reply: {
          ru: "Я хочу умыть лицо сама. Пожалуйста, останьтесь рядом со мной.",
          de: "Mein Gesicht möchte ich selbst waschen. Bitte bleiben Sie in meiner Nähe.",
          en: "I would like to wash my face myself. Please stay close to me.",
        },
      },
    ],
    fallbackReply: {
      ru: "Я не совсем поняла. Можете говорить медленнее и короткими предложениями?",
      de: "Ich habe Sie nicht genau verstanden. Können Sie bitte langsam und in kurzen Sätzen sprechen?",
      en: "I did not quite understand. Could you please speak slowly and use short sentences?",
    },
  },
];

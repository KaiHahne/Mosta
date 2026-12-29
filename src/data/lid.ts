import type { Bundesland, LidQuestion, LidVocabularyEntry } from "@/types/modules";
import type { LocalizedText } from "@/types/domain";

/**
 * Zentrale Datenstruktur für „Leben in Deutschland" (`/leben-in-deutschland`).
 *
 * QUELLENHINWEIS: Grundlage ist der offizielle BAMF-Gesamtfragenkatalog zum
 * Einbürgerungstest / „Leben in Deutschland“-Test: 300 allgemeine Fragen plus
 * 10 landesspezifische Fragen pro Bundesland = 310 Fragen pro Bundesland.
 * Quelle: Bundesamt für Migration und Flüchtlinge (BAMF),
 * https://www.bamf.de (Gesamtfragenkatalog LiD).
 *
 * Dieses Modul enthält AUSSCHLIESSLICH einen klar gekennzeichneten Auszug /
 * Platzhalter-Übungsfragen (origin: "auszug"), die eigene Formulierungen sind.
 * Ein Vollimport der 310 Fragen ist ein separater, urheberrechtlich zu
 * prüfender Schritt und hier bewusst nicht enthalten.
 */
export const LID_SOURCE_NOTE: LocalizedText = {
  de: "Übungsdaten auf Basis des offiziellen BAMF-Gesamtfragenkatalogs „Leben in Deutschland“ (300 allgemeine + 10 landesspezifische Fragen pro Bundesland = 310 pro Bundesland). Diese Datei enthält nur einen Auszug eigener Formulierungen (Kennzeichnung „auszug“); ein Vollimport ist separat freizugeben. Keine Gewähr für Richtigkeit im amtlichen Test.",
  en: "Practice data based on the official BAMF question catalogue “Life in Germany” (300 general + 10 state-specific questions per federal state = 310 per state). This file contains only an excerpt of original formulations (marked “excerpt”); a full import requires a separate rights review. No guarantee of correctness in the official test.",
  ru: "Учебные данные на основе официального каталога BAMF «Жизнь в Германии» (300 общих + 10 земельных вопросов на землю = 310 на землю). Этот файл содержит только отрывок собственных формулировок (пометка «auszug»); полный импорт требует отдельной правовой проверки. Гарантии правильности в официальном тесте нет.",
};

/** Die 16 Bundesländer mit lokalisierten Namen. */
export const BUNDESLAENDER: Bundesland[] = [
  { id: "bw", name: { de: "Baden-Württemberg", en: "Baden-Württemberg", ru: "Баден-Вюртемберг" } },
  { id: "by", name: { de: "Bayern", en: "Bavaria", ru: "Бавария" } },
  { id: "be", name: { de: "Berlin", en: "Berlin", ru: "Берлин" } },
  { id: "bb", name: { de: "Brandenburg", en: "Brandenburg", ru: "Бранденбург" } },
  { id: "hb", name: { de: "Bremen", en: "Bremen", ru: "Бремен" } },
  { id: "hh", name: { de: "Hamburg", en: "Hamburg", ru: "Гамбург" } },
  { id: "he", name: { de: "Hessen", en: "Hesse", ru: "Гессен" } },
  {
    id: "mv",
    name: {
      de: "Mecklenburg-Vorpommern",
      en: "Mecklenburg-Western Pomerania",
      ru: "Мекленбург — Передняя Померания",
    },
  },
  { id: "ni", name: { de: "Niedersachsen", en: "Lower Saxony", ru: "Нижняя Саксония" } },
  {
    id: "nw",
    name: {
      de: "Nordrhein-Westfalen",
      en: "North Rhine-Westphalia",
      ru: "Северный Рейн — Вестфалия",
    },
  },
  { id: "rp", name: { de: "Rheinland-Pfalz", en: "Rhineland-Palatinate", ru: "Рейнланд-Пфальц" } },
  { id: "sl", name: { de: "Saarland", en: "Saarland", ru: "Саар" } },
  { id: "sn", name: { de: "Sachsen", en: "Saxony", ru: "Саксония" } },
  { id: "st", name: { de: "Sachsen-Anhalt", en: "Saxony-Anhalt", ru: "Саксония-Анхальт" } },
  {
    id: "sh",
    name: { de: "Schleswig-Holstein", en: "Schleswig-Holstein", ru: "Шлезвиг-Гольштейн" },
  },
  { id: "th", name: { de: "Thüringen", en: "Thuringia", ru: "Тюрингия" } },
];

/** Fach- und Politik-Vokabular (DE / RU / EN) mit Kurzdefinitionen. */
export const lidVocabulary: LidVocabularyEntry[] = [
  {
    id: "lid-vok-bundesrepublik",
    german: "die Bundesrepublik",
    russian: "республика",
    english: "the republic",
    definition: {
      de: "Deutschland ist eine parlamentarische Bundesrepublik.",
      en: "Germany is a parliamentary republic.",
      ru: "Германия — парламентская республика.",
    },
    category: "politik",
  },
  {
    id: "lid-vok-demokratie",
    german: "die Demokratie",
    russian: "демократия",
    english: "democracy",
    definition: {
      de: "Herrschaft des Volkes: freie Wahlen, Gewaltenteilung, Grundrechte.",
      en: "Rule of the people: free elections, separation of powers, fundamental rights.",
      ru: "Власть народа: свободные выборы, разделение властей, основные права.",
    },
    category: "politik",
  },
  {
    id: "lid-vok-grundgesetz",
    german: "das Grundgesetz",
    russian: "Основной закон",
    english: "the Basic Law",
    definition: {
      de: "Die Verfassung der Bundesrepublik Deutschland seit 1949.",
      en: "The constitution of the Federal Republic of Germany since 1949.",
      ru: "Конституция ФРГ с 1949 года.",
    },
    category: "politik",
  },
  {
    id: "lid-vok-bundestag",
    german: "der Bundestag",
    russian: "Бундестаг",
    english: "the Bundestag",
    definition: {
      de: "Das gewählte Parlament in Berlin; es beschließt die Bundesgesetze.",
      en: "The elected parliament in Berlin; it passes federal laws.",
      ru: "Избираемый парламент в Берлине; он принимает федеральные законы.",
    },
    category: "politik",
  },
  {
    id: "lid-vok-bundeskanzler",
    german: "der Bundeskanzler / die Bundeskanzlerin",
    russian: "федеральный канцлер",
    english: "the Federal Chancellor",
    definition: {
      de: "Regierungschef; schlägt Minister vor und bestimmt die Richtlinien der Politik.",
      en: "Head of government; proposes ministers and sets the policy guidelines.",
      ru: "Глава правительства; предлагает министров и определяет направления политики.",
    },
    category: "politik",
  },
  {
    id: "lid-vok-bundeslaender",
    german: "die Bundesländer",
    russian: "федеральные земли",
    english: "the federal states",
    definition: {
      de: "Die 16 Länder der Bundesrepublik; sie sind z. B. für Schulen und Polizei zuständig.",
      en: "The 16 states of the federation; they are responsible for e.g. schools and police.",
      ru: "16 земель ФРГ; они отвечают, например, за школы и полицию.",
    },
    category: "politik",
  },
  {
    id: "lid-vok-wahlrecht",
    german: "das Wahlrecht",
    russian: "избирательное право",
    english: "the right to vote",
    definition: {
      de: "Ab 18 Jahren darf man bei Bundestagswahlen wählen (deutsche Staatsangehörigkeit vorausgesetzt).",
      en: "From age 18 you may vote in Bundestag elections (German citizenship required).",
      ru: "С 18 лет можно голосовать на выборах в Бундестаг (нужно гражданство ФРГ).",
    },
    category: "politik",
  },
  {
    id: "lid-vok-eu",
    german: "die Europäische Union (EU)",
    russian: "Европейский союз (ЕС)",
    english: "the European Union (EU)",
    definition: {
      de: "Staatenverbund von 27 Mitgliedstaaten; Deutschland ist Mitglied seit 1957 (EWG).",
      en: "Association of 27 member states; Germany has been a member since 1957 (EEC).",
      ru: "Союз 27 государств; Германия — член с 1957 года (ЕЭС).",
    },
    category: "politik",
  },
  {
    id: "lid-vok-geldwert",
    german: "die Währung",
    russian: "валюта",
    english: "the currency",
    definition: {
      de: "In Deutschland zahlt man mit dem Euro (€).",
      en: "In Germany you pay with the euro (€).",
      ru: "В Германии платят евро (€).",
    },
    category: "fach",
  },
  {
    id: "lid-vok-versicherung",
    german: "die Krankenversicherung",
    russian: "медицинское страхование",
    english: "health insurance",
    definition: {
      de: "In Deutschland besteht Krankenversicherungspflicht; Beiträge teilen sich Arbeitgeber und Arbeitnehmer.",
      en: "Health insurance is compulsory in Germany; contributions are shared by employer and employee.",
      ru: "В Германии медицинское страхование обязательно; взносы делят работодатель и работник.",
    },
    category: "fach",
  },
  {
    id: "lid-vok-meldebehoerde",
    german: "die Meldebehörde",
    russian: "регистрационный орган",
    english: "the registration office",
    definition: {
      de: "Nach einem Umzug meldet man sich beim Bürgeramt/Einwohnermeldeamt an.",
      en: "After moving you register at the citizens' office (Bürgeramt).",
      ru: "После переезда регистрируются в Bürgeramt (орган регистрации по месту жительства).",
    },
    category: "fach",
  },
  {
    id: "lid-vok-arbeitsvertrag",
    german: "der Arbeitsvertrag",
    russian: "трудовой договор",
    english: "the employment contract",
    definition: {
      de: "Schriftlicher Vertrag zwischen Arbeitgeber und Arbeitnehmer über Arbeit, Lohn und Urlaub.",
      en: "Written contract between employer and employee about work, pay and leave.",
      ru: "Письменный договор между работодателем и работником о работе, зарплате и отпуске.",
    },
    category: "fach",
  },
  {
    id: "lid-vok-gewerkschaft",
    german: "die Gewerkschaft",
    russian: "профсоюз",
    english: "the trade union",
    definition: {
      de: "Organisation der Arbeitnehmer zur Vertretung ihrer Interessen, z. B. bei Tarifverhandlungen.",
      en: "Workers' organisation representing their interests, e.g. in collective bargaining.",
      ru: "Организация работников для защиты их интересов, например в тарифных переговорах.",
    },
    category: "fach",
  },
  {
    id: "lid-vok-grundrechte",
    german: "die Grundrechte",
    russian: "основные права",
    english: "fundamental rights",
    definition: {
      de: "Die Artikel 1–19 des Grundgesetzes schützen z. B. Würde, freie Meinungsäußerung und Glauben.",
      en: "Articles 1–19 of the Basic Law protect e.g. dignity, free speech and belief.",
      ru: "Статьи 1–19 Основного закона защищают, например, достоинство, свободу слова и вероисповедания.",
    },
    category: "politik",
  },
  {
    id: "lid-vok-religionsfreiheit",
    german: "die Religionsfreiheit",
    russian: "свобода вероисповедания",
    english: "freedom of religion",
    definition: {
      de: "Jeder darf seine Religion frei wählen und ausüben (Grundgesetz Art. 4).",
      en: "Everyone may freely choose and practise their religion (Basic Law Art. 4).",
      ru: "Каждый может свободно выбирать и исповедовать религию (ст. 4 Основного закона).",
    },
    category: "politik",
  },
  {
    id: "lid-vok-gleichberechtigung",
    german: "die Gleichberechtigung",
    russian: "равноправие",
    english: "equal rights",
    definition: {
      de: "Männer und Frauen sind vor dem Gesetz gleich (Grundgesetz Art. 3).",
      en: "Men and women are equal before the law (Basic Law Art. 3).",
      ru: "Мужчины и женщины равны перед законом (ст. 3 Основного закона).",
    },
    category: "politik",
  },
];

/**
 * Auszug eigener Übungsfragen (origin: "auszug") zum LiD-Test.
 * "all" = allgemeine Frage; sonst landesspezifisch für das jeweilige Bundesland.
 * Keine wörtlichen BAMF-Fragen; Vollimport siehe LID_SOURCE_NOTE.
 */
export const lidQuestions: LidQuestion[] = [
  {
    id: "lid-q-demokratie-01",
    bundesland: "all",
    topic: { de: "Politik & Staat", en: "Politics & state", ru: "Политика и государство" },
    question: {
      de: "Was kennzeichnet eine Demokratie?",
      en: "What characterises a democracy?",
      ru: "Что характеризует демократию?",
    },
    options: [
      {
        de: "Freie und geheime Wahlen",
        en: "Free and secret elections",
        ru: "Свободные и тайные выборы",
      },
      { de: "Ein König regiert allein", en: "A king rules alone", ru: "Король правит единолично" },
      { de: "Es gibt keine Gesetze", en: "There are no laws", ru: "Нет законов" },
      {
        de: "Nur eine Partei ist erlaubt",
        en: "Only one party is allowed",
        ru: "Разрешена только одна партия",
      },
    ],
    correctIndex: 0,
    explanation: {
      de: "Freie Wahlen, Gewaltenteilung und Grundrechte sind Merkmale der Demokratie.",
      en: "Free elections, separation of powers and fundamental rights are features of democracy.",
      ru: "Свободные выборы, разделение властей и основные права — признаки демократии.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-grundgesetz-01",
    bundesland: "all",
    topic: { de: "Politik & Staat", en: "Politics & state", ru: "Политика и государство" },
    question: {
      de: "Wie heißt die Verfassung Deutschlands?",
      en: "What is Germany's constitution called?",
      ru: "Как называется конституция Германии?",
    },
    options: [
      { de: "Die Bibel", en: "The Bible", ru: "Библия" },
      { de: "Das Bürgerliche Gesetzbuch", en: "The Civil Code", ru: "Гражданский кодекс" },
      { de: "Das Grundgesetz", en: "The Basic Law", ru: "Основной закон" },
      {
        de: "Die Straßenverkehrs-Ordnung",
        en: "The Road Traffic Act",
        ru: "Правила дорожного движения",
      },
    ],
    correctIndex: 2,
    explanation: {
      de: "Seit 1949 gilt das Grundgesetz als Verfassung der Bundesrepublik.",
      en: "The Basic Law has been the constitution of the Federal Republic since 1949.",
      ru: "С 1949 года Основной закон является конституцией ФРГ.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-wuerde-01",
    bundesland: "all",
    topic: { de: "Grundrechte", en: "Fundamental rights", ru: "Основные права" },
    question: {
      de: "Artikel 1 des Grundgesetzes schützt besonders…?",
      en: "Article 1 of the Basic Law especially protects…?",
      ru: "Статья 1 Основного закона особенно защищает…?",
    },
    options: [
      { de: "…die Farbe der Autos.", en: "…the colour of cars.", ru: "…цвет автомобилей." },
      { de: "…die Menschenwürde.", en: "…human dignity.", ru: "…достоинство человека." },
      { de: "…den Preis für Brot.", en: "…the price of bread.", ru: "…цену хлеба." },
      { de: "…das Wetter.", en: "…the weather.", ru: "…погоду." },
    ],
    correctIndex: 1,
    explanation: {
      de: "„Die Würde des Menschen ist unantastbar“ – so beginnt Artikel 1 GG.",
      en: "“Human dignity is inviolable” – that is how Article 1 of the Basic Law begins.",
      ru: "«Достоинство человека неприкосновенно» — так начинается статья 1 Основного закона.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-bundestag-01",
    bundesland: "all",
    topic: { de: "Politik & Staat", en: "Politics & state", ru: "Политика и государство" },
    question: {
      de: "Wer wählt die Abgeordneten des Bundestags?",
      en: "Who elects the members of the Bundestag?",
      ru: "Кто избирает депутатов Бундестага?",
    },
    options: [
      { de: "Die Bundesländer", en: "The federal states", ru: "Федеральные земли" },
      {
        de: "Die wahlberechtigten Bürgerinnen und Bürger",
        en: "Eligible voters",
        ru: "Избиратели, имеющие право голоса",
      },
      {
        de: "Der Bundeskanzler allein",
        en: "The Federal Chancellor alone",
        ru: "Только федеральный канцлер",
      },
      { de: "Die Europäische Union", en: "The European Union", ru: "Европейский союз" },
    ],
    correctIndex: 1,
    explanation: {
      de: "Die Wahlberechtigten wählen den Bundestag in allgemeiner, unmittelbarer, freier, gleicher und geheimer Wahl.",
      en: "Eligible voters elect the Bundestag in a general, direct, free, equal and secret election.",
      ru: "Избиратели избирают Бундестаг на всеобщих, прямых, свободных, равных и тайных выборах.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-eu-01",
    bundesland: "all",
    topic: { de: "Europa", en: "Europe", ru: "Европа" },
    question: {
      de: "Was ist die Europäische Union?",
      en: "What is the European Union?",
      ru: "Что такое Европейский союз?",
    },
    options: [
      { de: "Ein einzelner Staat", en: "A single state", ru: "Одно государство" },
      {
        de: "Ein Staatenverbund europäischer Länder",
        en: "An association of European countries",
        ru: "Союз европейских стран",
      },
      { de: "Eine Stadt in Belgien", en: "A city in Belgium", ru: "Город в Бельгии" },
      { de: "Ein Sportverein", en: "A sports club", ru: "Спортивный клуб" },
    ],
    correctIndex: 1,
    explanation: {
      de: "Die EU ist ein Verbund von 27 Mitgliedstaaten; Deutschland gehört dazu.",
      en: "The EU is an association of 27 member states; Germany is one of them.",
      ru: "ЕС — союз 27 государств; Германия входит в их число.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-geschichte-01",
    bundesland: "all",
    topic: { de: "Geschichte", en: "History", ru: "История" },
    question: {
      de: "Wann fiel die Berliner Mauer?",
      en: "When did the Berlin Wall fall?",
      ru: "Когда пала Берлинская стена?",
    },
    options: [
      { de: "1961", en: "1961", ru: "1961" },
      { de: "1989", en: "1989", ru: "1989" },
      { de: "2001", en: "2001", ru: "2001" },
      { de: "1949", en: "1949", ru: "1949" },
    ],
    correctIndex: 1,
    explanation: {
      de: "Am 9. November 1989 fiel die Berliner Mauer.",
      en: "The Berlin Wall fell on 9 November 1989.",
      ru: "Берлинская стена пала 9 ноября 1989 года.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-religion-01",
    bundesland: "all",
    topic: { de: "Grundrechte", en: "Fundamental rights", ru: "Основные права" },
    question: {
      de: "Was garantiert Artikel 4 des Grundgesetzes?",
      en: "What does Article 4 of the Basic Law guarantee?",
      ru: "Что гарантирует статья 4 Основного закона?",
    },
    options: [
      { de: "Freie Berufswahl", en: "Free choice of profession", ru: "Свободный выбор профессии" },
      {
        de: "Religions- und Glaubensfreiheit",
        en: "Freedom of religion and belief",
        ru: "Свобода вероисповедания и убеждений",
      },
      {
        de: "Freie Fahrt mit der Bahn",
        en: "Free train travel",
        ru: "Бесплатный проезд на поезде",
      },
      { de: "Kostenloses Wohnen", en: "Free housing", ru: "Бесплатное жильё" },
    ],
    correctIndex: 1,
    explanation: {
      de: "Artikel 4 GG schützt die Freiheit des Glaubens, des Gewissens und der Religionsausübung.",
      en: "Article 4 protects freedom of belief, conscience and religious practice.",
      ru: "Статья 4 защищает свободу убеждений, совести и исповедания религии.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-gleichberechtigung-01",
    bundesland: "all",
    topic: { de: "Grundrechte", en: "Fundamental rights", ru: "Основные права" },
    question: {
      de: "Artikel 3 des Grundgesetzes sagt: Männer und Frauen…",
      en: "Article 3 of the Basic Law says: men and women…",
      ru: "Статья 3 Основного закона гласит: мужчины и женщины…",
    },
    options: [
      { de: "…sind gleichberechtigt.", en: "…are equal.", ru: "…равноправны." },
      { de: "…dürfen nicht heiraten.", en: "…may not marry.", ru: "…не могут вступать в брак." },
      {
        de: "…arbeiten nur in der Küche.",
        en: "…only work in the kitchen.",
        ru: "…работают только на кухне.",
      },
      { de: "…wählen nicht.", en: "…do not vote.", ru: "…не голосуют." },
    ],
    correctIndex: 0,
    explanation: {
      de: "„Männer und Frauen sind gleichberechtigt“ – Artikel 3 Absatz 2 GG.",
      en: "“Men and women have equal rights” – Article 3(2) of the Basic Law.",
      ru: "«Мужчины и женщины равноправны» — статья 3, абзац 2 Основного закона.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-meldung-01",
    bundesland: "all",
    topic: { de: "Alltag & Behörden", en: "Daily life & authorities", ru: "Быт и ведомства" },
    question: {
      de: "Wohin meldet man sich nach einem Umzug in Deutschland an?",
      en: "Where do you register after moving in Germany?",
      ru: "Куда регистрируются после переезда в Германии?",
    },
    options: [
      {
        de: "Beim Bürgeramt (Meldebehörde)",
        en: "At the citizens' registration office",
        ru: "В Bürgeramt (регистрационном органе)",
      },
      { de: "Beim Bäcker", en: "At the bakery", ru: "В булочной" },
      { de: "Beim Sportverein", en: "At the sports club", ru: "В спортклубе" },
      { de: "Nirgends", en: "Nowhere", ru: "Нигде" },
    ],
    correctIndex: 0,
    explanation: {
      de: "Innerhalb von zwei Wochen nach Umzug meldet man sich beim Bürgeramt an.",
      en: "Within two weeks of moving you register at the citizens' office.",
      ru: "В течение двух недель после переезда регистрируются в Bürgeramt.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-berlin-01",
    bundesland: "be",
    topic: { de: "Berlin", en: "Berlin", ru: "Берлин" },
    question: {
      de: "Welche Stadt ist die Hauptstadt Deutschlands?",
      en: "Which city is the capital of Germany?",
      ru: "Какой город — столица Германии?",
    },
    options: [
      { de: "München", en: "Munich", ru: "Мюнхен" },
      { de: "Berlin", en: "Berlin", ru: "Берлин" },
      { de: "Hamburg", en: "Hamburg", ru: "Гамбург" },
      { de: "Köln", en: "Cologne", ru: "Кёльн" },
    ],
    correctIndex: 1,
    explanation: {
      de: "Berlin ist die Hauptstadt und Sitz von Bundestag und Bundesregierung.",
      en: "Berlin is the capital and seat of the Bundestag and the federal government.",
      ru: "Берлин — столица и резиденция Бундестага и федерального правительства.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-bayern-01",
    bundesland: "by",
    topic: { de: "Bayern", en: "Bavaria", ru: "Бавария" },
    question: {
      de: "Welche Stadt ist die Landeshauptstadt von Bayern?",
      en: "Which city is the capital of Bavaria?",
      ru: "Какой город — столица Баварии?",
    },
    options: [
      { de: "Nürnberg", en: "Nuremberg", ru: "Нюрнберг" },
      { de: "Augsburg", en: "Augsburg", ru: "Аугсбург" },
      { de: "München", en: "Munich", ru: "Мюнхен" },
      { de: "Regensburg", en: "Regensburg", ru: "Регенсбург" },
    ],
    correctIndex: 2,
    explanation: {
      de: "München ist die Landeshauptstadt von Bayern.",
      en: "Munich is the capital of Bavaria.",
      ru: "Мюнхен — столица Баварии.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-hamburg-01",
    bundesland: "hh",
    topic: { de: "Hamburg", en: "Hamburg", ru: "Гамбург" },
    question: {
      de: "Hamburg ist ein…?",
      en: "Hamburg is a…?",
      ru: "Гамбург — это…?",
    },
    options: [
      {
        de: "Binnenland ohne Hafen",
        en: "landlocked place without a port",
        ru: "место без порта вдали от моря",
      },
      {
        de: "Stadtstaat mit einem der größten Häfen Europas",
        en: "city-state with one of Europe's largest ports",
        ru: "город-земля с одним из крупнейших портов Европы",
      },
      { de: "Gebirge", en: "mountain range", ru: "горный хребет" },
      { de: "Wüste", en: "desert", ru: "пустыня" },
    ],
    correctIndex: 1,
    explanation: {
      de: "Hamburg ist ein Stadtstaat; sein Hafen gehört zu den größten Europas.",
      en: "Hamburg is a city-state; its port is among the largest in Europe.",
      ru: "Гамбург — город-земля; его порт — один из крупнейших в Европе.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-nrw-01",
    bundesland: "nw",
    topic: {
      de: "Nordrhein-Westfalen",
      en: "North Rhine-Westphalia",
      ru: "Северный Рейн — Вестфалия",
    },
    question: {
      de: "Welche Stadt ist die Landeshauptstadt von Nordrhein-Westfalen?",
      en: "Which city is the capital of North Rhine-Westphalia?",
      ru: "Какой город — столица Северного Рейна — Вестфалии?",
    },
    options: [
      { de: "Köln", en: "Cologne", ru: "Кёльн" },
      { de: "Düsseldorf", en: "Düsseldorf", ru: "Дюссельдорф" },
      { de: "Dortmund", en: "Dortmund", ru: "Дортмунд" },
      { de: "Bonn", en: "Bonn", ru: "Бонн" },
    ],
    correctIndex: 1,
    explanation: {
      de: "Düsseldorf ist die Landeshauptstadt von Nordrhein-Westfalen.",
      en: "Düsseldorf is the capital of North Rhine-Westphalia.",
      ru: "Дюссельдорф — столица Северного Рейна — Вестфалии.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-sachsen-01",
    bundesland: "sn",
    topic: { de: "Sachsen", en: "Saxony", ru: "Саксония" },
    question: {
      de: "Welche Stadt ist die Landeshauptstadt von Sachsen?",
      en: "Which city is the capital of Saxony?",
      ru: "Какой город — столица Саксонии?",
    },
    options: [
      { de: "Leipzig", en: "Leipzig", ru: "Лейпциг" },
      { de: "Dresden", en: "Dresden", ru: "Дрезден" },
      { de: "Chemnitz", en: "Chemnitz", ru: "Кемниц" },
      { de: "Zwickau", en: "Zwickau", ru: "Цвиккау" },
    ],
    correctIndex: 1,
    explanation: {
      de: "Dresden ist die Landeshauptstadt von Sachsen.",
      en: "Dresden is the capital of Saxony.",
      ru: "Дрезден — столица Саксонии.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-sozial-01",
    bundesland: "all",
    topic: { de: "Alltag & Behörden", en: "Daily life & authorities", ru: "Быт и ведомства" },
    question: {
      de: "Wer zahlt in Deutschland in der Regel die Beiträge zur gesetzlichen Krankenversicherung?",
      en: "Who usually pays the contributions to statutory health insurance in Germany?",
      ru: "Кто обычно платит взносы на обязательное медицинское страхование в Германии?",
    },
    options: [
      { de: "Nur der Staat", en: "Only the state", ru: "Только государство" },
      {
        de: "Arbeitgeber und Arbeitnehmer gemeinsam",
        en: "Employer and employee together",
        ru: "Работодатель и работник вместе",
      },
      { de: "Nur der Arbeitnehmer", en: "Only the employee", ru: "Только работник" },
      { de: "Niemand", en: "No one", ru: "Никто" },
    ],
    correctIndex: 1,
    explanation: {
      de: "Die Beiträge zur gesetzlichen Krankenversicherung teilen sich Arbeitgeber und Arbeitnehmer.",
      en: "Statutory health insurance contributions are shared by employer and employee.",
      ru: "Взносы на обязательное медстрахование делят работодатель и работник.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-wahl-01",
    bundesland: "all",
    topic: { de: "Politik & Staat", en: "Politics & state", ru: "Политика и государство" },
    question: {
      de: "Ab welchem Alter darf man bei Bundestagswahlen wählen?",
      en: "From what age may you vote in Bundestag elections?",
      ru: "С какого возраста можно голосовать на выборах в Бундестаг?",
    },
    options: [
      { de: "16 Jahre", en: "16 years", ru: "16 лет" },
      { de: "18 Jahre", en: "18 years", ru: "18 лет" },
      { de: "21 Jahre", en: "21 years", ru: "21 год" },
      { de: "25 Jahre", en: "25 years", ru: "25 лет" },
    ],
    correctIndex: 1,
    explanation: {
      de: "Das aktive Wahlrecht bei Bundestagswahlen hat man ab 18 Jahren.",
      en: "You may vote in Bundestag elections from age 18.",
      ru: "Право голоса на выборах в Бундестаг — с 18 лет.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-1949-01",
    bundesland: "all",
    topic: { de: "Geschichte", en: "History", ru: "История" },
    question: {
      de: "Was wurde 1949 in Deutschland gegründet?",
      en: "What was founded in Germany in 1949?",
      ru: "Что было основано в Германии в 1949 году?",
    },
    options: [
      {
        de: "Die Bundesrepublik Deutschland (West) und die DDR (Ost)",
        en: "The Federal Republic (West) and the GDR (East)",
        ru: "ФРГ (запад) и ГДР (восток)",
      },
      { de: "Die Europäische Union", en: "The European Union", ru: "Европейский союз" },
      { de: "Die NATO", en: "NATO", ru: "НАТО" },
      { de: "Die UNO", en: "The UN", ru: "ООН" },
    ],
    correctIndex: 0,
    explanation: {
      de: "1949 entstanden zwei deutsche Staaten: die Bundesrepublik Deutschland und die DDR.",
      en: "In 1949 two German states emerged: the Federal Republic and the GDR.",
      ru: "В 1949 году возникло два немецких государства: ФРГ и ГДР.",
    },
    origin: "auszug",
  },
  {
    id: "lid-q-beitritt-01",
    bundesland: "all",
    topic: { de: "Geschichte", en: "History", ru: "История" },
    question: {
      de: "Wann wurde die DDR der Bundesrepublik Deutschland beigetreten?",
      en: "When did the GDR join the Federal Republic of Germany?",
      ru: "Когда ГДР вошла в состав ФРГ?",
    },
    options: [
      { de: "1961", en: "1961", ru: "1961" },
      { de: "1990", en: "1990", ru: "1990" },
      { de: "1995", en: "1995", ru: "1995" },
      { de: "2000", en: "2000", ru: "2000" },
    ],
    correctIndex: 1,
    explanation: {
      de: "Am 3. Oktober 1990 trat die DDR der Bundesrepublik bei – Tag der Deutschen Einheit.",
      en: "On 3 October 1990 the GDR joined the Federal Republic – German Unity Day.",
      ru: "3 октября 1990 года ГДР вошла в состав ФРГ — День немецкого единства.",
    },
    origin: "auszug",
  },
];

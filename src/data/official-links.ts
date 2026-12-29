import type { OfficialLink } from "@/types/domain";

/** Curated primary sources; no affiliate or tracking parameters are attached. */
export const officialLinks: OfficialLink[] = [
  {
    id: "make-it-in-germany",
    name: "Make it in Germany",
    description: {
      ru: "Официальный портал о визе для профессионального обучения, требованиях и планировании переезда.",
      de: "Offizielles Portal zum Visum für die Berufsausbildung, zu Voraussetzungen und zur Planung.",
      en: "Official portal for vocational-training visas, requirements and relocation planning.",
    },
    url: "https://www.make-it-in-germany.com/de/visum-anerkennung/visaarten/berufsausbildung",
  },
  {
    id: "bibb",
    name: "BIBB",
    description: {
      ru: "Информация Федерального института профессионального образования о признании иностранных квалификаций.",
      de: "Informationen des Bundesinstituts für Berufsbildung zur Anerkennung ausländischer Abschlüsse.",
      en: "Federal Institute for Vocational Education and Training information on recognising foreign qualifications.",
    },
    url: "https://www.bibb.de/de/758.php",
  },
  {
    id: "recognition",
    name: "Anerkennung in Deutschland",
    description: {
      ru: "Официальный справочник по признанию школьных и профессиональных квалификаций и поиску компетентного органа.",
      de: "Offizielles Portal zur Anerkennung schulischer und beruflicher Abschlüsse und zur Suche der zuständigen Stelle.",
      en: "Official portal for recognising school and vocational qualifications and finding the responsible authority.",
    },
    url: "https://www.anerkennung-in-deutschland.de/html/de/index.php",
  },
  {
    id: "goethe",
    name: "Goethe-Institut",
    description: {
      ru: "Официальная информация об экзаменах Goethe, уровнях и международных экзаменационных центрах.",
      de: "Offizielle Informationen zu Goethe-Prüfungen, Niveaus und internationalen Prüfungszentren.",
      en: "Official information about Goethe examinations, levels and international exam centres.",
    },
    url: "https://www.goethe.de/prf",
  },
  {
    id: "telc-care",
    name: "telc Deutsch B1·B2 Pflege",
    description: {
      ru: "Официальное описание специализированного экзамена telc по немецкому для сферы ухода, его структуры и результатов.",
      de: "Offizielle Beschreibung der pflegespezifischen telc-Prüfung, ihres Aufbaus und der Ergebnisse.",
      en: "Official description of the care-specific telc examination, its format and results.",
    },
    url: "https://www.telc.net/en/language-examinations/certificate-exams/german/telc-german-b1-b2-nursing/",
  },
];

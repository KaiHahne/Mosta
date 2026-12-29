import type { CurriculumMonth, Lesson } from "@/types/domain";

import { month01Lessons } from "@/data/lessons/month-01";
import { month02Lessons } from "@/data/lessons/month-02";
import { month03Lessons } from "@/data/lessons/month-03";
import { month04Lessons } from "@/data/lessons/month-04";
import { month05Lessons } from "@/data/lessons/month-05";
import { month06Lessons } from "@/data/lessons/month-06";
import { month07Lessons } from "@/data/lessons/month-07";
import { month08Lessons } from "@/data/lessons/month-08";
import { month09Lessons } from "@/data/lessons/month-09";
import { month10Lessons } from "@/data/lessons/month-10";
import { month11Lessons } from "@/data/lessons/month-11";
import { month12Lessons } from "@/data/lessons/month-12";

/** Zwölf Monate mit je einer Vokabel- und einer abwechselnden Cloze- oder Roleplay-Lektion. */
export const curriculum: CurriculumMonth[] = [
  {
    month: 1,
    level: "A1",
    title: {
      ru: "Первые контакты в уходе",
      de: "Ankommen und erste Pflegekontakte",
      en: "Settling in and first care contacts",
    },
    description: {
      ru: "Начните с вежливого приветствия и простых предложений для утреннего ухода.",
      de: "Beginnen Sie mit höflichen Begrüßungen und einfachen Sätzen für die Morgenpflege.",
      en: "Start with polite greetings and simple sentences for morning care.",
    },
    lessons: month01Lessons,
  },
  {
    month: 2,
    level: "A1",
    title: {
      ru: "Личная гигиена с уважением",
      de: "Körperpflege mit Respekt",
      en: "Personal care with respect",
    },
    description: {
      ru: "Поддерживайте пациентов при мытье и одевании, сохраняя их самостоятельность и безопасность.",
      de: "Unterstützen Sie beim Waschen und Anziehen und wahren Sie Selbstständigkeit und Sicherheit.",
      en: "Support washing and dressing while preserving independence and safety.",
    },
    lessons: month02Lessons,
  },
  {
    month: 3,
    level: "A2",
    title: {
      ru: "Безопасный приём пациента",
      de: "Patientinnen und Patienten sicher aufnehmen",
      en: "Admitting patients safely",
    },
    description: {
      ru: "Соберите важные сведения при поступлении и задокументируйте их понятно.",
      de: "Erheben Sie wichtige Angaben bei der Aufnahme und dokumentieren Sie sie verständlich.",
      en: "Gather important admission information and document it clearly.",
    },
    lessons: month03Lessons,
  },
  {
    month: 4,
    level: "A2",
    title: {
      ru: "Понимание жалоб",
      de: "Beschwerden verstehen und einordnen",
      en: "Understanding and assessing symptoms",
    },
    description: {
      ru: "Расспрашивайте о боли и других симптомах, не ставя собственных диагнозов.",
      de: "Fragen Sie zu Schmerzen und weiteren Symptomen nach, ohne selbst Diagnosen zu stellen.",
      en: "Ask about pain and other symptoms without making your own diagnoses.",
    },
    lessons: month04Lessons,
  },
  {
    month: 5,
    level: "B1",
    title: {
      ru: "Структурированная передача смены",
      de: "Übergaben strukturieren",
      en: "Structuring handovers",
    },
    description: {
      ru: "Передавайте следующей команде приоритеты, особенности и открытые задачи.",
      de: "Geben Sie Prioritäten, Besonderheiten und offene Aufgaben an das nächste Team weiter.",
      en: "Pass priorities, special issues and outstanding tasks to the next team.",
    },
    lessons: month05Lessons,
  },
  {
    month: 6,
    level: "B1",
    title: {
      ru: "Сообщение о лекарствах",
      de: "Über Medikamente berichten",
      en: "Reporting about medication",
    },
    description: {
      ru: "Сообщайте врачу о приёме лекарств и наблюдениях с точными временами и значениями.",
      de: "Berichten Sie der Ärztin oder dem Arzt über Einnahme und Beobachtungen mit genauen Zeiten und Werten.",
      en: "Report medication administration and observations to the doctor with exact times and values.",
    },
    lessons: month06Lessons,
  },
  {
    month: 7,
    level: "B1",
    title: {
      ru: "Понятная документация по уходу",
      de: "Pflege nachvollziehbar dokumentieren",
      en: "Documenting care clearly",
    },
    description: {
      ru: "Записывайте наблюдения и меры объективно, чтобы команда могла проследить уход.",
      de: "Halten Sie Beobachtungen und Maßnahmen objektiv fest, damit das Team die Pflege nachvollziehen kann.",
      en: "Record observations and interventions objectively so the team can follow the care provided.",
    },
    lessons: month07Lessons,
  },
  {
    month: 8,
    level: "B1",
    title: {
      ru: "Раннее распознавание изменений",
      de: "Veränderungen früh erkennen und melden",
      en: "Recognising and reporting changes early",
    },
    description: {
      ru: "Описывайте ухудшение состояния по фактам и начинайте необходимые экстренные меры.",
      de: "Beschreiben Sie eine Verschlechterung sachlich und leiten Sie erforderliche Notfallmaßnahmen ein.",
      en: "Describe deterioration factually and initiate the required emergency actions.",
    },
    lessons: month08Lessons,
  },
  {
    month: 9,
    level: "B2",
    title: {
      ru: "Индивидуальное планирование ухода",
      de: "Pflege individuell planen",
      en: "Planning individualised care",
    },
    description: {
      ru: "Связывайте цели, ресурсы и ограничения, а затем тренируйте чтение на уровне B2.",
      de: "Verbinden Sie Ziele, Ressourcen und Einschränkungen und trainieren Sie anschließend B2-Leseverstehen.",
      en: "Connect goals, resources and limitations, then practise B2 reading comprehension.",
    },
    lessons: month09Lessons,
  },
  {
    month: 10,
    level: "B2",
    title: {
      ru: "Уверенное общение в устном диалоге",
      de: "Mündlich sicher kommunizieren",
      en: "Communicating confidently in speech",
    },
    description: {
      ru: "Ведите диалоги с пациентами с учётом их согласия и уважения, а затем выполните собственную симуляцию telc на уровне B2.",
      de: "Führen Sie Patientengespräche mit Einwilligung und Respekt und üben Sie eine eigene telc-Simulation auf B2.",
      en: "Lead patient conversations with consent and respect, then complete a self-created B2 telc simulation.",
    },
    lessons: month10Lessons,
  },
  {
    month: 11,
    level: "B2",
    title: {
      ru: "Точная письменная аргументация",
      de: "Schriftlich präzise argumentieren",
      en: "Arguing precisely in writing",
    },
    description: {
      ru: "Пишите объективные отчёты и развивайте письменные навыки для telc на уровне B2.",
      de: "Schreiben Sie objektive Berichte und entwickeln Sie Ihre schriftlichen Fähigkeiten für telc auf B2-Niveau.",
      en: "Write objective reports and develop your written skills for B2-level telc tasks.",
    },
    lessons: month11Lessons,
  },
  {
    month: 12,
    level: "B2",
    title: {
      ru: "Закрепление экзаменационного общения",
      de: "Prüfungskommunikation festigen",
      en: "Consolidating examination communication",
    },
    description: {
      ru: "Завершите курс профессиональным диалогом, вопросами на понимание и краткими резюме.",
      de: "Schließen Sie mit einem Fachgespräch, Verständnisfragen und kurzen Zusammenfassungen ab.",
      en: "Finish with a professional conversation, comprehension questions and concise summaries.",
    },
    lessons: month12Lessons,
  },
];

/** Alle 24 Lektionen in chronologischer Reihenfolge für Suche und Fortschrittsverwaltung. */
export const lessons: Lesson[] = curriculum.flatMap((month) => month.lessons);

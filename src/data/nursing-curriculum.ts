import type { LocalizedText } from "@/types/domain";
import type { NursingTopic } from "@/types/modules";

import { anatomyTopic } from "@/data/nursing/anatomy";
import { communicationTopic } from "@/data/nursing/communication";
import { hygieneTopic } from "@/data/nursing/hygiene";
import { nursingProcessTopic } from "@/data/nursing/nursing-process";
import { rolesEthicsTopic } from "@/data/nursing/roles-ethics";

/**
 * Zentraler Datenbestand des Ausbildungs-Moduls `/ausbildung`.
 *
 * Propädeutische, sprachliche Vorbereitung angelehnt an die generalistische
 * Pflegeausbildung in Deutschland. Kein Ersatz für die Berufsfachschule,
 * keine Vorab-Anerkennung, keine medizinische oder rechtliche Beratung.
 */
export const nursingDisclaimer: LocalizedText = {
  de: "Dieses Modul ist eine sprachliche und inhaltliche Vorab-Vorbereitung. Es ersetzt nicht die Berufsfachschule, begründet keine Vorab-Anerkennung und ist keine medizinische, pflegerische oder rechtliche Beratung. Bei gesundheitlichen Fragen immer die zuständigen Fachpersonen einbeziehen. Keine Dosierungs- oder Notfallanweisungen.",
  en: "This module is a preparatory language and orientation aid. It does not replace vocational school, does not constitute a preliminary recognition and is not medical, nursing or legal advice. For health questions, always involve the responsible professionals. It contains no dosing or emergency instructions.",
  ru: "Этот модуль — языковая и содержательная подготовка заранее. Он не заменяет профессиональную школу, не является предварительным признанием и не представляет собой медицинскую или правовую консультацию, а также консультацию по уходу. По вопросам здоровья всегда обращайтесь к ответственным специалистам. Никаких инструкций по дозировкам и неотложной помощи.",
};

/** Fünf Themenfelder der propädeutischen Pflege-Vorbereitung. */
export const nursingCurriculum: NursingTopic[] = [
  anatomyTopic,
  nursingProcessTopic,
  hygieneTopic,
  communicationTopic,
  rolesEthicsTopic,
];

/** Alle Pflegelektionen flach, für Fortschritt und Suche. */
export const nursingLessons = nursingCurriculum.flatMap((topic) => topic.lessons);

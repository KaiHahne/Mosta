import type { EmployerCard, GuideStep, LocalizedText } from "@/types/domain";

const MAKE_IT_GERMANY_TRAINING_VISA_URL =
  "https://www.make-it-in-germany.com/de/visum-anerkennung/visaarten/berufsausbildung";

/** Allgemeine Orientierungsschritte für eine Berufsausbildung nach §16a AufenthG. */
export const guideSteps: GuideStep[] = [
  {
    id: "section-16a-overview",
    title: {
      ru: "Разберитесь в §16a AufenthG",
      de: "§16a AufenthG einordnen",
      en: "Understand section 16a of the Residence Act",
    },
    description: {
      ru: "Проверьте на Make it in Germany, относится ли ваше планируемое обучение к квалифицированному профессиональному образованию по §16a и какие требования действуют для вашего гражданства.",
      de: "Prüfen Sie auf Make it in Germany, ob Ihr Vorhaben eine qualifizierte Berufsausbildung nach §16a AufenthG ist und welche Voraussetzungen für Ihre Staatsangehörigkeit gelten.",
      en: "Use Make it in Germany to check whether your plan constitutes qualified vocational training under section 16a and which requirements apply to your nationality.",
    },
    officialUrl: MAKE_IT_GERMANY_TRAINING_VISA_URL,
    linkLabel: {
      ru: "Make it in Germany: виза для профессионального обучения",
      de: "Make it in Germany: Visum zur Berufsausbildung",
      en: "Make it in Germany: visa for vocational training",
    },
  },
  {
    id: "language-certificate",
    title: {
      ru: "Проверьте языковой сертификат",
      de: "Sprachzertifikat prüfen",
      en: "Check the language certificate",
    },
    description: {
      ru: "Для §16a часто требуются немецкие знания не ниже B1; исключения и принимаемые доказательства зависят от конкретного случая. Узнайте об экзаменах Goethe и заранее подтвердите у визовой службы, какой сертификат принимается.",
      de: "Für §16a werden häufig Deutschkenntnisse auf mindestens B1-Niveau verlangt; Ausnahmen und anerkannte Nachweise hängen vom Einzelfall ab. Informieren Sie sich über Goethe-Prüfungen und lassen Sie die Akzeptanz vor der Buchung von der Visastelle bestätigen.",
      en: "Section 16a often requires German at least at B1 level; exceptions and accepted evidence depend on the individual case. Learn about Goethe examinations and ask the visa authority to confirm acceptance before booking.",
    },
    officialUrl: "https://www.goethe.de/de/spr/prf.html",
    linkLabel: {
      ru: "Goethe-Institut: экзамены по немецкому языку",
      de: "Goethe-Institut: Deutschprüfungen",
      en: "Goethe-Institut: German examinations",
    },
  },
  {
    id: "telc-care-option",
    title: {
      ru: "Рассмотрите вариант telc для ухода",
      de: "telc-Option für die Pflege prüfen",
      en: "Check the telc option for care",
    },
    description: {
      ru: "telc Deutsch B1·B2 Pflege — это специализированный экзамен по немецкому для сферы ухода. Заранее уточните у ответственного органа, принимается ли он для вашей визы или работодателя; одна регистрация ещё не подтверждает соответствие требованиям.",
      de: "telc Deutsch B1·B2 Pflege ist eine pflegespezifische Prüfungsoption. Klären Sie vorab mit der zuständigen Stelle, ob sie für Ihren Visums- oder Arbeitgebernachweis akzeptiert wird; die Anmeldung allein bestätigt die Anforderungen nicht.",
      en: "telc Deutsch B1·B2 Pflege is a care-specific examination option. Ask the responsible authority in advance whether it is accepted for your visa or employer evidence; registration alone does not confirm that the requirements are met.",
    },
    officialUrl:
      "https://www.telc.net/en/language-examinations/certificate-exams/german/telc-german-b1-b2-nursing/",
    linkLabel: {
      ru: "telc: Deutsch B1·B2 Pflege",
      de: "telc: Deutsch B1·B2 Pflege",
      en: "telc: German B1·B2 Care",
    },
  },
  {
    id: "school-recognition",
    title: {
      ru: "Признание школьного аттестата",
      de: "Schulabschluss anerkennen lassen",
      en: "Have your school leaving certificate recognised",
    },
    description: {
      ru: "Проверьте, нужно ли признать или оценить ваш иностранный школьный аттестат для выбранного обучения. Портал помогает найти ответственный орган; часто им является служба признания аттестатов федеральной земли. Подавайте оригиналы и переводы только согласно её инструкциям.",
      de: "Prüfen Sie, ob Ihr ausländischer Schulabschluss für die gewünschte Ausbildung anerkannt oder bewertet werden muss. Das Portal führt zu den zuständigen Stellen; häufig ist die Zeugnisanerkennungsstelle des Bundeslands verantwortlich. Reichen Sie Originalzeugnisse und Übersetzungen nur nach deren Vorgabe ein.",
      en: "Check whether your foreign school leaving certificate must be recognised or assessed for your chosen training. The portal directs you to the responsible bodies; the federal state's certificate recognition office is often responsible. Submit original certificates and translations only as instructed.",
    },
    officialUrl:
      "https://www.anerkennung-in-deutschland.de/html/de/anerkennung-schulabschluesse.php",
    linkLabel: {
      ru: "Anerkennung in Deutschland: школьные аттестаты",
      de: "Anerkennung in Deutschland: Schulabschlüsse",
      en: "Recognition in Germany: school leaving certificates",
    },
  },
  {
    id: "bibb-qualification-orientation",
    title: {
      ru: "Оцените профессиональную квалификацию",
      de: "Berufsqualifikation einordnen",
      en: "Assess your vocational qualification",
    },
    description: {
      ru: "Используйте материалы BIBB об иностранных квалификациях и о поиске ответственного органа. Признание профессиональной квалификации не равно оценке школьного аттестата; уточните оба вопроса отдельно для вашего пути в обучении.",
      de: "Nutzen Sie die BIBB-Informationen zu ausländischen Abschlüssen und zum Anerkennungs-Finder. Eine berufliche Anerkennung ist nicht automatisch mit der schulischen Bewertung gleichzusetzen; klären Sie beide Fragen getrennt für Ihren Ausbildungsweg.",
      en: "Use the BIBB information on foreign qualifications and the recognition finder. Professional recognition is not automatically the same as school-certificate assessment; clarify both questions separately for your training pathway.",
    },
    officialUrl: "https://www.bibb.de/de/758.php",
    linkLabel: {
      ru: "BIBB: признание иностранных квалификаций",
      de: "BIBB: Anerkennung ausländischer Abschlüsse",
      en: "BIBB: recognition of foreign qualifications",
    },
  },
  {
    id: "training-contract",
    title: {
      ru: "Заключите договор об обучении",
      de: "Ausbildungsvertrag sichern",
      en: "Secure a training contract",
    },
    description: {
      ru: "Нужен конкретный договор с обучающим предприятием и понятный план обучения. Проверьте дату начала, вознаграждение, испытательный срок, рабочее время и необходимые согласования; перед подписью получите квалифицированную проверку договора и дополнений.",
      de: "Sie benötigen einen konkreten Vertrag mit einem Ausbildungsbetrieb und einen nachvollziehbaren Ausbildungsplan. Prüfen Sie Ausbildungsbeginn, Vergütung, Probezeit, Arbeitszeit und erforderliche Zustimmungen; lassen Sie Vertrag und Zusatzvereinbarungen vor der Unterschrift fachkundig prüfen.",
      en: "You need a concrete contract with a training company and a comprehensible training plan. Check the start date, remuneration, probation, working hours and required approvals; have the contract and supplementary agreements reviewed by a qualified adviser before signing.",
    },
    officialUrl: MAKE_IT_GERMANY_TRAINING_VISA_URL,
    linkLabel: {
      ru: "Make it in Germany: требования к месту обучения",
      de: "Make it in Germany: Anforderungen an den Ausbildungsplatz",
      en: "Make it in Germany: requirements for the training position",
    },
  },
  {
    id: "financial-insurance",
    title: {
      ru: "Финансирование и страховка",
      de: "Finanzierung und Versicherung klären",
      en: "Clarify financing and insurance",
    },
    description: {
      ru: "Уточните, как во время обучения подтверждаются средства к существованию, медицинская страховка и жильё. Требования зависят от договора и личной ситуации; используйте только актуальные официальные контрольные списки.",
      de: "Klären Sie, wie Lebensunterhalt, Krankenversicherung und Unterkunft während der Ausbildung nachgewiesen werden. Die Anforderungen variieren je nach Vertrag und persönlichem Fall; verwenden Sie nur aktuelle offizielle Checklisten.",
      en: "Clarify how living costs, health insurance and accommodation will be evidenced during training. Requirements vary by contract and personal circumstances; use only current official checklists.",
    },
    officialUrl: MAKE_IT_GERMANY_TRAINING_VISA_URL,
    linkLabel: {
      ru: "Make it in Germany: визовые требования",
      de: "Make it in Germany: Visumvoraussetzungen",
      en: "Make it in Germany: visa requirements",
    },
  },
  {
    id: "visa-application",
    title: {
      ru: "Подайте заявление на визу",
      de: "Visumantrag stellen",
      en: "Submit the visa application",
    },
    description: {
      ru: "Подайте заявление в ответственное германское представительство за рубежом и следуйте его перечню сроков и документов. Заложите время на заверения, переводы и рассмотрение; не подавайте неполные или противоречивые документы.",
      de: "Beantragen Sie das Visum bei der zuständigen deutschen Auslandsvertretung und beachten Sie deren Termin- und Dokumentenliste. Planen Sie Beglaubigungen, Übersetzungen und Bearbeitungszeiten ein; reichen Sie keine unvollständigen oder widersprüchlichen Unterlagen ein.",
      en: "Apply at the responsible German mission abroad and follow its appointment and document list. Allow time for certification, translations and processing; do not submit incomplete or contradictory documents.",
    },
    officialUrl: MAKE_IT_GERMANY_TRAINING_VISA_URL,
    linkLabel: {
      ru: "Make it in Germany: процедура подачи на визу",
      de: "Make it in Germany: Visumverfahren",
      en: "Make it in Germany: visa procedure",
    },
  },
  {
    id: "arrival-registration",
    title: {
      ru: "Оформление после въезда",
      de: "Nach der Einreise anmelden",
      en: "Register after arrival",
    },
    description: {
      ru: "После въезда обычно нужны регистрация места жительства, заявление на вид на жительство и согласование с обучающим предприятием. Заранее проверьте местные сроки и компетентные ведомства.",
      de: "Nach der Einreise gehören typischerweise die Anmeldung des Wohnsitzes, die Beantragung des Aufenthaltstitels und die Abstimmung mit dem Ausbildungsbetrieb dazu. Prüfen Sie Fristen und zuständige Ämter vor Ort.",
      en: "After arrival, typical steps include registering your address, applying for a residence permit and coordinating with the training company. Check local deadlines and responsible offices in advance.",
    },
    officialUrl: MAKE_IT_GERMANY_TRAINING_VISA_URL,
    linkLabel: {
      ru: "Make it in Germany: после прибытия в Германию",
      de: "Make it in Germany: Nach der Ankunft in Deutschland",
      en: "Make it in Germany: after arriving in Germany",
    },
  },
];

/** Ausdrücklicher Hinweis, dass die Guide-Inhalte keine individuelle Rechtsberatung ersetzen. */
export const guideDisclaimer: LocalizedText = {
  ru: "Важное примечание: этот обзор предназначен только для общей ориентации и не заменяет юридическую консультацию. Решающее значение имеют актуальные сведения ответственного германского представительства, ведомства по делам иностранцев и органа по признанию. Проверьте вашу индивидуальную ситуацию в официальных органах.",
  de: "Wichtiger Hinweis: Diese Übersicht dient ausschließlich der allgemeinen Orientierung und ersetzt keine Rechtsberatung. Verbindlich sind die aktuellen Angaben der zuständigen Auslandsvertretung, Ausländerbehörde und Anerkennungsstelle; lassen Sie Ihren individuellen Fall offiziell prüfen.",
  en: "Important: This overview is for general guidance only and is not legal advice. The current information from the responsible embassy, immigration authority and recognition body is binding; have your individual case checked officially.",
};

/** Neutrale reale Arbeitgeberbeispiele sowie genau eine eindeutig als Demo markierte Sponsored-Karte. */
export const employerCards: EmployerCard[] = [
  {
    id: "vivantes-berlin",
    name: "Vivantes",
    city: "Berlin",
    description: {
      ru: "Vivantes — принадлежащая земле Берлин группа клиник. Карточка является нейтральным реальным примером; актуальные места обучения и вакансии проверяйте на официальном сайте.",
      de: "Vivantes ist ein landeseigener Klinikverbund in Berlin. Die Karte ist ein neutrales reales Beispiel; aktuelle Ausbildungs- und Stellenangebote müssen auf der offiziellen Seite geprüft werden.",
      en: "Vivantes is a hospital group owned by the state of Berlin. This card is a neutral real-world example; current training places and vacancies must be checked on the official website.",
    },
    tags: [
      { ru: "Клиники", de: "Kliniken", en: "Hospitals" },
      { ru: "Берлин", de: "Berlin", en: "Berlin" },
      { ru: "Обучение и уход", de: "Ausbildung und Pflege", en: "Training and care" },
    ],
    sponsored: false,
    url: "https://www.vivantes.de/",
  },
  {
    id: "diakonie-deutschland",
    name: "Diakonie Deutschland",
    city: "Berlin",
    description: {
      ru: "Diakonie Deutschland — евангелический федеральный союз. Предложения по уходу и обучению предоставляются главным образом региональными диаконическими организациями и учреждениями; эта карточка не является обещанием вакансии.",
      de: "Diakonie Deutschland ist der evangelische Bundesverband. Pflege- und Ausbildungsangebote werden vor allem über regionale diakonische Werke und Einrichtungen vermittelt; diese Karte ist keine aktuelle Stellenzusage.",
      en: "Diakonie Deutschland is the Protestant federal association. Care and training opportunities are mainly provided through regional diaconal organisations and facilities; this card is not a current job offer.",
    },
    tags: [
      { ru: "Некоммерческий сектор", de: "Gemeinnützig", en: "Non-profit" },
      { ru: "Региональные учреждения", de: "Regionale Einrichtungen", en: "Regional facilities" },
      { ru: "Уход", de: "Pflege", en: "Care" },
    ],
    sponsored: false,
    url: "https://www.diakonie.de/",
  },
  {
    id: "awo-bundesverband",
    name: "AWO Bundesverband",
    city: "Berlin",
    description: {
      ru: "AWO — некоммерческий союз социального обеспечения. Конкретные места в уходе и обучении предлагаются через региональные подразделения и учреждения; наличие и условия проверяйте официально.",
      de: "Die AWO ist ein gemeinnütziger Wohlfahrtsverband. Konkrete Pflege- und Ausbildungsplätze werden über ihre regionalen Gliederungen und Einrichtungen angeboten; Verfügbarkeit und Bedingungen sind offiziell zu prüfen.",
      en: "The AWO is a non-profit welfare association. Specific care and training places are offered through its regional branches and facilities; availability and conditions must be checked officially.",
    },
    tags: [
      { ru: "Социальная работа", de: "Soziale Arbeit", en: "Social work" },
      { ru: "Региональные подразделения", de: "Regionale Gliederungen", en: "Regional branches" },
      { ru: "Обучение", de: "Ausbildung", en: "Training" },
    ],
    sponsored: false,
    url: "https://www.awo.org/",
  },
  {
    id: "demo-partner-employer-residence",
    name: "Partner-Arbeitgeber – Wohnheim inklusive",
    city: "Demo",
    description: {
      ru: "Только демо-карточка: эта запись вымышлена и специально отмечена как спонсируемая. Реального партнёрства с Mosta не существует; «включая общежитие» — вымышленное обещание, а не действительное предложение.",
      de: "Reine Demo-Karte: Dieser Eintrag ist frei erfunden und ausdrücklich als gesponsert markiert. Es besteht keine reale Partnerschaft mit Mosta; „Wohnheim inklusive“ ist ein fiktives Leistungsversprechen und kein tatsächliches Angebot.",
      en: "Demo card only: this entry is invented and explicitly marked as sponsored. There is no real partnership with Mosta; ‘residence hall included’ is a fictional promise, not an actual offer.",
    },
    tags: [
      { ru: "Демо", de: "Demo", en: "Demo" },
      { ru: "Вымышленное предложение", de: "Fiktives Angebot", en: "Fictional offer" },
      {
        ru: "Нет реального партнёрства",
        de: "Keine reale Partnerschaft",
        en: "No real partnership",
      },
    ],
    sponsored: true,
  },
];

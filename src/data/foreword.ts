import type { ForewordSection } from "@/types/modules";
import type { LocalizedText } from "@/types/domain";

/**
 * Redaktionelles Vorwort („Kapitel 0“): Kulturschock, Romantisierung und
 * Ressentiments – sachlich, deeskalierend, im Stil eines analytischen Essays.
 * Keine Rechts- oder Therapieberatung.
 */
export const forewordDisclaimer: LocalizedText = {
  de: "Dieser Text ist eine persönliche, redaktionelle Einordnung. Er ersetzt keine Rechtsberatung, keine Therapie und keine behördliche Auskunft. Bei Diskriminierung oder Konflikten wenden Sie sich an die zuständigen Stellen Ihres Betriebs oder an Beratungsangebote vor Ort.",
  en: "This text is a personal, editorial perspective. It does not replace legal advice, therapy or official information. In case of discrimination or conflict, contact the responsible office in your workplace or local counselling services.",
  ru: "Этот текст — личная редакционная позиция. Он не заменяет юридическую консультацию, терапию и официальную информацию. При дискриминации или конфликтах обращайтесь в ответственные службы вашего учреждения или в местные консультационные службы.",
};

export const forewordSections: ForewordSection[] = [
  {
    id: "warum",
    title: {
      de: "Warum dieses Vorwort",
      en: "Why this foreword",
      ru: "Зачем это предисловие",
    },
    paragraphs: [
      {
        de: "Viele Menschen kommen mit einem klaren Ziel nach Deutschland: eine Ausbildung in der Pflege, ein sicheres Einkommen, eine Perspektive. Was selten jemand vorher liest, ist die andere Seite des Umzugs: die Wochen, in denen alles fremd ist – die Sprache, die Regeln, die Blicke. Dieses Vorwort soll darüber sprechen, ohne zu beschönigen und ohne zu dramatisieren.",
        en: "Many people arrive in Germany with a clear goal: nursing training, a secure income, a future. What few read about beforehand is the other side of moving: the weeks when everything feels foreign – the language, the rules, the looks. This foreword wants to talk about that without sugar-coating and without dramatising.",
        ru: "Многие приезжают в Германию с чёткой целью: обучение уходу, стабильный доход, перспектива. О другой стороне переезда — о неделях, когда всё чужое: язык, правила, взгляды — заранее читают редко. Это предисловие хочет поговорить об этом, не приукрашивая и не драматизируя.",
      },
      {
        de: "Gleich vorweg: Nichts davon ist ein Grund, nicht zu kommen. Aber wer realistisch ankommt, ist besser gewappnet.",
        en: "One thing upfront: none of this is a reason not to come. But those who arrive realistically are better prepared.",
        ru: "Сразу оговоримся: ничто из этого не повод не ехать. Но тот, кто приезжает реалистом, лучше подготовлен.",
      },
    ],
  },
  {
    id: "kulturschock",
    title: {
      de: "Kulturschock: Direktheit, Pünktlichkeit, Datenschutz",
      en: "Culture shock: directness, punctuality, data protection",
      ru: "Культурный шок: прямота, пунктуальность, защита данных",
    },
    paragraphs: [
      {
        de: "Deutschland ist direkter, als viele gewohnt sind. „Nein“ wird oft ohne Umschweife gesagt, Kritik im Team ist sachlich gemeint, und „wie spät ist es wirklich?“ ist in der Pflege keine Floskel: Pünktlichkeit schützt Patienten und Kolleginnen. Das kann zuerst kühl wirken. Meist ist es das Gegenteil – Verlässlichkeit.",
        en: "Germany is more direct than many are used to. “No” is often said plainly, criticism in a team is meant objectively, and “what time is it really?” is no cliché in nursing: punctuality protects patients and colleagues. At first that can feel cold. Usually it is the opposite – reliability.",
        ru: "Германия прямее, чем многим привычно. «Нет» часто говорят открыто, замечания в коллективе преследуют деловую цель, а вопрос «который час на самом деле?» в уходе — не пустая фраза: пунктуальность защищает пациентов и коллег. Сначала это может казаться холодностью. Чаще всего это наоборот — надёжность.",
      },
      {
        de: "Auffällig ist auch der Datenschutz: Formulare, Einwilligungen, Schweigepflicht. Das wirkt bürokratisch, dient aber dem Schutz der Patienten – und Ihnen. In der Pflege sind Formalitäten (Übergaben, Dokumentationen) kein Selbstzweck, sondern Sicherung von Qualität.",
        en: "Data protection also stands out: forms, consents, confidentiality. That seems bureaucratic, but it protects patients – and you. In nursing, formalities (handovers, documentation) are not an end in themselves but a safeguard of quality.",
        ru: "Бросается в глаза и защита данных: формуляры, согласия, тайна. Это кажется бюрократией, но защищает пациентов — и вас. В уходе формальности (передачи смен, документация) — не самоцель, а гарантия качества.",
      },
      {
        de: "Die Arbeitskultur trennt Beruf und Privatleben stärker als in manchen Herkunftsländern. Pausen sind geschützt, Überstunden werden dokumentiert, „Dienst nach Vorschrift“ ist keine Beleidigung. Das kann befreiend wirken – oder ungewohnt streng. Beides ist normal.",
        en: "The working culture separates job and private life more strongly than in some countries of origin. Breaks are protected, overtime is documented, and “working to rule” is not an insult. That can feel liberating – or unusually strict. Both are normal.",
        ru: "Трудовая культура сильнее, чем во многих странах происхождения, отделяет работу от личной жизни. Перерывы защищены, сверхурочные документируются, а «работа строго по инструкции» — не оскорбление. Это может ощущаться освобождающе — или непривычно строго. И то и другое нормально.",
      },
    ],
  },
  {
    id: "romantisierung",
    title: {
      de: "Romantisierung – und ihre Gegenbilder",
      en: "Romanticisation – and its counter-images",
      ru: "Романтизация — и её оборотная сторона",
    },
    paragraphs: [
      {
        de: "Über Russland kursieren zwei extreme Bilder: das nostalgische (warme Sommer, Familienfeste, „früher war alles besser“) und das abschreckende (nur Chaos und Armut). Beides ist eine Verzerrung. Russland hat eine reiche Kultur, starke Familiennetzwerke und viele profesionales Arbeitswelten – und zugleich reale Alltagsprobleme, die Millionen Menschen täglich managen.",
        en: "Two extreme images circulate about Russia: the nostalgic (warm summers, family celebrations, “everything was better before”) and the deterrent (only chaos and poverty). Both are distortions. Russia has a rich culture, strong family networks and many professional workplaces – and at the same time real everyday problems that millions manage daily.",
        ru: "О России ходят две крайние картинки: ностальгическая (тёплые лета, семейные праздники, «раньше всё было лучше») и отпугивающая (только хаос и бедность). И то и другое — искажение. У России богатая культура, крепкие семейные связи и профессиональные рабочие миры — и одновременно реальные бытовые трудности, которые миллионы людей решают каждый день.",
      },
      {
        de: "Wenn Sie im Stationsalltag über „die Heimat“ sprechen, erlauben Sie sich und anderen beides: Stolz auf das, was war, und Neugier auf das, was ist. Beides gehört zu Ihnen – ohne dass eines das andere aufhebt.",
        en: "When you talk about “home” in everyday ward life, allow yourself and others both: pride in what was, and curiosity about what is. Both belong to you – neither cancels the other.",
        ru: "Когда в отделении разговариваете о «родине», позвольте себе и другим и то и другое: гордость за то, что было, и интерес к тому, что есть. И то и другое — ваше, и одно не отменяет другого.",
      },
    ],
  },
  {
    id: "ressentiments",
    title: {
      de: "Ressentiments und Missverständnisse – deeskalierend",
      en: "Resentment and misunderstandings – de-escalating",
      ru: "Неприязнь и недопонимания — как разряжать обстановку",
    },
    paragraphs: [
      {
        de: "Manchmal begegnen einem Vorurteile: „Ausländer nehmen uns die Wohnungen“, „die neue Kollegin versteht eh nichts“. Solche Sätze entstehen aus Druck – Wohnungsmarkt, Personalmangel, Überlastung – nicht aus böser Absicht. Reagieren Sie nicht mit Gegenvorwürfen, sondern mit Fakten und Grenzen: „Darüber spreche ich nicht so.“ oder: „Lassen Sie uns sachlich bleiben.“",
        en: "Sometimes you meet prejudice: “Foreigners take our flats”, “the new colleague doesn't understand anything anyway.” Such sentences come from pressure – housing market, staff shortages, overload – not from malice. Do not answer with counter-accusations, but with facts and boundaries: “I don't talk about it like that.” Or: “Let's stay factual.”",
        ru: "Иногда сталкиваешься с предубеждениями: «Иностранцы забирают наши квартиры», «новая коллега всё равно ничего не понимает». Такие фразы рождаются от давления — рынок жилья, нехватка кадров, перегрузка, — а не от злого умысла. Не отвечайте встречными обвинениями, а фактами и границами: «Я так об этом не говорю» или «Давайте по существу».",
      },
      {
        de: "Umgekehrt können auch eigene Vorurteile gegenüber Kolleginnen, Patienten oder Nachbarn hochkommen. Benennen Sie sie sich selbst zuerst – das ist keine Schwäche, sondern professionelle Reife. Hilfe holen ist Stärke: Praxisanleiterin, Betriebsrat, Vertrauensperson, externe Beratungsstellen.",
        en: "Conversely, your own prejudices towards colleagues, patients or neighbours may surface. Name them to yourself first – that is not weakness but professional maturity. Asking for help is strength: practice instructor, works council, confidant, external counselling services.",
        ru: "В свою очередь, могут всплывать и собственные предубеждения — к коллегам, пациентам, соседям. Признайте их сначала себе — это не слабость, а профессиональная зрелость. Просить помощи — это сила: инструктор практики, производственный совет, доверенное лицо, внешние консультационные службы.",
      },
      {
        de: "Diskriminierung ist kein Kavaliersdelikt. Dokumentieren Sie Vorfälle (Datum, Ort, Wortlaut), sprechen Sie die zuständige Stelle an und kennen Sie Ihre Rechte – das Allgemeine Gleichbehandlungsgesetz (AGG) schützt Beschäftigte. None of this is legal advice; consult the responsible bodies.",
        en: "Discrimination is not a trivial offence. Document incidents (date, place, wording), approach the responsible office and know your rights – the General Equal Treatment Act (AGG) protects employees. None of this is legal advice; consult the responsible bodies.",
        ru: "Дискриминация — не пустяк. Фиксируйте случаи (дата, место, формулировка), обращайтесь в ответственный орган и знайте свои права — Общий закон о равном обращении (AGG) защищает работников. Это не юридическая консультация; обращайтесь в компетентные службы.",
      },
    ],
  },
  {
    id: "realistischer-abschluss",
    title: {
      de: "Ein realistischer Abschluss",
      en: "A realistic conclusion",
      ru: "Реалистичное заключение",
    },
    paragraphs: [
      {
        de: "Deutschland wird nicht jeden Tag wie ein Paradies sein – und Russland war nicht nur schlecht. Beides stimmt. Der Umzug ist ein Projekt mit Höhen und Tiefen, und die Pflegeausbildung ist anspruchsvoll. Wer das erwartet, wird selten enttäuscht; wer Unterstützung sucht, findet sie in Schule, Praxis und Community.",
        en: "Germany will not be a paradise every day – and Russia was not only bad. Both are true. Moving is a project with highs and lows, and nursing training is demanding. Those who expect that are rarely disappointed; those who look for support will find it in school, practice and community.",
        ru: "Германия не будет каждый день раем — и Россия была не только плохой. И то и другое верно. Переезд — проект с подъёмами и спадами, а обучение уходу ответственно. Те, кто этого ожидает, редко разочаровываются; кто ищет поддержки, найдёт её в школе, на практике и в сообществе.",
      },
      {
        de: "Dieses Vorwort endet mit einer Bitte: Seien Sie geduldig mit sich selbst und anderen. Friede durch Pflege beginnt im Kleinen – mit einem klaren Satz, einer pünktlichen Übergabe, einem respektvollen „Nein“.",
        en: "This foreword ends with a request: be patient with yourself and with others. Peace through care begins small – with a clear sentence, a punctual handover, a respectful “no”.",
        ru: "Это предисловие заканчивается просьбой: будьте терпеливы к себе и к другим. Мир через заботу начинается с малого — с ясной фразы, пунктуальной передачи смены, уважительного «нет».",
      },
    ],
  },
];

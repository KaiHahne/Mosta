# Mosta

**Peace through care · Мир через заботу · Friede durch Pflege**

Mosta ist eine mobile zuerst gedacht Lern-PWA für russischsprachige angehende Pflegekräfte. Die App bereitet in zwölf Monaten auf Deutsch B2 für eine Pflegeausbildung in Deutschland vor (§ 16a AufenthG). Der MVP kommt ohne Konto, Tracking, Werbenetzwerke oder Dokumenten-Uploads aus.

## Start

Voraussetzungen: Node.js 22+ und npm 10+.

```bash
npm install
cp .env.example .env.local # optional; der MVP funktioniert auch ohne Werte
npm run dev
```

Die App läuft standardmäßig unter `http://localhost:3000`. Die UI-Sprache ist initial Russisch und kann jederzeit über den Sprachschalter auf Deutsch oder Englisch umgestellt werden. Die Skripte `dev`, `build` und `start` setzen plattformunabhängig `NEXT_TELEMETRY_DISABLED=1`; es wird keine Next.js-Telemetry gesendet.

```bash
npm run typecheck     # strikter TypeScript-Check
npm run lint          # ESLint, Warnungen gelten als Fehler
npm test              # Vitest Unit-/Smoke-Tests
npm run build         # Production Build
npm run check         # alle vier Prüfungen nacheinander
npm run format        # Prettier
npm run monitor:exams # Monitor als Dry Run
npm run monitor:exams -- --write # validierten Snapshot schreiben
```

## Ordnerübersicht

```text
src/
├── app/                 # App Router, Seiten, Route Error Boundaries und API-Routen
│   ├── api/chat/        # validierter Rollenspiel-Chat mit Mock-Fallback
│   ├── api/exams/       # filterbare Prüfungsdaten nach festem Vertrag
│   ├── ausbildung/     # propädeutisches Pflege-Modul
│   ├── haushalt/        # interaktiver Haushaltsrechner
│   ├── kalender/
│   ├── leben-in-deutschland/  # LiD-Vokabular, Quiz und Simulation
│   ├── offline/         # Offline-Hub mit Paket-Prüfung
│   ├── vorwort/         # redaktionelles Vorwort
│   ├── wegweiser/
│   └── einstellungen/
├── components/
│   ├── layout/          # Sidebar, mobile Navigation, Header, PWA-Registrierung
│   ├── learning/        # Curriculum, drei Lektionstypen und Modul-Links
│   ├── exams/           # Filter, Terminkarten und Alert-Einstellungen
│   ├── guide/           # §16a-Checkliste, Vorwort-Link und Arbeitgeberkarten
│   ├── ausbildung/      # Themenübersicht und Lektionen-Dialog
│   ├── lid/             # Vokabular-, Quiz- und Simulations-Ansicht
│   ├── foreword/        # Essay-Ansicht
│   ├── budget/          # Haushaltsrechner
│   ├── offline/         # Offline-Status und Paket-Check
│   ├── settings/        # Sprache, Tagesziel und Schema-Reset
│   └── ui/              # wiederverwendbare, zustandslose UI-Primitive
├── data/                # statische Curriculum-, Prüfungs-, Wegweiser-, Pflege-, LiD- und Vorwort-Daten
│   └── nursing/         # ein Datei pro Pflege-Themenfeld
├── i18n/                # zentrale DE/EN/RU-Wörterbücher inkl. Modul-Texte
├── lib/
│   ├── state/           # Store, Migrationen, Progress und Storage-Adapter mit Fallback-Kette
│   ├── validation/      # Zod-Schemas an allen externen/ persistenten Grenzen
│   ├── chat.ts          # deterministische Antworten und optionale Mistral-Anbindung
│   ├── exams.ts         # reine Filter- und Countdown-Logik
│   ├── nursing.ts       # Pflege-Modul-Logik (Checks, Fortschritt)
│   ├── lid.ts           # LiD-Filter, Auswertung und 33/17-Simulation
│   ├── budget.ts        # Haushaltsrechner: alle Annahmen zentral, reine Funktionen
│   ├── offline-package.ts  # Offline-Paket-Vertrag (Routen, Cache-Version) für SW + UI
│   ├── legacy-polyfills.ts  # minimale ES2019+-Shims für alte Safari/Android-WebViews
│   ├── errors.ts        # strukturierte, secret-freie API-Fehler
│   ├── format.ts        # Datums-, Relativzeit- und Euro-Formatierung
│   └── i18n.ts          # Übersetzungs- und Fallback-Helfer
├── types/               # Domain-, State-, API- und Modul-Verträge
scripts/
└── monitor-exams.ts     # isolierter Cronjob-/Scraper-Template-Einstieg
tests/                   # i18n-, Storage-, Filter-, Validierungs-, API- und Modul-Tests
public/
├── icons/               # lokal erzeugte PWA- und Apple-Icons
├── manifest.webmanifest
└── sw.js                # versionierter Same-Origin-Offline-Cache (Shell + Offline-Paket)
```

## Architektur

- **Next.js App Router + React Server Components:** statische Seiten und Daten werden auf dem Server gerendert. Nur interaktive Inseln sind Client Components.
- **Tailwind CSS + Lucide:** redaktionelles Elfenbein/Anthrazit mit sparsamem Economist-Rot, Haarlinien, Source Serif 4 (mit Kyrillisch) und IBM Plex Sans. `next/font` hostet die Schriften selbst; zur Laufzeit werden keine Google- oder anderen Drittanbieter-CDNs geladen.
- **Strikte Domain-Grenzen:** TypeScript im `strict`-Modus, zusätzliche Index-Prüfung und Zod-Validierung für Lessons, Examen, API-Eingaben und persistierten State. UI-Komponenten enthalten weder `fetch` noch rohe `localStorage`-Zugriffe.
- **Lokaler Store:** `useSyncExternalStore` bindet einen modularen Store an React. `src/lib/state/storage.ts` ist die einzige Web-Storage-Grenze. Schema-Version 2 unterstützt Migration von Version 1, Validierung, Wiederherstellung nach korrupten Daten und Reset. Unbekannte künftige Versionen bleiben unverändert und read-only; erst ein ausdrücklicher Reset darf sie ersetzen. Jede Action meldet zurück, ob das Persistieren wirklich erfolgreich war. Gespeichert werden nur Lernfortschritt, XP, Streak, Sprache, Tagesziel, Zielstadt, gemerkte Examen, Alert-Auswahl und Checklisten-Häkchen.
- **i18n-Fallbacks:** Russisch ist Standard. Fehlende Texte fallen über definierte Ketten auf EN/DE beziehungsweise die angeforderte Sprache zurück; Vollständigkeit wird zusätzlich durch Tests abgesichert.
- **Fehlerisolierung:** `error.tsx`, `global-error.tsx` und eine Komponenten-Boundary für Lektionen verhindern einen Totalabsturz. API-Fehler besitzen stabile Codes; Logs enthalten keine Request-Payloads oder Secrets.
- **Lerninteraktionen:** Vokabeln nutzen DE↔RU-Multiple-Choice, englische Glossare, optionale deutsche Gerätestimme und eine Wiederholungsrunde für Fehler. Cloze-Aufgaben bleiben strikt deutsch; Übersetzungen sind separat und aufgedeckte Lösungen keine XP geben. Rollenspiele starten auf Deutsch, bieten zuschaltbare Übersetzungen und nutzen bei Netzwerkfehlern denselben deterministischen Mock wie der Server.
- **PWA:** Web App Manifest, maskable Icons und ein Service Worker, der beim Installieren die HTML-Shells sowie deren referenzierte Next.js-Chunks, CSS-Dateien und Fonts precacht. Interne Links sind bewusst normale Dokument-Links, damit Offline-Navigation nicht von nicht gecachten RSC-Payloads abhängt. Statische Assets und das Offline-Paket sind cache-first, andere Seiten network-first mit Cache-Update; Cache-Writes werden abgewartet. `/api/*` und `/kalender` werden niemals gecacht. Install-Prompt und Offline-Bereitschaft werden aus dem tatsächlichen Worker-/Cache-Zustand abgeleitet. Der Worker wird nur im Production Build registriert.

## Module: Offline, Ausbildung, Leben in Deutschland, Vorwort, Haushalt

Fünf dedizierte Module erweitern den Lernpfad (verlinkt über die Modul-Karten auf `/` und die zweite Gruppe in der Sidebar):

- **`/offline` – Offline-Modus ohne Kalender:** sichtbarer Status-Banner („Offline-Modus aktiv – Kalender deaktiviert, lokaler Stand gesichert“) plus manueller Button „Offline-Paket prüfen/aktualisieren“. Der Button nutzt den Service Worker (`PRECACHE_OFFLINE_PACKAGE`-Message), fällt bei fehlendem Worker auf direktes Befüllen des Cache-Storage zurück und zeigt bei Fehlern einen klaren Fehler-Fallback. Das Offline-Paket (`src/lib/offline-package.ts`, gespiegelt in `public/sw.js`) umfasst `/`, `/offline`, `/ausbildung`, `/leben-in-deutschland`, `/vorwort`, `/haushalt`, `/wegweiser`, `/einstellungen` — **nicht** `/kalender` und **nie** `/api/*`. Cache-Versionierung über `CACHE_VERSION` (`mosta-shell-v3`, `mosta-offline-paket-v3`); alte Präfix-Caches werden beim Activate gelöscht. Auf `/kalender` blendet die App offline einen Deaktiviert-Hinweis ein und rendert keine Termine.
- **`/ausbildung` – Propädeutik Pflege:** zentrale Datenstruktur `src/data/nursing-curriculum.ts` (Aufteilung in `src/data/nursing/*.ts`, eine Datei pro Themenfeld). Fünf Themenfelder (Anatomie & Physiologie, Pflegeprozess & Vitalzeichen, Hygiene & Infektionsschutz, Kommunikation & Dokumentation, Rollen/Ethik/System) mit je zwei Lektionen. Jede Lektion enthält Lernziele, zweisprachiges Glossar (Fachbegriff + Alltagsformulierung), eine kurze Fallvignette und einen Multiple-Choice- oder Lückentext-Check. Fortschritt persistiert über den gemeinsamen Store (`completedLessonIds`, XP/Streak wie im Sprachkurs). Sichtbarer Abgrenzungs-/Haftungshinweis in DE/EN/RU (`nursingDisclaimer`): sprachliche Vorab-Vorbereitung, kein Ersatz für die Berufsfachschule, keine Vorab-Anerkennung, keine medizinische/rechtliche Beratung, keine Dosierungs-/Notfall-Rezepte.
- **`/leben-in-deutschland` – Vokabular, Fragen & Antworten:** zentrale Datenstruktur `src/data/lid.ts` mit Quellenhinweis auf den offiziellen BAMF-Gesamtfragenkatalog (300 allgemeine + 10 landesspezifische Fragen = 310 pro Bundesland). Alle Fragen sind als `origin: "auszug"` gekennzeichnete eigene Übungsformulierungen; ein Vollimport ist ein separater, rechtlich zu prüfender Schritt. UI mit Fach-/Politik-Vokabular (DE/RU/EN + Kurzdefinitionen), Quiz mit Bundesland-Filter (16 Länder + „alle“) und Prüfungssimulation im LiD-Stil (33 Fragen, bestanden ab 17 richtigen; Logik in `src/lib/lid.ts`, seeded und damit in Tests reproduzierbar; bei kleineren Pools wird die Bestehensgrenze proportional skaliert).
- **`/vorwort` – Essay (Kapitel 0):** `src/data/foreword.ts`, redaktionell im Economist-Stil, vollständig DE/EN/RU. Sachliche Einordnung von Kulturschock (Direktheit, Pünktlichkeit, Formalitäten, Datenschutz, Arbeitskultur), Romantisierung Russlands und Gegenbildern sowie Ressentiments/Missverständnissen im Stations- und Nachbarschaftsalltag — deeskalierend, ohne Rechts- oder Therapieberatung. Verlinkt als „Kapitel 0“ im Wegweiser.
- **`/haushalt` – Haushaltsrechner:** `src/lib/budget.ts` zentralisiert alle Annahmen (Steuer-Modell 2025, Sozialabgaben 2025 inkl. BBG, Mieten/Nebenkosten/Lebensmittel nach Stadt-Niveau, Rundfunkbeitrag, Deutschlandticket, Notgroschen-Regel). Zwei Presets (Ausbildung Pflegefachkraft vs. examinierte Pflegekraft) plus Steuerklasse, Stadt-Niveau, WG/eigene Wohnung, Deutschlandticket und Kinderlos-Zuschlag. Aufschlüsselung Brutto → Netto (Schätz-/Modellrechnung mit Disclaimer), Fixkosten, variable Kosten, Saldo und Notgroschen-Check. Reine Funktionen, per Unit-Tests abgesichert, vollständig offline nutzbar.

## Legacy- & Russland-Kompatibilität (Geräte & OS)

- **Browserslist (konservativ):** `package.json` -> `browserslist` zielt auf `ios_saf >= 12`, `safari >= 12`, `and_chr >= 60` (deckt Chromium-basierte OEM-Browser von Xiaomi/Redmi/Poco, Realme, Tecno, Honor sowie den Huawei/EMUI-Browser ab), `and_ff >= 60`, `and_uc >= 12`, `and_qq >= 10`, `op_mob >= 40`, `chrome >= 60`, `edge >= 79`, `firefox >= 60` und `last 2 versions`. Yandex Browser und Samsung Internet sind nicht mehr als eigene caniuse-Einträge vorhanden; als Chromium-basierte Browser werden sie über die `chrome`/`and_chr`-Floors abgedeckt. Next.js/SWC transpiliert das Client-JS gegen diese Ziele (optional chaining/nullish coalescing werden entfernt; async/await bleibt, da Safari 11+ es nativ kann).
- **Polyfills:** `src/lib/legacy-polyfills.ts` (Import als erstes in `src/app/layout.tsx`) shimt gezielt `Array.prototype.at`, `Object.fromEntries`, `Array.prototype.flat`, `String.prototype.replaceAll`, `String.prototype.matchAll` und `Promise.allSettled` per Feature-Detection — ohne core-js. `public/sw.js` ist bewusst ES2015+ ohne `?.`/`??`/`matchAll` geschrieben, damit ältere Safari-Service-Worker ihn parsen können.
- **Storage-Fallback-Kette:** `createStorageAdapter` in `src/lib/state/storage.ts` kapselt `localStorage -> In-Memory`. Lese-/Schreibfehler (QuotaExceededError, SecurityError im Private Mode) schalten dauerhaft auf den In-Memory-Layer um; der neue Runtime-Status `"memory"` wird im Banner und in den Einstellungen angezeigt ("nur dieser Tab"). Schema-Validierung und Reparatur-Reset bleiben unverändert; explizit injizierte Test-Storages bleiben strict (keine stille Fallback-Kette in Tests).
- **Keine externen Fonts/CDNs/Tracker zur Laufzeit:** Schriften werden via `next/font` beim Build selbst gehostet; es gibt keine CDN-, Analytics- oder Tracking-Requests. Siehe `.env.example`/`next.config.ts` (enge Security-Header, `Permissions-Policy`).
- **Verbleibende iOS/Safari-Einschränkungen (bekannte Grenzen):** Tailwind CSS v4 nutzt intern CSS-Features wie `color-mix()` (Opacity-Modifier wie `bg-accent/5`), `@property` und `backdrop-filter`, die erst ab Safari ~16.2/15 voll unterstützt werden. Auf iOS 12–15 funktionieren Layout, Farben (als Vollton-Variablen) und alle Interaktionen; dezente Verläufe/Transparenzen können dort fehlen. `dvh`-Höhen (`min-h-dvh`) werden von sehr alten WebViews ignoriert — die App nutzt zusätzlich `min-h-screen`-Fallbacks bzw. statische Höhen. Service Worker (iOS 11.3+) ist Voraussetzung für echtes Offline; ohne Worker läuft die App online normal, der Offline-Hub meldet dann „eingeschränkt“. `Intl.NumberFormat` mit Währung wird ab Safari 10 unterstützt. Diese Punkte sind bewusst dokumentiert statt mit einem Polyfill-Overhead erkauft zu werden.

## Umgebungsvariablen

Siehe `.env.example`. Alle Werte sind optional.

| Variable              | Zweck                                                                                                       |
| --------------------- | ----------------------------------------------------------------------------------------------------------- |
| `MISTRAL_API_KEY`     | Aktiviert serverseitig echte Chat-Antworten. Ohne Schlüssel antwortet das realistische lokale Dialogskript. |
| `MISTRAL_MODEL`       | Optionales Mistral-Modell, Standard `mistral-small-latest`.                                                 |
| `MISTRAL_API_URL`     | Optionaler API-Endpunkt; Standard ist die offizielle Mistral-Chat-Completions-URL.                          |
| `EXAM_SOURCE_URL`     | Optionaler HTTP-Endpunkt für das Monitor-Skript, der exakt den `/api/exams`-Snapshot-Vertrag liefert.       |
| `EXAM_MONITOR_SECRET` | Optionales Bearer-Token ausschließlich für den serverseitigen Monitor.                                      |

Niemals Secrets mit `NEXT_PUBLIC_` präfixen. Chat-Nachrichten sollen keine Gesundheits-, Ausweis- oder sonstigen sensiblen Daten enthalten.

## Integrationspunkte und Grenzen des MVP

- **Prüfungstermine:** Die mitgelieferten Termine sind ausdrücklich gekennzeichnete Demonstrationsdaten, keine Live-Zusagen der Anbieter. `/api/exams` besitzt bereits Filtervalidierung und einen stabilen Response-Vertrag. `scripts/monitor-exams.ts` validiert einen optionalen entfernten Snapshot mit zehn Sekunden Timeout und schreibt ihn bei `--write` atomar nach `scripts/output/exams.json`. Für einen späteren Cronjob kann `readSource` durch Playwright ersetzt werden; die Zod-Grenze bleibt bestehen. Vor einem Live-Betrieb müssen offizielle Quellen, Nutzungsbedingungen, robots-Regeln und Aktualisierungsintervalle geprüft werden.
- **Push-Alert:** Der Schalter speichert die gewünschte Stadt und das Niveau ausschließlich lokal. Er versendet im MVP keine Push-Nachrichten und verspricht keine echte Platzverfügbarkeit. Für echten Push wären eine separate Einwilligung, ein Push-Provider und ein serverseitiger Monitor nötig.
- **Chat:** Ohne `MISTRAL_API_KEY`, bei Timeout/Fehler oder offline antwortet ein gemeinsames deterministisches Skript mit priorisierten Intents und Zahlwort-Grenzen. Client-4xx-Fehler werden nicht verschluckt. Die Antwort enthält `source: "mock" | "mistral"`, damit der Modus im UI sichtbar bleibt. Das Rollenspiel ersetzt keine medizinische oder sprachliche Prüfungsberatung.
- **Wegweiser:** Die Checkliste ist eine allgemeine Orientierung und keine Rechtsberatung. Verbindlich sind die offiziellen Stellen und die jeweils aktuelle Rechtslage. Arbeitgeberkarten sind redaktionelle Beispiele; eine etwaige Sponsoring-Karte ist als Demo gekennzeichnet und behauptet keine reale Partnerschaft.

## Troubleshooting / Reparieren

### Build oder Schriften

- **Node-/Next-Fehler:** Node 22+ verwenden, `node_modules` und `.next` löschen, danach `npm install` und `npm run build` erneut ausführen.
- **ESLint-Version:** Version 9.39.5 ist bewusst gepinnt, weil die Plugins aus `eslint-config-next` 16.5.3 ESLint 10 derzeit nicht als Peer akzeptieren. Die Deprecation-Meldung von npm ist bekannt; vor einem Upgrade zuerst Next.js und die Plugin-Peer-Bereiche aktualisieren und nicht mit `--force` installieren.
- **Font-Download schlägt beim Build fehl:** Die Build-Umgebung benötigt einmalig Zugriff auf Google Fonts, damit `next/font/google` die Dateien selbst hosten kann. Anschließend werden sie aus `.next` ausgeliefert. Kein Laufzeit-CDN als Workaround einbauen; bei restriktiver CI die Font-Dateien lokal unter `public` oder `src/app` bereitstellen und `next/font/local` verwenden.
- **Tailwind-Klassen fehlen:** `src/app/globals.css` muss `@import "tailwindcss"` enthalten und `postcss.config.mjs` das Plugin `@tailwindcss/postcss` laden.

### Sprachschalter oder andere Buttons reagieren im DEV-Modus nicht

- Mosta über `http://localhost:3000` **oder** `http://127.0.0.1:3000` öffnen. Next.js blockiert DEV-Ressourcen bei einer anderen Origin standardmäßig; dadurch kann die Hydration ausbleiben, obwohl die Seite sichtbar ist. Beide Loopback-Hosts sind in `next.config.ts` freigegeben.
- Für einen Test von einem anderen Gerät im selben Netz in `.env.local` genau einen Hostnamen eintragen, zum Beispiel `MOSTA_DEV_ORIGIN=192.168.1.20` – ohne `http://` und ohne Port. Anschließend `npm run dev` neu starten. Es wird bewusst kein Wildcard für das gesamte LAN freigegeben.
- Für Mobil- und Offline-Tests ist der Production-Modus die robustere Alternative: `npm run build && npm run start`. Prüfen, welcher Host im Browser steht; gemischte Aufrufe über `localhost`, `127.0.0.1` und die LAN-IP haben getrennte Browser-Speicher.

### API und Chat

- **HTTP 400 `VALIDATION_ERROR`:** Request gegen `ChatRequest` beziehungsweise die Query-Schemas in `src/lib/validation` prüfen. Chat-Nachrichten sind auf 500 Zeichen und zwölf History-Einträge begrenzt.
- **HTTP 404 `SCENARIO_NOT_FOUND`:** `scenarioId` muss zu einer Lektion mit `type: "roleplay"` aus `src/data/curriculum.ts` gehören.
- **Chat antwortet trotz Key mit `source: "mock"`:** Das ist der absichtliche Fallback bei Timeout, ungültiger Upstream-Antwort oder Authentifizierungsfehler. Server-Logs enthalten nur den Fehlercode. Key, Modell und Endpunkt in `.env.local` prüfen; den Key niemals an den Client geben.
- **Monitor meldet Schemafehler:** Snapshot mit `examTermSchema` vergleichen. IDs müssen eindeutig sein, Deadlines vor dem Examen liegen und Booking-Links HTTPS verwenden. Rohdaten nicht ungeprüft in `src/data` überschreiben.

### Lokaler State

- **Alte oder korrupte Daten:** Die App ersetzt ungültige Payloads durch den Standardzustand und zeigt einen Speicher-Hinweis. Unter Einstellungen kann der Reset jederzeit manuell ausgelöst werden. Es werden keine Rohdaten in Logs ausgegeben.
- **Fortschritt bleibt nicht erhalten:** Privater Modus, blockierte Website-Daten oder ein ausgeschöpftes Speicherquota schalten über die Fallback-Kette (`localStorage -> In-Memory`) auf den Arbeitsspeicher um; der Status „memory“ wird in Banner und Einstellungen angezeigt, Daten überleben dann nur den Tab. Ohne jeglichen Speicher (SSR/Tests) meldet die App weiterhin `error`. Erfolgsmeldungen erscheinen nur nach bestätigtem Schreibzugriff.
- **Neuere Schema-Version:** Daten mit einem künftigen `schemaVersion`-Wert werden nicht überschrieben. Die App ist dann read-only und zeigt einen Hinweis. Nach einem App-Update erneut laden; anderenfalls bewusst über Einstellungen zurücksetzen.
- **Reset hängt oder alte Ansicht bleibt:** Einmal alle Website-Daten für die Origin löschen und neu laden. Der formale Reset erfolgt über `resetAppState`; nicht einzelne Keys in Komponenten löschen.
- **Cross-Tab-Konflikt:** Der Store verarbeitet `storage`-Events. Beim erklärten Reset oder einer Schema-Migration alle offenen Mosta-Tabs neu laden.

### Offline / Service Worker

- Änderungen erscheinen im Development bewusst ohne Service-Worker-Cache. Für einen PWA-Test `npm run build && npm run start` verwenden.
- Nach einem Deployment harte Navigation oder in den Browser-Entwicklertools „Update on reload“ aktivieren. Bei hartnäckigem altem Cache die Cache-Version in `public/sw.js` erhöhen und Website-Daten einmal löschen.
- Offline sind die acht Routen des Offline-Pakets (`/`, `/offline`, `/ausbildung`, `/leben-in-deutschland`, `/vorwort`, `/haushalt`, `/wegweiser`, `/einstellungen`) samt referenzierter Chunks, CSS und Fonts cache-first verfügbar. `/kalender` und `/api/*` werden niemals gecacht; im Offline-Pfad zeigt der Kalender nur einen Deaktiviert-Hinweis, Live-Termine werden weder gecacht noch angezeigt. Auf `/offline` lässt sich das Paket manuell über „Offline-Paket prüfen/aktualisieren“ neu cachen (Service-Worker-Message mit direktem Cache-Fallback und Fehler-Fallback). Die Einstellung „Offline bereit“ wird erst bei aktivem Worker und nachweislich gecachten Build-Assets angezeigt. Chat-APIs und echte Prüfungsaktualisierungen benötigen eine Verbindung; der gemeinsame Mock-Chat und alle Modul-Inhalte laufen lokal weiter.
- **Cache-Version ändern:** `CACHE_VERSION` in `public/sw.js` und `OFFLINE_PACKAGE_VERSION` in `src/lib/offline-package.ts` gemeinsam erhöhen, damit Shell und Offline-Paket konsistent versioniert bleiben.

## Datenschutz und Reparierbarkeit

Es gibt kein Login, keine Analytics, keine Werbenetzwerke, keinen Dokumenten-Upload und keine Übertragung des lokalen Lernstands. Die optionale Chat-Anbindung verarbeitet ausschließlich die ausdrücklich eingegebene Lernnachricht serverseitig. Kleine Module, zentrale Schemas, reine Filter-/Progress-Funktionen und Tests an den Migrations- und Datengrenzen halten die App wartbar.

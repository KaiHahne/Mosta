import type { Locale } from "@/types/domain";

/** Settings, storage recovery, installable PWA and offline copy. */
export const settingsEntries = {
  "settings.eyebrow": {
    ru: "Ваши предпочтения",
    en: "Your preferences",
    de: "Deine Einstellungen",
  },
  "settings.title": { ru: "Настройки", en: "Settings", de: "Einstellungen" },
  "settings.description": {
    ru: "Настройте язык, дневную цель и локальные данные приложения.",
    en: "Manage your language, daily goal and local app data.",
    de: "Verwalte deine Sprache, dein Tagesziel und deine lokalen App-Daten.",
  },
  "settings.subtitle": {
    ru: "Приложение подстроится под ваш ритм.",
    en: "Make the app fit your rhythm.",
    de: "Passe die App an deinen Rhythmus an.",
  },
  "settings.language": {
    ru: "Язык интерфейса",
    en: "Interface language",
    de: "Sprache der Oberfläche",
  },
  "settings.languageDescription": {
    ru: "Выберите язык для меню, подсказок и сообщений.",
    en: "Choose the language for menus, hints and messages.",
    de: "Wähle die Sprache für Menüs, Hinweise und Meldungen.",
  },
  "settings.languages": {
    ru: "Доступные языки",
    en: "Available languages",
    de: "Verfügbare Sprachen",
  },
  "settings.language.ru": { ru: "Русский", en: "Russian", de: "Russisch" },
  "settings.language.en": { ru: "Английский", en: "English", de: "Englisch" },
  "settings.language.de": { ru: "Немецкий", en: "German", de: "Deutsch" },
  "settings.dailyGoal": { ru: "Дневная цель", en: "Daily goal", de: "Tagesziel" },
  "settings.dailyGoalDescription": {
    ru: "Сколько минут вы хотите заниматься в обычный день?",
    en: "How many minutes would you like to practise on a typical day?",
    de: "Wie viele Minuten möchtest du an einem normalen Tag üben?",
  },
  "settings.dailyGoalHint": {
    ru: "Цель можно изменить в любой момент.",
    en: "You can change your goal at any time.",
    de: "Du kannst dein Ziel jederzeit ändern.",
  },
  "settings.dailyGoal.45": {
    ru: "45 минут в день",
    en: "45 minutes per day",
    de: "45 Minuten pro Tag",
  },
  "settings.dailyGoal.60": {
    ru: "60 минут в день",
    en: "60 minutes per day",
    de: "60 Minuten pro Tag",
  },
  "settings.dailyGoal.90": {
    ru: "90 минут в день",
    en: "90 minutes per day",
    de: "90 Minuten pro Tag",
  },
  "settings.dailyGoalOption": {
    ru: "{{minutes}} минут в день",
    en: "{{minutes}} minutes per day",
    de: "{{minutes}} Minuten pro Tag",
  },
  "settings.minutes": { ru: "минут", en: "minutes", de: "Minuten" },
  "settings.reset": {
    ru: "Сбросить прогресс",
    en: "Reset progress",
    de: "Fortschritt zurücksetzen",
  },
  "settings.resetProgress": {
    ru: "Сбросить все данные",
    en: "Reset all data",
    de: "Alle Daten zurücksetzen",
  },
  "settings.resetTitle": { ru: "Начать заново?", en: "Start again?", de: "Neu beginnen?" },
  "settings.resetDescription": {
    ru: "Будут удалены XP, серия, завершённые уроки, сохранённые термины и отметки контрольного списка.",
    en: "This removes XP, your streak, completed lessons, saved dates and checklist ticks.",
    de: "Dabei werden XP, Lernserie, abgeschlossene Lektionen, gemerkte Termine und Häkchen der Checkliste gelöscht.",
  },
  "settings.resetConfirmation": {
    ru: "Это действие нельзя отменить. Вы уверены?",
    en: "This action cannot be undone. Are you sure?",
    de: "Diese Aktion kann nicht rückgängig gemacht werden. Bist du sicher?",
  },
  "settings.resetConfirm": {
    ru: "Да, сбросить всё",
    en: "Yes, reset everything",
    de: "Ja, alles zurücksetzen",
  },
  "settings.resetCancel": { ru: "Отмена", en: "Cancel", de: "Abbrechen" },
  "settings.resetSuccess": {
    ru: "Прогресс и настройки сброшены.",
    en: "Progress and settings have been reset.",
    de: "Fortschritt und Einstellungen wurden zurückgesetzt.",
  },
  "settings.resetError": {
    ru: "Сброс не удалось выполнить. Попробуйте ещё раз.",
    en: "The reset could not be completed. Please try again.",
    de: "Das Zurücksetzen konnte nicht abgeschlossen werden. Bitte versuche es erneut.",
  },
  "settings.storage": { ru: "Локальное хранилище", en: "Local storage", de: "Lokaler Speicher" },
  "settings.storageTitle": {
    ru: "Ваши данные на этом устройстве",
    en: "Your data on this device",
    de: "Deine Daten auf diesem Gerät",
  },
  "settings.storageDescription": {
    ru: "Прогресс и настройки хранятся только в локальном хранилище браузера.",
    en: "Progress and settings are stored only in this browser’s local storage.",
    de: "Fortschritt und Einstellungen werden nur im lokalen Speicher dieses Browsers abgelegt.",
  },
  "settings.storageStatus": {
    ru: "Состояние хранилища",
    en: "Storage status",
    de: "Speicherstatus",
  },
  "settings.storage.loading": {
    ru: "Загружаем локальные данные…",
    en: "Loading local data…",
    de: "Lokale Daten werden geladen…",
  },
  "settings.storage.ready": {
    ru: "Локальное сохранение активно.",
    en: "Local saving is active.",
    de: "Lokales Speichern ist aktiv.",
  },
  "settings.storage.recovered": {
    ru: "Повреждённые данные были заменены безопасными настройками по умолчанию.",
    en: "Invalid stored data was replaced with safe default settings.",
    de: "Ungültige gespeicherte Daten wurden durch sichere Standardwerte ersetzt.",
  },
  "settings.storage.memory": {
    ru: "Локальное хранилище недоступно (приватный режим или переполнение). Данные хранятся только в оперативной памяти этой вкладки.",
    en: "Local storage is unavailable (private mode or quota). Data is kept in memory for this tab only.",
    de: "Lokaler Speicher ist nicht verfügbar (Privatmodus oder Kontingent). Daten liegen nur im Arbeitsspeicher dieses Tabs.",
  },
  "settings.storageMemory": {
    ru: "Включена резервная память: локальное хранилище браузера недоступно, поэтому прогресс хранится только в оперативной памяти и исчезнет при закрытии вкладки.",
    en: "In-memory fallback active: the browser's local storage is unavailable, so progress is kept in memory only and is lost when the tab closes.",
    de: "Arbeitsspeicher-Fallback aktiv: Der lokale Browserspeicher ist nicht verfügbar, daher liegt der Fortschritt nur im Arbeitsspeicher und geht beim Schließen des Tabs verloren.",
  },
  "settings.storageRecovered": {
    ru: "Хранилище восстановлено с безопасными настройками по умолчанию.",
    en: "Storage was recovered with safe default settings.",
    de: "Der Speicher wurde mit sicheren Standardwerten wiederhergestellt.",
  },
  "settings.storageRecovery": {
    ru: "Восстановление хранилища",
    en: "Storage recovery",
    de: "Speicherwiederherstellung",
  },
  "settings.storageRecoveryDescription": {
    ru: "Если сохранённые данные нечитаемы, приложение использует проверенные значения по умолчанию и не показывает повреждённое содержимое.",
    en: "If stored data is unreadable, the app uses validated defaults and never displays damaged content.",
    de: "Wenn gespeicherte Daten unlesbar sind, nutzt die App geprüfte Standardwerte und zeigt keine beschädigten Inhalte an.",
  },
  "settings.storageError": {
    ru: "Не удалось прочитать или записать локальные данные.",
    en: "Local data could not be read or written.",
    de: "Lokale Daten konnten nicht gelesen oder geschrieben werden.",
  },
  "settings.storageUnavailable": {
    ru: "Локальное хранилище недоступно. Прогресс может не сохраниться.",
    en: "Local storage is unavailable. Progress may not be saved.",
    de: "Der lokale Speicher ist nicht verfügbar. Fortschritt wird möglicherweise nicht gespeichert.",
  },
  "settings.storageUnsupported": {
    ru: "Сохранённые данные принадлежат более новой версии Mosta и не были перезаписаны. Обновите приложение или явно сбросьте данные в настройках.",
    en: "The stored data belongs to a newer Mosta version and was not overwritten. Update the app or explicitly reset the data in Settings.",
    de: "Die gespeicherten Daten stammen aus einer neueren Mosta-Version und wurden nicht überschrieben. Aktualisiere die App oder setze die Daten in den Einstellungen ausdrücklich zurück.",
  },
  "settings.storageLocal": {
    ru: "Без аккаунта и без передачи прогресса на сервер.",
    en: "No account and no progress sent to a server.",
    de: "Ohne Konto und ohne Übertragung deines Fortschritts an einen Server.",
  },
  "settings.privacy": { ru: "Конфиденциальность", en: "Privacy", de: "Datenschutz" },
  "settings.privacyDescription": {
    ru: "Вы контролируете данные на своём устройстве и можете удалить их в любой момент.",
    en: "You control the data on your device and can delete it at any time.",
    de: "Du behältst die Kontrolle über die Daten auf deinem Gerät und kannst sie jederzeit löschen.",
  },
  "settings.save": {
    ru: "Сохранить настройки",
    en: "Save settings",
    de: "Einstellungen speichern",
  },
  "settings.saved": {
    ru: "Настройки сохранены.",
    en: "Settings saved.",
    de: "Einstellungen gespeichert.",
  },
  "pwa.title": {
    ru: "Mosta на вашем устройстве",
    en: "Mosta on your device",
    de: "Mosta auf deinem Gerät",
  },
  "pwa.install": { ru: "Установить приложение", en: "Install app", de: "App installieren" },
  "pwa.installTitle": { ru: "Установить Mosta", en: "Install Mosta", de: "Mosta installieren" },
  "pwa.installDescription": {
    ru: "Открывайте учебный путь быстрее и читайте сохранённые материалы офлайн.",
    en: "Open your learning path faster and read saved materials offline.",
    de: "Öffne deinen Lernpfad schneller und lies gespeicherte Inhalte offline.",
  },
  "pwa.installed": { ru: "Приложение установлено", en: "App installed", de: "App installiert" },
  "pwa.installUnavailable": {
    ru: "Установка пока недоступна в этом браузере.",
    en: "Installation is not available in this browser yet.",
    de: "Die Installation ist in diesem Browser derzeit nicht verfügbar.",
  },
  "pwa.offlineReady": {
    ru: "Приложение готово к офлайн-работе.",
    en: "The app is ready for offline use.",
    de: "Die App ist für die Offline-Nutzung bereit.",
  },
  "pwa.preparing": {
    ru: "Офлайн-кэш готовится. Откройте приложение ещё раз после первой полной загрузки.",
    en: "The offline cache is being prepared. Reopen the app after the first full load.",
    de: "Der Offline-Cache wird vorbereitet. Öffne die App nach dem ersten vollständigen Laden erneut.",
  },
  "pwa.offline": { ru: "Офлайн-режим", en: "Offline mode", de: "Offline-Modus" },
  "pwa.online": { ru: "Снова онлайн", en: "Back online", de: "Wieder online" },
  "pwa.updateAvailable": {
    ru: "Доступна новая версия Mosta.",
    en: "A new version of Mosta is available.",
    de: "Eine neue Version von Mosta ist verfügbar.",
  },
  "pwa.update": { ru: "Обновить", en: "Update", de: "Aktualisieren" },
  "pwa.later": { ru: "Позже", en: "Later", de: "Später" },
  "pwa.dismiss": { ru: "Скрыть", en: "Dismiss", de: "Ausblenden" },
  "offline.title": { ru: "Вы не в сети", en: "You are offline", de: "Du bist offline" },
  "offline.description": {
    ru: "Сохранённые уроки и настройки остаются доступными.",
    en: "Saved lessons and settings remain available.",
    de: "Gespeicherte Lektionen und Einstellungen bleiben verfügbar.",
  },
  "offline.message": {
    ru: "Соединение отсутствует. Некоторые данные могут быть неактуальными.",
    en: "There is no connection. Some information may be out of date.",
    de: "Es besteht keine Verbindung. Einige Informationen sind möglicherweise nicht aktuell.",
  },
  "offline.banner": {
    ru: "Офлайн: показаны сохранённые данные.",
    en: "Offline: showing saved data.",
    de: "Offline: gespeicherte Daten werden angezeigt.",
  },
  "offline.retry": { ru: "Проверить соединение", en: "Check connection", de: "Verbindung prüfen" },
  "offline.backOnline": {
    ru: "Соединение восстановлено.",
    en: "Connection restored.",
    de: "Verbindung wiederhergestellt.",
  },
  "offline.someFeatures": {
    ru: "Обновления экзаменов и новые ответы в ролевой игре требуют подключения.",
    en: "Exam updates and new roleplay replies require a connection.",
    de: "Prüfungsupdates und neue Rollenspiel-Antworten erfordern eine Verbindung.",
  },
  "offline.cachedContent": {
    ru: "Сохранённый контент",
    en: "Saved content",
    de: "Gespeicherte Inhalte",
  },
} as const satisfies Record<string, Partial<Record<Locale, string>>>;

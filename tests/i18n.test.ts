import { describe, expect, it } from "vitest";

import { DEFAULT_LOCALE, dictionaries, localize, translate, translationKeys } from "@/lib/i18n";
import { LOCALES } from "@/types/domain";

describe("central i18n dictionaries", () => {
  it("uses Russian as the default and provides every key in every locale", () => {
    expect(DEFAULT_LOCALE).toBe("ru");
    expect(translationKeys.length).toBeGreaterThan(100);
    for (const key of translationKeys) {
      for (const locale of LOCALES) {
        const value = dictionaries[locale][key];
        expect(value, `${locale}:${key}`).toBeTypeOf("string");
        expect(value?.trim(), `${locale}:${key}`).not.toBe("");
      }
    }
  });

  it("interpolates numeric and string variables", () => {
    expect(translate("en", "dashboard.streakValue", { count: 3 })).toContain("3");
    expect(translate("de", "curriculum.monthLabel", { number: 12 })).toContain("12");
  });

  it("uses the documented RU to EN to DE content fallback", () => {
    expect(localize({ en: "English", de: "Deutsch" }, "ru")).toBe("English");
    expect(localize({ de: "Deutsch" }, "ru")).toBe("Deutsch");
    expect(localize({ ru: "Русский", en: "English" }, "ru")).toBe("Русский");
  });

  it("falls back for a missing UI entry and restores the dictionary", () => {
    const original = dictionaries.ru["app.motto"];
    dictionaries.ru["app.motto"] = undefined;
    try {
      expect(translate("ru", "app.motto")).toBe(dictionaries.en["app.motto"]);
    } finally {
      dictionaries.ru["app.motto"] = original;
    }
  });

  it("preserves unknown placeholders instead of silently dropping them", () => {
    expect(translate("en", "dashboard.streakValue", {})).toContain("{{count}}");
  });
});

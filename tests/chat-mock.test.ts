import { describe, expect, it } from "vitest";

import { lessons } from "@/data/curriculum";
import { findRoleplayScenario, getMockChatResponse } from "@/lib/chat-mock";
import { LOCALES, type RoleplayLesson } from "@/types/domain";

const roleplays = lessons.filter((lesson): lesson is RoleplayLesson => lesson.type === "roleplay");

describe("deterministic roleplay intent matching", () => {
  it("prioritises vital signs over the standalone emergency number", () => {
    const scenario = findRoleplayScenario("m08-roleplay-doctor-deterioration");
    expect(scenario).toBeDefined();
    if (!scenario) return;
    const vitalMessage = scenario.suggestions[1]?.de ?? "Puls 112";
    expect(getMockChatResponse(scenario, vitalMessage)).toBe(scenario.responses[2]);
    expect(getMockChatResponse(scenario, "Ich alarmiere den Rettungsdienst über 112.")).toBe(
      scenario.responses[0],
    );
    expect(getMockChatResponse(scenario, "Puls 1120")).not.toBe(scenario.responses[0]);
  });

  it("prioritises a summary intent over a mentioned mobility topic", () => {
    const scenario = findRoleplayScenario("m12-roleplay-goethe-patient-conversation");
    expect(scenario).toBeDefined();
    if (!scenario) return;
    const summary = scenario.suggestions[2]?.de ?? "Zusammenfassend zur Mobilität";
    expect(getMockChatResponse(scenario, summary)).toBe(scenario.responses[2]);
  });

  it("matches every prepared suggestion in every supported language", () => {
    for (const scenario of roleplays) {
      for (const suggestion of scenario.suggestions) {
        for (const locale of LOCALES) {
          expect(
            getMockChatResponse(scenario, suggestion[locale]),
            `${scenario.id}:${locale}`,
          ).toBeDefined();
        }
      }
    }
  });
});

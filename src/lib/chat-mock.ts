import { lessons } from "@/data/curriculum";
import { localize } from "@/lib/i18n";
import type { ChatRequest } from "@/types/api";
import type { RoleplayLesson, RoleplayResponse } from "@/types/domain";

/** Find a client-safe scripted scenario without importing server model code. */
export function findRoleplayScenario(scenarioId: string): RoleplayLesson | undefined {
  const lesson = lessons.find((item) => item.id === scenarioId);
  return lesson?.type === "roleplay" ? lesson : undefined;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Score specific intents higher; numeric keywords must be standalone values. */
function keywordScore(message: string, keyword: string): number {
  const normalized = keyword.trim().toLocaleLowerCase();
  if (!normalized) return 0;
  if (/^\d+$/.test(normalized)) {
    const pattern = new RegExp(`(^|\\D)${escapeRegExp(normalized)}(?=\\D|$)`, "u");
    return pattern.test(message) ? normalized.length : 0;
  }
  return message.includes(normalized) ? normalized.length : 0;
}

/** Choose the strongest keyword intent deterministically, retaining order on ties. */
export function getMockChatResponse(
  scenario: RoleplayLesson,
  message: string,
): RoleplayResponse | undefined {
  const normalizedMessage = message.toLocaleLowerCase();
  let bestResponse: RoleplayResponse | undefined;
  let bestScore = 0;
  for (const response of scenario.responses) {
    const keywordBest = Math.max(
      0,
      ...response.keywords.map((keyword) => keywordScore(normalizedMessage, keyword)),
    );
    const score = keywordBest > 0 ? (response.priority ?? 0) * 1_000 + keywordBest : 0;
    if (score > bestScore) {
      bestResponse = response;
      bestScore = score;
    }
  }
  return bestResponse;
}

/** Shared deterministic fallback for both the server route and offline client. */
export function getMockChatReply(scenario: RoleplayLesson, request: ChatRequest): string {
  const match = getMockChatResponse(scenario, request.message);
  return localize(match?.reply ?? scenario.fallbackReply, request.locale);
}

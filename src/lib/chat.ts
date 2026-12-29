import { z } from "zod";

import { findRoleplayScenario, getMockChatReply } from "@/lib/chat-mock";
import { AppError } from "@/lib/errors";
import { localize } from "@/lib/i18n";
import type { ChatRequest, ChatResponse } from "@/types/api";
import type { Locale, RoleplayLesson } from "@/types/domain";

export { getMockChatReply } from "@/lib/chat-mock";

const languageNames: Record<Locale, string> = {
  ru: "Russian",
  de: "German",
  en: "English",
};

const mistralResponseSchema = z.object({
  choices: z
    .array(
      z.object({
        message: z.object({ content: z.string().trim().min(1).max(1_000) }),
      }),
    )
    .min(1),
});

function findScenario(scenarioId: string): RoleplayLesson {
  const scenario = findRoleplayScenario(scenarioId);
  if (!scenario) throw new AppError("SCENARIO_NOT_FOUND", "Roleplay scenario not found.", 404);
  return scenario;
}

async function getMistralReply(
  scenario: RoleplayLesson,
  request: ChatRequest,
  apiKey: string,
): Promise<string> {
  const model = process.env.MISTRAL_MODEL ?? "mistral-small-latest";
  const endpoint = process.env.MISTRAL_API_URL ?? "https://api.mistral.ai/v1/chat/completions";
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      max_tokens: 180,
      messages: [
        {
          role: "system",
          content: `You are ${localize(scenario.partnerName, request.locale)} in a German care-language roleplay. Context: ${localize(scenario.context, request.locale)}. Reply only in ${languageNames[request.locale]}, in at most 45 words. Stay in role, use simple care German examples where useful, and never diagnose.`,
        },
        ...request.history,
        { role: "user", content: request.message },
      ],
    }),
    signal: AbortSignal.timeout(6_000),
  });
  if (!response.ok) throw new AppError("UPSTREAM_ERROR", "Model request failed.", 502);
  const payload: unknown = await response.json();
  const parsed = mistralResponseSchema.safeParse(payload);
  const content = parsed.success ? parsed.data.choices[0]?.message.content : undefined;
  if (!content) throw new AppError("UPSTREAM_ERROR", "Invalid model response.", 502);
  return content;
}

/**
 * Generate a roleplay reply server-side. Live model failures deliberately fall
 * back to the shared local script so a key outage never breaks a learning session.
 */
export async function generateChatReply(request: ChatRequest): Promise<ChatResponse> {
  const scenario = findScenario(request.scenarioId);
  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey) {
    return { scenarioId: scenario.id, reply: getMockChatReply(scenario, request), source: "mock" };
  }

  try {
    const reply = await getMistralReply(scenario, request, apiKey);
    return { scenarioId: scenario.id, reply, source: "mistral" };
  } catch (error) {
    const isTimeout =
      error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError");
    const code =
      error instanceof AppError ? error.code : isTimeout ? "UPSTREAM_TIMEOUT" : "UPSTREAM_ERROR";
    console.warn("[mosta:chat] MODEL_FALLBACK", { code });
    return { scenarioId: scenario.id, reply: getMockChatReply(scenario, request), source: "mock" };
  }
}

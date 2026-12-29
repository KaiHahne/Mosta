"use client";

import { z } from "zod";

import { findRoleplayScenario, getMockChatReply } from "@/lib/chat-mock";
import { AppError } from "@/lib/errors";
import type { ChatRequest, ChatResponse } from "@/types/api";

const chatResponseSchema = z.object({
  scenarioId: z.string().min(1),
  reply: z.string().trim().min(1).max(1_000),
  source: z.enum(["mock", "mistral"]),
});

function localFallback(request: ChatRequest, code: string): ChatResponse {
  const scenario = findRoleplayScenario(request.scenarioId);
  if (!scenario) throw new AppError("SCENARIO_NOT_FOUND", "Roleplay scenario not found.", 404);
  console.warn("[mosta:chat-client] LOCAL_MOCK_FALLBACK", { code });
  return {
    scenarioId: scenario.id,
    reply: getMockChatReply(scenario, request),
    source: "mock",
  };
}

/**
 * Browser chat gateway with validation, timeout and an offline script fallback.
 * Client 4xx errors remain visible; network/5xx failures use the shared mock.
 */
export async function sendChatMessage(request: ChatRequest): Promise<ChatResponse> {
  let response: Response;
  try {
    response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(8_000),
    });
  } catch (error) {
    const isTimeout =
      error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError");
    return localFallback(request, isTimeout ? "UPSTREAM_TIMEOUT" : "NETWORK_UNAVAILABLE");
  }

  if (!response.ok) {
    if (response.status >= 500) return localFallback(request, "UPSTREAM_ERROR");
    throw new AppError("UPSTREAM_ERROR", "Chat request failed.", response.status);
  }
  const payload: unknown = await response.json().catch(() => null);
  const parsed = chatResponseSchema.safeParse(payload);
  if (!parsed.success) return localFallback(request, "INVALID_UPSTREAM_RESPONSE");
  return parsed.data;
}

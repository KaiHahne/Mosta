import { afterEach, describe, expect, it, vi } from "vitest";

import { POST } from "@/app/api/chat/route";
import { GET } from "@/app/api/exams/route";
import { lessons } from "@/data/curriculum";
import type { ApiErrorBody, ChatResponse, ExamsResponse } from "@/types/api";
import type { RoleplayLesson } from "@/types/domain";

const roleplay = lessons.find((lesson): lesson is RoleplayLesson => lesson.type === "roleplay");
if (!roleplay) throw new Error("A roleplay fixture is required");

function chatRequest(body: unknown): Request {
  return new Request("http://localhost/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("chat API smoke tests", () => {
  it("rejects malformed JSON and invalid payloads with structured 400 errors", async () => {
    const malformed = await POST(chatRequest("{broken"));
    expect(malformed.status).toBe(400);
    const malformedBody = (await malformed.json()) as ApiErrorBody;
    expect(malformedBody.error.code).toBe("VALIDATION_ERROR");

    const invalid = await POST(chatRequest({ scenarioId: roleplay.id }));
    expect(invalid.status).toBe(400);
  });

  it("returns a deterministic mock reply when no model key is configured", async () => {
    vi.stubEnv("MISTRAL_API_KEY", "");
    const payload = {
      scenarioId: roleplay.id,
      message: roleplay.suggestions[0]?.de ?? "Guten Tag",
      locale: "de",
      history: [],
    };
    const first = await POST(chatRequest(payload));
    const second = await POST(chatRequest(payload));
    expect(first.status).toBe(200);
    const firstBody = (await first.json()) as ChatResponse;
    const secondBody = (await second.json()) as ChatResponse;
    expect(firstBody).toEqual(secondBody);
    expect(firstBody.source).toBe("mock");
    expect(firstBody.scenarioId).toBe(roleplay.id);
    expect(firstBody.reply.length).toBeGreaterThan(10);
  });

  it("returns 404 for an unknown roleplay scenario", async () => {
    const response = await POST(
      chatRequest({ scenarioId: "missing", message: "Hallo", locale: "de", history: [] }),
    );
    expect(response.status).toBe(404);
    const body = (await response.json()) as ApiErrorBody;
    expect(body.error.code).toBe("SCENARIO_NOT_FOUND");
  });
});

describe("exam API smoke tests", () => {
  it("applies validated filters to the deterministic mock snapshot", async () => {
    const response = await GET(new Request("http://localhost/api/exams?city=yerevan&level=B2"));
    expect(response.status).toBe(200);
    const body = (await response.json()) as ExamsResponse;
    expect(body.isMock).toBe(true);
    expect(body.exams.length).toBeGreaterThan(0);
    expect(body.exams.every((term) => term.city === "yerevan" && term.level === "B2")).toBe(true);
  });

  it("rejects unknown filter values", async () => {
    const response = await GET(new Request("http://localhost/api/exams?status=unknown"));
    expect(response.status).toBe(400);
    const body = (await response.json()) as ApiErrorBody;
    expect(body.error.code).toBe("VALIDATION_ERROR");
  });

  it("returns a valid empty result instead of failing the response schema", async () => {
    const response = await GET(
      new Request("http://localhost/api/exams?city=yerevan&level=TELC_CARE"),
    );
    expect(response.status).toBe(200);
    const body = (await response.json()) as ExamsResponse;
    expect(body.exams).toEqual([]);
  });
});

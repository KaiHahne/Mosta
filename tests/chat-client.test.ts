import { afterEach, describe, expect, it, vi } from "vitest";

import { sendChatMessage } from "@/lib/chat-client";
import type { ChatRequest } from "@/types/api";

const request: ChatRequest = {
  scenarioId: "m08-roleplay-doctor-deterioration",
  message: "Blutdruck 100 zu 60, Puls 112",
  locale: "de",
  history: [],
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("browser chat fallback", () => {
  it("uses the shared local mock when the network is unavailable", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const response = await sendChatMessage(request);
    expect(response.source).toBe("mock");
    expect(response.scenarioId).toBe(request.scenarioId);
    expect(response.reply.length).toBeGreaterThan(10);
  });

  it("uses the local mock for server failures but not for client 4xx errors", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("error", { status: 500 })));
    await expect(sendChatMessage(request)).resolves.toMatchObject({ source: "mock" });

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("bad request", { status: 400 })));
    await expect(sendChatMessage(request)).rejects.toMatchObject({ status: 400 });
  });
});

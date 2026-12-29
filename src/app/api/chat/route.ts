import { NextResponse } from "next/server";

import { generateChatReply } from "@/lib/chat";
import { toApiError } from "@/lib/errors";
import { chatRequestSchema } from "@/lib/validation/api-schemas";

export const runtime = "nodejs";

function invalidRequest(message: string): NextResponse {
  return NextResponse.json({ error: { code: "VALIDATION_ERROR", message } }, { status: 400 });
}

/**
 * POST /api/chat
 * Validates JSON and the roleplay contract, applies a six-second upstream
 * timeout in the chat service, and returns a model or deterministic mock reply.
 * No request payloads or credentials are logged.
 */
export async function POST(request: Request): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return invalidRequest("Malformed JSON body.");
  }

  try {
    const parsed = chatRequestSchema.safeParse(body);
    if (!parsed.success) return invalidRequest("Invalid chat request.");
    const result = await generateChatReply(parsed.data);
    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    const result = toApiError(error);
    return NextResponse.json(result.body, { status: result.status });
  }
}

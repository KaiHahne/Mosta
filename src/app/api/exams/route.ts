import { NextResponse } from "next/server";

import { examTerms } from "@/data/exams";
import { AppError, toApiError } from "@/lib/errors";
import { filterExamTerms } from "@/lib/exams";
import { examQuerySchema, examsResponseSchema } from "@/lib/validation/api-schemas";

/**
 * GET /api/exams?country=all&city=all&level=all&status=all
 * Validates filters and the complete response contract, including empty results.
 * A future scraper can replace the source without changing that contract.
 */
export async function GET(request: Request): Promise<NextResponse> {
  try {
    const query = Object.fromEntries(new URL(request.url).searchParams.entries());
    const parsed = examQuerySchema.safeParse(query);
    if (!parsed.success) {
      return NextResponse.json(
        { error: { code: "VALIDATION_ERROR", message: "Invalid exam filters." } },
        { status: 400 },
      );
    }
    const exams = filterExamTerms(examTerms, parsed.data);
    const response = examsResponseSchema.safeParse({
      exams,
      generatedAt: "2026-12-29T10:15:00.000Z",
      isMock: true,
    });
    if (!response.success) {
      throw new AppError("INTERNAL_ERROR", "Invalid exam snapshot.", 500);
    }
    return NextResponse.json(response.data, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    const result = toApiError(error);
    return NextResponse.json(result.body, { status: result.status });
  }
}

import { mkdir, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { examTerms } from "@/data/exams";
import { examSnapshotSchema } from "@/lib/validation/api-schemas";
import type { ExamsResponse } from "@/types/api";

export type ExamSnapshot = ExamsResponse;

const defaultOutput = fileURLToPath(new URL("./output/exams.json", import.meta.url));

/** Fetch the documented snapshot contract, or use local mocks when no source is set. */
async function readSource(): Promise<unknown> {
  const source = process.env.EXAM_SOURCE_URL;
  if (!source) {
    return {
      exams: examTerms,
      generatedAt: "2026-12-29T10:15:00.000Z",
      isMock: true,
    };
  }

  const secret = process.env.EXAM_MONITOR_SECRET;
  const response = await fetch(source, {
    headers: secret ? { Authorization: `Bearer ${secret}` } : undefined,
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Exam source returned HTTP ${response.status}`);
  return response.json();
}

/**
 * Validate and atomically write an exam snapshot when --write is present.
 * Playwright can later replace readSource; the Zod contract remains the boundary.
 */
export async function monitorExams(
  write = false,
  outputPath = defaultOutput,
): Promise<ExamSnapshot> {
  const parsed = examSnapshotSchema.safeParse(await readSource());
  if (!parsed.success) throw new Error("Exam snapshot failed schema validation");
  const snapshot = {
    ...parsed.data,
    exams: [...parsed.data.exams].sort((a, b) => a.examDate.localeCompare(b.examDate)),
  };

  if (write) {
    await mkdir(path.dirname(outputPath), { recursive: true });
    const temporaryPath = `${outputPath}.tmp`;
    await writeFile(temporaryPath, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
    await rename(temporaryPath, outputPath);
  }
  return snapshot;
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : null;
if (invokedPath === fileURLToPath(import.meta.url)) {
  monitorExams(process.argv.includes("--write"))
    .then((snapshot) => {
      console.log(
        JSON.stringify({
          status: "ok",
          exams: snapshot.exams.length,
          isMock: snapshot.isMock,
          written: process.argv.includes("--write"),
        }),
      );
    })
    .catch((error: unknown) => {
      const name = error instanceof Error ? error.name : "UnknownError";
      console.error("[mosta:monitor] EXAM_MONITOR_FAILED", { name });
      process.exitCode = 1;
    });
}

import type { ApiErrorBody } from "@/types/api";

export type AppErrorCode =
  | "VALIDATION_ERROR"
  | "SCENARIO_NOT_FOUND"
  | "UPSTREAM_TIMEOUT"
  | "UPSTREAM_ERROR"
  | "INTERNAL_ERROR";

/** Operational error with a safe public code and an HTTP status. */
export class AppError extends Error {
  constructor(
    public readonly code: AppErrorCode,
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export interface ApiErrorResult {
  status: number;
  body: ApiErrorBody;
}

/** Convert failures to a structured response and log metadata, never payloads/secrets. */
export function toApiError(error: unknown): ApiErrorResult {
  if (error instanceof AppError) {
    return {
      status: error.status,
      body: { error: { code: error.code, message: error.message } },
    };
  }

  const errorName = error instanceof Error ? error.name : "UnknownError";
  console.error("[mosta:api] INTERNAL_ERROR", { errorName });
  return {
    status: 500,
    body: {
      error: {
        code: "INTERNAL_ERROR",
        message: "The request could not be completed. Please try again.",
      },
    },
  };
}

import type { ExamTerm, Locale } from "@/types/domain";

export interface ChatHistoryItem {
  role: "user" | "assistant";
  content: string;
}

export interface ChatRequest {
  scenarioId: string;
  message: string;
  locale: Locale;
  history: ChatHistoryItem[];
}

export interface ChatResponse {
  scenarioId: string;
  reply: string;
  source: "mock" | "mistral";
}

export interface ExamsResponse {
  exams: ExamTerm[];
  generatedAt: string;
  isMock: boolean;
}

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
  };
}

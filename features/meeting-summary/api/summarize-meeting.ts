import type { SummaryResult } from "../types";
import { isErrorPayload, isSummaryResult } from "../validation";

const FALLBACK_ERROR = "Не удалось обработать встречу.";

export async function summarizeMeeting(transcript: string): Promise<SummaryResult> {
  const response = await fetch("/api/summarize", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ transcript }),
  });
  const payload: unknown = await response.json();

  if (!response.ok) {
    throw new Error(isErrorPayload(payload) ? payload.error : FALLBACK_ERROR);
  }

  if (!isSummaryResult(payload)) {
    throw new Error("Сервер вернул некорректный результат.");
  }

  return payload;
}

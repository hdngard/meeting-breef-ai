import type { SummaryResult } from "../types";
import { isErrorPayload, isSummaryResult } from "../validation";

const FALLBACK_ERROR = "Не удалось обработать встречу. Попробуйте еще раз.";
const NETWORK_ERROR = "Не удалось обработать встречу. Проверьте соединение и попробуйте ещё раз.";

export async function summarizeMeeting(transcript: string): Promise<SummaryResult> {
  let response: Response;

  try {
    response = await fetch("/api/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ transcript }),
    });
  } catch {
    throw new Error(NETWORK_ERROR);
  }

  const payload: unknown = await response.json();

  if (!response.ok) {
    throw new Error(isErrorPayload(payload) ? payload.error : FALLBACK_ERROR);
  }

  if (!isSummaryResult(payload)) {
    throw new Error("Сервер вернул некорректный результат.");
  }

  return payload;
}

import { MAX_TRANSCRIPT_LENGTH } from "@/features/meeting-summary/constants";
import {
  InvalidSummaryError,
  OpenRouterConfigurationError,
  OpenRouterRequestError,
  summarizeWithOpenRouter,
} from "@/features/meeting-summary/server/openrouter";

export const maxDuration = 60;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const transcript = isRecord(body) && typeof body.transcript === "string" ? body.transcript : "";
    const normalizedTranscript = transcript.trim();
    if (!normalizedTranscript) {
      return Response.json({ error: "Введите текст встречи." }, { status: 400 });
    }

    if (normalizedTranscript.length > MAX_TRANSCRIPT_LENGTH) {
      return Response.json({ error: `Текст встречи не должен превышать ${MAX_TRANSCRIPT_LENGTH.toLocaleString("ru-RU")} символов.` }, { status: 413 });
    }

    try {
      return Response.json(await summarizeWithOpenRouter(normalizedTranscript));
    } catch (error) {
      if (error instanceof OpenRouterConfigurationError) {
        return Response.json({ error: "Сервис AI пока не настроен на сервере." }, { status: 500 });
      }
      if (error instanceof SyntaxError || error instanceof InvalidSummaryError) {
        return Response.json({ error: "Модель вернула некорректный результат. Попробуйте ещё раз." }, { status: 502 });
      }
      if (error instanceof OpenRouterRequestError) {
        console.error("OpenRouter request failed", error.message);
        return Response.json({ error: "Не удалось обработать встречу. Попробуйте ещё раз." }, { status: 502 });
      }
      throw error;
    }
  } catch (error) {
    console.error("Unexpected summarize error", error);
    return Response.json({ error: "Не удалось обработать встречу. Проверьте соединение и попробуйте ещё раз." }, { status: 500 });
  }
}

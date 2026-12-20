"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import type { SummaryResult } from "../types";
import { EXAMPLE_TRANSCRIPT } from "../constants";
import { summarizeMeeting } from "../api/summarize-meeting";

const FALLBACK_ERROR = "Не удалось обработать встречу.";

export function useMeetingSummary() {
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState<SummaryResult | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedTranscript = transcript.trim();

    if (!normalizedTranscript) {
      setError("Введите текст встречи, чтобы получить резюме.");
      setResult(null);
      return;
    }

    setError("");
    setResult(null);
    setIsLoading(true);

    try {
      setResult(await summarizeMeeting(normalizedTranscript));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : FALLBACK_ERROR);
    } finally {
      setIsLoading(false);
    }
  }

  function handleTranscriptChange(nextTranscript: string) {
    setTranscript(nextTranscript);
    if (error) setError("");
  }

  function useExample() {
    setTranscript(EXAMPLE_TRANSCRIPT);
    setResult(null);
    setError("");
  }

  return {
    transcript,
    result,
    error,
    isLoading,
    handleSubmit,
    handleTranscriptChange,
    useExample,
  };
}

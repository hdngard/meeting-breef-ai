import type { SummaryResult } from "./types";

export function isErrorPayload(value: unknown): value is { error: string } {
  return typeof value === "object" && value !== null && "error" in value && typeof value.error === "string";
}

export function isSummaryResult(value: unknown): value is SummaryResult {
  if (typeof value !== "object" || value === null || !("summary" in value) || !("tasks" in value)) return false;

  const candidate = value as { summary: unknown; tasks: unknown };

  return (
    typeof candidate.summary === "string" &&
    Array.isArray(candidate.tasks) &&
    candidate.tasks.every((task) => {
      if (typeof task !== "object" || task === null) return false;

      const candidateTask = task as Record<string, unknown>;
      return (
        typeof candidateTask.description === "string" &&
        (candidateTask.assignee === null || typeof candidateTask.assignee === "string") &&
        (candidateTask.deadline === null || typeof candidateTask.deadline === "string")
      );
    })
  );
}

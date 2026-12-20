"use client";

import { AnimatePresence, motion, stagger } from "motion/react";
import type { Variants } from "motion/react";
import { FormEvent, useState } from "react";
import type { SummaryResult } from "@/lib/types";

const EXAMPLE_TRANSCRIPT = "Договорились выпустить первую версию в пятницу. Аня подготовит макет, Борис проверит форму.";

const initialTranscript = `Продуктовая встреча — 12 июня

Договорились выпустить первую версию в пятницу. Аня подготовит макет, Борис проверит форму. На следующей встрече обсудим аналитику и соберём обратную связь от первых пользователей.`;

const enter: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1], delayChildren: stagger(0.06) },
  },
};

const childEnter: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: "easeOut" } },
};

export default function Home() {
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
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: normalizedTranscript }),
      });
      const payload: unknown = await response.json();

      if (!response.ok) {
        const message = isErrorPayload(payload) ? payload.error : "Не удалось обработать встречу.";
        throw new Error(message);
      }

      if (!isSummaryResult(payload)) {
        throw new Error("Сервер вернул некорректный результат.");
      }

      setResult(payload);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Не удалось обработать встречу.");
    } finally {
      setIsLoading(false);
    }
  }

  function useExample() {
    setTranscript(EXAMPLE_TRANSCRIPT);
    setResult(null);
    setError("");
  }

  function loadDraft() {
    setTranscript(initialTranscript);
    setResult(null);
    setError("");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f3f5f2] text-[#152431]">
      <div className="pointer-events-none absolute -left-44 -top-56 h-[32rem] w-[32rem] rounded-full bg-[#dce9f7] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -right-52 top-[28rem] h-[30rem] w-[30rem] rounded-full bg-[#ffe0d6] opacity-60 blur-3xl" />

      <motion.div variants={enter} initial="hidden" animate="visible" className="relative mx-auto flex min-h-screen max-w-[1240px] flex-col px-5 py-5 sm:px-8 lg:px-12 lg:py-7">
        <motion.header variants={childEnter} className="flex items-center justify-between border-b border-[#dce3df] pb-5">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-[13px] bg-[#152431] text-white shadow-[0_8px_20px_rgba(21,36,49,0.2)]">
              <span className="text-[15px] font-bold tracking-[-0.06em]">MB</span>
            </div>
            <div>
              <p className="text-[14px] font-bold tracking-[-0.02em] text-[#152431]">Meeting Brief</p>
              <p className="mt-0.5 text-[11px] text-[#78848b]">Из встречи — в понятный план</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#d6dfda] bg-[#f8faf8]/80 px-3 py-1.5 text-[11px] font-semibold text-[#66736f] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5fa981]" />
            AI - помощник
          </div>
        </motion.header>

        <motion.section variants={childEnter} className="grid items-end gap-6 pb-9 pt-11 sm:pt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.55fr)] lg:gap-16">
          <div>
            <h1 className="max-w-[760px] text-[clamp(2.65rem,6vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-[#152431]">
              Встреча закончилась.<br />План — уже готов.
            </h1>
          </div>
          <div className="max-w-sm pb-1 lg:justify-self-end">
            <div className="mb-4 h-px w-14 bg-[#e86d4f]" />
            <p className="text-[15px] leading-7 text-[#65727c]">
              Вставьте расшифровку. Meeting Brief выделит решения и соберёт задачи, не добавляя того, чего участники не обсуждали.
            </p>
          </div>
        </motion.section>

        <motion.section variants={childEnter} className="grid flex-1 items-start gap-5 lg:grid-cols-[minmax(0,1.04fr)_minmax(380px,0.96fr)]">
          <form onSubmit={handleSubmit} className="rounded-[22px] border border-[#dce3df] bg-[#fbfcfa] p-5 shadow-[0_18px_55px_rgba(24,44,55,0.08)] sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#87938f]">Входные данные</p>
                <h2 className="mt-2 text-[21px] font-semibold tracking-[-0.03em] text-[#152431]">Расшифровка встречи</h2>
              </div>
              <button type="button" onClick={loadDraft} className="rounded-lg px-2 py-1 text-[12px] font-bold text-[#d15e45] transition-colors hover:bg-[#fff0eb] hover:text-[#b64c36]">
                Загрузить пример
              </button>
            </div>

            <label htmlFor="transcript" className="sr-only">Текст расшифровки встречи</label>
            <textarea
              id="transcript"
              value={transcript}
              onChange={(event) => {
                setTranscript(event.target.value);
                if (error) setError("");
              }}
              placeholder="Вставьте сюда текст встречи..."
              aria-describedby="transcript-meta"
              className="min-h-[255px] w-full resize-y rounded-[15px] border border-[#dce3df] bg-[#f5f7f4] px-4 py-4 text-[15px] leading-7 text-[#253640] outline-none transition-[border-color,background-color,box-shadow] placeholder:text-[#9aa6a8] focus:border-[#e86d4f] focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,109,79,0.12)] sm:min-h-[300px]"
              maxLength={50000}
            />

            <div id="transcript-meta" className="mt-3 flex items-center justify-between gap-4 text-[11px] text-[#8a9693]">
              <span>{transcript.length.toLocaleString("ru-RU")} / 50 000 символов</span>
              <button type="button" onClick={useExample} className="font-bold text-[#d15e45] transition-colors hover:text-[#b64c36]">
                Вставить короткий пример
              </button>
            </div>

            <AnimatePresence initial={false}>
              {error && (
                <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} role="alert" className="mt-5 flex items-start gap-3 rounded-xl border border-[#f1c7bd] bg-[#fff4f0] px-4 py-3 text-sm leading-5 text-[#a64736]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#f8d8cf] text-xs font-bold">!</span>
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-6 flex h-[54px] w-full items-center justify-center gap-3 rounded-[14px] bg-[#e86d4f] px-5 text-[14px] font-bold text-white shadow-[0_10px_22px_rgba(232,109,79,0.25)] transition-[background-color,transform,box-shadow] hover:bg-[#d85f45] hover:shadow-[0_12px_26px_rgba(232,109,79,0.3)] active:translate-y-px focus:outline-none focus:ring-4 focus:ring-[#ffd8cf] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {isLoading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                  Читаем встречу...
                </>
              ) : (
                <>
                  Составить резюме <span aria-hidden="true">↗</span>
                </>
              )}
            </button>
          </form>

          <ResultPanel result={result} isLoading={isLoading} />
        </motion.section>

        <motion.footer variants={childEnter} className="flex flex-col gap-2 py-7 text-[11px] text-[#899591] sm:flex-row sm:items-center sm:justify-between">
          <span>Сохраняйте фокус на решениях, а не на расшифровке.</span>
        </motion.footer>
      </motion.div>
    </main>
  );
}

function ResultPanel({ result, isLoading }: { result: SummaryResult | null; isLoading: boolean }) {
  const stateKey = isLoading ? "loading" : result ? "result" : "empty";

  return (
    <section aria-live="polite" className="relative min-h-[480px] overflow-hidden rounded-[22px] border border-[#263c49] bg-[#152b38] p-5 text-white shadow-[0_18px_55px_rgba(21,43,56,0.16)] sm:p-7">
      <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-[#2b5361] opacity-40 blur-3xl" />
      <div className="relative mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#89a0a5]">Выход</p>
          <h2 className="mt-2 text-[21px] font-semibold tracking-[-0.03em]">Результат встречи</h2>
        </div>
        <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-[#bed0d0]">Готово к работе</span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={stateKey} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.24, ease: "easeOut" }} className="relative">
          {isLoading ? <LoadingState /> : result ? <SummaryState result={result} /> : <EmptyState />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

function LoadingState() {
  return (
    <div className="space-y-7" role="status">
      <div>
        <div className="mb-3 h-3 w-24 animate-pulse rounded-full bg-white/15" />
        <div className="space-y-2">
          <div className="h-4 animate-pulse rounded-full bg-white/10" />
          <div className="h-4 w-11/12 animate-pulse rounded-full bg-white/10" />
          <div className="h-4 w-8/12 animate-pulse rounded-full bg-white/10" />
        </div>
      </div>
      <div>
        <div className="mb-3 h-3 w-20 animate-pulse rounded-full bg-white/15" />
        <div className="h-20 animate-pulse rounded-2xl bg-white/10" />
      </div>
      <span className="block text-sm text-[#9fb1b4]">Читаем контекст и проверяем задачи...</span>
    </div>
  );
}

function SummaryState({ result }: { result: SummaryResult }) {
  return (
    <motion.div variants={enter} initial="hidden" animate="visible" className="space-y-8">
      <motion.div variants={childEnter}>
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#89a0a5]">Краткое резюме</p>
        <p className="text-[17px] leading-8 text-[#f4f8f6]">{result.summary}</p>
      </motion.div>

      <motion.div variants={childEnter} className="border-t border-white/10 pt-7">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#89a0a5]">Задачи</p>
          <span className="rounded-full bg-[#e86d4f] px-2.5 py-1 text-[11px] font-bold text-white">{result.tasks.length}</span>
        </div>
        {result.tasks.length > 0 ? (
          <motion.ul variants={enter} className="space-y-3">
            {result.tasks.map((task, index) => (
              <motion.li key={`${task.description}-${index}`} variants={childEnter} className="rounded-[15px] border border-white/10 bg-white/[0.08] p-4">
                <p className="text-[14px] font-medium leading-6 text-white">{task.description}</p>
                {(task.assignee || task.deadline) && (
                  <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-[#bed0d0]">
                    {task.assignee && <span className="rounded-lg bg-white/10 px-2.5 py-1">Ответственный: {task.assignee}</span>}
                    {task.deadline && <span className="rounded-lg bg-white/10 px-2.5 py-1">Срок: {task.deadline}</span>}
                  </div>
                )}
              </motion.li>
            ))}
          </motion.ul>
        ) : (
          <p className="rounded-[15px] border border-dashed border-white/15 px-4 py-5 text-sm leading-6 text-[#bed0d0]">На этой встрече конкретные задачи не обсуждались.</p>
        )}
      </motion.div>
    </motion.div>
  );
}

function EmptyState() {
  return (
    <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
      <div className="mb-5 grid h-16 w-16 place-items-center rounded-[19px] border border-white/10 bg-white/[0.08] text-[#f3a18d]" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 17.5H7.2L9.2 10.5L12.1 21L15 7L17.6 17.5H24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <p className="max-w-xs text-[16px] font-semibold leading-6 text-[#eef5f1]">Здесь появится резюме встречи</p>
      <p className="mt-2 max-w-xs text-[14px] leading-6 text-[#9fb1b4]">Добавьте расшифровку слева, и мы выделим решения и задачи.</p>
    </div>
  );
}

function isErrorPayload(value: unknown): value is { error: string } {
  return typeof value === "object" && value !== null && "error" in value && typeof value.error === "string";
}

function isSummaryResult(value: unknown): value is SummaryResult {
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

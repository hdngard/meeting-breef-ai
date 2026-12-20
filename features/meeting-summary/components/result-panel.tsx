import { AnimatePresence, motion } from "motion/react";
import type { SummaryResult } from "../types";
import { childEnter, enter } from "@/components/motion";

type ResultPanelProps = {
  result: SummaryResult | null;
  isLoading: boolean;
};

export function ResultPanel({ result, isLoading }: ResultPanelProps) {
  const stateKey = isLoading ? "loading" : result ? "result" : "empty";

  return (
    <section aria-live="polite" className="relative min-h-[480px] overflow-hidden rounded-[22px] border border-[#263c49] bg-[#152b38] p-5 text-white shadow-[0_18px_55px_rgba(21,43,56,0.16)] sm:p-7 lg:min-h-[530px]">
      <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-[#2b5361] opacity-40 blur-3xl" />
      <div className="relative mb-8 flex items-start justify-between gap-4">
        <div>
          <h2 className="mt-2 text-[21px] font-semibold tracking-[-0.03em]">Результат встречи</h2>
        </div>
        <span className="mt-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-[#bed0d0]">Готово к работе</span>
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

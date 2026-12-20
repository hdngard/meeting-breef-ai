import { AnimatePresence, motion } from "motion/react";
import type { FormEvent } from "react";
import { MAX_TRANSCRIPT_LENGTH } from "../constants";

type TranscriptFormProps = {
  transcript: string;
  error: string;
  isLoading: boolean;
  onTranscriptChange: (transcript: string) => void;
  onExample: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function TranscriptForm({ transcript, error, isLoading, onTranscriptChange, onExample, onSubmit }: TranscriptFormProps) {
  return (
    <form onSubmit={onSubmit} className="theme-light-surface rounded-[22px] border border-[#dce3df] bg-[#fbfcfa] p-5 shadow-[0_18px_55px_rgba(24,44,55,0.08)] sm:p-7 lg:min-h-[530px]">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="theme-heading mt-2 text-[21px] font-semibold tracking-[-0.03em] text-[#152431]">Расшифровка встречи</h2>
        </div>
      </div>

      <label htmlFor="transcript" className="sr-only">Текст расшифровки встречи</label>
      <textarea
        id="transcript"
        value={transcript}
        onChange={(event) => onTranscriptChange(event.target.value)}
        placeholder="Вставьте сюда текст встречи..."
        aria-describedby="transcript-meta"
        className="theme-input min-h-[255px] w-full resize-y rounded-[15px] border border-[#dce3df] bg-[#f5f7f4] px-4 py-4 text-[15px] leading-7 text-[#253640] outline-none transition-[border-color,background-color,box-shadow] placeholder:text-[#9aa6a8] focus:border-[#e86d4f] focus:bg-white focus:shadow-[0_0_0_4px_rgba(232,109,79,0.12)] sm:min-h-[300px]"
        maxLength={MAX_TRANSCRIPT_LENGTH}
      />

      <div id="transcript-meta" className="theme-subtle mt-3 flex items-center justify-between gap-4 text-[11px] text-[#8a9693]">
        <span>{transcript.length.toLocaleString("ru-RU")} / {MAX_TRANSCRIPT_LENGTH.toLocaleString("ru-RU")} символов</span>
        <button type="button" onClick={onExample} className="theme-action-link font-bold text-[#d15e45] transition-colors hover:text-[#b64c36]">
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
        className="theme-primary-button mt-6 flex h-[54px] w-full items-center justify-center gap-3 rounded-[14px] bg-[#e86d4f] px-5 text-[14px] font-bold text-white shadow-[0_10px_22px_rgba(232,109,79,0.25)] transition-[background-color,transform,box-shadow] hover:bg-[#d85f45] hover:shadow-[0_12px_26px_rgba(232,109,79,0.3)] active:translate-y-px focus:outline-none focus:ring-4 focus:ring-[#ffd8cf] disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isLoading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
            Читаем встречу...
          </>
        ) : (
          <>
            Составить резюме
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current">
              <path d="M12 2.5c.38 4.93 2.57 7.12 7.5 7.5-4.93.38-7.12 2.57-7.5 7.5-.38-4.93-2.57-7.12-7.5-7.5 4.93-.38 7.12-2.57 7.5-7.5Z" />
              <path d="M19 15.5c.2 2.3 1.2 3.3 3.5 3.5-2.3.2-3.3 1.2-3.5 3.5-.2-2.3-1.2-3.3-3.5-3.5 2.3-.2 3.3-1.2 3.5-3.5Z" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}

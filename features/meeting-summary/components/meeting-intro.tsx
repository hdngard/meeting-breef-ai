import { motion } from "motion/react";
import { childEnter } from "@/components/motion";

export function MeetingIntro() {
  return (
    <motion.section variants={childEnter} className="grid items-end gap-6 pb-9 pt-11 sm:pt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.55fr)] lg:gap-16">
      <div>
        <h1 className="theme-heading max-w-[760px] text-[clamp(2rem,5vw,5rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-[#152431]">
          Встреча закончилась.<br />План — уже готов.
        </h1>
      </div>
      <div className="max-w-sm pb-1 lg:justify-self-end">
        <div className="mb-4 h-px w-14 bg-[#e86d4f]" />
        <p className="theme-muted text-[15px] leading-7 text-[#65727c]">
          Вставьте расшифровку. Meeting Brief выделит решения и соберёт задачи, не добавляя того, чего участники не обсуждали.
        </p>
      </div>
    </motion.section>
  );
}

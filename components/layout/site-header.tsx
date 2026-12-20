import { motion } from "motion/react";
import { childEnter } from "@/components/motion";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";

export function SiteHeader() {
  return (
    <motion.header variants={childEnter} className="theme-header flex items-center justify-between border-b border-[#dce3df] pb-5">
      <div className="flex items-center gap-3">
        <div className="theme-logo grid h-10 w-10 place-items-center rounded-[13px] bg-[#152431] text-white shadow-[0_8px_20px_rgba(21,36,49,0.2)]">
          <span className="text-[15px] font-bold tracking-[-0.06em]">MB</span>
        </div>
        <div>
          <p className="theme-heading text-[14px] font-bold tracking-[-0.02em] text-[#152431]">Meeting Brief</p>
          <p className="theme-subtle mt-0.5 text-[11px] text-[#78848b]">Из встречи — в понятный план</p>
        </div>
      </div>
      <ThemeSwitcher />
    </motion.header>
  );
}

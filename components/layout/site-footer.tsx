import { motion } from "motion/react";
import { childEnter } from "@/components/motion";

export function SiteFooter() {
  return (
    <motion.footer variants={childEnter} className="theme-subtle flex flex-col gap-2 py-7 text-[11px] text-[#899591] sm:flex-row sm:items-center sm:justify-between">
      <span>Сохраняйте фокус на решениях, а не на расшифровке.</span>
      <span>© 2026 Robots Guild.</span>
    </motion.footer>
  );
}

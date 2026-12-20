"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { enter } from "@/components/motion";
import { useTheme } from "@/components/theme/theme-context";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteLayout({ children }: { children: ReactNode }) {
  const { theme } = useTheme();

  return (
    <div data-theme={theme} suppressHydrationWarning className="theme-shell relative min-h-screen overflow-hidden bg-[#f3f5f2] text-[#152431]">
      <div className="theme-cool-orb pointer-events-none absolute -left-44 -top-56 h-[32rem] w-[32rem] rounded-full bg-[#dce9f7] opacity-70 blur-3xl" />
      <div className="theme-warm-orb pointer-events-none absolute -right-52 top-[28rem] h-[30rem] w-[30rem] rounded-full bg-[#ffe0d6] opacity-60 blur-3xl" />

      <motion.div variants={enter} initial="hidden" animate="visible" className="relative mx-auto flex min-h-screen max-w-[1240px] flex-col px-5 py-5 sm:px-8 lg:px-12 lg:py-7">
        <SiteHeader />
        <main className="flex flex-1 flex-col">{children}</main>
        <SiteFooter />
      </motion.div>
    </div>
  );
}

"use client";

import { motion } from "motion/react";
import { childEnter } from "@/components/motion";
import { useMeetingSummary } from "../hooks/use-meeting-summary";
import { MeetingIntro } from "./meeting-intro";
import { ResultPanel } from "./result-panel";
import { TranscriptForm } from "./transcript-form";

export function MeetingBriefApp() {
  const meetingSummary = useMeetingSummary();

  return (
    <>
      <MeetingIntro />

      <motion.section variants={childEnter} className="grid flex-1 items-start gap-5 lg:grid-cols-[minmax(0,1.04fr)_minmax(380px,0.96fr)]">
        <TranscriptForm
          transcript={meetingSummary.transcript}
          error={meetingSummary.error}
          isLoading={meetingSummary.isLoading}
          onTranscriptChange={meetingSummary.handleTranscriptChange}
          onExample={meetingSummary.useExample}
          onSubmit={meetingSummary.handleSubmit}
        />
        <ResultPanel result={meetingSummary.result} isLoading={meetingSummary.isLoading} />
      </motion.section>
    </>
  );
}

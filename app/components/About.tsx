"use client";

import { ArrowRight } from "lucide-react";
import { career, defaultCareerId } from "@/app/data/career";
import { Section } from "./ui/Section";
import { SectionHeader } from "./ui/SectionHeader";

export default function About() {
  const goToRole = (jobId: string) => {
    window.history.replaceState(null, "", `#experience-${jobId}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Section id="about" className="border-t border-white/5 py-10 sm:py-14">
      <SectionHeader
        className="mb-8 sm:mb-10"
        label="About"
        title={
          <>
            Career <span className="text-gradient">arc</span>
          </>
        }
        description="A quick scan of where I've been — tap a stop to jump into what I shipped there."
      />

      {/* Desktop: horizontal path */}
      <div className="relative hidden lg:block">
        <div
          className="absolute left-0 right-0 top-[22px] h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-indigo-400"
          aria-hidden
        />
        <ol className="grid grid-cols-4 gap-3">
          {career.map((job, index) => (
            <li key={job.id}>
              <button
                type="button"
                onClick={() => goToRole(job.id)}
                className="group flex w-full flex-col items-center text-center"
              >
                <span
                  className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 text-xs font-bold transition ${
                    job.highlight
                      ? "border-indigo-400 bg-indigo-500/20 text-indigo-200 shadow-[0_0_16px_rgba(99,102,241,0.35)]"
                      : "border-zinc-700 bg-zinc-900 text-zinc-500 group-hover:border-zinc-500 group-hover:text-zinc-300"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <time className="mt-3 block text-[11px] font-medium uppercase tracking-wide text-zinc-500">
                  {job.period.split("–")[0]?.trim()}
                </time>
                <p className="mt-2 text-sm font-semibold text-white group-hover:text-indigo-200">
                  {job.company}
                </p>
                <p className="mt-0.5 text-xs text-indigo-400/90">{job.role}</p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-500 group-hover:text-zinc-400">
                  {job.summary}
                </p>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* Mobile / tablet: compact cards */}
      <ol className="space-y-3 lg:hidden">
        {career.map((job) => (
          <li key={job.id}>
            <button
              type="button"
              onClick={() => goToRole(job.id)}
              className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                job.highlight
                  ? "border-indigo-500/30 bg-indigo-500/5"
                  : "border-white/10 bg-white/[0.02] hover:border-white/15"
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  job.highlight
                    ? "bg-indigo-500/20 text-indigo-300"
                    : "bg-zinc-800 text-zinc-500"
                }`}
              >
                {job.company.slice(0, 2).toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                  <span className="font-semibold text-white">{job.company}</span>
                  <time className="text-[11px] text-zinc-500">{job.period}</time>
                </span>
                <span className="mt-0.5 block text-xs text-indigo-400">{job.role}</span>
                <span className="mt-1 block text-xs text-zinc-500">{job.summary}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-zinc-600" />
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-center text-sm text-zinc-500 sm:text-left">
          <span className="font-medium text-zinc-300">3.7+ years</span> · Internship →
          agency → startup → product at scale
        </p>
        <button
          type="button"
          onClick={() => goToRole(defaultCareerId)}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10"
        >
          See impact & delivery
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </Section>
  );
}

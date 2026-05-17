"use client";

import { useEffect, useState } from "react";
import { CheckCircle, Sparkles } from "lucide-react";
import { career, defaultCareerId } from "@/app/data/career";
import { cn } from "@/app/lib/utils";
import { Section } from "./ui/Section";
import { SectionHeader } from "./ui/SectionHeader";

function roleFromHash(): string | null {
  const match = window.location.hash.match(/^#experience-(.+)$/);
  return match?.[1] ?? null;
}

export default function Experience() {
  const [activeId, setActiveId] = useState(defaultCareerId);
  const active =
    career.find((j) => j.id === activeId) ??
    career.find((j) => j.id === defaultCareerId)!;

  useEffect(() => {
    const syncFromHash = () => {
      const id = roleFromHash();
      if (id && career.some((j) => j.id === id)) setActiveId(id);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <Section id="experience" className="border-t border-white/5 bg-white/[0.01]">
      <SectionHeader
        label="Career"
        title={
          <>
            Impact <span className="text-gradient">by role</span>
          </>
        }
        description="Pick a company to see what I built and shipped — no duplicate résumé wall."
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,240px)_1fr] lg:gap-8">
        <div
          className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
          role="tablist"
          aria-label="Work history"
        >
          {career.map((job) => {
            const selected = job.id === activeId;
            return (
              <button
                key={job.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(job.id)}
                className={cn(
                  "shrink-0 rounded-xl border px-4 py-3 text-left transition lg:w-full",
                  selected
                    ? "border-indigo-500/40 bg-indigo-500/10 shadow-[inset_3px_0_0_0_rgb(129,140,248)]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/15"
                )}
              >
                <p className="text-sm font-semibold text-white">{job.company}</p>
                <p className="mt-0.5 text-xs text-zinc-500">{job.period}</p>
                {job.metric && (
                  <p className="mt-2 hidden text-xs font-medium text-indigo-300 lg:block">
                    {job.metric.value} {job.metric.label}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-5 sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-indigo-300">
                {active.highlight && <Sparkles className="h-3 w-3" />}
                {active.period}
              </div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">{active.role}</h3>
              <p className="text-sm font-medium text-indigo-400">{active.company}</p>
              <p className="mt-2 max-w-xl text-sm text-zinc-400">{active.summary}</p>
            </div>
            {active.metric && (
              <div className="flex shrink-0 flex-col items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-3 sm:min-w-[120px]">
                <p className="text-2xl font-bold text-gradient">{active.metric.value}</p>
                <p className="text-xs text-zinc-500">{active.metric.label}</p>
              </div>
            )}
          </div>

          <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            What I delivered
          </h4>
          <ul className="mt-3 space-y-2.5">
            {active.achievements.map((a) => (
              <li key={a} className="flex gap-2.5 text-sm leading-relaxed text-zinc-300">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{a}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {active.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

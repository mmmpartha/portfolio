"use client";

import { Section } from "./ui/Section";
import { SectionHeader } from "./ui/SectionHeader";

const stats = [
  {
    value: "100K+",
    label: "App Downloads",
    desc: "IndiaFilings & partner apps on Play Store",
    icon: "📱",
  },
  {
    value: "35%",
    label: "Performance Boost",
    desc: "Load time reduction via optimization",
    icon: "⚡",
  },
  {
    value: "50%",
    label: "Engagement Up",
    desc: "Retention through UX improvements",
    icon: "📈",
  },
  {
    value: "25%",
    label: "Fewer Bugs",
    desc: "Crash rate reduction via testing",
    icon: "🛡️",
  },
  {
    value: "3.7+",
    label: "Years Experience",
    desc: "React Native · Android · iOS delivery",
    icon: "🏆",
  },
  {
    value: "2",
    label: "Platforms",
    desc: "iOS & Android from one codebase",
    icon: "📲",
  },
  {
    value: "10+",
    label: "Projects Shipped",
    desc: "End-to-end products in production",
    icon: "🚀",
  },
];

export default function Achievements() {
  return (
    <Section id="achievements" className="border-t border-white/5">
      <SectionHeader
        label="Impact"
        title={
          <>
            Numbers that <span className="text-gradient">speak</span>
          </>
        }
        description="Impact from mobile apps shipped to production — compliance, ledgers, and scale."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"
          >
            <span className="text-2xl" aria-hidden>
              {s.icon}
            </span>
            <p className="mt-3 text-3xl font-bold text-gradient sm:text-4xl">{s.value}</p>
            <h3 className="mt-1 font-semibold text-white">{s.label}</h3>
            <p className="mt-2 text-sm text-zinc-400">{s.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

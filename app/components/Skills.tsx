"use client";

import { Section } from "./ui/Section";
import { SectionHeader } from "./ui/SectionHeader";

const categories = [
  {
    title: "React Native · Mobile",
    accent: "from-cyan-500 to-blue-500",
    skills: [
      { name: "React Native (iOS & Android)", level: 95 },
      { name: "Native modules & SDK", level: 90 },
      { name: "Payment integration", level: 88 },
      { name: "Location tracking", level: 85 },
    ],
  },
  {
    title: "Documents & compliance",
    accent: "from-emerald-500 to-teal-500",
    skills: [
      { name: "KYC / document upload", level: 90 },
      { name: "OCR & PDF handling", level: 85 },
      { name: "View / download / share", level: 92 },
      { name: "GST filing (GSTR-1, 3B)", level: 88 },
    ],
  },
  {
    title: "Ledgers & product",
    accent: "from-indigo-500 to-violet-500",
    skills: [
      { name: "Invoice / quote / receipt", level: 90 },
      { name: "Items & contacts", level: 88 },
      { name: "TypeScript", level: 85 },
      { name: "Redux / state", level: 87 },
    ],
  },
  {
    title: "Platform & backend",
    accent: "from-violet-500 to-purple-500",
    skills: [
      { name: "Android (Kotlin/Java)", level: 85 },
      { name: "Node.js / REST APIs", level: 88 },
      { name: "Firebase", level: 82 },
      { name: "MongoDB", level: 85 },
    ],
  },
];

export default function Skills() {
  return (
    <Section id="skills" className="border-t border-white/5 bg-white/[0.01]">
      <SectionHeader
        label="Tech stack"
        title={
          <>
            Mobile-first <span className="text-gradient">skills</span>
          </>
        }
        description="What I use daily on React Native apps for Android, iOS, and connected backends."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => (
          <div
            key={cat.title}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
          >
            <div className={`mb-4 h-1 w-12 rounded-full bg-gradient-to-r ${cat.accent}`} />
            <h3 className="mb-4 text-sm font-semibold text-white sm:text-base">{cat.title}</h3>
            <ul className="space-y-4">
              {cat.skills.map((skill) => (
                <li key={skill.name}>
                  <div className="mb-1.5 flex justify-between gap-2 text-sm">
                    <span className="text-zinc-200">{skill.name}</span>
                    <span className="shrink-0 text-zinc-500">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${cat.accent}`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-8 text-center text-xs text-zinc-500 sm:text-sm">
        Also: Razorpay, FCM, App Store & Play Store releases, Postman, Git, Figma
      </p>
    </Section>
  );
}

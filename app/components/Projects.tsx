"use client";

import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "./Icons";
import { Section } from "./ui/Section";
import { SectionHeader } from "./ui/SectionHeader";

const projects = [
  {
    title: "IndiaFilings App",
    subtitle: "React Native · iOS & Android",
    desc: "Compliance mobile app: SDK integration, payments, location, KYC/OCR documents, and in-app GST filing (GSTR-1, GSTR-3B, Nil GST) with OTP verification.",
    tech: ["React Native", "SDK", "OCR", "Payments", "GST"],
    featured: true,
    metrics: ["100K+ downloads", "iOS & Android"],
    emoji: "🇮🇳",
  },
  {
    title: "Ledgers.cloud",
    subtitle: "Mobile accounting · React Native",
    desc: "Full ledger on mobile: items, contacts, quotes, invoices, estimates, receipts — plus GST-ready flows for Indian SMEs.",
    tech: ["React Native", "Ledgers", "Invoice", "GST"],
    featured: true,
    metrics: ["Full ledger suite", "Mobile-first"],
    emoji: "☁️",
  },
  {
    title: "Filings App (UAE)",
    subtitle: "React Native · iOS & Android · UAE",
    desc: "Same Filings platform experience as IndiaFilings, rebuilt for the UAE — company setup, compliance, KYC/OCR documents, payments, and full in-app business services tailored to UAE regulations.",
    tech: ["React Native", "UAE", "SDK", "OCR", "Payments"],
    featured: true,
    metrics: ["UAE services", "iOS & Android"],
    emoji: "🇦🇪",
  },
  {
    title: "Buddy for Events",
    subtitle: "Event management · Mobile",
    desc: "Cross-platform event app: ticketing, check-in, real-time updates, and Razorpay payments.",
    tech: ["React Native", "Socket.io", "Razorpay"],
    featured: false,
    metrics: ["Real-time", "Payments"],
    emoji: "🎟️",
  },
  {
    title: "Android Robo CRM",
    subtitle: "B2B CRM · React Native",
    desc: "Sales CRM on iOS & Android: leads, pipeline, team tools, and push notifications.",
    tech: ["React Native", "Redux", "FCM"],
    featured: false,
    metrics: ["B2B", "Cross-platform"],
    emoji: "🦾",
  },
  {
    title: "NEET Question Bank",
    subtitle: "Native Android",
    desc: "E-learning app: 10K+ questions, offline tests, timed quizzes, Play Store delivery.",
    tech: ["Android", "Kotlin", "SQLite"],
    featured: false,
    metrics: ["10K+ users", "4.2★"],
    emoji: "📚",
  },
];

export default function Projects() {
  return (
    <Section id="projects" className="border-t border-white/5 bg-white/[0.01]">
      <SectionHeader
        label="Portfolio"
        title={
          <>
            Mobile <span className="text-gradient">projects</span>
          </>
        }
        description="Production apps — primarily React Native on Android & iOS, plus native Android experience."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.title}
            className="flex flex-col rounded-xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-indigo-500/30 sm:p-6"
          >
            {p.featured && (
              <span className="mb-3 w-fit rounded-md bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-indigo-300">
                Featured · Mobile
              </span>
            )}
            <span className="text-2xl" aria-hidden>
              {p.emoji}
            </span>
            <h3 className="mt-3 text-lg font-bold text-white">{p.title}</h3>
            <p className="text-sm text-indigo-400">{p.subtitle}</p>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{p.desc}</p>

            <div className="mt-3 flex flex-wrap gap-2">
              {p.metrics.map((m) => (
                <span
                  key={m}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-zinc-300"
                >
                  {m}
                </span>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded bg-zinc-800/80 px-2 py-0.5 text-[11px] text-zinc-400"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <a
                href="#"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-indigo-600/20 py-2.5 text-xs font-semibold text-indigo-300 ring-1 ring-indigo-500/30 hover:bg-indigo-600/30 sm:text-sm"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
              {/* <a
                href="#"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 px-4 py-2.5 text-xs font-medium text-zinc-400 hover:text-white sm:text-sm"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                Code
              </a> */}
            </div>
          </article>
        ))}
      </div>

      {/* <p className="mt-10 text-center">
        <a
          href="https://github.com/parthipan-m"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300"
        >
          <GitHubIcon className="h-4 w-4" />
          View all on GitHub
        </a>
      </p> */}
    </Section>
  );
}

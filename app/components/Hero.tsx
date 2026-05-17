"use client";

import { ArrowRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const techStack = [
  "React Native",
  "iOS & Android",
  "Native SDK",
  "Payments",
  "OCR / KYC",
  "GST Filing",
];

const stats = [
  { value: "3.7+", label: "Years" },
  { value: "100K+", label: "Downloads" },
  { value: "iOS", label: "& Android" },
  { value: "35%", label: "Faster" },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[90vh] lg:pt-32 lg:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-violet-600/15 blur-3xl sm:h-96 sm:w-96" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            React Native · iOS & Android
          </p>

          <p className="mb-2 text-sm font-medium text-indigo-400 sm:text-base">
            Parthipan M · Chennai, India · 3.7+ years experience
          </p>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            React Native{" "}
            <span className="text-gradient block sm:inline">Mobile Engineer</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg lg:mx-0">
            I build and ship production mobile apps for{" "}
            <span className="text-cyan-400">Android & iOS</span> — SDK integration,{" "}
            <span className="text-indigo-400">payments</span>, location tracking,{" "}
            <span className="text-violet-400">KYC documents with OCR</span>, full{" "}
            <span className="text-white">ledger & GST filing</span> (GSTR-1, GSTR-3B, Nil GST)
            inside the app.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 hover:brightness-110 sm:text-base"
            >
              Hire Me
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("mobile-expertise")}
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 sm:text-base"
            >
              Mobile expertise
            </button>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {techStack.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-zinc-300 sm:text-sm"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-lg">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center sm:p-4"
              >
                <p className="text-xl font-bold text-gradient sm:text-2xl">{s.value}</p>
                <p className="mt-0.5 text-xs text-zinc-500 sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-3 lg:justify-start">
            {[
              { href: "https://github.com/parthipan-m", Icon: GitHubIcon, label: "GitHub" },
              { href: "https://www.linkedin.com/in/parthipan9526", Icon: LinkedInIcon, label: "LinkedIn" },
              { href: "mailto:mpparthipan1998@gmail.com", Icon: Mail, label: "Email" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:border-indigo-500/40 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <div className="relative w-full max-w-[300px] sm:max-w-[360px]">
            <div className="absolute -right-4 top-6 z-0 hidden w-[58%] rounded-xl border border-white/10 bg-[#12121a] p-3 shadow-xl sm:block">
              <p className="mb-2 text-[10px] font-medium text-zinc-500">Ledgers</p>
              <ul className="space-y-1 text-[9px] text-zinc-400">
                {["Invoice", "Quote", "Receipt"].map((x) => (
                  <li key={x} className="rounded border border-white/10 px-2 py-1">
                    {x}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mx-auto w-[200px] rounded-[2rem] border-[6px] border-zinc-800 bg-zinc-900 p-2 shadow-2xl sm:w-[230px]">
              <div className="absolute left-1/2 top-2 h-4 w-16 -translate-x-1/2 rounded-full bg-zinc-800" />
              <div className="rounded-[1.35rem] bg-gradient-to-b from-indigo-950 to-zinc-950 p-4 pt-7">
                <p className="text-[10px] text-indigo-300">IndiaFilings · Mobile</p>
                <p className="text-sm font-bold text-white">File GST</p>
                <ul className="mt-3 space-y-1.5">
                  {["GSTR-1", "GSTR-3B", "Nil GST"].map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-1.5 text-[10px] text-zinc-300"
                    >
                      {item} · OTP
                    </li>
                  ))}
                </ul>
                <p className="mt-3 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[9px] text-emerald-400">
                  KYC upload · OCR
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div className="rounded-md bg-indigo-600/30 p-2 text-center">
                    <p className="text-xs font-bold">100K+</p>
                    <p className="text-[9px] text-zinc-500">Users</p>
                  </div>
                  <div className="rounded-md bg-cyan-600/20 p-2 text-center">
                    <p className="text-xs font-bold">iOS</p>
                    <p className="text-[9px] text-zinc-500">Android</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

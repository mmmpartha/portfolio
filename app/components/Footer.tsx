"use client";

import { Code2, Heart, ArrowUp } from "lucide-react";
import { GitHubIcon, LinkedInIcon, TwitterXIcon } from "./Icons";

const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Mobile", href: "#mobile-expertise" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 py-12 sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600">
              <Code2 className="h-4 w-4 text-white" />
            </span>
            <span className="font-bold">Parthipan M</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-zinc-400">
            React Native Mobile Engineer — iOS, Android, SDK, payments, KYC/OCR, ledgers & GST.
          </p>
          <div className="mt-4 flex gap-2">
            {[
              { Icon: GitHubIcon, href: "https://github.com/parthipan-m", label: "GitHub" },
              { Icon: LinkedInIcon, href: "https://linkedin.com/in/parthipan9526", label: "LinkedIn" },
              // { Icon: TwitterXIcon, href: "https://twitter.com/parthipan_m", label: "X" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Navigation
          </p>
          <ul className="mt-3 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <button
                  type="button"
                  onClick={() => scroll(item.href)}
                  className="text-sm text-zinc-400 hover:text-white"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Stack</p>
          <p className="mt-3 text-sm text-zinc-400">
            React Native · Next.js · Node.js · MongoDB · TypeScript
          </p>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 px-4 pt-8 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-center text-xs text-zinc-500 sm:text-left sm:text-sm">
          © {new Date().getFullYear()} Parthipan M{" "}
          {/* <Heart className="inline h-3.5 w-3.5 text-red-400" /> */}
        </p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-white sm:text-sm"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          Back to top
        </button>
      </div>
    </footer>
  );
}

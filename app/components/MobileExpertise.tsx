"use client";

import {
  Smartphone,
  CreditCard,
  MapPin,
  FileScan,
  BookOpen,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { Section } from "./ui/Section";
import { SectionHeader } from "./ui/SectionHeader";

const capabilities = [
  {
    icon: Smartphone,
    title: "React Native (iOS & Android)",
    desc: "Cross-platform apps with native modules, custom SDK bridges, deep linking, push notifications, and store releases on Play Store & App Store.",
    tags: ["React Native", "Native Modules", "iOS", "Android"],
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    desc: "End-to-end payment flows — gateways, checkout, subscriptions, and secure transaction handling inside mobile apps.",
    tags: ["Razorpay", "In-app payments", "Webhooks"],
  },
  {
    icon: MapPin,
    title: "Location Tracking",
    desc: "GPS permissions, background location, geofencing, and map-based features for field teams and compliance workflows.",
    tags: ["Geolocation", "Maps SDK", "Permissions"],
  },
  {
    icon: FileScan,
    title: "Documents & KYC",
    desc: "Upload, view, download, share, and OCR for KYC and business documents — camera capture, PDF preview, and secure storage.",
    tags: ["OCR", "KYC", "PDF", "Share / Download"],
  },
  {
    icon: BookOpen,
    title: "Ledgers & Accounting",
    desc: "Full mobile ledger system: items, contacts, quotes, invoices, estimates, and receipts — built for SMEs on the go.",
    tags: ["Items", "Contacts", "Quote", "Invoice", "Estimate", "Receipt"],
  },
  {
    icon: Receipt,
    title: "GST Filing in-app",
    desc: "File returns directly from the app — OTP verification, return prep, and submission for GSTR-1, GSTR-3B, and Nil GST returns.",
    tags: ["GSTR-1", "GSTR-3B", "Nil GST", "OTP flow"],
  },
  {
    icon: ShieldCheck,
    title: "SDK & Platform Integration",
    desc: "Third-party SDK setup, versioning, error handling, and integration with backend APIs for compliance and fintech products.",
    tags: ["SDK integration", "REST APIs", "Firebase"],
  },
];

const ledgerModules = [
  "Items",
  "Contacts",
  "Quotes",
  "Invoices",
  "Estimates",
  "Receipts",
];

const gstReturns = ["GSTR-1", "GSTR-3B", "Nil GST", "OTP verification"];

export default function MobileExpertise() {
  return (
    <Section id="mobile-expertise" className="border-t border-white/5 bg-white/[0.01]">
      <SectionHeader
        label="Mobile focus"
        title={
          <>
            What I build on <span className="text-gradient">iOS & Android</span>
          </>
        }
        description="3.7+ years shipping React Native apps with native SDKs, payments, documents, full ledger modules, and in-app GST filing."
      />

      <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((cap) => (
          <article
            key={cap.title}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-indigo-500/25 sm:p-6"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-500/15">
              <cap.icon className="h-5 w-5 text-indigo-400" />
            </div>
            <h3 className="text-base font-semibold text-white sm:text-lg">{cap.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{cap.desc}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {cap.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-zinc-800/80 px-2 py-0.5 text-[11px] text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5 sm:p-6">
          <h3 className="font-semibold text-white">Ledgers.cloud — mobile modules</h3>
          <p className="mt-2 text-sm text-zinc-400">
            Managed the full accounting workflow on mobile so users can run their business
            without a desktop.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {ledgerModules.map((m) => (
              <span
                key={m}
                className="rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-300"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-5 sm:p-6">
          <h3 className="font-semibold text-white">GST filing from the app</h3>
          <p className="mt-2 text-sm text-zinc-400">
            Users file returns inside the product — OTP is triggered, details are verified,
            and returns are submitted without leaving the mobile experience.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {gstReturns.map((g) => (
              <span
                key={g}
                className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-300"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

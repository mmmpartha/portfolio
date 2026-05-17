"use client";

import { useMemo, useState } from "react";
import {
  Mail,
  Send,
  Download,
  MapPin,
  Clock,
  CheckCircle,
  ChevronDown,
  AlertCircle,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./Icons";
import { RESUME } from "@/app/lib/site";
import { Section } from "./ui/Section";
import { SectionHeader } from "./ui/SectionHeader";

const EMAIL = "mpparthipan1998@gmail.com";
const WHATSAPP_PHONE = "918608866576";

type MessageTemplate = {
  id: string;
  label: string;
  hint: string;
  subject: string;
  message: string;
  whatsappMessage: string;
};

const messageTemplates: MessageTemplate[] = [
  {
    id: "hr",
    label: "HR / Hiring",
    hint: "We saw your profile — open role",
    subject: "Opportunity – React Native Mobile Developer",
    message: `Hello Parthipan,

We came across your portfolio and were impressed with your experience building production React Native apps for iOS & Android — including fintech, compliance, payments, KYC/OCR, and in-app GST workflows.

We have an opening for a Mobile App Developer position at our organization and would like to connect with you to discuss the role, responsibilities, and next steps.

Could you please share your availability for a brief call this week?

Best regards,
[Your Name]
[Company Name]
[Phone / Email]`,
    whatsappMessage: `Hello Parthipan, we came across your portfolio and were impressed with your React Native mobile experience (iOS & Android). We have an opening for a Mobile App Developer role and would like to discuss it with you. Are you available for a quick call this week?

— [Your Name], [Company]`,
  },
  {
    id: "project",
    label: "Project inquiry",
    hint: "Contract or product build",
    subject: "Mobile App Project Inquiry",
    message: `Hello Parthipan,

I am reaching out regarding a mobile app project. We are looking for a React Native developer with experience in iOS, Android, SDK integration, and production store releases.

Project overview:
• [Brief description]
• Timeline: [Expected duration]
• Platform: iOS & Android

Please let us know your availability and preferred engagement model (contract / full-time).

Thank you,
[Your Name]
[Company]`,
    whatsappMessage: `Hello Parthipan, I saw your portfolio and would like to discuss a React Native mobile project (iOS & Android). Are you available for a quick chat about scope and timeline?

— [Your Name]`,
  },
  {
    id: "connect",
    label: "General connect",
    hint: "Networking / introduction",
    subject: "Let's connect – Mobile Development",
    message: `Hello Parthipan,

I found your portfolio while looking for experienced React Native mobile engineers. I would like to connect and learn more about your work on production iOS & Android apps.

Looking forward to hearing from you.

Best regards,
[Your Name]`,
    whatsappMessage: `Hello Parthipan, I came across your portfolio and would like to connect regarding mobile development opportunities.

— [Your Name]`,
  },
];

const defaultTemplate =
  messageTemplates.find((t) => t.id === "hr") ?? messageTemplates[0];

function buildMailto(subject: string, body: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function buildWhatsApp(text: string) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}

const staticLinks = [
  {
    icon: LinkedInIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/parthipan9526",
    href: "https://www.linkedin.com/in/parthipan9526",
  },
  {
    icon: GitHubIcon,
    label: "GitHub",
    value: "github.com/parthipan-m",
    href: "https://github.com/parthipan-m",
  },
] as const;

const inputClassName =
  "w-full rounded-lg border border-white/10 bg-zinc-900/50 px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [templateId, setTemplateId] = useState(defaultTemplate.id);
  const [subject, setSubject] = useState(defaultTemplate.subject);
  const [message, setMessage] = useState(defaultTemplate.message);

  const activeTemplate =
    messageTemplates.find((t) => t.id === templateId) ?? defaultTemplate;

  const mailtoHref = useMemo(
    () => buildMailto(subject, message),
    [subject, message]
  );

  const whatsappHref = useMemo(
    () => buildWhatsApp(activeTemplate.whatsappMessage),
    [activeTemplate]
  );

  const handleTemplateChange = (id: string) => {
    const template = messageTemplates.find((t) => t.id === id) ?? defaultTemplate;
    setTemplateId(template.id);
    setSubject(template.subject);
    setMessage(template.message);
  };

  const resetForm = () => {
    handleTemplateChange(defaultTemplate.id);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSent(false);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const senderEmail = String(formData.get("email") ?? "").trim();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: senderEmail,
          subject: subject.trim(),
          message: message.trim(),
          template: activeTemplate.label,
        }),
      });

      const data = (await res.json()) as { error?: string };

      if (!res.ok) {
        throw new Error(data.error ?? "Failed to send message");
      }

      setSent(true);
      form.reset();
      resetForm();
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="contact" className="border-t border-white/5">
      <SectionHeader
        label="Contact"
        title={
          <>
            Let&apos;s build something <span className="text-gradient">great</span>
          </>
        }
        description="Available for React Native mobile work — iOS, Android, SDK, payments, and compliance apps."
      />

      <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
            <p className="flex items-center gap-2 text-sm font-medium text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Available for work
            </p>
            <p className="mt-2 text-sm text-zinc-400">Remote-friendly · IST (UTC+5:30)</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-zinc-500">
              <MapPin className="h-4 w-4 text-indigo-400" />
              Chennai, India
            </p>
            <p className="flex items-center gap-2 text-sm text-zinc-500">
              <Clock className="h-4 w-4 text-indigo-400" />
              Flexible hours for global clients
            </p>
          </div>

          <ul className="space-y-2">
            <li>
              <a
                href={mailtoHref}
                className="flex items-center gap-3 rounded-xl border border-white/10 p-3 text-sm transition hover:border-indigo-500/40 hover:bg-white/[0.03]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10">
                  <Mail className="h-4 w-4 text-indigo-400" />
                </span>
                <span>
                  <span className="block font-medium text-white">Email</span>
                  <span className="text-xs text-zinc-500">{EMAIL}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-white/10 p-3 text-sm transition hover:border-emerald-500/40 hover:bg-white/[0.03]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10">
                  <WhatsAppIcon className="h-4 w-4 text-emerald-400" />
                </span>
                <span>
                  <span className="block font-medium text-white">WhatsApp</span>
                  <span className="text-xs text-zinc-500">+91 86088 66576</span>
                </span>
              </a>
            </li>
            {staticLinks.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 p-3 text-sm transition hover:border-indigo-500/40 hover:bg-white/[0.03]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10">
                    <Icon className="h-4 w-4 text-indigo-400" />
                  </span>
                  <span>
                    <span className="block font-medium text-white">{label}</span>
                    <span className="text-xs text-zinc-500">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 py-2.5 text-xs font-medium text-indigo-300 hover:bg-indigo-500/15"
            >
              <Mail className="h-3.5 w-3.5" />
              Open email
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 py-2.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/15"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              Open WhatsApp
            </a>
          </div>

          <a
            href={RESUME.href}
            download={RESUME.downloadFilename}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm font-medium text-zinc-300 hover:bg-white/5"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 lg:col-span-3"
        >
          <h3 className="font-semibold text-white">Send a message</h3>
          <p className="mt-1 text-xs text-zinc-500">
            Choose a template below — subject and message update automatically. You can edit
            before sending.
          </p>

          {error && (
            <div className="mb-4 mt-4 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          {sent && (
            <div className="mb-4 mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-400">
              <CheckCircle className="h-4 w-4 shrink-0" />
              Message sent — I&apos;ll reply within 24 hours.
            </div>
          )}

          <label className="mt-4 block">
            <span className="mb-1.5 block text-xs font-medium text-zinc-400">
              Message template
            </span>
            <div className="relative">
              <select
                value={templateId}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className={`${inputClassName} appearance-none pr-10`}
              >
                {messageTemplates.map((t) => (
                  <option key={t.id} value={t.id} className="bg-zinc-900">
                    {t.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
                aria-hidden
              />
            </div>
            <p className="mt-1.5 text-xs text-zinc-500">{activeTemplate.hint}</p>
          </label>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-zinc-400">Name</span>
              <input
                name="name"
                required
                placeholder="Your name"
                className={`${inputClassName} placeholder:text-zinc-600`}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-zinc-400">Email</span>
              <input
                type="email"
                name="email"
                required
                placeholder="you@company.com"
                className={`${inputClassName} placeholder:text-zinc-600`}
              />
            </label>
          </div>

          <label className="mt-4 block">
            <span className="mb-1.5 block text-xs font-medium text-zinc-400">Subject</span>
            <input
              name="subject"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={inputClassName}
            />
          </label>

          <label className="mt-4 block">
            <span className="mb-1.5 block text-xs font-medium text-zinc-400">Message</span>
            <textarea
              name="message"
              required
              rows={8}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`${inputClassName} resize-y leading-relaxed`}
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            {loading ? (
              "Sending…"
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Message
              </>
            )}
          </button>
        </form>
      </div>
    </Section>
  );
}

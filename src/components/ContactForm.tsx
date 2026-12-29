"use client";

import React, { useState } from "react";
import type { SiteSettings } from "@/types/anmuar";
import { useLocale } from "@/context/LocaleContext";
import { trackLeadSubmission } from "@/lib/analytics";
import { PlatformIcons } from "@/components/RecordsSection";

interface ContactFormProps {
  settings: SiteSettings;
}

export function ContactForm({ settings }: ContactFormProps) {
  const { t } = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const generalEmail = settings.contactEmail || "info@anmuar.com";
  const demosEmail = settings.demosEmail || "demos@anmuar.com";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || t.contact.errorFallback,
        });
        return;
      }

      trackLeadSubmission({ inquiryType: "general", subject: "Website Contact" });
      setStatus({
        type: "success",
        text: data.message || t.contact.successFallback,
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: t.contact.networkError,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="surface-dark border-t border-[var(--line-on-dark)] bg-[#0A0A0A] pt-24 pb-14 sm:pt-32 sm:pb-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left: Contact Heading + Two Direct Email Channels */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-normal tracking-[-0.025em] text-[var(--ink-on-dark)] sm:text-4xl">
              {t.contact.headline}
            </h2>

            <dl className="mt-10 space-y-6">
              <div>
                <dt className="text-xs text-[var(--ink-on-dark-faint)]">
                  {t.contact.generalLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${generalEmail}`}
                    className="text-base text-[var(--ink-on-dark)] transition hover:opacity-70"
                  >
                    {generalEmail}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[var(--ink-on-dark-faint)]">
                  {t.contact.recordsLabel}
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${demosEmail}`}
                    className="text-base text-[var(--ink-on-dark)] transition hover:opacity-70"
                  >
                    {demosEmail}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Simple 3-Field Form (Name, Email, Message, Send) */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs text-[var(--ink-on-dark-muted)]"
                >
                  {t.contact.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.namePlaceholder}
                  className="mt-2 w-full border-b border-[var(--line-on-dark-strong)] bg-transparent py-2.5 text-sm text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-faint)] focus:border-[var(--ink-on-dark)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs text-[var(--ink-on-dark-muted)]"
                >
                  {t.contact.emailLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contact.emailPlaceholder}
                  className="mt-2 w-full border-b border-[var(--line-on-dark-strong)] bg-transparent py-2.5 text-sm text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-faint)] focus:border-[var(--ink-on-dark)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs text-[var(--ink-on-dark-muted)]"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="mt-2 w-full resize-y border-b border-[var(--line-on-dark-strong)] bg-transparent py-2.5 text-sm text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-faint)] focus:border-[var(--ink-on-dark)] focus:outline-none"
                />
              </div>

              {status.type !== "idle" && (
                <p
                  role="status"
                  className={`text-xs ${
                    status.type === "success"
                      ? "text-[var(--ink-on-dark)]"
                      : "text-[var(--ink-on-dark-muted)]"
                  }`}
                >
                  {status.text}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="border border-[var(--line-on-dark-strong)] px-7 py-2.5 text-xs font-medium text-[var(--ink-on-dark)] transition hover:border-[var(--ink-on-dark)] hover:bg-[var(--ink-on-dark)] hover:text-[#0A0A0A] disabled:opacity-45"
                >
                  {submitting ? t.contact.sending : t.contact.sendCta}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Clean Monochrome Footer */}
        <footer className="mt-24 border-t border-[var(--line-on-dark)] pt-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <PlatformIcons settings={settings} tone="dark" />

            <div className="flex flex-wrap items-center gap-6 text-xs text-[var(--ink-on-dark-faint)]">
              <span>© {new Date().getFullYear()} ANMUAR</span>
              <span>Diseñado por: MDev - Marco Daza</span>
              <a
                href={`mailto:${generalEmail}?subject=Privacy`}
                className="transition hover:text-[var(--ink-on-dark)]"
              >
                {t.contact.legalPrivacy}
              </a>
              <a
                href={`mailto:${generalEmail}?subject=Legal`}
                className="transition hover:text-[var(--ink-on-dark)]"
              >
                {t.contact.legalNotice}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}

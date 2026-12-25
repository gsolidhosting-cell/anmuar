"use client";

import React, { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import type { SiteSettings } from "@/types/anmuar";
import { useLocale } from "@/context/LocaleContext";
import { trackLeadSubmission } from "@/lib/analytics";

interface ContactFormProps {
  settings: SiteSettings;
}

export function ContactForm({ settings }: ContactFormProps) {
  const { locale, t } = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState<string>("booking");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
    fieldErrors?: Record<string, string[]>;
  }>({ type: "idle", text: "" });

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
          inquiryType,
          subject,
          message,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || t.contact.errorFallback,
          fieldErrors: data.fieldErrors,
        });
        return;
      }

      trackLeadSubmission({ inquiryType, subject });
      setStatus({
        type: "success",
        text: data.message || t.contact.successFallback,
      });
      setName("");
      setEmail("");
      setSubject("");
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
      className="surface-dark border-t border-[var(--line-on-dark)] bg-[#080808] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Desks & Essential Links */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--ink-on-dark-muted)]">
                <span className="status-dot bg-[var(--accent-crimson)]" />
                <span>{t.contact.eyebrow}</span>
              </p>
              <h2 className="mt-3 text-4xl font-light tracking-[-0.025em] text-[var(--ink-on-dark)] sm:text-5xl lg:text-[54px]">
                {t.contact.headline}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[var(--ink-on-dark-muted)]">
                {t.contact.intro}
              </p>

              {/* Direct Channels */}
              <dl className="mt-8 divide-y divide-[var(--line-on-dark)] border-y border-[var(--line-on-dark)] font-mono text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 py-4">
                  <dt className="text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
                    {t.contact.generalLabel}
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${settings.contactEmail}`}
                      className="text-[var(--ink-on-dark)] underline-offset-4 hover:underline"
                    >
                      {settings.contactEmail}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 py-4">
                  <dt className="text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
                    {t.contact.bookingLabel}
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${settings.bookingEmail}`}
                      className="text-[var(--ink-on-dark)] underline-offset-4 hover:underline"
                    >
                      {settings.bookingEmail}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 py-4">
                  <dt className="text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
                    {t.contact.pressLabel}
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${settings.pressEmail}`}
                      className="text-[var(--ink-on-dark)] underline-offset-4 hover:underline"
                    >
                      {settings.pressEmail}
                    </a>
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 py-4">
                  <dt className="text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-faint)]">
                    {t.contact.coordsLabel}
                  </dt>
                  <dd className="text-[var(--ink-on-dark-muted)]">{settings.location}</dd>
                </div>
              </dl>

              {/* Underground Pro Standard: Demo Policy & Press Kit Trigger */}
              <div className="mt-7 space-y-2.5 border-b border-[var(--line-on-dark)] pb-7">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark)]">
                  {t.contact.demosTitle}
                </p>
                <p className="text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                  {locale === "es"
                    ? settings.demosRuleEs || t.contact.demosRule
                    : settings.demosRuleEn || t.contact.demosRule}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInquiryType("press");
                    setSubject("Label Press Kit & Technical Rider Request");
                    document.getElementById("contact-name")?.focus();
                  }}
                  className="inline-block border-b border-[var(--accent-cobalt)] pt-1 pb-0.5 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark)] transition hover:opacity-75"
                >
                  {t.contact.pressKitCta}
                </button>
              </div>
            </div>

            {/* External Essential Links (CMS-driven from Site Settings) */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {[
                settings.soundcloudProfileUrl
                  ? { label: "SoundCloud", href: settings.soundcloudProfileUrl, border: "hover:border-[var(--accent-emerald)]" }
                  : null,
                settings.bandcampUrl
                  ? { label: "Bandcamp", href: settings.bandcampUrl, border: "hover:border-[var(--accent-cobalt)]" }
                  : null,
                settings.beatportUrl
                  ? { label: "Beatport", href: settings.beatportUrl, border: "hover:border-[var(--accent-emerald)]" }
                  : null,
                settings.instagramUrl
                  ? { label: "Instagram", href: settings.instagramUrl, border: "hover:border-[var(--accent-magenta)]" }
                  : null,
                settings.discogsUrl
                  ? { label: "Discogs", href: settings.discogsUrl, border: "hover:border-[var(--accent-ochre)]" }
                  : null,
                settings.residentAdvisorUrl
                  ? { label: "RA", href: settings.residentAdvisorUrl, border: "hover:border-[var(--accent-crimson)]" }
                  : null,
              ]
                .filter(
                  (x): x is { label: string; href: string; border: string } => Boolean(x)
                )
                .map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 border border-[var(--line-on-dark)] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)] transition hover:text-[var(--ink-on-dark)] ${link.border}`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
            </div>
          </div>

          {/* Right Column: Validated Minimalist Hairline Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border-t border-[var(--line-on-dark)] pt-8 lg:border-t-0 lg:pt-0"
            >
              {/* Hidden honeypot */}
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

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]"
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
                    className="mt-2 w-full border-b border-[var(--line-on-dark-strong)] bg-transparent px-0 py-3 text-[15px] text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-faint)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                  />
                  {status.fieldErrors?.name?.[0] && (
                    <p className="mt-1.5 font-mono text-xs text-[var(--accent-crimson)]">
                      {status.fieldErrors.name[0]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]"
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
                    className="mt-2 w-full border-b border-[var(--line-on-dark-strong)] bg-transparent px-0 py-3 text-[15px] text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-faint)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                  />
                  {status.fieldErrors?.email?.[0] && (
                    <p className="mt-1.5 font-mono text-xs text-[var(--accent-crimson)]">
                      {status.fieldErrors.email[0]}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-channel"
                    className="block font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]"
                  >
                    {t.contact.deptLabel}
                  </label>
                  <select
                    id="contact-channel"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="mt-2 w-full border-b border-[var(--line-on-dark-strong)] bg-[#080808] px-0 py-3 font-mono text-sm text-[var(--ink-on-dark)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                  >
                    {t.contact.channels.map((ch) => (
                      <option key={ch.value} value={ch.value}>
                        {ch.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]"
                  >
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.contact.subjectPlaceholder}
                    className="mt-2 w-full border-b border-[var(--line-on-dark-strong)] bg-transparent px-0 py-3 text-[15px] text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-faint)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                  />
                  {status.fieldErrors?.subject?.[0] && (
                    <p className="mt-1.5 font-mono text-xs text-[var(--accent-crimson)]">
                      {status.fieldErrors.subject[0]}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]"
                >
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="mt-2 w-full resize-y border-b border-[var(--line-on-dark-strong)] bg-transparent px-0 py-3 text-[15px] text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-faint)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                />
                {status.fieldErrors?.message?.[0] && (
                  <p className="mt-1.5 font-mono text-xs text-[var(--accent-crimson)]">
                    {status.fieldErrors.message[0]}
                  </p>
                )}
              </div>

              {status.type !== "idle" && (
                <div
                  role="status"
                  className={`mt-5 flex items-center gap-2.5 border px-4 py-3 font-mono text-xs ${
                    status.type === "success"
                      ? "border-[var(--accent-emerald)] text-[var(--ink-on-dark)]"
                      : "border-[var(--accent-crimson)] text-[var(--ink-on-dark)]"
                  }`}
                >
                  <span
                    className={`status-dot ${
                      status.type === "success"
                        ? "bg-[var(--accent-emerald)]"
                        : "bg-[var(--accent-crimson)]"
                    }`}
                  />
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-xs text-[var(--ink-on-dark-faint)]">
                  {t.contact.encryptedNote}
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 border border-[var(--line-on-dark-strong)] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark)] transition hover:border-[var(--accent-emerald)] disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? t.contact.sending : t.contact.sendCta}</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Minimal Archival Footer */}
        <footer className="mt-20 border-t border-[var(--line-on-dark)] pt-8">
          <div className="flex flex-col items-start justify-between gap-4 font-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-on-dark-faint)] sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/artworks/logo-light.png"
                alt="anmuar"
                className="h-5 w-auto object-contain opacity-90"
              />
              <span>© {new Date().getFullYear()} Animals · Music · Art</span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#records" className="hover:text-[var(--ink-on-dark)]">
                #records
              </a>
              <a href="#spaces" className="hover:text-[var(--ink-on-dark)]">
                #spaces
              </a>
              <a href="#studio" className="hover:text-[var(--ink-on-dark)]">
                #studio
              </a>
              <a href="#care" className="hover:text-[var(--ink-on-dark)]">
                #care
              </a>
              <a href="/cms" className="hover:text-[var(--ink-on-dark)]">
                {t.contact.cmsLink}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}

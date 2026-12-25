"use client";

import React, { useRef, useState } from "react";
import { Upload, Loader2 } from "lucide-react";

export function CmsCard({
  title,
  subtitle,
  dotClass = "bg-[var(--accent-cobalt)]",
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  dotClass?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="border border-[var(--line-on-dark)] bg-[#0E0E0E] p-5 sm:p-7">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line-on-dark)] pb-4">
        <div>
          <h3 className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-on-dark)]">
            <span className={`status-dot ${dotClass}`} />
            <span>{title}</span>
          </h3>
          {subtitle && (
            <p className="mt-1.5 text-sm text-[var(--ink-on-dark-muted)]">
              {subtitle}
            </p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function CmsInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  counter,
  helper,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
  counter?: { current: number; max: number };
  helper?: string;
}) {
  const overLimit = counter ? counter.current > counter.max : false;
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
          {label}
        </label>
        {counter && (
          <span
            className={`font-mono text-[11px] tabular-nums ${
              overLimit
                ? "text-[var(--accent-crimson)]"
                : "text-[var(--ink-on-dark-faint)]"
            }`}
          >
            {counter.current} / {counter.max}
          </span>
        )}
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-[var(--line-on-dark)] bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-faint)] transition focus:border-[var(--accent-cobalt)] focus:outline-none"
      />
      {helper && (
        <p className="mt-1.5 font-mono text-[11px] text-[var(--ink-on-dark-faint)]">
          {helper}
        </p>
      )}
    </div>
  );
}

export function CmsTextarea({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
  counter,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  rows?: number;
  counter?: { current: number; max: number };
}) {
  const overLimit = counter ? counter.current > counter.max : false;
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
          {label}
        </label>
        {counter && (
          <span
            className={`font-mono text-[11px] tabular-nums ${
              overLimit
                ? "text-[var(--accent-crimson)]"
                : "text-[var(--ink-on-dark-faint)]"
            }`}
          >
            {counter.current} / {counter.max}
          </span>
        )}
      </div>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full resize-y border border-[var(--line-on-dark)] bg-[#0A0A0A] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-faint)] transition focus:border-[var(--accent-cobalt)] focus:outline-none"
      />
    </div>
  );
}

export function CmsSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-[var(--line-on-dark)] bg-[#0A0A0A] px-3.5 py-2.5 font-mono text-xs text-[var(--ink-on-dark)] transition focus:border-[var(--accent-cobalt)] focus:outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-[#0A0A0A]">
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function CmsToggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border border-[var(--line-on-dark)] bg-[#0A0A0A] px-4 py-4">
      <div>
        <p className="flex items-center gap-2 text-sm font-normal text-[var(--ink-on-dark)]">
          <span
            className={`status-dot ${
              checked ? "bg-[var(--accent-emerald)]" : "bg-[var(--ink-on-dark-faint)]"
            }`}
          />
          <span>{label}</span>
        </p>
        {description && (
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-on-dark-muted)]">
            {description}
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-12 shrink-0 items-center border transition ${
          checked
            ? "border-[var(--accent-emerald)] bg-[#111111]"
            : "border-[var(--line-on-dark-strong)] bg-[#0A0A0A]"
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform transition ${
            checked
              ? "translate-x-7 bg-[var(--accent-emerald)]"
              : "translate-x-1 bg-[var(--ink-on-dark-muted)]"
          }`}
        />
      </button>
    </div>
  );
}

export function MediaUploadField({
  label,
  value,
  onChange,
  folder,
  accept,
  kind = "image",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: string;
  accept: string;
  kind?: "image" | "video" | "audio";
  placeholder?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/cms/upload", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as { ok?: boolean; url?: string; error?: string };
      if (!res.ok || !json.url) {
        setErr(json.error || "Error al subir el archivo.");
      } else {
        onChange(json.url);
      }
    } catch {
      setErr("Error de red subiendo el archivo.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
        {label}
      </label>
      <div className="flex items-center gap-2">
        {kind === "image" && value && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden border border-[var(--line-on-dark)] bg-[#0A0A0A] p-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt=""
              className="h-full w-full object-contain"
            />
          </div>
        )}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder || "/artworks/... o https://..."}
          className="min-w-0 flex-1 border border-[var(--line-on-dark)] bg-[#0A0A0A] px-3.5 py-2.5 font-mono text-xs text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-faint)] focus:border-[var(--accent-cobalt)] focus:outline-none"
        />
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFile}
          className="hidden"
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--line-on-dark-strong)] bg-[#111111] px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark)] transition hover:border-[var(--accent-cobalt)] disabled:opacity-50"
        >
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Upload className="h-3.5 w-3.5" />
          )}
          <span>{uploading ? "Subiendo" : "Subir"}</span>
        </button>
      </div>
      {err && (
        <p className="mt-1.5 font-mono text-xs text-[var(--accent-crimson)]">
          {err}
        </p>
      )}
    </div>
  );
}

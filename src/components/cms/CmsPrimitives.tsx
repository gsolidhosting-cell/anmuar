"use client";

import React, { useRef, useState } from "react";
import { Upload, Loader2 } from "lucide-react";

export function CmsCard({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-white/[0.08] bg-[#0B0F19] p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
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
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label className="text-xs font-medium text-slate-300">{label}</label>
        {counter && (
          <span
            className={`font-mono text-[11px] tabular-nums ${
              overLimit ? "text-rose-400" : "text-slate-500"
            }`}
          >
            {counter.current} / {counter.max} caracteres
          </span>
        )}
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-white/[0.09] bg-[#060911] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition focus:border-[#38BDF8] focus:outline-none"
      />
      {helper && <p className="mt-1 text-[11px] text-slate-500">{helper}</p>}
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
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label className="text-xs font-medium text-slate-300">{label}</label>
        {counter && (
          <span
            className={`font-mono text-[11px] tabular-nums ${
              overLimit ? "text-rose-400" : "text-slate-500"
            }`}
          >
            {counter.current} / {counter.max} caracteres
          </span>
        )}
      </div>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full resize-y rounded-lg border border-white/[0.09] bg-[#060911] px-3.5 py-2.5 text-sm leading-relaxed text-slate-100 placeholder:text-slate-600 transition focus:border-[#38BDF8] focus:outline-none"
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
      <label className="mb-1.5 block text-xs font-medium text-slate-300">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-white/[0.09] bg-[#060911] px-3.5 py-2.5 text-sm text-slate-100 transition focus:border-[#38BDF8] focus:outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-[#0B0F19]">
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
    <div className="flex items-center justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#060911] px-4 py-3.5">
      <div>
        <p className="text-sm font-medium text-slate-100">{label}</p>
        {description && (
          <p className="mt-0.5 text-xs text-slate-400">{description}</p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
          checked ? "bg-emerald-500" : "bg-slate-700"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
            checked ? "translate-x-6" : "translate-x-1"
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
      <label className="mb-1.5 block text-xs font-medium text-slate-300">
        {label}
      </label>
      <div className="flex items-center gap-2">
        {kind === "image" && value && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-black p-1">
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
          className="min-w-0 flex-1 rounded-lg border border-white/[0.09] bg-[#060911] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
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
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:border-[#38BDF8] hover:text-white disabled:opacity-50"
        >
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Upload className="h-3.5 w-3.5" />
          )}
          <span>{uploading ? "Subiendo..." : "Subir"}</span>
        </button>
      </div>
      {err && <p className="mt-1 text-xs text-rose-400">{err}</p>}
    </div>
  );
}

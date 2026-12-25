"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Check,
  Download,
  ExternalLink,
  Loader2,
  Lock,
  LogOut,
  Menu,
  RotateCcw,
  Save,
  X,
} from "lucide-react";
import type { CmsPayload } from "@/lib/cms";
import {
  CmsCard,
  CmsInput,
  CmsTextarea,
  CmsToggle,
  MediaUploadField,
} from "./CmsPrimitives";
import {
  CareGuidesEditor,
  EventDatesEditor,
  InboxViewer,
  PartnerLogosEditor,
  RecordsEditor,
  SoundCloudEditor,
  SpacesEditor,
  StudioProjectsEditor,
  type InboxMessage,
  type InboxSubscriber,
} from "./CmsContentEditors";

type TabId =
  | "seo"
  | "store_socials"
  | "hero"
  | "records"
  | "soundcloud"
  | "spaces"
  | "logos"
  | "dates"
  | "studio"
  | "care"
  | "contact"
  | "inbox";

interface SectionMeta {
  title: string;
  subtitle: string;
}

const SECTION_META: Record<TabId, SectionMeta> = {
  seo: {
    title: "SEO y Metadatos",
    subtitle:
      "Optimiza cómo aparece ANMUAR en Google, redes sociales (Open Graph) y enlaces principales.",
  },
  store_socials: {
    title: "Redes y Modo Tienda",
    subtitle:
      "Activa o desactiva la venta directa de vinilos (Stripe) y configura los enlaces oficiales.",
  },
  hero: {
    title: "Hero y Vídeo Principal",
    subtitle:
      "Edita el vídeo de portada a pantalla completa y los titulares bilingües (EN / ES).",
  },
  records: {
    title: "Records (Catálogo)",
    subtitle:
      "Gestiona lanzamientos, portadas, enlaces a Bandcamp/Beatport/Spotify y preescuchas.",
  },
  soundcloud: {
    title: "SoundCloud Archive",
    subtitle:
      "Curaduría de mixes, live sets y podcasts conectados al reproductor persistente.",
  },
  spaces: {
    title: "Spaces y Acústica",
    subtitle:
      "Salas de escucha, instalaciones y fichas técnicas de proyectos espaciales.",
  },
  logos: {
    title: "Logos Colaboraciones",
    subtitle:
      "Carrusel infinito de Selected Collaborations con enlace oficial a cada venue.",
  },
  dates: {
    title: "Agenda y Próximas Fechas",
    subtitle:
      "Showcases, residencias y sesiones en directo enlazadas a Resident Advisor.",
  },
  studio: {
    title: "Studio (Proyectos)",
    subtitle:
      "Casos de dirección sonora, identidad auditiva y bandas sonoras.",
  },
  care: {
    title: "Care (Guías)",
    subtitle:
      "Guías editoriales de conservación de vinilo, escucha consciente y ANMUAR Care.",
  },
  contact: {
    title: "Contacto y Demos",
    subtitle:
      "Correos de booking, prensa, ubicación y norma de envío de demos.",
  },
  inbox: {
    title: "Bandeja de Entrada",
    subtitle:
      "Mensajes recibidos desde #contact y suscriptores de la Private Release List en Supabase.",
  },
};

export function AnmuarCmsDashboard({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<TabId>("seo");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState<CmsPayload | null>(null);
  const [savedSnapshot, setSavedSnapshot] = useState<string>("");
  const [supabaseConnected, setSupabaseConnected] = useState(false);
  const [tableMissing, setTableMissing] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [subscribers, setSubscribers] = useState<InboxSubscriber[]>([]);

  const showToast = (type: "ok" | "err", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4500);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [contentRes, inboxRes] = await Promise.all([
        fetch("/api/cms/content", { cache: "no-store" }),
        fetch("/api/cms/inbox", { cache: "no-store" }),
      ]);

      if (contentRes.status === 401) {
        setAuthenticated(false);
        return;
      }

      const contentJson = (await contentRes.json()) as {
        data: CmsPayload;
        supabaseConnected: boolean;
        tableMissing: boolean;
      };
      setDraft(contentJson.data);
      setSavedSnapshot(JSON.stringify(contentJson.data));
      setSupabaseConnected(contentJson.supabaseConnected);
      setTableMissing(contentJson.tableMissing);

      if (inboxRes.ok) {
        const inboxJson = (await inboxRes.json()) as {
          messages: InboxMessage[];
          subscribers: InboxSubscriber[];
        };
        setMessages(inboxJson.messages ?? []);
        setSubscribers(inboxJson.subscribers ?? []);
      }
    } catch {
      showToast("err", "No se pudo cargar el contenido del CMS.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadAll();
    }
  }, [authenticated, loadAll]);

  const isDirty = useMemo(() => {
    if (!draft) return false;
    return JSON.stringify(draft) !== savedSnapshot;
  }, [draft, savedSnapshot]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim() || authLoading) return;
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/cms/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setAuthError(json.error || "Contraseña incorrecta.");
      } else {
        setPassword("");
        setAuthenticated(true);
      }
    } catch {
      setAuthError("Error de red al iniciar sesión.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/cms/auth", { method: "DELETE" });
    setAuthenticated(false);
    setDraft(null);
  };

  const handleUndo = () => {
    if (!savedSnapshot) return;
    setDraft(JSON.parse(savedSnapshot) as CmsPayload);
    showToast("ok", "Cambios descartados.");
  };

  const handleSave = async () => {
    if (!draft || saving) return;
    setSaving(true);
    try {
      const res = await fetch("/api/cms/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: draft }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        tableMissing?: boolean;
      };
      if (!res.ok || !json.ok) {
        if (json.tableMissing) setTableMissing(true);
        showToast("err", json.error || "Error al guardar y publicar.");
      } else {
        setSavedSnapshot(JSON.stringify(draft));
        setSupabaseConnected(true);
        setTableMissing(false);
        showToast("ok", "Guardado y publicado en vivo.");
      }
    } catch {
      showToast("err", "Error de red al guardar.");
    } finally {
      setSaving(false);
    }
  };

  const handleExportJson = () => {
    if (!draft) return;
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `anmuar-cms-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // ---------------- LOGIN SCREEN ----------------
  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#060911] px-4 text-slate-100">
        <div className="w-full max-w-md rounded-2xl border border-white/[0.09] bg-[#0B0F19] p-8 shadow-2xl">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE] to-[#A855F7] font-mono text-sm font-bold text-[#050811]">
              AN
            </div>
            <div>
              <h1 className="text-base font-semibold tracking-wide text-white">
                ANMUAR CMS
              </h1>
              <p className="text-xs text-slate-400">
                Panel Editorial · Animals · Music · Art
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="cms-pass"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Contraseña de Administrador
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="cms-pass"
                  type="password"
                  required
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Introduce tu clave de acceso..."
                  className="w-full rounded-lg border border-white/10 bg-[#060911] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 focus:border-[#38BDF8] focus:outline-none"
                />
              </div>
            </div>

            {authError && (
              <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#22D3EE] to-[#A855F7] py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#050811] transition hover:opacity-90 disabled:opacity-60"
            >
              {authLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <span>Entrar al Panel CMS</span>
              )}
            </button>
          </form>

          <p className="mt-5 text-center text-[11px] text-slate-500">
            Clave configurable en Render con{" "}
            <code className="text-slate-300">CMS_ADMIN_PASSWORD</code>.
          </p>
        </div>
      </div>
    );
  }

  // ---------------- SIDEBAR NAV DEFINITION ----------------
  const navGroups: Array<{
    heading: string;
    items: Array<{ id: TabId; label: string; badge?: string | number }>;
  }> = [
    {
      heading: "AJUSTES GLOBALES",
      items: [
        { id: "seo", label: "SEO y Metadatos", badge: "Google" },
        { id: "store_socials", label: "Redes y Tienda", badge: "Store" },
      ],
    },
    {
      heading: "CONTENIDO DE LA WEB",
      items: [
        { id: "hero", label: "Hero y Vídeo", badge: "Hero" },
        {
          id: "records",
          label: "Records (Catálogo)",
          badge: draft?.records.length ?? 0,
        },
        {
          id: "soundcloud",
          label: "SoundCloud Archive",
          badge: draft?.soundcloudItems.length ?? 0,
        },
        {
          id: "spaces",
          label: "Spaces y Acústica",
          badge: draft?.spaces.length ?? 0,
        },
        {
          id: "logos",
          label: "Logos Colaboraciones",
          badge: draft?.partnerLogos.length ?? 0,
        },
        {
          id: "dates",
          label: "Agenda / Fechas",
          badge: draft?.eventDates.length ?? 0,
        },
        {
          id: "studio",
          label: "Studio (Proyectos)",
          badge: draft?.studioProjects.length ?? 0,
        },
        {
          id: "care",
          label: "Care (Guías)",
          badge: draft?.careGuides.length ?? 0,
        },
      ],
    },
    {
      heading: "CONVERSIÓN Y MENSAJES",
      items: [
        { id: "contact", label: "Contacto y Demos", badge: "Desk" },
        {
          id: "inbox",
          label: "Bandeja de Entrada",
          badge: messages.length + subscribers.length,
        },
      ],
    },
  ];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col bg-[#080C15]">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#22D3EE] to-[#A855F7] font-mono text-xs font-bold text-[#050811]">
            AN
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.12em] text-white">
              ANMUAR CMS
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-400">
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full ${
                  supabaseConnected ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              <span>
                {supabaseConnected
                  ? "Conectado en la nube"
                  : "Pendiente migración SQL"}
              </span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="rounded-lg p-1.5 text-slate-400 hover:text-white lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Navigation Groups */}
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {navGroups.map((group) => (
          <div key={group.heading}>
            <p className="mb-2 px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              {group.heading}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileNavOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition ${
                      active
                        ? "border border-[#38BDF8]/40 bg-[#38BDF8]/12 text-white shadow-[0_0_20px_rgba(56,189,248,0.08)]"
                        : "border border-transparent text-slate-400 hover:bg-white/[0.03] hover:text-slate-200"
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                    {item.badge !== undefined && (
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                          active
                            ? "bg-[#38BDF8]/20 text-[#38BDF8]"
                            : "bg-white/[0.06] text-slate-400"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Utility Actions */}
      <div className="space-y-2 border-t border-white/[0.07] p-3">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-200 transition hover:border-[#38BDF8] hover:text-white"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Ver web en vivo</span>
        </a>
        <button
          type="button"
          onClick={handleExportJson}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-200 transition hover:border-white/25 hover:text-white"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Descargar JSON</span>
        </button>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-rose-500/25 bg-rose-500/10 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-rose-300 transition hover:bg-rose-500/20"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </div>
  );

  const meta = SECTION_META[activeTab];

  return (
    <div className="flex min-h-screen bg-[#060911] text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[264px] shrink-0 border-r border-white/[0.07] lg:block">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="h-full w-[275px] border-r border-white/10 shadow-2xl">
            {renderSidebarContent()}
          </div>
          <div
            className="flex-1 bg-black/70 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#060911]/92 px-4 py-3.5 backdrop-blur-md sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold text-white sm:text-lg">
                {meta.title}
              </h1>
              <p className="hidden truncate text-xs text-slate-400 sm:block">
                {meta.subtitle}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Save Status Pill */}
            <span
              className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium md:inline-flex ${
                isDirty
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                  : "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
              }`}
            >
              {isDirty ? (
                <>
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  <span>Cambios sin guardar</span>
                </>
              ) : (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Todo guardado</span>
                </>
              )}
            </span>

            <button
              type="button"
              disabled={!isDirty || saving}
              onClick={handleUndo}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-200 transition hover:border-white/25 disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Deshacer</span>
            </button>

            <button
              type="button"
              disabled={saving || !draft}
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#22D3EE] to-[#A855F7] px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#050811] shadow-[0_0_24px_rgba(34,211,238,0.22)] transition hover:opacity-90 disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              <span>{saving ? "Guardando..." : "Guardar y Publicar"}</span>
            </button>
          </div>
        </header>

        {/* Feedback Toast / Migration Banner */}
        <main className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-4 py-6 sm:px-7">
          {tableMissing && (
            <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
              <strong className="font-semibold">
                Falta un paso de 10 segundos en Supabase:
              </strong>{" "}
              ejecuta el archivo{" "}
              <code className="rounded bg-black/40 px-1.5 py-0.5 text-amber-100">
                supabase/migrations/003_cms_content.sql
              </code>{" "}
              en tu <strong>SQL Editor</strong> de Supabase para activar el
              guardado en la nube y la subida directa de imágenes/vídeos/audios.
            </div>
          )}

          {toast && (
            <div
              className={`rounded-xl border px-4 py-3 text-xs font-medium ${
                toast.type === "ok"
                  ? "border-emerald-500/35 bg-emerald-500/12 text-emerald-200"
                  : "border-rose-500/35 bg-rose-500/12 text-rose-200"
              }`}
            >
              {toast.msg}
            </div>
          )}

          {loading || !draft ? (
            <div className="flex items-center justify-center py-24 text-sm text-slate-400">
              <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#38BDF8]" />
              Cargando panel editorial...
            </div>
          ) : (
            <>
              {/* TAB 1: SEO & METADATA (with real-time Google Preview) */}
              {activeTab === "seo" && (
                <div className="space-y-6">
                  <CmsCard title="Vista Previa en Google (SEO en Tiempo Real)">
                    <div className="rounded-xl bg-white p-5 text-[#202124] shadow-inner">
                      <p className="truncate text-xs text-[#4d5156]">
                        {draft.seo.canonicalUrl || "https://anmuar.com"} ›
                      </p>
                      <p className="mt-1 truncate text-xl font-normal text-[#1a0dab]">
                        {draft.seo.metaTitle || "ANMUAR — Records, Spaces, Studio & Care"}
                      </p>
                      <p className="mt-1 line-clamp-2 text-sm leading-snug text-[#4d5156]">
                        {draft.seo.metaDescription ||
                          "Independent creative platform for electronic music, spatial acoustics, and art."}
                      </p>
                    </div>
                  </CmsCard>

                  <CmsCard title="Configuración SEO y Corporativa">
                    <div className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <CmsInput
                          label="Nombre del Sitio"
                          value={draft.seo.siteName}
                          onChange={(v) =>
                            setDraft({ ...draft, seo: { ...draft.seo, siteName: v } })
                          }
                        />
                        <CmsInput
                          label="Razón Social / Plataforma"
                          value={draft.seo.companyName}
                          onChange={(v) =>
                            setDraft({ ...draft, seo: { ...draft.seo, companyName: v } })
                          }
                        />
                      </div>

                      <CmsInput
                        label="Título SEO (Title Tag)"
                        value={draft.seo.metaTitle}
                        onChange={(v) =>
                          setDraft({ ...draft, seo: { ...draft.seo, metaTitle: v } })
                        }
                        counter={{ current: draft.seo.metaTitle.length, max: 65 }}
                      />

                      <CmsTextarea
                        label="Meta Descripción SEO"
                        value={draft.seo.metaDescription}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            seo: { ...draft.seo, metaDescription: v },
                          })
                        }
                        counter={{
                          current: draft.seo.metaDescription.length,
                          max: 160,
                        }}
                      />

                      <CmsInput
                        label="Palabras Clave (Keywords)"
                        value={draft.seo.keywords}
                        onChange={(v) =>
                          setDraft({ ...draft, seo: { ...draft.seo, keywords: v } })
                        }
                      />

                      <div className="grid gap-4 sm:grid-cols-2">
                        <CmsInput
                          label="Dominio Canónico"
                          value={draft.seo.canonicalUrl}
                          onChange={(v) =>
                            setDraft({
                              ...draft,
                              seo: { ...draft.seo, canonicalUrl: v },
                            })
                          }
                          placeholder="https://anmuar.com"
                        />
                        <MediaUploadField
                          label="Imagen Open Graph (Redes y WhatsApp · 1200×630)"
                          value={draft.seo.ogImageUrl}
                          onChange={(v) =>
                            setDraft({ ...draft, seo: { ...draft.seo, ogImageUrl: v } })
                          }
                          folder="seo"
                          accept="image/*"
                        />
                      </div>
                    </div>
                  </CmsCard>
                </div>
              )}

              {/* TAB 2: STORE MODE & SOCIAL CHANNELS */}
              {activeTab === "store_socials" && (
                <div className="space-y-6">
                  <CmsCard
                    title="Modo de Tienda Híbrido (Digital hoy / Vinilos mañana)"
                    subtitle="Controla en un clic si los visitantes ven enlaces directos a Bandcamp/Beatport o el carrito físico con Stripe."
                  >
                    <CmsToggle
                      label="Activar Tienda Directa de Vinilos (Bag + Stripe Checkout)"
                      description="Apagado (OFF): se oculta Bag (0) del menú y cada lanzamiento redirige a Bandcamp, Beatport, Juno y Spotify. Encendido (ON): activa precios, stock en Supabase y pagos con Stripe."
                      checked={Boolean(draft.settings.enableDirectStore)}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          settings: { ...draft.settings, enableDirectStore: v },
                        })
                      }
                    />
                  </CmsCard>

                  <CmsCard
                    title="Redes Sociales y Tiendas Oficiales (Header y #contact)"
                    subtitle="Los iconos que dejes vacíos se ocultan automáticamente de la barra superior."
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <CmsInput
                        label="SoundCloud Profile URL"
                        value={draft.settings.soundcloudProfileUrl}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, soundcloudProfileUrl: v },
                          })
                        }
                      />
                      <CmsInput
                        label="Instagram URL"
                        value={draft.settings.instagramUrl || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, instagramUrl: v },
                          })
                        }
                      />
                      <CmsInput
                        label="Bandcamp URL"
                        value={draft.settings.bandcampUrl || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, bandcampUrl: v },
                          })
                        }
                      />
                      <CmsInput
                        label="Beatport URL"
                        value={draft.settings.beatportUrl || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, beatportUrl: v },
                          })
                        }
                      />
                      <CmsInput
                        label="Discogs URL"
                        value={draft.settings.discogsUrl || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, discogsUrl: v },
                          })
                        }
                      />
                      <CmsInput
                        label="Resident Advisor (RA) URL"
                        value={draft.settings.residentAdvisorUrl || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, residentAdvisorUrl: v },
                          })
                        }
                      />
                    </div>
                  </CmsCard>
                </div>
              )}

              {/* TAB 3: HERO & VIDEO */}
              {activeTab === "hero" && (
                <div className="space-y-6">
                  <CmsCard title="Vídeo e Imagen de Portada (Full-Bleed)">
                    <div className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <MediaUploadField
                          label="Vídeo Hero (MP4)"
                          value={draft.settings.heroVideoUrl}
                          onChange={(v) =>
                            setDraft({
                              ...draft,
                              settings: { ...draft.settings, heroVideoUrl: v },
                            })
                          }
                          folder="video"
                          accept="video/mp4,video/webm"
                          kind="video"
                        />
                        <MediaUploadField
                          label="Imagen Póster (Fallback)"
                          value={draft.settings.heroPosterUrl}
                          onChange={(v) =>
                            setDraft({
                              ...draft,
                              settings: { ...draft.settings, heroPosterUrl: v },
                            })
                          }
                          folder="hero"
                          accept="image/*"
                        />
                      </div>

                      {draft.settings.heroVideoUrl && (
                        <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                          <video
                            key={draft.settings.heroVideoUrl}
                            src={draft.settings.heroVideoUrl}
                            poster={draft.settings.heroPosterUrl}
                            muted
                            loop
                            autoPlay
                            playsInline
                            className="aspect-[16/7] w-full object-cover opacity-85"
                          />
                        </div>
                      )}
                    </div>
                  </CmsCard>

                  <CmsCard title="Titulares Bilingües (Inglés Principal / Español)">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <CmsInput
                        label="Titular Hero (Inglés — Principal)"
                        value={draft.settings.heroHeadlineEn || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, heroHeadlineEn: v },
                          })
                        }
                      />
                      <CmsInput
                        label="Titular Hero (Español)"
                        value={draft.settings.heroHeadlineEs || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, heroHeadlineEs: v },
                          })
                        }
                      />
                      <CmsTextarea
                        label="Subtítulo Hero (Inglés)"
                        value={draft.settings.heroSublineEn || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, heroSublineEn: v },
                          })
                        }
                      />
                      <CmsTextarea
                        label="Subtítulo Hero (Español)"
                        value={draft.settings.heroSublineEs || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, heroSublineEs: v },
                          })
                        }
                      />
                    </div>
                  </CmsCard>
                </div>
              )}

              {/* CONTENT TABS */}
              {activeTab === "records" && (
                <RecordsEditor
                  records={draft.records}
                  onChange={(records) => setDraft({ ...draft, records })}
                />
              )}

              {activeTab === "soundcloud" && (
                <SoundCloudEditor
                  items={draft.soundcloudItems}
                  onChange={(soundcloudItems) =>
                    setDraft({ ...draft, soundcloudItems })
                  }
                />
              )}

              {activeTab === "spaces" && (
                <SpacesEditor
                  spaces={draft.spaces}
                  onChange={(spaces) => setDraft({ ...draft, spaces })}
                />
              )}

              {activeTab === "logos" && (
                <PartnerLogosEditor
                  logos={draft.partnerLogos}
                  onChange={(partnerLogos) => setDraft({ ...draft, partnerLogos })}
                />
              )}

              {activeTab === "dates" && (
                <EventDatesEditor
                  dates={draft.eventDates}
                  onChange={(eventDates) => setDraft({ ...draft, eventDates })}
                />
              )}

              {activeTab === "studio" && (
                <StudioProjectsEditor
                  projects={draft.studioProjects}
                  onChange={(studioProjects) =>
                    setDraft({ ...draft, studioProjects })
                  }
                />
              )}

              {activeTab === "care" && (
                <CareGuidesEditor
                  guides={draft.careGuides}
                  onChange={(careGuides) => setDraft({ ...draft, careGuides })}
                />
              )}

              {activeTab === "contact" && (
                <CmsCard title="Correos Directos, Ubicación y Política de Demos">
                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <CmsInput
                        label="Email General y Sello"
                        value={draft.settings.contactEmail}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, contactEmail: v },
                          })
                        }
                      />
                      <CmsInput
                        label="Email Booking y Curaduría"
                        value={draft.settings.bookingEmail}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, bookingEmail: v },
                          })
                        }
                      />
                      <CmsInput
                        label="Email Prensa y Tiendas"
                        value={draft.settings.pressEmail}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, pressEmail: v },
                          })
                        }
                      />
                      <CmsInput
                        label="Coordenadas / Ciudades"
                        value={draft.settings.location}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, location: v },
                          })
                        }
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <CmsTextarea
                        label="Norma de Demos (Inglés)"
                        value={draft.settings.demosRuleEn || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, demosRuleEn: v },
                          })
                        }
                      />
                      <CmsTextarea
                        label="Norma de Demos (Español)"
                        value={draft.settings.demosRuleEs || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, demosRuleEs: v },
                          })
                        }
                      />
                    </div>
                  </div>
                </CmsCard>
              )}

              {activeTab === "inbox" && (
                <InboxViewer messages={messages} subscribers={subscribers} />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

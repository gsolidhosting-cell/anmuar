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
  | "pixels_sem"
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
  dotClass: string;
}

const SECTION_META: Record<TabId, SectionMeta> = {
  seo: {
    title: "SEO y Metadatos",
    subtitle:
      "Optimiza cómo aparece ANMUAR en Google, redes sociales (Open Graph) y enlaces principales.",
    dotClass: "bg-[var(--accent-cobalt)]",
  },
  pixels_sem: {
    title: "Píxeles y SEM",
    subtitle:
      "Conecta Google Analytics 4, Google Ads, Meta Pixel, TikTok Pixel, Search Console y JSON-LD.",
    dotClass: "bg-[var(--accent-ochre)]",
  },
  store_socials: {
    title: "Redes y Modo Tienda",
    subtitle:
      "Activa o desactiva la venta directa de vinilos (Stripe) y configura los enlaces oficiales.",
    dotClass: "bg-[var(--accent-emerald)]",
  },
  hero: {
    title: "Hero y Vídeo Principal",
    subtitle:
      "Edita el vídeo de portada a pantalla completa y los titulares bilingües (EN / ES).",
    dotClass: "bg-[var(--accent-cobalt)]",
  },
  records: {
    title: "Records (Catálogo)",
    subtitle:
      "Gestiona lanzamientos, portadas, enlaces a Bandcamp/Beatport/Spotify y preescuchas.",
    dotClass: "bg-[var(--accent-cobalt)]",
  },
  soundcloud: {
    title: "SoundCloud Archive",
    subtitle:
      "Curaduría de mixes, live sets y podcasts conectados al reproductor persistente.",
    dotClass: "bg-[var(--accent-emerald)]",
  },
  spaces: {
    title: "Spaces y Acústica",
    subtitle:
      "Salas de escucha, instalaciones y fichas técnicas de proyectos espaciales.",
    dotClass: "bg-[var(--accent-magenta)]",
  },
  logos: {
    title: "Logos Colaboraciones",
    subtitle:
      "Carrusel infinito de Selected Collaborations con enlace oficial a cada venue.",
    dotClass: "bg-[var(--accent-magenta)]",
  },
  dates: {
    title: "Agenda y Próximas Fechas",
    subtitle:
      "Showcases, residencias y sesiones en directo enlazadas a Resident Advisor.",
    dotClass: "bg-[var(--accent-crimson)]",
  },
  studio: {
    title: "Studio (Proyectos)",
    subtitle:
      "Casos de dirección sonora, identidad auditiva y bandas sonoras.",
    dotClass: "bg-[var(--accent-ochre)]",
  },
  care: {
    title: "Care (Guías)",
    subtitle:
      "Guías editoriales de conservación de vinilo, escucha consciente y ANMUAR Care.",
    dotClass: "bg-[var(--accent-emerald)]",
  },
  contact: {
    title: "Contacto y Demos",
    subtitle:
      "Correos de booking, prensa, ubicación y norma de envío de demos.",
    dotClass: "bg-[var(--accent-crimson)]",
  },
  inbox: {
    title: "Bandeja de Entrada",
    subtitle:
      "Mensajes recibidos desde #contact y suscriptores de la Private Release List en Supabase.",
    dotClass: "bg-[var(--accent-ochre)]",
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

  const handleLoadFreshDefaults = async () => {
    if (!draft) return;
    try {
      const res = await fetch("/api/cms/content?defaults=1", {
        cache: "no-store",
      });
      if (!res.ok) return;
      const json = (await res.json()) as { data: CmsPayload };
      setDraft({
        ...json.data,
        // Preserve user's existing SEO & Pixel IDs
        seo: draft.seo,
      });
      showToast(
        "ok",
        "Plantilla minimalista cargada (ANMUAR001 + 7 espacios + Studio/Care). Pulsa Guardar y Publicar para aplicar."
      );
    } catch {
      showToast("err", "No se pudo cargar la plantilla base.");
    }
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

  // ---------------- LOGIN SCREEN (ANMUAR MONOCHROME EDITORIAL) ----------------
  if (!authenticated) {
    return (
      <div className="surface-dark flex min-h-screen flex-col items-center justify-center px-5">
        <div className="w-full max-w-md border border-[var(--line-on-dark)] bg-[#0E0E0E]">
          <div className="chromatic-thread" aria-hidden="true" />
          <div className="p-8 sm:p-10">
            <div className="mb-8 flex items-center justify-between border-b border-[var(--line-on-dark)] pb-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/artworks/logo-light.png"
                alt="anmuar"
                className="h-6 w-auto object-contain opacity-95"
              />
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ink-on-dark-muted)]">
                <span className="status-dot bg-[var(--accent-cobalt)]" />
                <span>CMS</span>
              </span>
            </div>

            <h1 className="text-2xl font-light tracking-[-0.02em] text-[var(--ink-on-dark)]">
              Panel Editorial
            </h1>
            <p className="mt-1.5 text-sm text-[var(--ink-on-dark-muted)]">
              Animals · Music · Art — Acceso privado de administración.
            </p>

            <form onSubmit={handleLogin} className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="cms-pass"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-on-dark-muted)]"
                >
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-on-dark-faint)]" />
                  <input
                    id="cms-pass"
                    type="password"
                    required
                    autoFocus
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full border border-[var(--line-on-dark-strong)] bg-[#0A0A0A] py-3 pl-10 pr-4 font-mono text-sm text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-faint)] focus:border-[var(--accent-cobalt)] focus:outline-none"
                  />
                </div>
              </div>

              {authError && (
                <p className="flex items-center gap-2 border border-[var(--accent-crimson)] px-3.5 py-2.5 font-mono text-xs text-[var(--ink-on-dark)]">
                  <span className="status-dot bg-[var(--accent-crimson)]" />
                  <span>{authError}</span>
                </p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="flex w-full items-center justify-center gap-2 border border-[#F4F3EF] bg-[#F4F3EF] py-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0A0A0A] transition hover:border-[var(--accent-cobalt)] hover:bg-white disabled:opacity-50"
              >
                {authLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <span>Entrar al Panel →</span>
                )}
              </button>
            </form>

            <p className="mt-6 font-mono text-[11px] text-[var(--ink-on-dark-faint)]">
              Configurable en Render mediante{" "}
              <code className="text-[var(--ink-on-dark-muted)]">
                CMS_ADMIN_PASSWORD
              </code>
              .
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- SIDEBAR NAV DEFINITION ----------------
  const navGroups: Array<{
    heading: string;
    items: Array<{
      id: TabId;
      label: string;
      badge?: string | number;
      dotClass: string;
    }>;
  }> = [
    {
      heading: "AJUSTES GLOBALES",
      items: [
        {
          id: "seo",
          label: "SEO y Metadatos",
          badge: "Google",
          dotClass: "bg-[var(--accent-cobalt)]",
        },
        {
          id: "pixels_sem",
          label: "Píxeles y SEM",
          badge: "Ads",
          dotClass: "bg-[var(--accent-ochre)]",
        },
        {
          id: "store_socials",
          label: "Redes y Tienda",
          badge: "Store",
          dotClass: "bg-[var(--accent-emerald)]",
        },
      ],
    },
    {
      heading: "CONTENIDO DE LA WEB",
      items: [
        {
          id: "hero",
          label: "Hero y Vídeo",
          badge: "Hero",
          dotClass: "bg-[var(--accent-cobalt)]",
        },
        {
          id: "records",
          label: "Records (Catálogo)",
          badge: draft?.records.length ?? 0,
          dotClass: "bg-[var(--accent-cobalt)]",
        },
        {
          id: "soundcloud",
          label: "SoundCloud Archive",
          badge: draft?.soundcloudItems.length ?? 0,
          dotClass: "bg-[var(--accent-emerald)]",
        },
        {
          id: "spaces",
          label: "Spaces y Acústica",
          badge: draft?.spaces.length ?? 0,
          dotClass: "bg-[var(--accent-magenta)]",
        },
        {
          id: "logos",
          label: "Logos Colaboraciones",
          badge: draft?.partnerLogos.length ?? 0,
          dotClass: "bg-[var(--accent-magenta)]",
        },
        {
          id: "dates",
          label: "Agenda / Fechas",
          badge: draft?.eventDates.length ?? 0,
          dotClass: "bg-[var(--accent-crimson)]",
        },
        {
          id: "studio",
          label: "Studio (Proyectos)",
          badge: draft?.studioProjects.length ?? 0,
          dotClass: "bg-[var(--accent-ochre)]",
        },
        {
          id: "care",
          label: "Care (Guías)",
          badge: draft?.careGuides.length ?? 0,
          dotClass: "bg-[var(--accent-emerald)]",
        },
      ],
    },
    {
      heading: "CONVERSIÓN Y MENSAJES",
      items: [
        {
          id: "contact",
          label: "Contacto y Demos",
          badge: "Desk",
          dotClass: "bg-[var(--accent-crimson)]",
        },
        {
          id: "inbox",
          label: "Bandeja de Entrada",
          badge: messages.length + subscribers.length,
          dotClass: "bg-[var(--accent-ochre)]",
        },
      ],
    },
  ];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col bg-[#080808]">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-[var(--line-on-dark)] px-5 py-4">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/artworks/logo-light.png"
            alt="anmuar"
            className="h-5 w-auto object-contain opacity-95"
          />
          <p className="mt-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)]">
            <span
              className={`status-dot ${
                supabaseConnected
                  ? "bg-[var(--accent-emerald)]"
                  : "bg-[var(--accent-ochre)]"
              }`}
            />
            <span>
              {supabaseConnected ? "Conectado en la nube" : "Pendiente SQL 003"}
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="p-1.5 text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Navigation Groups */}
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {navGroups.map((group) => (
          <div key={group.heading}>
            <p className="mb-2 px-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-on-dark-faint)]">
              {group.heading}
            </p>
            <div className="space-y-0.5">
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
                    className={`flex w-full items-center justify-between gap-2 border-l-2 px-3 py-2.5 text-left text-xs transition ${
                      active
                        ? "border-[var(--accent-cobalt)] bg-[#141414] text-[var(--ink-on-dark)]"
                        : "border-transparent text-[var(--ink-on-dark-muted)] hover:bg-[#101010] hover:text-[var(--ink-on-dark)]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`status-dot transition ${
                          active ? item.dotClass : "bg-[var(--line-on-dark-strong)]"
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className={`shrink-0 border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${
                          active
                            ? "border-[var(--line-on-dark-strong)] text-[var(--ink-on-dark)]"
                            : "border-[var(--line-on-dark)] text-[var(--ink-on-dark-faint)]"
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
      <div className="space-y-2 border-t border-[var(--line-on-dark)] p-3.5">
        <a
          href={draft?.settings.maintenanceMode ? "/?preview=anmuar" : "/"}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 border border-[var(--line-on-dark)] bg-[#0E0E0E] py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark)] transition hover:border-[var(--accent-cobalt)]"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>
            {draft?.settings.maintenanceMode
              ? "Ver preview privado"
              : "Ver web en vivo"}
          </span>
        </a>
        <button
          type="button"
          onClick={handleExportJson}
          className="flex w-full items-center justify-center gap-2 border border-[var(--line-on-dark)] bg-[#0E0E0E] py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)] transition hover:border-[var(--line-on-dark-strong)] hover:text-[var(--ink-on-dark)]"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Descargar JSON</span>
        </button>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 border border-[var(--line-on-dark)] bg-[#0A0A0A] py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark-muted)] transition hover:border-[var(--accent-crimson)] hover:text-[var(--ink-on-dark)]"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </div>
  );

  const meta = SECTION_META[activeTab];

  return (
    <div className="surface-dark flex min-h-screen">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[272px] shrink-0 border-r border-[var(--line-on-dark)] lg:block">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="h-full w-[280px] border-r border-[var(--line-on-dark-strong)] shadow-2xl">
            {renderSidebarContent()}
          </div>
          <div
            className="flex-1 bg-black/75 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Bar + 1px ANMUAR Chromatic Thread */}
        <header className="sticky top-0 z-30 bg-[#0A0A0A]/94 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="border border-[var(--line-on-dark)] p-2 text-[var(--ink-on-dark)] lg:hidden"
                aria-label="Abrir menú"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <h1 className="flex items-center gap-2.5 truncate text-lg font-light tracking-[-0.02em] text-[var(--ink-on-dark)] sm:text-xl">
                  <span className={`status-dot ${meta.dotClass}`} />
                  <span className="truncate">{meta.title}</span>
                </h1>
                <p className="mt-0.5 hidden truncate text-xs text-[var(--ink-on-dark-muted)] sm:block">
                  {meta.subtitle}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
              {/* Save Status Indicator */}
              <span
                className={`hidden items-center gap-2 border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] md:inline-flex ${
                  isDirty
                    ? "border-[var(--accent-ochre)] text-[var(--ink-on-dark)]"
                    : "border-[var(--line-on-dark)] text-[var(--ink-on-dark-muted)]"
                }`}
              >
                {isDirty ? (
                  <>
                    <span className="status-dot bg-[var(--accent-ochre)]" />
                    <span>Sin guardar</span>
                  </>
                ) : (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                    <span>Todo guardado</span>
                  </>
                )}
              </span>

              <button
                type="button"
                disabled={!isDirty || saving}
                onClick={handleUndo}
                className="inline-flex items-center gap-1.5 border border-[var(--line-on-dark-strong)] bg-transparent px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-on-dark)] transition hover:border-[var(--ink-on-dark)] disabled:opacity-35"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Deshacer</span>
              </button>

              <button
                type="button"
                disabled={saving || !draft}
                onClick={handleSave}
                className="inline-flex items-center gap-2 border border-[#F4F3EF] bg-[#F4F3EF] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#0A0A0A] transition hover:border-[var(--accent-emerald)] hover:bg-white disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                <span>{saving ? "Guardando..." : "Guardar y Publicar"}</span>
              </button>
            </div>
          </div>
          <div className="chromatic-thread opacity-80" aria-hidden="true" />
        </header>

        {/* Main Workspace */}
        <main className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-4 py-7 sm:px-8 sm:py-9">
          {tableMissing && (
            <div className="flex items-start gap-3 border border-[var(--accent-ochre)] bg-[#111111] p-4 font-mono text-xs leading-relaxed text-[var(--ink-on-dark)]">
              <span className="mt-1.5 status-dot bg-[var(--accent-ochre)]" />
              <div>
                <strong className="uppercase tracking-[0.12em]">
                  Falta un paso de 10 segundos en Supabase:
                </strong>{" "}
                ejecuta{" "}
                <code className="border border-[var(--line-on-dark)] px-1.5 py-0.5">
                  supabase/migrations/003_cms_content.sql
                </code>{" "}
                en el SQL Editor de Supabase para activar el guardado en la nube
                y la subida directa de archivos.
              </div>
            </div>
          )}

          {toast && (
            <div
              className={`flex items-center gap-2.5 border bg-[#111111] px-4 py-3 font-mono text-xs text-[var(--ink-on-dark)] ${
                toast.type === "ok"
                  ? "border-[var(--accent-emerald)]"
                  : "border-[var(--accent-crimson)]"
              }`}
            >
              <span
                className={`status-dot ${
                  toast.type === "ok"
                    ? "bg-[var(--accent-emerald)]"
                    : "bg-[var(--accent-crimson)]"
                }`}
              />
              <span>{toast.msg}</span>
            </div>
          )}

          {loading || !draft ? (
            <div className="flex items-center justify-center py-24 font-mono text-xs uppercase tracking-[0.2em] text-[var(--ink-on-dark-muted)]">
              <Loader2 className="mr-2.5 h-4 w-4 animate-spin" />
              Cargando archivo editorial...
            </div>
          ) : (
            <>
              {/* TAB 1: SEO & METADATA (with real-time Google Preview) */}
              {activeTab === "seo" && (
                <div className="space-y-6">
                  <CmsCard
                    title="Vista Previa en Google (SEO en Tiempo Real)"
                    dotClass="bg-[var(--accent-cobalt)]"
                  >
                    <div className="border border-[var(--line-on-light-strong)] bg-[#F4F3EF] p-5 text-[#202124]">
                      <p className="truncate font-mono text-xs text-[#5a5954]">
                        {draft.seo.canonicalUrl || "https://anmuar.com"} ›
                      </p>
                      <p className="mt-1.5 truncate text-xl font-normal text-[#1a0dab]">
                        {draft.seo.metaTitle ||
                          "ANMUAR — Records, Spaces, Studio & Care"}
                      </p>
                      <p className="mt-1 line-clamp-2 text-sm leading-snug text-[#4d5156]">
                        {draft.seo.metaDescription ||
                          "Independent creative platform for electronic music, spatial acoustics, and art."}
                      </p>
                    </div>
                  </CmsCard>

                  <CmsCard
                    title="Configuración SEO y Corporativa"
                    dotClass="bg-[var(--accent-cobalt)]"
                  >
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
                          label="Imagen Open Graph (Redes · 1200×630)"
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

              {/* TAB 2: PÍXELES Y SEM (GA4, GTM, GOOGLE ADS, META, TIKTOK, JSON-LD) */}
              {activeTab === "pixels_sem" && (
                <div className="space-y-6">
                  <CmsCard
                    title="Google Search Console y Datos Estructurados (SEO Técnico)"
                    subtitle="Verifica la propiedad en Google y activa Schema.org (Organization + MusicAlbum + MusicEvent)."
                    dotClass="bg-[var(--accent-cobalt)]"
                  >
                    <div className="space-y-4">
                      <CmsInput
                        label="Google Search Console (Meta Tag Verification)"
                        value={draft.seo.googleSiteVerification || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            seo: { ...draft.seo, googleSiteVerification: v },
                          })
                        }
                        placeholder="Ej. AbCdEf1234567890_tu_codigo_de_verificacion"
                        helper="Copia solo el valor del atributo content='' que te da Google Search Console."
                      />

                      <CmsToggle
                        label="Activar JSON-LD (Schema.org MusicAlbum, Organization y MusicEvent)"
                        description="Genera automáticamente datos estructurados de tu sello, lanzamientos con links a Bandcamp/Beatport y próximas fechas para resultados enriquecidos en Google."
                        checked={draft.seo.enableStructuredData !== false}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            seo: { ...draft.seo, enableStructuredData: v },
                          })
                        }
                      />
                    </div>
                  </CmsCard>

                  <CmsCard
                    title="Google Analytics 4, Tag Manager y Google Ads (SEM)"
                    subtitle="Los scripts solo se cargan si rellenas su ID. Deja vacío lo que no utilices."
                    dotClass="bg-[var(--accent-ochre)]"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <CmsInput
                        label="Google Analytics 4 (Measurement ID)"
                        value={draft.seo.googleAnalyticsId || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            seo: { ...draft.seo, googleAnalyticsId: v },
                          })
                        }
                        placeholder="G-XXXXXXXXXX"
                      />
                      <CmsInput
                        label="Google Tag Manager (Opcional)"
                        value={draft.seo.googleTagManagerId || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            seo: { ...draft.seo, googleTagManagerId: v },
                          })
                        }
                        placeholder="GTM-XXXXXXX"
                      />
                      <CmsInput
                        label="Google Ads ID"
                        value={draft.seo.googleAdsId || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            seo: { ...draft.seo, googleAdsId: v },
                          })
                        }
                        placeholder="AW-123456789"
                      />
                      <CmsInput
                        label="Google Ads Conversion Label (#contact)"
                        value={draft.seo.googleAdsContactLabel || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            seo: { ...draft.seo, googleAdsContactLabel: v },
                          })
                        }
                        placeholder="Ej. xYz123AbC_label"
                        helper="Se dispara automáticamente al enviarse el formulario #contact (leads de Spaces, Studio y Booking)."
                      />
                    </div>
                  </CmsCard>

                  <CmsCard
                    title="Píxeles Sociales (Instagram / Meta Ads y TikTok Ads)"
                    subtitle="Ideal para remarketing a oyentes y campañas de lanzamiento de singles/EPs."
                    dotClass="bg-[var(--accent-magenta)]"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <CmsInput
                        label="Meta Pixel ID (Instagram & Facebook)"
                        value={draft.seo.metaPixelId || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            seo: { ...draft.seo, metaPixelId: v },
                          })
                        }
                        placeholder="123456789012345"
                      />
                      <CmsInput
                        label="TikTok Pixel ID (Opcional)"
                        value={draft.seo.tiktokPixelId || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            seo: { ...draft.seo, tiktokPixelId: v },
                          })
                        }
                        placeholder="CXXXXXXXXXXXXXXX"
                      />
                    </div>
                  </CmsCard>

                  <CmsCard
                    title="Eventos de Conversión Automatizados en la Web"
                    subtitle="En cuanto guardes un ID arriba, la web ya envía estos eventos sin configurar nada extra:"
                    dotClass="bg-[var(--accent-emerald)]"
                  >
                    <ul className="divide-y divide-[var(--line-on-dark)] border border-[var(--line-on-dark)] bg-[#0A0A0A] font-mono text-xs">
                      <li className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                        <span className="text-[var(--ink-on-dark)]">
                          outbound_store_click / OutboundStoreClick
                        </span>
                        <span className="text-[var(--ink-on-dark-muted)]">
                          Clic en Bandcamp, Beatport, Juno, Spotify o SoundCloud
                        </span>
                      </li>
                      <li className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                        <span className="text-[var(--ink-on-dark)]">
                          generate_lead / Lead / Google Ads Conversion
                        </span>
                        <span className="text-[var(--ink-on-dark-muted)]">
                          Envío del formulario #contact (Spaces, Booking, Studio)
                        </span>
                      </li>
                      <li className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                        <span className="text-[var(--ink-on-dark)]">
                          sign_up / CompleteRegistration
                        </span>
                        <span className="text-[var(--ink-on-dark-muted)]">
                          Registro en Private Release List o aviso de Repress
                        </span>
                      </li>
                    </ul>
                  </CmsCard>
                </div>
              )}

              {/* TAB 3: MAINTENANCE, FUTURE FEATURES & SOCIAL CHANNELS */}
              {activeTab === "store_socials" && (
                <div className="space-y-6">
                  <CmsCard
                    title="Estado de la Web (Mantenimiento)"
                    subtitle="Cuando está activo, los visitantes ven la pantalla minimalista de mantenimiento. Tú siempre puedes revisar la web en /?preview=anmuar."
                    dotClass="bg-[var(--accent-ochre)]"
                    action={
                      <button
                        type="button"
                        onClick={handleLoadFreshDefaults}
                        className="border border-[var(--line-on-dark-strong)] bg-[#0A0A0A] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-on-dark-muted)] transition hover:border-[var(--accent-cobalt)] hover:text-[var(--ink-on-dark)]"
                      >
                        Cargar plantilla nueva (v2)
                      </button>
                    }
                  >
                    <CmsToggle
                      label="Modo Mantenimiento (Ocultar web al público)"
                      description="Encendido (ON): muestra la pantalla de mantenimiento en la portada. Apagado (OFF): la web queda pública para todo el mundo."
                      checked={Boolean(draft.settings.maintenanceMode)}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          settings: { ...draft.settings, maintenanceMode: v },
                        })
                      }
                    />
                  </CmsCard>

                  <CmsCard
                    title="Módulos Preparados para el Futuro (Ocultos por defecto)"
                    subtitle="Enciende cualquiera de estos módulos en 1 clic cuando ANMUAR incorpore vinilos físicos, eventos propios o casos reales."
                    dotClass="bg-[var(--accent-emerald)]"
                  >
                    <div className="space-y-3">
                      <CmsToggle
                        label="Activar Tienda Directa de Vinilos (Bag + Stripe Checkout)"
                        description="Muestra precios, carrito y pasarela Stripe en #records."
                        checked={Boolean(draft.settings.enableDirectStore)}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, enableDirectStore: v },
                          })
                        }
                      />
                      <CmsToggle
                        label="Mostrar filtros All / Vinyl / Digital en Records"
                        description="Oculto mientras todos los lanzamientos sean digitales."
                        checked={Boolean(draft.settings.showRecordFilters)}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, showRecordFilters: v },
                          })
                        }
                      />
                      <CmsToggle
                        label="Mostrar Upcoming Sessions & Showcases en Space"
                        description="Actívalo cuando ANMUAR publique eventos o showcases propios."
                        checked={Boolean(draft.settings.showUpcomingDates)}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, showUpcomingDates: v },
                          })
                        }
                      />
                      <CmsToggle
                        label="Mostrar sección Studio en la web y en el menú"
                        description="Oculta temporalmente hasta tener contenido suficiente de Studio."
                        checked={Boolean(draft.settings.showStudioSection)}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, showStudioSection: v },
                          })
                        }
                      />
                      <CmsToggle
                        label="Mostrar proyectos adicionales en Studio"
                        description="Actívalo cuando añadas proyectos reales de producción o audiovisuales."
                        checked={Boolean(draft.settings.showStudioProjects)}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, showStudioProjects: v },
                          })
                        }
                      />
                      <CmsToggle
                        label="Mostrar proyectos / iniciativas en Care"
                        description="Actívalo cuando existan iniciativas benéficas o colaboraciones confirmadas."
                        checked={Boolean(draft.settings.showCareGuides)}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, showCareGuides: v },
                          })
                        }
                      />
                    </div>
                  </CmsCard>

                  <CmsCard
                    title="Redes Sociales y Tiendas Oficiales (Header y #contact)"
                    subtitle="Los iconos que dejes vacíos se ocultan automáticamente de la barra superior."
                    dotClass="bg-[var(--accent-cobalt)]"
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
                  <CmsCard
                    title="Vídeo e Imagen de Portada (Full-Bleed)"
                    dotClass="bg-[var(--accent-cobalt)]"
                  >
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
                        <div className="overflow-hidden border border-[var(--line-on-dark)] bg-black">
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

                  <CmsCard
                    title="Texto de Presentación (Debajo del Vídeo B&N)"
                    subtitle="Texto breve y editorial que presenta la filosofía de ANMUAR justo debajo del vídeo principal."
                    dotClass="bg-[var(--accent-ochre)]"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <CmsTextarea
                        label="Presentación Home (Inglés — Principal)"
                        rows={5}
                        value={draft.settings.homeIntroEn || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, homeIntroEn: v },
                          })
                        }
                      />
                      <CmsTextarea
                        label="Presentación Home (Español)"
                        rows={5}
                        value={draft.settings.homeIntroEs || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, homeIntroEs: v },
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
                <div className="space-y-6">
                  <CmsCard
                    title="Introducción de Space (Music for Spaces)"
                    dotClass="bg-[var(--accent-magenta)]"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <CmsTextarea
                        label="Texto introductorio (EN)"
                        value={draft.settings.spaceIntroEn || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, spaceIntroEn: v },
                          })
                        }
                      />
                      <CmsTextarea
                        label="Texto introductorio (ES)"
                        value={draft.settings.spaceIntroEs || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, spaceIntroEs: v },
                          })
                        }
                      />
                    </div>
                  </CmsCard>
                  <SpacesEditor
                    spaces={draft.spaces}
                    onChange={(spaces) => setDraft({ ...draft, spaces })}
                  />
                </div>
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
                <div className="space-y-6">
                  <CmsCard
                    title="Texto Editorial de Studio (#studio)"
                    subtitle="Texto visible actualmente en la sección Studio."
                    dotClass="bg-[var(--accent-ochre)]"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <CmsTextarea
                        label="Texto Studio (EN)"
                        rows={5}
                        value={draft.settings.studioBodyEn || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, studioBodyEn: v },
                          })
                        }
                      />
                      <CmsTextarea
                        label="Texto Studio (ES)"
                        rows={5}
                        value={draft.settings.studioBodyEs || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, studioBodyEs: v },
                          })
                        }
                      />
                    </div>
                  </CmsCard>
                  <StudioProjectsEditor
                    projects={draft.studioProjects}
                    onChange={(studioProjects) =>
                      setDraft({ ...draft, studioProjects })
                    }
                  />
                </div>
              )}

              {activeTab === "care" && (
                <div className="space-y-6">
                  <CmsCard
                    title="Texto Editorial de Care — Bienestar Animal (#care)"
                    subtitle="Texto visible actualmente en la sección Care."
                    dotClass="bg-[var(--accent-emerald)]"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <CmsTextarea
                        label="Texto Care (EN)"
                        rows={5}
                        value={draft.settings.careBodyEn || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, careBodyEn: v },
                          })
                        }
                      />
                      <CmsTextarea
                        label="Texto Care (ES)"
                        rows={5}
                        value={draft.settings.careBodyEs || ""}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            settings: { ...draft.settings, careBodyEs: v },
                          })
                        }
                      />
                    </div>
                  </CmsCard>
                  <CareGuidesEditor
                    guides={draft.careGuides}
                    onChange={(careGuides) => setDraft({ ...draft, careGuides })}
                  />
                </div>
              )}

              {activeTab === "contact" && (
                <CmsCard
                  title="Canales Directos de Contacto"
                  subtitle="Correos diferenciados que aparecen en la sección #contact."
                  dotClass="bg-[var(--accent-crimson)]"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <CmsInput
                      label="General enquiries"
                      value={draft.settings.contactEmail}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          settings: { ...draft.settings, contactEmail: v },
                        })
                      }
                      placeholder="info@anmuar.com"
                    />
                    <CmsInput
                      label="ANMUAR Records (Demos)"
                      value={draft.settings.demosEmail || ""}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          settings: { ...draft.settings, demosEmail: v },
                        })
                      }
                      placeholder="demos@anmuar.com"
                    />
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

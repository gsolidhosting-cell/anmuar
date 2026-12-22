import type { AccentColor, InventoryStatus } from "@/types/anmuar";

export const ACCENT_HEX: Record<AccentColor, string> = {
  cobalt: "#1E4FFF",
  ochre: "#D9B81A",
  crimson: "#D62839",
  emerald: "#10A364",
  magenta: "#C245B6",
};

export const ACCENT_CSS_VAR: Record<AccentColor, string> = {
  cobalt: "var(--accent-cobalt)",
  ochre: "var(--accent-ochre)",
  crimson: "var(--accent-crimson)",
  emerald: "var(--accent-emerald)",
  magenta: "var(--accent-magenta)",
};

export const ACCENT_BORDER_CLASS: Record<AccentColor, string> = {
  cobalt: "border-[var(--accent-cobalt)]",
  ochre: "border-[var(--accent-ochre)]",
  crimson: "border-[var(--accent-crimson)]",
  emerald: "border-[var(--accent-emerald)]",
  magenta: "border-[var(--accent-magenta)]",
};

export const ACCENT_HOVER_BORDER_CLASS: Record<AccentColor, string> = {
  cobalt: "hover:border-[var(--accent-cobalt)]",
  ochre: "hover:border-[var(--accent-ochre)]",
  crimson: "hover:border-[var(--accent-crimson)]",
  emerald: "hover:border-[var(--accent-emerald)]",
  magenta: "hover:border-[var(--accent-magenta)]",
};

export const ACCENT_DOT_CLASS: Record<AccentColor, string> = {
  cobalt: "bg-[var(--accent-cobalt)]",
  ochre: "bg-[var(--accent-ochre)]",
  crimson: "bg-[var(--accent-crimson)]",
  emerald: "bg-[var(--accent-emerald)]",
  magenta: "bg-[var(--accent-magenta)]",
};

export function getStatusMeta(status: InventoryStatus): {
  label: string;
  accent: AccentColor;
  dotClass: string;
  borderClass: string;
} {
  switch (status) {
    case "in_stock":
      return {
        label: "IN STOCK",
        accent: "emerald",
        dotClass: ACCENT_DOT_CLASS.emerald,
        borderClass: ACCENT_BORDER_CLASS.emerald,
      };
    case "preorder":
      return {
        label: "PREORDER",
        accent: "ochre",
        dotClass: ACCENT_DOT_CLASS.ochre,
        borderClass: ACCENT_BORDER_CLASS.ochre,
      };
    case "sold_out":
      return {
        label: "SOLD OUT",
        accent: "crimson",
        dotClass: ACCENT_DOT_CLASS.crimson,
        borderClass: ACCENT_BORDER_CLASS.crimson,
      };
  }
}

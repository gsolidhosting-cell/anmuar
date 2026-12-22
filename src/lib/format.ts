export function formatPrice(cents: number, currency = "EUR"): string {
  const amount = cents / 100;
  try {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: currency.toUpperCase(),
      minimumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `€${amount.toFixed(2)}`;
  }
}

export function formatDurationSeconds(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const whole = Math.floor(seconds);
  const hrs = Math.floor(whole / 3600);
  const mins = Math.floor((whole % 3600) / 60);
  const secs = whole % 60;
  const mm = String(mins).padStart(2, "0");
  const ss = String(secs).padStart(2, "0");
  return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function formatDurationMs(ms: number): string {
  return formatDurationSeconds(Math.round(ms / 1000));
}

export function formatArchivalDate(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}.${m}.${day}`;
}

export interface ShippingOption {
  id: string;
  label: string;
  region: string;
  eta: string;
  amountCents: number;
  freeOverCents?: number;
}

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: "spain-tracked",
    label: "Spain — Tracked Reinforced Mailer",
    region: "ES",
    eta: "2–4 business days",
    amountCents: 650,
    freeOverCents: 9000,
  },
  {
    id: "eu-tracked",
    label: "European Union — Tracked Courier",
    region: "EU",
    eta: "4–7 business days",
    amountCents: 1350,
    freeOverCents: 14000,
  },
  {
    id: "worldwide-tracked",
    label: "Worldwide — Registered Air Mailer",
    region: "INTL",
    eta: "7–14 business days",
    amountCents: 2100,
  },
];

export function calculateShippingCents(
  subtotalCents: number,
  optionId: string,
  hasPhysicalItems = true
): number {
  if (!hasPhysicalItems || subtotalCents === 0) return 0;
  const option =
    SHIPPING_OPTIONS.find((o) => o.id === optionId) ?? SHIPPING_OPTIONS[0];
  if (option.freeOverCents && subtotalCents >= option.freeOverCents) {
    return 0;
  }
  return option.amountCents;
}

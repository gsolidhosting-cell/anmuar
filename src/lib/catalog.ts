import {
  fetchSanityCareGuides,
  fetchSanityRecords,
  fetchSanitySiteSettings,
  fetchSanitySpaces,
  fetchSanityStudioProjects,
} from "@/sanity/lib/queries";
import {
  SEED_CARE_GUIDES,
  SEED_RECORDS,
  SEED_SITE_SETTINGS,
  SEED_SPACES,
  SEED_STUDIO_PROJECTS,
} from "@/data/seed";
import { getSupabasePublicClient } from "@/lib/supabase";
import type {
  CareGuide,
  InventoryRecord,
  SiteSettings,
  SpaceProject,
  StudioProject,
  VinylRecord,
} from "@/types/anmuar";

/**
 * Fetches transactional inventory from Supabase (falls back to seed inventory
 * seamlessly when Supabase env vars are not yet provisioned).
 */
export async function getLiveInventoryMap(): Promise<Map<string, InventoryRecord>> {
  const map = new Map<string, InventoryRecord>();
  const supabase = getSupabasePublicClient();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("inventory")
        .select(
          "id, sanity_record_id, sku, price_cents, currency, stock_qty, reserved_qty, status, updated_at"
        );

      if (!error && data && data.length > 0) {
        for (const row of data as InventoryRecord[]) {
          map.set(row.sanity_record_id, row);
        }
        return map;
      }
    } catch (err) {
      console.warn("[Supabase] Inventory fetch fell back to seed:", err);
    }
  }

  for (const r of SEED_RECORDS) {
    map.set(r.id, {
      id: r.inventory.inventoryId,
      sanity_record_id: r.id,
      sku: r.sku,
      price_cents: r.inventory.priceCents,
      currency: r.inventory.currency,
      stock_qty: r.inventory.stockQty,
      reserved_qty: r.inventory.reservedQty,
      status: r.inventory.status,
    });
  }
  return map;
}

/**
 * Joins Sanity editorial metadata with live Supabase transactional inventory.
 */
export async function getRecordsCatalogue(): Promise<VinylRecord[]> {
  const [sanityRecords, inventoryMap] = await Promise.all([
    fetchSanityRecords(),
    getLiveInventoryMap(),
  ]);

  if (!sanityRecords || sanityRecords.length === 0) {
    return SEED_RECORDS.map((seed) => {
      const live = inventoryMap.get(seed.id);
      if (!live) return seed;
      return {
        ...seed,
        sku: live.sku,
        inventory: {
          inventoryId: live.id,
          priceCents: live.price_cents,
          currency: live.currency,
          stockQty: live.stock_qty,
          reservedQty: live.reserved_qty,
          status: live.status,
        },
      };
    });
  }

  return sanityRecords.map((doc) => {
    const live = inventoryMap.get(doc.id) ?? inventoryMap.get(doc.catalogNumber.toLowerCase());
    const year = doc.releaseDate
      ? new Date(doc.releaseDate).getUTCFullYear()
      : new Date().getUTCFullYear();

    return {
      id: doc.id,
      slug: doc.slug || doc.catalogNumber.toLowerCase(),
      catalogNumber: doc.catalogNumber,
      sku: live?.sku ?? doc.sku,
      title: doc.title,
      artist: doc.artist,
      format: doc.format,
      formatLabel: doc.formatLabel,
      editionNote: doc.editionNote,
      releaseDate: doc.releaseDate,
      year,
      coverUrl: doc.coverUrl || "/artworks/anmuar1.svg",
      accentColor: doc.accentColor || "cobalt",
      description: doc.description,
      pressingDetails: doc.pressingDetails || "",
      soundcloudUrl: doc.soundcloudUrl,
      featured: doc.featured,
      order: doc.order ?? 100,
      tracklist: doc.tracklist ?? [],
      inventory: {
        inventoryId: live?.id ?? doc.id,
        priceCents: live?.price_cents ?? 2800,
        currency: live?.currency ?? "EUR",
        stockQty: live?.stock_qty ?? 0,
        reservedQty: live?.reserved_qty ?? 0,
        status: live?.status ?? "sold_out",
      },
    };
  });
}

export async function getSpacesContent(): Promise<SpaceProject[]> {
  const data = await fetchSanitySpaces();
  return data && data.length > 0 ? data : SEED_SPACES;
}

export async function getStudioContent(): Promise<StudioProject[]> {
  const data = await fetchSanityStudioProjects();
  return data && data.length > 0 ? data : SEED_STUDIO_PROJECTS;
}

export async function getCareContent(): Promise<CareGuide[]> {
  const data = await fetchSanityCareGuides();
  return data && data.length > 0 ? data : SEED_CARE_GUIDES;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const data = await fetchSanitySiteSettings();
  return data ? { ...SEED_SITE_SETTINGS, ...data } : SEED_SITE_SETTINGS;
}

import {
  SEED_RECORDS,
} from "@/data/seed";
import { getCmsPayloadCached, type SeoSettings } from "@/lib/cms";
import { getSupabasePublicClient } from "@/lib/supabase";
import type {
  CareGuide,
  EventDate,
  InventoryRecord,
  PartnerLogoItem,
  SiteSettings,
  SoundCloudFeedItem,
  SpaceProject,
  StudioProject,
  VinylRecord,
} from "@/types/anmuar";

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

export async function getSeoSettings(): Promise<SeoSettings> {
  const cms = await getCmsPayloadCached();
  return cms.seo;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const cms = await getCmsPayloadCached();
  return cms.settings;
}

export async function getRecordsCatalogue(): Promise<VinylRecord[]> {
  const [cms, inventoryMap] = await Promise.all([
    getCmsPayloadCached(),
    getLiveInventoryMap(),
  ]);

  return cms.records
    .slice()
    .sort((a, b) => (a.order ?? 100) - (b.order ?? 100))
    .map((rec) => {
      const live =
        inventoryMap.get(rec.id) ??
        inventoryMap.get(rec.catalogNumber.toLowerCase());
      if (!live) return rec;
      return {
        ...rec,
        sku: live.sku || rec.sku,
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

export async function getSoundCloudInitialArchive(): Promise<SoundCloudFeedItem[]> {
  const cms = await getCmsPayloadCached();
  return cms.soundcloudItems;
}

export async function getSpacesContent(): Promise<SpaceProject[]> {
  const cms = await getCmsPayloadCached();
  return cms.spaces;
}

export async function getPartnerLogos(): Promise<PartnerLogoItem[]> {
  const cms = await getCmsPayloadCached();
  return cms.partnerLogos;
}

export async function getEventDates(): Promise<EventDate[]> {
  const cms = await getCmsPayloadCached();
  return cms.eventDates;
}

export async function getStudioContent(): Promise<StudioProject[]> {
  const cms = await getCmsPayloadCached();
  return cms.studioProjects;
}

export async function getCareContent(): Promise<CareGuide[]> {
  const cms = await getCmsPayloadCached();
  return cms.careGuides;
}

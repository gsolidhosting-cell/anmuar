import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { getStripeClient } from "@/lib/stripe";
import { SEED_RECORDS } from "@/data/seed";
import { SHIPPING_OPTIONS } from "@/lib/format";
import type { InventoryRecord } from "@/types/anmuar";

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        inventoryId: z.string().min(1),
        sku: z.string().min(1),
        quantity: z.number().int().min(1).max(10),
      })
    )
    .min(1, "Cart cannot be empty")
    .max(25),
  shippingOptionId: z.string().optional(),
  customerEmail: z.string().email().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.json();
    const parsed = checkoutSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid checkout payload",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { items, customerEmail } = parsed.data;
    const supabaseAdmin = getSupabaseAdminClient();
    const stripe = getStripeClient();

    // 1. Resolve authoritative inventory rows (NEVER trust client prices)
    const inventoryRows = new Map<string, InventoryRecord>();

    if (supabaseAdmin) {
      const requestedIds = items.map((i) => i.inventoryId);
      const { data, error } = await supabaseAdmin
        .from("inventory")
        .select(
          "id, sanity_record_id, sku, price_cents, currency, stock_qty, reserved_qty, status"
        )
        .in("id", requestedIds);

      if (error) {
        console.error("[Checkout] Supabase inventory query failed:", error);
        return NextResponse.json(
          { error: "Unable to verify inventory right now." },
          { status: 500 }
        );
      }

      for (const row of (data ?? []) as InventoryRecord[]) {
        inventoryRows.set(row.id, row);
      }
    } else {
      // Local dev fallback before Supabase keys are configured
      for (const seed of SEED_RECORDS) {
        inventoryRows.set(seed.inventory.inventoryId, {
          id: seed.inventory.inventoryId,
          sanity_record_id: seed.id,
          sku: seed.sku,
          price_cents: seed.inventory.priceCents,
          currency: seed.inventory.currency,
          stock_qty: seed.inventory.stockQty,
          reserved_qty: seed.inventory.reservedQty,
          status: seed.inventory.status,
        });
      }
    }

    // 2. Validate availability: stock_qty - reserved_qty >= qty
    const validatedLines: Array<{
      inventory: InventoryRecord;
      title: string;
      artist: string;
      formatLabel: string;
      quantity: number;
    }> = [];

    let subtotalCents = 0;
    let requiresPhysicalShipping = false;

    for (const item of items) {
      const row = inventoryRows.get(item.inventoryId);
      if (!row || row.sku !== item.sku) {
        return NextResponse.json(
          { error: `Item ${item.sku} is no longer available in catalogue.` },
          { status: 404 }
        );
      }

      const available = row.stock_qty - row.reserved_qty;
      if (row.status === "sold_out" || available < item.quantity) {
        return NextResponse.json(
          {
            error: `Insufficient stock for ${row.sku}. Available: ${Math.max(0, available)}.`,
            sku: row.sku,
            available: Math.max(0, available),
          },
          { status: 409 }
        );
      }

      const meta = SEED_RECORDS.find(
        (r) => r.id === row.sanity_record_id || r.sku === row.sku
      );

      if (!meta || meta.format !== "digital") {
        requiresPhysicalShipping = true;
      }

      subtotalCents += row.price_cents * item.quantity;

      validatedLines.push({
        inventory: row,
        title: meta ? `${meta.catalogNumber} — ${meta.artist}: ${meta.title}` : row.sku,
        artist: meta?.artist ?? "ANMUAR",
        formatLabel: meta?.formatLabel ?? "Edition",
        quantity: item.quantity,
      });
    }

    if (!stripe) {
      return NextResponse.json(
        {
          error:
            "Stripe is not configured in this environment. Set STRIPE_SECRET_KEY in .env.local to enable live Checkout.",
          demoMode: true,
          validatedSubtotalCents: subtotalCents,
        },
        { status: 503 }
      );
    }

    const origin =
      process.env.NEXT_PUBLIC_SITE_URL ||
      req.headers.get("origin") ||
      "http://localhost:3000";

    const currency = (validatedLines[0]?.inventory.currency || "EUR").toLowerCase();

    // Compact item manifest stored in Stripe session metadata for atomic webhook processing
    const compactManifest = validatedLines.map((line) => ({
      inventory_id: line.inventory.id,
      sku: line.inventory.sku,
      title: line.title.slice(0, 80),
      qty: line.quantity,
      unit_price_cents: line.inventory.price_cents,
    }));

    const stripeShippingOptions = requiresPhysicalShipping
      ? SHIPPING_OPTIONS.map((opt) => {
          const isFree =
            typeof opt.freeOverCents === "number" &&
            subtotalCents >= opt.freeOverCents;
          return {
            shipping_rate_data: {
              type: "fixed_amount" as const,
              fixed_amount: {
                amount: isFree ? 0 : opt.amountCents,
                currency,
              },
              display_name: isFree ? `${opt.label} (Complimentary)` : opt.label,
              delivery_estimate: {
                minimum: { unit: "business_day" as const, value: 2 },
                maximum: { unit: "business_day" as const, value: 14 },
              },
            },
          };
        })
      : [];

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: customerEmail,
      line_items: validatedLines.map((line) => ({
        quantity: line.quantity,
        price_data: {
          currency,
          unit_amount: line.inventory.price_cents,
          product_data: {
            name: line.title,
            description: `${line.formatLabel} · SKU ${line.inventory.sku}`,
            metadata: {
              inventory_id: line.inventory.id,
              sku: line.inventory.sku,
            },
          },
        },
      })),
      ...(requiresPhysicalShipping
        ? {
            shipping_address_collection: {
              allowed_countries: [
                "ES",
                "PT",
                "FR",
                "DE",
                "IT",
                "NL",
                "BE",
                "AT",
                "CH",
                "GB",
                "IE",
                "SE",
                "DK",
                "NO",
                "FI",
                "PL",
                "CZ",
                "US",
                "CA",
                "JP",
                "AU",
              ],
            },
            shipping_options: stripeShippingOptions,
          }
        : {}),
      metadata: {
        source: "anmuar_web",
        items_json: JSON.stringify(compactManifest),
      },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout/cancel`,
    });

    return NextResponse.json({
      url: session.url,
      sessionId: session.id,
    });
  } catch (err) {
    console.error("[POST /api/checkout] Error:", err);
    return NextResponse.json(
      { error: "Unexpected error creating checkout session." },
      { status: 500 }
    );
  }
}

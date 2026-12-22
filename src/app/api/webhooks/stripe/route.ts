import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripeClient } from "@/lib/stripe";
import { getSupabaseAdminClient } from "@/lib/supabase";

export const runtime = "nodejs";

interface ManifestLine {
  inventory_id: string;
  sku: string;
  title: string;
  qty: number;
  unit_price_cents: number;
}

export async function POST(req: NextRequest) {
  const stripe = getStripeClient();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret || webhookSecret.includes("your_stripe")) {
    return NextResponse.json(
      { error: "Stripe webhook environment is not configured." },
      { status: 503 }
    );
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    const rawBody = await req.text();
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature";
    console.error("[Stripe Webhook] Signature verification failed:", message);
    return NextResponse.json({ error: `Webhook Error: ${message}` }, { status: 400 });
  }

  const supabaseAdmin = getSupabaseAdminClient();
  if (!supabaseAdmin) {
    console.error("[Stripe Webhook] Missing SUPABASE_SERVICE_ROLE_KEY.");
    return NextResponse.json(
      { error: "Supabase admin client unavailable" },
      { status: 500 }
    );
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;

        // 1. Idempotency guard: if order with this stripe_session_id already exists, return 200 immediately
        const { data: existingOrder } = await supabaseAdmin
          .from("orders")
          .select("id, status")
          .eq("stripe_session_id", session.id)
          .maybeSingle();

        if (existingOrder) {
          return NextResponse.json({
            received: true,
            idempotent: true,
            orderId: existingOrder.id,
          });
        }

        const rawManifest = session.metadata?.items_json;
        const manifest: ManifestLine[] = rawManifest ? JSON.parse(rawManifest) : [];

        if (manifest.length === 0) {
          console.warn("[Stripe Webhook] Session missing items_json metadata:", session.id);
          return NextResponse.json({ received: true, warning: "No items in metadata" });
        }

        // 2. Atomic stock decrement in PostgreSQL (prevents overselling via FOR UPDATE lock)
        const rpcPayload = manifest.map((line) => ({
          inventory_id: line.inventory_id,
          qty: line.qty,
        }));

        const { error: rpcError } = await supabaseAdmin.rpc("decrement_stock_atomic", {
          p_items: rpcPayload,
        });

        if (rpcError) {
          console.error("[Stripe Webhook] decrement_stock_atomic failed:", rpcError);
          return NextResponse.json(
            { error: "Stock decrement failed", detail: rpcError.message },
            { status: 409 }
          );
        }

        // 3. Persist Order + Order Items
        const shippingDetails = (
          session as Stripe.Checkout.Session & {
            collected_information?: { shipping_details?: Record<string, unknown> };
            shipping_details?: Record<string, unknown>;
          }
        ).collected_information?.shipping_details ??
          (session as Stripe.Checkout.Session & { shipping_details?: Record<string, unknown> })
            .shipping_details ??
          {};

        const subtotalCents = session.amount_subtotal ?? 0;
        const totalCents = session.amount_total ?? subtotalCents;
        const shippingCents = session.total_details?.amount_shipping ?? Math.max(0, totalCents - subtotalCents);

        const { data: createdOrder, error: orderError } = await supabaseAdmin
          .from("orders")
          .insert({
            stripe_session_id: session.id,
            stripe_payment_intent_id:
              typeof session.payment_intent === "string"
                ? session.payment_intent
                : session.payment_intent?.id ?? null,
            customer_email:
              session.customer_details?.email || session.customer_email || "unknown@anmuar.com",
            shipping_address: shippingDetails,
            subtotal_cents: subtotalCents,
            shipping_cents: shippingCents,
            total_cents: totalCents,
            currency: (session.currency || "eur").toUpperCase(),
            status: "paid",
          })
          .select("id")
          .single();

        if (orderError || !createdOrder) {
          console.error("[Stripe Webhook] Order insert failed:", orderError);
          return NextResponse.json({ error: "Failed to persist order" }, { status: 500 });
        }

        const orderItemsRows = manifest.map((line) => ({
          order_id: createdOrder.id,
          inventory_id: line.inventory_id,
          sku: line.sku,
          title: line.title,
          quantity: line.qty,
          unit_price_cents: line.unit_price_cents,
        }));

        const { error: itemsError } = await supabaseAdmin
          .from("order_items")
          .insert(orderItemsRows);

        if (itemsError) {
          console.error("[Stripe Webhook] order_items insert failed:", itemsError);
        }

        return NextResponse.json({
          received: true,
          orderId: createdOrder.id,
        });
      }

      case "checkout.session.expired": {
        const session = event.data.object as Stripe.Checkout.Session;
        await supabaseAdmin
          .from("orders")
          .update({ status: "cancelled" })
          .eq("stripe_session_id", session.id)
          .eq("status", "pending");

        return NextResponse.json({ received: true, handled: "session.expired" });
      }

      case "charge.refunded": {
        const charge = event.data.object as Stripe.Charge;
        const paymentIntentId =
          typeof charge.payment_intent === "string"
            ? charge.payment_intent
            : charge.payment_intent?.id;

        if (paymentIntentId) {
          const { data: order } = await supabaseAdmin
            .from("orders")
            .select("id, status")
            .eq("stripe_payment_intent_id", paymentIntentId)
            .maybeSingle();

          if (order && order.status !== "refunded") {
            await supabaseAdmin
              .from("orders")
              .update({ status: "refunded" })
              .eq("id", order.id);

            await supabaseAdmin.rpc("restock_order_atomic", {
              p_order_id: order.id,
            });
          }
        }

        return NextResponse.json({ received: true, handled: "charge.refunded" });
      }

      default:
        return NextResponse.json({ received: true, ignored: event.type });
    }
  } catch (err) {
    console.error("[Stripe Webhook] Handler exception:", err);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}

-- =============================================================================
-- ANMUAR — Supabase PostgreSQL Schema Migration (001_initial_schema.sql)
-- Transactional Source of Truth: Inventory, Orders, Order Items & Contact
-- =============================================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1. ENUM TYPES
-- -----------------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'inventory_status') then
    create type public.inventory_status as enum ('in_stock', 'preorder', 'sold_out');
  end if;

  if not exists (select 1 from pg_type where typname = 'order_status') then
    create type public.order_status as enum ('pending', 'paid', 'fulfilled', 'cancelled', 'refunded');
  end if;
end $$;

-- -----------------------------------------------------------------------------
-- 2. TABLES
-- -----------------------------------------------------------------------------

-- 2.1 inventory: public-readable catalogue stock & authoritative pricing
create table if not exists public.inventory (
  id                uuid primary key default gen_random_uuid(),
  sanity_record_id  text not null unique,
  sku               text not null unique,
  price_cents       integer not null check (price_cents >= 0),
  currency          text not null default 'EUR' check (char_length(currency) = 3),
  stock_qty         integer not null default 0 check (stock_qty >= 0),
  reserved_qty      integer not null default 0 check (reserved_qty >= 0),
  status            public.inventory_status not null default 'in_stock',
  updated_at        timestamptz not null default now(),
  constraint reserved_lte_stock check (reserved_qty <= stock_qty)
);

-- 2.2 orders: Stripe-backed orders (server-only via SERVICE_ROLE_KEY)
create table if not exists public.orders (
  id                       uuid primary key default gen_random_uuid(),
  stripe_session_id        text not null unique,
  stripe_payment_intent_id text,
  customer_email           text not null,
  shipping_address         jsonb not null default '{}'::jsonb,
  subtotal_cents           integer not null check (subtotal_cents >= 0),
  shipping_cents           integer not null default 0 check (shipping_cents >= 0),
  total_cents              integer not null check (total_cents >= 0),
  currency                 text not null default 'EUR' check (char_length(currency) = 3),
  status                   public.order_status not null default 'pending',
  created_at               timestamptz not null default now(),
  updated_at               timestamptz not null default now()
);

-- 2.3 order_items: line items linked to orders & inventory
create table if not exists public.order_items (
  id               uuid primary key default gen_random_uuid(),
  order_id         uuid not null references public.orders(id) on delete cascade,
  inventory_id     uuid not null references public.inventory(id) on delete restrict,
  sku              text not null,
  title            text not null,
  quantity         integer not null check (quantity > 0),
  unit_price_cents integer not null check (unit_price_cents >= 0)
);

-- 2.4 contact_messages: #contact desk submissions (server-only)
create table if not exists public.contact_messages (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  email        text not null,
  subject      text not null,
  inquiry_type text not null default 'general',
  message      text not null,
  ip_hash      text,
  created_at   timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 3. INDEXES
-- -----------------------------------------------------------------------------
create index if not exists idx_inventory_status on public.inventory(status);
create index if not exists idx_inventory_sku on public.inventory(sku);
create index if not exists idx_orders_stripe_session on public.orders(stripe_session_id);
create index if not exists idx_orders_payment_intent on public.orders(stripe_payment_intent_id);
create index if not exists idx_orders_status_created on public.orders(status, created_at desc);
create index if not exists idx_order_items_order_id on public.order_items(order_id);
create index if not exists idx_order_items_inventory_id on public.order_items(inventory_id);
create index if not exists idx_contact_messages_created on public.contact_messages(created_at desc);

-- -----------------------------------------------------------------------------
-- 4. AUTOMATIC updated_at TRIGGER
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_inventory_updated_at on public.inventory;
create trigger trg_inventory_updated_at
  before update on public.inventory
  for each row execute function public.set_updated_at();

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 5. ATOMIC STOCK DECREMENT RPC (Overselling Protection)
--    Accepts jsonb array: [{"inventory_id": "<uuid>", "qty": 2}, ...]
--    Locks rows with FOR UPDATE in deterministic UUID order to avoid deadlocks.
-- -----------------------------------------------------------------------------
create or replace function public.decrement_stock_atomic(p_items jsonb)
returns table (
  inventory_id uuid,
  sku          text,
  new_stock    integer,
  new_status   public.inventory_status
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_item      record;
  v_row       public.inventory%rowtype;
  v_available integer;
  v_next_qty  integer;
  v_next_stat public.inventory_status;
begin
  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'p_items must be a non-empty JSON array of {inventory_id, qty}';
  end if;

  for v_item in
    select
      (elem->>'inventory_id')::uuid as inv_id,
      sum((elem->>'qty')::integer)  as req_qty
    from jsonb_array_elements(p_items) as elem
    group by (elem->>'inventory_id')::uuid
    order by (elem->>'inventory_id')::uuid asc
  loop
    if v_item.req_qty is null or v_item.req_qty <= 0 then
      raise exception 'Invalid quantity for inventory_id %', v_item.inv_id;
    end if;

    select *
      into v_row
      from public.inventory
     where id = v_item.inv_id
     for update;

    if not found then
      raise exception 'Inventory record not found: %', v_item.inv_id;
    end if;

    v_available := v_row.stock_qty - v_row.reserved_qty;

    if v_available < v_item.req_qty then
      raise exception 'Insufficient stock for SKU % (available: %, requested: %)',
        v_row.sku, v_available, v_item.req_qty
        using errcode = 'P0001';
    end if;

    v_next_qty := v_row.stock_qty - v_item.req_qty;

    if v_next_qty = 0 then
      v_next_stat := 'sold_out';
    elsif v_row.status = 'preorder' then
      v_next_stat := 'preorder';
    else
      v_next_stat := 'in_stock';
    end if;

    update public.inventory
       set stock_qty  = v_next_qty,
           status     = v_next_stat,
           updated_at = now()
     where id = v_row.id;

    inventory_id := v_row.id;
    sku          := v_row.sku;
    new_stock    := v_next_qty;
    new_status   := v_next_stat;
    return next;
  end loop;
end;
$$;

-- Helper RPC to restore stock atomically on full refund
create or replace function public.restock_order_atomic(p_order_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_line record;
begin
  for v_line in
    select oi.inventory_id, oi.quantity
      from public.order_items oi
     where oi.order_id = p_order_id
     order by oi.inventory_id asc
  loop
    update public.inventory
       set stock_qty = stock_qty + v_line.quantity,
           status = case
             when status = 'sold_out' and (stock_qty + v_line.quantity) > 0 then 'in_stock'
             else status
           end,
           updated_at = now()
     where id = v_line.inventory_id;
  end loop;
end;
$$;

-- Restrict direct RPC execution to service_role only
revoke all on function public.decrement_stock_atomic(jsonb) from public, anon, authenticated;
grant execute on function public.decrement_stock_atomic(jsonb) to service_role;

revoke all on function public.restock_order_atomic(uuid) from public, anon, authenticated;
grant execute on function public.restock_order_atomic(uuid) to service_role;

-- -----------------------------------------------------------------------------
-- 6. ROW LEVEL SECURITY (RLS)
-- -----------------------------------------------------------------------------
alter table public.inventory        enable row level security;
alter table public.orders           enable row level security;
alter table public.order_items      enable row level security;
alter table public.contact_messages enable row level security;

-- Inventory: Public READ ONLY (anon & authenticated). Zero client writes.
drop policy if exists "inventory_public_read" on public.inventory;
create policy "inventory_public_read"
  on public.inventory
  for select
  to anon, authenticated
  using (true);

-- Orders, Order Items, Contact Messages:
-- NO policies for anon or authenticated => exclusively accessible via SUPABASE_SERVICE_ROLE_KEY.
-- (service_role bypasses RLS by design in Supabase PostgreSQL.)

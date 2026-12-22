-- =============================================================================
-- ANMUAR — Seed Inventory Data (matches src/data/seed.ts sanity_record_id & sku)
-- Run after 001_initial_schema.sql
-- =============================================================================

insert into public.inventory (
  id, sanity_record_id, sku, price_cents, currency, stock_qty, reserved_qty, status
) values
  (
    '11111111-1111-4111-8111-000000000052',
    'anm-052',
    'ANM-052-LP',
    3200,
    'EUR',
    42,
    0,
    'in_stock'
  ),
  (
    '11111111-1111-4111-8111-000000000051',
    'anm-051',
    'ANM-051-LTD',
    3800,
    'EUR',
    18,
    0,
    'preorder'
  ),
  (
    '11111111-1111-4111-8111-000000000050',
    'anm-050',
    'ANM-050-12',
    1900,
    'EUR',
    27,
    0,
    'in_stock'
  ),
  (
    '11111111-1111-4111-8111-000000000049',
    'anm-049',
    'ANM-049-12',
    2100,
    'EUR',
    0,
    0,
    'sold_out'
  ),
  (
    '11111111-1111-4111-8111-000000000048',
    'anm-048',
    'ANM-048-LP',
    3400,
    'EUR',
    14,
    0,
    'in_stock'
  ),
  (
    '11111111-1111-4111-8111-000000000047',
    'anm-047',
    'ANM-047-DGTL',
    1200,
    'EUR',
    999,
    0,
    'in_stock'
  )
on conflict (sanity_record_id) do update set
  sku         = excluded.sku,
  price_cents = excluded.price_cents,
  currency    = excluded.currency,
  stock_qty   = excluded.stock_qty,
  status      = excluded.status,
  updated_at  = now();

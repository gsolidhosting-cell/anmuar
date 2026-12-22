import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export function isSupabaseConfigured(): boolean {
  return Boolean(
    supabaseUrl &&
      !supabaseUrl.includes("your-project-ref") &&
      supabaseAnonKey &&
      !supabaseAnonKey.includes("your_supabase")
  );
}

export function isSupabaseAdminConfigured(): boolean {
  return Boolean(
    supabaseUrl &&
      !supabaseUrl.includes("your-project-ref") &&
      supabaseServiceRoleKey &&
      !supabaseServiceRoleKey.includes("your_supabase")
  );
}

/**
 * Public read-only client (uses anon key, subject to RLS — only `inventory` SELECT is allowed).
 */
export function getSupabasePublicClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Server-only admin client (uses SUPABASE_SERVICE_ROLE_KEY, bypasses RLS).
 * Strictly for API routes: /api/checkout, /api/webhooks/stripe, /api/contact.
 */
export function getSupabaseAdminClient(): SupabaseClient | null {
  if (!isSupabaseAdminConfigured()) return null;
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/**
 * Optional backend client.
 *
 * The portfolio demo runs without Supabase using labelled sample data and
 * browser-local state. Set both Vite environment variables to connect a real
 * Supabase project; never put a service-role key in frontend environment
 * variables.
 */
export const supabase: SupabaseClient<Database> | null =
  supabaseUrl && supabasePublishableKey
    ? createClient<Database>(supabaseUrl, supabasePublishableKey)
    : null;

export const isSupabaseConfigured = supabase !== null;

import { createBrowserClient } from "@supabase/ssr";
import { ENV } from "@/config/env";

let browserClient;

/** Supabase client for Client Components (one shared instance). */
export function getSupabaseBrowserClient() {
  browserClient ??= createBrowserClient(ENV.supabaseUrl, ENV.supabaseAnonKey);
  return browserClient;
}

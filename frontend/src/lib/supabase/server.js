import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { ENV } from "@/config/env";

/** Supabase client for Server Components and Route Handlers, backed by the auth cookies. */
export async function getSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(ENV.supabaseUrl, ENV.supabaseAnonKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (cookiesToSet) => {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Server Components cannot set cookies; the proxy refreshes the session instead.
        }
      },
    },
  });
}

import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import { ENV } from "@/config/env";

/** Refreshes the Supabase session cookie on each request so server pages see a valid session. */
export async function refreshSession(request) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(ENV.supabaseUrl, ENV.supabaseAnonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet) => {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // Must run straight after creating the client: it triggers the token refresh.
  await supabase.auth.getClaims();

  return response;
}

import { ENV } from "@/config/env";
import { ROUTES } from "@/config/routes";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

/** The signed-in customer's access token, or null when signed out. */
export async function getAccessToken() {
  const { data } = await getSupabaseBrowserClient().auth.getSession();
  return data.session?.access_token ?? null;
}

/** Starts Google sign-in; after it, the customer lands on `nextPath`. */
export async function signInWithGoogle(nextPath) {
  const redirectTo = new URL(ROUTES.authCallback, ENV.siteUrl ?? window.location.origin);
  redirectTo.searchParams.set("next", nextPath);

  const { error } = await getSupabaseBrowserClient().auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: redirectTo.toString() },
  });

  if (error) throw error;
}

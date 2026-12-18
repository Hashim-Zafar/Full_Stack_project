import { NextResponse } from "next/server";
import { ROUTES } from "@/config/routes";
import { getSupabaseServerClient } from "@/lib/supabase/server";

/** Only allow redirects within this site ("/path", never "//other-site.com"). */
const isSafeInternalPath = (path) => typeof path === "string" && path.startsWith("/") && !path.startsWith("//");

/**
 * Google sends the customer back here with a one-time `code`.
 * We exchange it for a session cookie, then continue to `next`.
 */
export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next");

  if (code) {
    const supabase = await getSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(`${origin}${isSafeInternalPath(next) ? next : ROUTES.home}`);
    }
  }

  return NextResponse.redirect(`${origin}${ROUTES.bookings}?error=signin_failed`);
}

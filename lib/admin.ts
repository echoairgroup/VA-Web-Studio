import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getAdminContext() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims?.sub) return null;

  const claims = data.claims as Record<string, unknown>;
  const appMetadata = claims.app_metadata as Record<string, unknown> | undefined;
  const email = typeof claims.email === "string" ? claims.email : null;
  const configuredEmails = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);

  const metadataAllowsAccess = appMetadata?.role === "admin";
  const emailAllowsAccess =
    configuredEmails.length === 0 || (email !== null && configuredEmails.includes(email.toLowerCase()));

  if (!metadataAllowsAccess || !emailAllowsAccess) return null;
  return { supabase, userId: String(claims.sub), email };
}
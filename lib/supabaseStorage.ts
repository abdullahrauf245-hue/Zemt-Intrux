/**
 * Supabase Storage URL helpers for evidence media.
 *
 * The backend stores evidence as object paths inside a public Storage
 * bucket (e.g. "clips/inc_0001.mp4"). The frontend resolves those paths
 * to full public URLs:
 *
 *   {SUPABASE_URL}/storage/v1/object/public/{BUCKET}/{path}
 *
 * Configure via .env.local:
 *   NEXT_PUBLIC_SUPABASE_URL=https://xyzcompany.supabase.co
 *   NEXT_PUBLIC_SUPABASE_EVIDENCE_BUCKET=evidence   (optional, default "evidence")
 *
 * Absolute URLs (mock data, presigned URLs) are passed through untouched,
 * so the app works with or without Supabase configured.
 */

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const EVIDENCE_BUCKET =
  process.env.NEXT_PUBLIC_SUPABASE_EVIDENCE_BUCKET ?? "evidence";

/** True if the value is already a full URL (http/https/blob/data). */
function isAbsoluteUrl(value: string): boolean {
  return /^(https?:|blob:|data:)/i.test(value);
}

/**
 * Resolve an evidence media reference (clip or snapshot) to a usable URL.
 * Storage object paths are turned into public Supabase Storage URLs;
 * absolute URLs are returned as-is.
 */
export function resolveStorageUrl(pathOrUrl: string): string {
  if (!pathOrUrl || isAbsoluteUrl(pathOrUrl)) return pathOrUrl;
  if (!SUPABASE_URL) {
    // Supabase not configured — return the raw path so the failure is visible
    // in dev rather than silently broken.
    return pathOrUrl;
  }
  const path = pathOrUrl.replace(/^\/+/, "");
  return `${SUPABASE_URL.replace(/\/+$/, "")}/storage/v1/object/public/${EVIDENCE_BUCKET}/${path}`;
}

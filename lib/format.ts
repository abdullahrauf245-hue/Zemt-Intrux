/** Formatting helpers shared across incident views. */

/** e.g. "Jul 10, 2026, 2:14 AM" — stable, locale-independent output. */
export function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

/** Human "time ago" string, e.g. "3h ago", "2d ago". */
export function timeAgo(iso: string, now: Date = new Date()): string {
  const diffMs = now.getTime() - new Date(iso).getTime();
  const min = Math.round(diffMs / 60000);
  if (min < 1) return "just now";
  if (min < 60) return `${min}m ago`;
  const hrs = Math.round(min / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  return `${days}d ago`;
}

/** 0..1 → "94%" */
export function formatConfidence(score: number): string {
  return `${Math.round(score * 100)}%`;
}

/** Tailwind text color for a confidence score. */
export function confidenceColor(score: number): string {
  if (score >= 0.85) return "text-red-400";
  if (score >= 0.6) return "text-amber-400";
  return "text-gray-400";
}

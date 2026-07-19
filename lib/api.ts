import type { Incident, IncidentStatus } from "@/types/incident";

/**
 * FastAPI backend client.
 *
 * Configure via .env.local:
 *   NEXT_PUBLIC_API_URL=http://localhost:8000
 *
 * When NEXT_PUBLIC_API_URL is unset the client runs in mock mode: calls
 * resolve locally (with a console.log) so the UI stays fully usable
 * before the backend is up.
 */

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");

export const apiConfigured = API_URL.length > 0;

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new ApiError(res.status, body || `${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

/** GET /incidents — full incident list. */
export async function fetchIncidents(): Promise<Incident[]> {
  if (!apiConfigured) {
    console.log("[IntruX] fetchIncidents (mock mode, no API URL set)");
    return [];
  }
  return request<Incident[]>("/incidents");
}

export interface IncidentPatch {
  status: IncidentStatus;
  reviewed_by: string;
  reviewed_at: string;
}

/** PATCH /incidents/{id} — operator status update (review / false alarm / resolve). */
export async function patchIncident(
  id: string,
  patch: IncidentPatch
): Promise<void> {
  if (!apiConfigured) {
    console.log("[IntruX] PATCH /incidents/%s (mock mode):", id, patch);
    return;
  }
  await request(`/incidents/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
}

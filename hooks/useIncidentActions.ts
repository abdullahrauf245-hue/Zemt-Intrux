"use client";

import { useCallback } from "react";
import type { IncidentStatus } from "@/types/incident";
import { useIncidentStore } from "@/store/incidentStore";

/**
 * Operator actions for an incident.
 *
 * Right now every action just:
 *   1. optimistically updates the local Zustand store, and
 *   2. console.logs the action.
 *
 * ─────────────────────────────────────────────────────────────────────────
 *  SWAP-IN POINT (one-file change):
 *  When the backend schema is ready, replace the body of `persist()` below
 *  with the real Supabase call, e.g.
 *
 *     import { supabase } from "@/lib/supabaseClient";
 *
 *     async function persist(id, status, reviewedAt) {
 *       const { error } = await supabase
 *         .from("incidents")
 *         .update({ status, reviewed_by: currentOperator, reviewed_at: reviewedAt })
 *         .eq("id", id);
 *       if (error) throw error;
 *     }
 *
 *  Nothing else in the app needs to change — components only ever call
 *  markReviewed / dismiss / escalate.
 * ─────────────────────────────────────────────────────────────────────────
 */

// TODO: replace with the authenticated operator once auth is wired up.
const CURRENT_OPERATOR = "operator.you";

async function persist(
  id: string,
  status: IncidentStatus,
  reviewedAt: string
): Promise<void> {
  // MOCK: no network call yet. This is the single function to replace.
  console.log("[IntruX] persist (mock, no backend yet):", {
    id,
    status,
    reviewed_by: CURRENT_OPERATOR,
    reviewed_at: reviewedAt,
  });
}

export function useIncidentActions() {
  const setStatus = useIncidentStore((s) => s.setStatus);

  const applyStatus = useCallback(
    async (id: string, status: IncidentStatus) => {
      const reviewedAt = new Date().toISOString();

      console.log(`[IntruX] action → ${status}`, { incidentId: id });

      // 1. Optimistic local update so the UI reflects the change immediately.
      setStatus(id, status, {
        reviewed_by: CURRENT_OPERATOR,
        reviewed_at: reviewedAt,
      });

      // 2. Persist (mock today, Supabase later).
      try {
        await persist(id, status, reviewedAt);
      } catch (err) {
        // In a real impl you'd roll back the optimistic update here.
        console.error("[IntruX] failed to persist incident status:", err);
      }
    },
    [setStatus]
  );

  const markReviewed = useCallback(
    (id: string) => applyStatus(id, "reviewed"),
    [applyStatus]
  );

  const dismiss = useCallback(
    (id: string) => applyStatus(id, "dismissed"),
    [applyStatus]
  );

  const escalate = useCallback(
    (id: string) => applyStatus(id, "escalated"),
    [applyStatus]
  );

  return { markReviewed, dismiss, escalate };
}

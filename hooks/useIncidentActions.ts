"use client";

import { useCallback } from "react";
import type { IncidentStatus } from "@/types/incident";
import { useIncidentStore } from "@/store/incidentStore";
import { patchIncident } from "@/lib/api";

// TODO: replace with the authenticated operator once auth is wired up.
const CURRENT_OPERATOR = "operator.you";

/**
 * Operator actions for an incident: review, mark as false alarm, resolve.
 *
 * Each action optimistically updates the local Zustand store, then issues
 * a PATCH /incidents/{id} to the FastAPI backend (see lib/api.ts). If the
 * PATCH fails the optimistic update is rolled back.
 */
export function useIncidentActions() {
  const setStatus = useIncidentStore((s) => s.setStatus);
  const getById = useIncidentStore((s) => s.getById);

  const applyStatus = useCallback(
    async (id: string, status: IncidentStatus) => {
      const previous = getById(id);
      const reviewedAt = new Date().toISOString();

      // 1. Optimistic local update so the UI reflects the change immediately.
      setStatus(id, status, {
        reviewed_by: CURRENT_OPERATOR,
        reviewed_at: reviewedAt,
      });

      // 2. Persist via PATCH to FastAPI.
      try {
        await patchIncident(id, {
          status,
          reviewed_by: CURRENT_OPERATOR,
          reviewed_at: reviewedAt,
        });
      } catch (err) {
        console.error("[IntruX] PATCH failed, rolling back:", err);
        if (previous) {
          setStatus(id, previous.status, {
            reviewed_by: previous.reviewed_by,
            reviewed_at: previous.reviewed_at,
          });
        }
        throw err;
      }
    },
    [setStatus, getById]
  );

  const markReviewed = useCallback(
    (id: string) => applyStatus(id, "reviewed"),
    [applyStatus]
  );

  const markFalseAlarm = useCallback(
    (id: string) => applyStatus(id, "false_alarm"),
    [applyStatus]
  );

  const resolve = useCallback(
    (id: string) => applyStatus(id, "resolved"),
    [applyStatus]
  );

  return { markReviewed, markFalseAlarm, resolve };
}

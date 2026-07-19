import { create } from "zustand";
import type { Incident, IncidentStatus } from "@/types/incident";
import { mockIncidents } from "@/lib/mockIncidents";

interface IncidentState {
  incidents: Incident[];
  /**
   * Update a single incident's status (and optional review metadata).
   * This is the only place status mutations happen so the swap to a real
   * backend stays localized.
   */
  setStatus: (
    id: string,
    status: IncidentStatus,
    meta?: { reviewed_by?: string; reviewed_at?: string }
  ) => void;
  /** Replace the whole list — handy once real data is fetched from Supabase. */
  setIncidents: (incidents: Incident[]) => void;
  getById: (id: string) => Incident | undefined;
}

export const useIncidentStore = create<IncidentState>((set, get) => ({
  // Seeded from mock data. Clone so mutations never touch the source array.
  incidents: mockIncidents.map((i) => ({ ...i })),

  setStatus: (id, status, meta) =>
    set((state) => ({
      incidents: state.incidents.map((incident) =>
        incident.id === id
          ? {
              ...incident,
              status,
              // When meta is passed, apply it verbatim (including undefined)
              // so failed PATCHes can roll back to the pre-action state.
              reviewed_by: meta ? meta.reviewed_by : incident.reviewed_by,
              reviewed_at: meta ? meta.reviewed_at : incident.reviewed_at,
            }
          : incident
      ),
    })),

  setIncidents: (incidents) => set({ incidents }),

  getById: (id) => get().incidents.find((i) => i.id === id),
}));

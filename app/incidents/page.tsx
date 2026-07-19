"use client";

import { useMemo, useState } from "react";
import { useIncidentStore } from "@/store/incidentStore";
import IncidentTable from "@/components/IncidentTable";
import IncidentCard from "@/components/IncidentCard";
import IncidentDetailModal from "@/components/IncidentDetailModal";
import IncidentFilters, {
  type DateRange,
  type StatusFilter,
} from "@/components/IncidentFilters";

export default function IncidentsPage() {
  const incidents = useIncidentStore((s) => s.incidents);

  const [status, setStatus] = useState<StatusFilter>("all");
  const [camera, setCamera] = useState<string>("all");
  const [dateRange, setDateRange] = useState<DateRange>({ from: "", to: "" });
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Unique camera names for the filter dropdown.
  const cameraOptions = useMemo(
    () => Array.from(new Set(incidents.map((i) => i.camera_name))).sort(),
    [incidents]
  );

  const visible = useMemo(() => {
    // Inclusive date bounds: from 00:00:00 local through 23:59:59.999 local.
    const fromMs = dateRange.from
      ? new Date(`${dateRange.from}T00:00:00`).getTime()
      : -Infinity;
    const toMs = dateRange.to
      ? new Date(`${dateRange.to}T23:59:59.999`).getTime()
      : Infinity;

    return incidents
      .filter((i) => (status === "all" ? true : i.status === status))
      .filter((i) => (camera === "all" ? true : i.camera_name === camera))
      .filter((i) => {
        const t = new Date(i.timestamp).getTime();
        return t >= fromMs && t <= toMs;
      })
      // Newest first.
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
  }, [incidents, status, camera, dateRange]);

  const filtered =
    status !== "all" || camera !== "all" || dateRange.from || dateRange.to;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Incident History
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            {visible.length} of {incidents.length} incidents
            {filtered ? " (filtered)" : ""}
          </p>
        </div>
        <IncidentFilters
          status={status}
          onStatusChange={setStatus}
          camera={camera}
          onCameraChange={setCamera}
          cameraOptions={cameraOptions}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
        />
      </div>

      {visible.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/15 py-16 text-center text-gray-400">
          No incidents match the current filters.
        </div>
      ) : (
        <>
          {/* Desktop: table */}
          <div className="hidden md:block">
            <IncidentTable incidents={visible} onSelect={setSelectedId} />
          </div>

          {/* Mobile: cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
            {visible.map((incident) => (
              <IncidentCard
                key={incident.id}
                incident={incident}
                onSelect={setSelectedId}
              />
            ))}
          </div>
        </>
      )}

      {selectedId && (
        <IncidentDetailModal
          incidentId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}

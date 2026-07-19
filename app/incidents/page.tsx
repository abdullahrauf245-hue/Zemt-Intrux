"use client";

import { useMemo, useState } from "react";
import { useIncidentStore } from "@/store/incidentStore";
import IncidentTable from "@/components/IncidentTable";
import IncidentCard from "@/components/IncidentCard";
import IncidentFilters, {
  type StatusFilter,
} from "@/components/IncidentFilters";

export default function IncidentsPage() {
  const incidents = useIncidentStore((s) => s.incidents);

  const [status, setStatus] = useState<StatusFilter>("all");
  const [camera, setCamera] = useState<string>("all");

  // Unique camera names for the filter dropdown.
  const cameraOptions = useMemo(
    () => Array.from(new Set(incidents.map((i) => i.camera_name))).sort(),
    [incidents]
  );

  const visible = useMemo(() => {
    return incidents
      .filter((i) => (status === "all" ? true : i.status === status))
      .filter((i) => (camera === "all" ? true : i.camera_name === camera))
      // Newest first.
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );
  }, [incidents, status, camera]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Incident History
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            {visible.length} of {incidents.length} incidents
            {status !== "all" || camera !== "all" ? " (filtered)" : ""}
          </p>
        </div>
        <IncidentFilters
          status={status}
          onStatusChange={setStatus}
          camera={camera}
          onCameraChange={setCamera}
          cameraOptions={cameraOptions}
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
            <IncidentTable incidents={visible} />
          </div>

          {/* Mobile: cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
            {visible.map((incident) => (
              <IncidentCard key={incident.id} incident={incident} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

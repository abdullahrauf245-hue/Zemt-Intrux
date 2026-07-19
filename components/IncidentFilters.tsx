"use client";

import type { IncidentStatus } from "@/types/incident";

export type StatusFilter = IncidentStatus | "all";

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "new", label: "New" },
  { value: "reviewed", label: "Reviewed" },
  { value: "dismissed", label: "Dismissed" },
  { value: "escalated", label: "Escalated" },
];

function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-1 flex-col gap-1 text-xs text-gray-400 sm:flex-none">
      <span className="uppercase tracking-wide">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-w-0 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none transition focus:border-red-500/50 focus:ring-2 focus:ring-red-500/30 sm:min-w-[11rem]"
      >
        {children}
      </select>
    </label>
  );
}

export default function IncidentFilters({
  status,
  onStatusChange,
  camera,
  onCameraChange,
  cameraOptions,
}: {
  status: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  camera: string;
  onCameraChange: (value: string) => void;
  cameraOptions: string[];
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <Select
        label="Status"
        value={status}
        onChange={(v) => onStatusChange(v as StatusFilter)}
      >
        {STATUS_OPTIONS.map((o) => (
          <option key={o.value} value={o.value} className="bg-[#0b0f19]">
            {o.label}
          </option>
        ))}
      </Select>

      <Select label="Camera" value={camera} onChange={onCameraChange}>
        <option value="all" className="bg-[#0b0f19]">
          All cameras
        </option>
        {cameraOptions.map((name) => (
          <option key={name} value={name} className="bg-[#0b0f19]">
            {name}
          </option>
        ))}
      </Select>
    </div>
  );
}

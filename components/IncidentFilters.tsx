"use client";

import type { IncidentStatus } from "@/types/incident";

export type StatusFilter = IncidentStatus | "all";

export interface DateRange {
  /** Inclusive start date, "YYYY-MM-DD" or "" for open-ended. */
  from: string;
  /** Inclusive end date, "YYYY-MM-DD" or "" for open-ended. */
  to: string;
}

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "new", label: "New" },
  { value: "reviewed", label: "Reviewed" },
  { value: "false_alarm", label: "False Alarm" },
  { value: "resolved", label: "Resolved" },
];

const inputClass =
  "min-w-0 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none transition focus:border-red-500/50 focus:ring-2 focus:ring-red-500/30 [color-scheme:dark]";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-1 flex-col gap-1 text-xs text-gray-400 sm:flex-none">
      <span className="uppercase tracking-wide">{label}</span>
      {children}
    </label>
  );
}

export default function IncidentFilters({
  status,
  onStatusChange,
  camera,
  onCameraChange,
  cameraOptions,
  dateRange,
  onDateRangeChange,
}: {
  status: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  camera: string;
  onCameraChange: (value: string) => void;
  cameraOptions: string[];
  dateRange: DateRange;
  onDateRangeChange: (value: DateRange) => void;
}) {
  const hasFilters =
    status !== "all" || camera !== "all" || dateRange.from || dateRange.to;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
      <Field label="From">
        <input
          type="date"
          value={dateRange.from}
          max={dateRange.to || undefined}
          onChange={(e) =>
            onDateRangeChange({ ...dateRange, from: e.target.value })
          }
          className={inputClass}
        />
      </Field>

      <Field label="To">
        <input
          type="date"
          value={dateRange.to}
          min={dateRange.from || undefined}
          onChange={(e) =>
            onDateRangeChange({ ...dateRange, to: e.target.value })
          }
          className={inputClass}
        />
      </Field>

      <Field label="Status">
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value as StatusFilter)}
          className={`${inputClass} sm:min-w-[10rem]`}
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value} className="bg-[#0b0f19]">
              {o.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Camera">
        <select
          value={camera}
          onChange={(e) => onCameraChange(e.target.value)}
          className={`${inputClass} sm:min-w-[10rem]`}
        >
          <option value="all" className="bg-[#0b0f19]">
            All cameras
          </option>
          {cameraOptions.map((name) => (
            <option key={name} value={name} className="bg-[#0b0f19]">
              {name}
            </option>
          ))}
        </select>
      </Field>

      {hasFilters && (
        <button
          type="button"
          onClick={() => {
            onStatusChange("all");
            onCameraChange("all");
            onDateRangeChange({ from: "", to: "" });
          }}
          className="rounded-lg px-3 py-2 text-sm text-gray-400 transition hover:text-white"
        >
          Clear
        </button>
      )}
    </div>
  );
}

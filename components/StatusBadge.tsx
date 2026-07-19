import type { IncidentStatus } from "@/types/incident";

const STYLES: Record<IncidentStatus, { label: string; className: string }> = {
  new: {
    label: "New",
    className: "bg-red-500/15 text-red-400 ring-1 ring-inset ring-red-500/30",
  },
  reviewed: {
    label: "Reviewed",
    className:
      "bg-green-500/15 text-green-400 ring-1 ring-inset ring-green-500/30",
  },
  false_alarm: {
    label: "False Alarm",
    className: "bg-gray-500/15 text-gray-400 ring-1 ring-inset ring-gray-500/30",
  },
  resolved: {
    label: "Resolved",
    className:
      "bg-sky-500/15 text-sky-400 ring-1 ring-inset ring-sky-500/30",
  },
};

export default function StatusBadge({
  status,
  className = "",
}: {
  status: IncidentStatus;
  className?: string;
}) {
  const { label, className: styles } = STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${styles} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {label}
    </span>
  );
}

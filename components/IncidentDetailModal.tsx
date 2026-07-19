"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useIncidentStore } from "@/store/incidentStore";
import StatusBadge from "./StatusBadge";
import OperatorActions from "./OperatorActions";
import EvidenceViewer from "./EvidenceViewer";
import {
  confidenceColor,
  formatConfidence,
  formatTimestamp,
} from "@/lib/format";

function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <dt className="text-sm text-gray-400">{label}</dt>
      <dd className="text-right text-sm font-medium text-white">{value}</dd>
    </div>
  );
}

/**
 * Incident Detail Modal — full incident view (camera, timestamp,
 * confidence, zone) with the evidence viewer and operator actions.
 */
export default function IncidentDetailModal({
  incidentId,
  onClose,
}: {
  incidentId: string;
  onClose: () => void;
}) {
  const incident = useIncidentStore((s) =>
    s.incidents.find((i) => i.id === incidentId)
  );

  // Close on Escape; lock body scroll while open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  if (!incident) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Incident ${incident.id} details`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      {/* Panel */}
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0b0f19] p-4 shadow-2xl sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              {incident.camera_name}
              <span className="ml-2 text-base font-normal text-gray-400">
                {incident.zone_name}
              </span>
            </h1>
            <p className="mt-0.5 font-mono text-xs text-gray-500">
              {incident.id}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={incident.status} />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <EvidenceViewer incident={incident} />
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <h2 className="mb-1 text-sm font-medium uppercase tracking-wide text-gray-400">
                Detection Details
              </h2>
              <dl className="divide-y divide-white/5">
                <MetaRow
                  label="Confidence"
                  value={
                    <span
                      className={confidenceColor(incident.confidence_score)}
                    >
                      {formatConfidence(incident.confidence_score)}
                    </span>
                  }
                />
                <MetaRow
                  label="Detected at"
                  value={formatTimestamp(incident.timestamp)}
                />
                <MetaRow label="Zone" value={incident.zone_name} />
                <MetaRow label="Camera" value={incident.camera_name} />
                {incident.reviewed_by && (
                  <MetaRow label="Reviewed by" value={incident.reviewed_by} />
                )}
                {incident.reviewed_at && (
                  <MetaRow
                    label="Reviewed at"
                    value={formatTimestamp(incident.reviewed_at)}
                  />
                )}
              </dl>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <OperatorActions incident={incident} />
            </div>

            <Link
              href={`/incidents/${incident.id}`}
              className="block text-center text-sm text-gray-400 transition hover:text-white"
            >
              Open full page →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

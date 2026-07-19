"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useIncidentStore } from "@/store/incidentStore";
import StatusBadge from "@/components/StatusBadge";
import OperatorActions from "@/components/OperatorActions";
import {
  confidenceColor,
  formatConfidence,
  formatTimestamp,
} from "@/lib/format";

function MetaRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <dt className="text-sm text-gray-400">{label}</dt>
      <dd className="text-right text-sm font-medium text-white">{value}</dd>
    </div>
  );
}

export default function EvidenceViewerPage() {
  const params = useParams<{ id: string }>();
  const incident = useIncidentStore((s) =>
    s.incidents.find((i) => i.id === params.id)
  );

  if (!incident) {
    return (
      <div className="space-y-4">
        <Link
          href="/incidents"
          className="text-sm text-gray-400 hover:text-white"
        >
          ← Back to incidents
        </Link>
        <div className="rounded-xl border border-dashed border-white/15 py-16 text-center text-gray-400">
          Incident{" "}
          <span className="font-mono text-gray-300">{params.id}</span> not
          found.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/incidents"
          className="text-sm text-gray-400 transition hover:text-white"
        >
          ← Back to incidents
        </Link>
        <StatusBadge status={incident.status} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Video player */}
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
            <video
              controls
              playsInline
              poster={incident.thumbnail_url}
              src={incident.evidence_clip_url}
              className="aspect-video w-full bg-black"
            >
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-xl font-semibold tracking-tight text-white">
              {incident.camera_name}
              <span className="ml-2 text-base font-normal text-gray-400">
                {incident.zone_name}
              </span>
            </h1>
            <a
              href={incident.evidence_clip_url}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-500/15 px-4 py-2.5 text-sm font-medium text-red-300 ring-1 ring-inset ring-red-500/30 transition hover:bg-red-500/25"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Evidence
            </a>
          </div>
        </div>

        {/* Metadata + actions */}
        <div className="space-y-6">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <h2 className="mb-1 text-sm font-medium uppercase tracking-wide text-gray-400">
              Detection Details
            </h2>
            <dl className="divide-y divide-white/5">
              <MetaRow
                label="Confidence"
                value={
                  <span className={confidenceColor(incident.confidence_score)}>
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
              <MetaRow
                label="Camera ID"
                value={
                  <span className="font-mono text-xs text-gray-300">
                    {incident.camera_id}
                  </span>
                }
              />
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
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import type { Incident } from "@/types/incident";
import StatusBadge from "./StatusBadge";
import {
  confidenceColor,
  formatConfidence,
  formatTimestamp,
} from "@/lib/format";

/** Mobile-first card representation of one incident. */
export default function IncidentCard({
  incident,
  onSelect,
}: {
  incident: Incident;
  /** When provided, clicks call this (e.g. open the detail modal) instead of navigating. */
  onSelect?: (id: string) => void;
}) {
  const className =
    "group block w-full overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] text-left transition hover:border-white/20 hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/60";

  const inner = (
    <>
      <div className="relative aspect-video w-full overflow-hidden bg-black/40">
        <Image
          src={incident.thumbnail_url}
          alt={`${incident.camera_name} thumbnail`}
          fill
          sizes="(max-width: 768px) 100vw, 480px"
          className="object-cover transition group-hover:scale-[1.03]"
          unoptimized
        />
        <div className="absolute left-2 top-2">
          <StatusBadge status={incident.status} />
        </div>
      </div>
      <div className="space-y-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-medium text-white">
              {incident.camera_name}
            </p>
            <p className="truncate text-sm text-gray-400">
              {incident.zone_name}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p
              className={`text-sm font-semibold ${confidenceColor(
                incident.confidence_score
              )}`}
            >
              {formatConfidence(incident.confidence_score)}
            </p>
            <p className="text-[11px] uppercase tracking-wide text-gray-500">
              confidence
            </p>
          </div>
        </div>
        <p className="text-xs text-gray-500">
          {formatTimestamp(incident.timestamp)}
        </p>
      </div>
    </>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={() => onSelect(incident.id)}
        className={className}
      >
        {inner}
      </button>
    );
  }

  return (
    <Link href={`/incidents/${incident.id}`} className={className}>
      {inner}
    </Link>
  );
}

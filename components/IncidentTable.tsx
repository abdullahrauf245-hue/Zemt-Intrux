"use client";

import Image from "next/image";
import type { Incident } from "@/types/incident";
import StatusBadge from "./StatusBadge";
import {
  confidenceColor,
  formatConfidence,
  formatTimestamp,
} from "@/lib/format";

/** Desktop table representation of the incident list. */
export default function IncidentTable({
  incidents,
  onSelect,
}: {
  incidents: Incident[];
  /** Called with the incident id when a row is clicked (opens the detail modal). */
  onSelect: (id: string) => void;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-white/[0.04] text-xs uppercase tracking-wide text-gray-400">
            <th className="px-4 py-3 font-medium">Preview</th>
            <th className="px-4 py-3 font-medium">Camera</th>
            <th className="px-4 py-3 font-medium">Zone</th>
            <th className="px-4 py-3 font-medium">Detected</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 text-right font-medium">Confidence</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {incidents.map((incident) => (
            <tr
              key={incident.id}
              onClick={() => onSelect(incident.id)}
              className="cursor-pointer transition hover:bg-white/[0.04]"
            >
              <td className="px-4 py-3">
                <div className="relative h-12 w-20 overflow-hidden rounded-md bg-black/40">
                  <Image
                    src={incident.thumbnail_url}
                    alt={`${incident.camera_name} thumbnail`}
                    fill
                    sizes="80px"
                    className="object-cover"
                    unoptimized
                  />
                </div>
              </td>
              <td className="px-4 py-3 font-medium text-white">
                {incident.camera_name}
              </td>
              <td className="px-4 py-3 text-gray-300">{incident.zone_name}</td>
              <td className="whitespace-nowrap px-4 py-3 text-gray-400">
                {formatTimestamp(incident.timestamp)}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={incident.status} />
              </td>
              <td
                className={`px-4 py-3 text-right font-semibold ${confidenceColor(
                  incident.confidence_score
                )}`}
              >
                {formatConfidence(incident.confidence_score)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

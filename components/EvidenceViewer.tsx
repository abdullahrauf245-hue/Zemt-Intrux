"use client";

import Image from "next/image";
import type { Incident } from "@/types/incident";
import { resolveStorageUrl } from "@/lib/supabaseStorage";

/**
 * Evidence Viewer — 10-second clip player + snapshot frame display.
 * Media references are resolved through Supabase Storage (or passed
 * through when they're already full URLs, e.g. mock data).
 */
export default function EvidenceViewer({ incident }: { incident: Incident }) {
  const clipUrl = resolveStorageUrl(incident.evidence_clip_url);
  const snapshotUrl = resolveStorageUrl(incident.thumbnail_url);

  return (
    <div className="space-y-4">
      {/* Clip player */}
      <div>
        <h2 className="mb-2 text-sm font-medium uppercase tracking-wide text-gray-400">
          Evidence Clip
        </h2>
        <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
          <video
            key={clipUrl}
            controls
            playsInline
            preload="metadata"
            poster={snapshotUrl}
            src={clipUrl}
            className="aspect-video w-full bg-black"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      {/* Snapshot frame */}
      <div>
        <h2 className="mb-2 text-sm font-medium uppercase tracking-wide text-gray-400">
          Snapshot Frame
        </h2>
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black/40">
          <Image
            src={snapshotUrl}
            alt={`Detection snapshot from ${incident.camera_name}`}
            fill
            sizes="(max-width: 1024px) 100vw, 640px"
            className="object-cover"
            unoptimized
          />
        </div>
      </div>

      <a
        href={clipUrl}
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
  );
}

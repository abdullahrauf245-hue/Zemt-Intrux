"use client";

import { useState } from "react";
import type { Incident } from "@/types/incident";
import { useIncidentActions } from "@/hooks/useIncidentActions";

type ActionKey = "reviewed" | "dismissed" | "escalated";

const BUTTONS: {
  key: ActionKey;
  label: string;
  className: string;
}[] = [
  {
    key: "reviewed",
    label: "Mark Reviewed",
    className:
      "bg-green-500/15 text-green-300 ring-1 ring-inset ring-green-500/30 hover:bg-green-500/25",
  },
  {
    key: "dismissed",
    label: "Dismiss",
    className:
      "bg-gray-500/15 text-gray-300 ring-1 ring-inset ring-gray-500/30 hover:bg-gray-500/25",
  },
  {
    key: "escalated",
    label: "Escalate",
    className:
      "bg-orange-500/15 text-orange-300 ring-1 ring-inset ring-orange-500/30 hover:bg-orange-500/25",
  },
];

export default function OperatorActions({ incident }: { incident: Incident }) {
  const { markReviewed, dismiss, escalate } = useIncidentActions();
  const [pending, setPending] = useState<ActionKey | null>(null);

  const run = async (key: ActionKey) => {
    setPending(key);
    try {
      if (key === "reviewed") await markReviewed(incident.id);
      else if (key === "dismissed") await dismiss(incident.id);
      else await escalate(incident.id);
    } finally {
      setPending(null);
    }
  };

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-medium uppercase tracking-wide text-gray-400">
        Operator Actions
      </h2>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {BUTTONS.map((btn) => {
          const isCurrent = incident.status === btn.key;
          return (
            <button
              key={btn.key}
              type="button"
              onClick={() => run(btn.key)}
              disabled={pending !== null || isCurrent}
              className={`rounded-lg px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${btn.className}`}
            >
              {pending === btn.key
                ? "Saving…"
                : isCurrent
                ? `${btn.label} ✓`
                : btn.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

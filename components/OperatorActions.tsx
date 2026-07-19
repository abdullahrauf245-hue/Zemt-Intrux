"use client";

import { useState } from "react";
import type { Incident, IncidentStatus } from "@/types/incident";
import { useIncidentActions } from "@/hooks/useIncidentActions";

type ActionKey = Exclude<IncidentStatus, "new">;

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
    key: "false_alarm",
    label: "False Alarm",
    className:
      "bg-gray-500/15 text-gray-300 ring-1 ring-inset ring-gray-500/30 hover:bg-gray-500/25",
  },
  {
    key: "resolved",
    label: "Resolve",
    className:
      "bg-sky-500/15 text-sky-300 ring-1 ring-inset ring-sky-500/30 hover:bg-sky-500/25",
  },
];

export default function OperatorActions({ incident }: { incident: Incident }) {
  const { markReviewed, markFalseAlarm, resolve } = useIncidentActions();
  const [pending, setPending] = useState<ActionKey | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = async (key: ActionKey) => {
    setPending(key);
    setError(null);
    try {
      if (key === "reviewed") await markReviewed(incident.id);
      else if (key === "false_alarm") await markFalseAlarm(incident.id);
      else await resolve(incident.id);
    } catch {
      setError("Failed to save — check the API connection and try again.");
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
      {error && (
        <p className="text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

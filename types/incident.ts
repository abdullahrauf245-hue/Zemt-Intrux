export type IncidentStatus = "new" | "reviewed" | "false_alarm" | "resolved";

export interface Incident {
  id: string;
  camera_id: string;
  camera_name: string;
  zone_name: string;
  /** ISO 8601 timestamp of when the incident was detected */
  timestamp: string;
  status: IncidentStatus;
  /**
   * Evidence video clip (10-second recording). Either a full URL or a
   * Supabase Storage object path (e.g. "clips/inc_0001.mp4") — resolved
   * via lib/supabaseStorage.ts.
   */
  evidence_clip_url: string;
  /**
   * Snapshot frame captured at detection time. Either a full URL or a
   * Supabase Storage object path (e.g. "snapshots/inc_0001.jpg").
   */
  thumbnail_url: string;
  /** Detection confidence, 0..1 */
  confidence_score: number;
  /** Operator who reviewed/actioned the incident, if any */
  reviewed_by?: string;
  /** ISO 8601 timestamp of when it was reviewed/actioned, if any */
  reviewed_at?: string;
}

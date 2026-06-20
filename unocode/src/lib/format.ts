import { format, formatDistanceToNowStrict, isValid } from "date-fns";

export function fmtDate(iso?: string, pattern = "EEE, d MMM"): string {
  if (!iso) return "";
  const d = new Date(iso);
  return isValid(d) ? format(d, pattern) : "";
}

export function fmtDateTime(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  return isValid(d) ? format(d, "EEE, d MMM · h:mm a") : "";
}

export function fmtTime(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  return isValid(d) ? format(d, "h:mm a") : "";
}

export function ago(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  return isValid(d) ? `${formatDistanceToNowStrict(d)} ago` : "";
}

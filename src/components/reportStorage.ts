import type { Report, Issue } from "../generator/model";
export interface Snapshot {
  report: Report;
  issue: Issue;
  date: string;
}
const key = "bug-snap.recent";
export function recent(): Snapshot[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(data)
      ? data.filter(
          (s) =>
            typeof s?.report?.note === "string" &&
            typeof s?.issue?.title === "string" &&
            typeof s?.issue?.body === "string" &&
            Array.isArray(s?.issue?.labels),
        )
      : [];
  } catch {
    return [];
  }
}
export function save(report: Report, issue: Issue) {
  const items = [
    { report, issue, date: new Date().toISOString() },
    ...recent().filter(
      (s) => s.issue.body !== issue.body || s.issue.title !== issue.title,
    ),
  ].slice(0, 10);
  localStorage.setItem(key, JSON.stringify(items));
  return items;
}
export function clearRecent() {
  localStorage.removeItem(key);
}

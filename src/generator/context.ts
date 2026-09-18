import type { Report, Severity } from "./model";
const areas: [RegExp, string][] = [
  [/\b(checkout|cart|payment|billing)\b/i, "Checkout"],
  [/\b(login|sign in|auth|password|log in)\b/i, "Authentication"],
  [/\b(settings|preferences)\b/i, "Settings"],
  [/\b(search|filter)\b/i, "Search"],
  [/\b(navbar|sidebar|menu|navigation)\b/i, "Navigation"],
  [/\b(upload|attachment)\b/i, "Uploads"],
  [/\b(api|endpoint)\b/i, "API"],
];
export function context({ area, note, severity }: Report) {
  const inferred: Severity =
    /\b(critical|data loss|security breach|outage)\b/i.test(note)
      ? "Critical"
      : /\b(high priority|blocked|blocker|crash(?:es|ed)?|cannot|can't|freezes)\b/i.test(
            note,
          )
        ? "High"
        : /\b(cosmetic|typo|minor|low priority)\b/i.test(note)
          ? "Low"
          : "Medium";
  return {
    area: area?.trim() || areas.find(([pattern]) => pattern.test(note))?.[1],
    severity: severity ?? inferred,
  };
}

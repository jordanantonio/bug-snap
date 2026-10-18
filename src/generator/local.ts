import type { Report, Issue } from "./model";
import { context } from "./context";
import { labels } from "./labels";
import { parse } from "./parse";
import { section, details } from "./sections";
export function synthesize(report: Report): Issue {
  const { summary, steps, expected, actual } = parse(report.note);
  const { area } = context(report);
  const symptom =
    summary || actual || steps[0] || expected || "Screenshot report";
  const heading = symptom.split(/(?<=[.!?])\s/)[0].replace(/[.!]$/, "");
  const title = (
    (area && !heading.toLowerCase().includes(area.toLowerCase())
      ? "[" + area + "] "
      : "") + heading
  )
    .replace(/\s+/g, " ")
    .slice(0, 100);
  const list = steps.map((s, i) => String(i + 1) + ". " + s).join("\n");
  const visual = report.template === "visual";
  const intro =
    report.template === "regression"
      ? "Regression"
      : visual
        ? "Visual defect"
        : "Summary";
  const parts =
    report.template === "minimal"
      ? [report.note.trim()]
      : [
          section(intro, actual && summary !== actual ? summary : undefined),
          section("Steps to reproduce", list || "Not specified"),
          section(
            visual ? "Expected appearance" : "Expected behavior",
            expected || "Not specified",
          ),
          section(
            visual ? "Observed appearance" : "Actual behavior",
            actual || summary || "Not specified",
          ),
          report.template === "regression" &&
            section(
              "Last known working version",
              report.note.match(
                /(?:worked in|working in|last good version:?)\s+(v?\d[\w.-]*)/i,
              )?.[1] || "Unknown",
            ),
        ];
  return {
    title,
    body: [...parts, ...details(report)].filter(Boolean).join("\n\n"),
    labels: labels(report),
  };
}

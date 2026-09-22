import type { Report } from "./model";
import { context } from "./context";
export function section(title: string, value?: string) {
  return value?.trim() ? "## " + title + "\n" + value.trim() : "";
}
export function details(report: Report) {
  const { area, severity } = context(report);
  const logs = report.logs?.trim();
  const fence = "~".repeat(
    Math.max(3, ...(logs?.match(/~+/g) ?? []).map((s) => s.length + 1)),
  );
  return [
    section(
      "Environment",
      [
        "- Severity: " + severity,
        area && "- Component: " + area,
        report.app?.trim() && "- App: " + report.app.trim(),
        report.system?.trim() && "- OS / browser: " + report.system.trim(),
      ]
        .filter(Boolean)
        .join("\n"),
    ),
    section("Screenshot", report.screenshot),
    logs && section("Console output", [fence + "text", logs, fence].join("\n")),
  ];
}

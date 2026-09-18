import type { Report } from "./model";
import { context } from "./context";
export function labels(report: Report) {
  const { severity, area } = context(report);
  const tags = ["bug", "priority:" + severity.toLowerCase()];
  if (
    report.template === "visual" ||
    /\b(ui|button|layout|color|font|overlap\w*|clipped|alignment|spacing|visual|css|misaligned)\b/i.test(
      report.note,
    )
  )
    tags.push("ui");
  if (
    report.template === "regression" ||
    /\b(regression|used to|previously|since (the |last )?(update|release|upgrade)|worked before)\b/i.test(
      report.note,
    )
  )
    tags.push("regression");
  if (area)
    for (const name of area.split(","))
      if (name.trim())
        tags.push("area:" + name.trim().toLowerCase().slice(0, 44));
  return [...new Set(tags)];
}

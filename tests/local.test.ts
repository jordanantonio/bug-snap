import { it, expect } from "vitest";
import { synthesize } from "../src/generator/local";
const report = {
  note: "Open settings. Expected: blue. Actual: gray.",
  system: "Safari",
};
it("generates sections", () => {
  const issue = synthesize(report);
  expect(issue.title).toBe("[Settings] gray");
  for (const value of [
    "1. Open settings.",
    "Expected behavior\nblue.",
    "Actual behavior\ngray.",
    "Safari",
  ])
    expect(issue.body).toContain(value);
});
it("keeps a quick report concise", () =>
  expect(synthesize({ ...report, template: "minimal" }).body).not.toContain(
    "Expected behavior",
  ));
it("captures regression context", () =>
  expect(
    synthesize({ note: "Worked in v2", template: "regression" }).body,
  ).toContain("version\nv2"));
it("switches visual headings", () =>
  expect(synthesize({ ...report, template: "visual" }).body).toContain(
    "Observed appearance",
  ));
it("escapes nested fences", () =>
  expect(synthesize({ ...report, logs: "example\n~~~" }).body).toContain(
    "~~~~text",
  ));
it("caps titles", () =>
  expect(synthesize({ note: "x".repeat(250) }).title).toHaveLength(100));

it.each([
  "Search crashes.",
  "Open checkout. Expected: payment. Actual: Search crashes.",
])("states a single symptom only once for %s", (note) => {
  const { body } = synthesize({ note });
  expect(body.split("Search crashes.")).toHaveLength(2);
  expect(body).toContain("## Actual behavior");
});

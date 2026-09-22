import { it, expect } from "vitest";
import { labels } from "../src/generator/labels";
import { context } from "../src/generator/context";
it("combines symptom and component", () =>
  expect(
    labels({ note: "Checkout button crashes since last release" }),
  ).toEqual(["bug", "priority:high", "ui", "regression", "area:checkout"]));
it("respects overrides", () =>
  expect(
    labels({
      note: "critical login issue",
      severity: "Low",
      area: "Web,Web, Admin",
    }),
  ).toEqual(["bug", "priority:low", "area:web", "area:admin"]));
it.each([
  ["data loss", "Critical"],
  ["typo", "Low"],
  ["unknown", "Medium"],
])("classifies %s", (note, severity) =>
  expect(context({ note }).severity).toBe(severity),
);

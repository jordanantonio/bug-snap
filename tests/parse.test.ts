import { expect, it } from "vitest";
import { parse } from "../src/generator/parse";
it("parses spoken transitions", () =>
  expect(
    parse(
      "Open billing, then tap Save. I expected confirmation but nothing happens",
    ),
  ).toMatchObject({
    steps: ["Open billing", "tap Save."],
    expected: "confirmation",
    actual: "nothing happens",
  }));
it("accepts explicit sections", () =>
  expect(
    parse(
      "Steps to reproduce:\n1. Load the page\n2) Retry\nExpected: OK\nActual: error",
    ),
  ).toEqual({
    summary: "",
    steps: ["Load the page", "Retry"],
    expected: "OK",
    actual: "error",
  }));
it("retains a short symptom", () =>
  expect(parse("Missing text").summary).toBe("Missing text"));

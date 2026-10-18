import { it, expect } from "vitest";
import { parseArgs } from "../cli/args";
it("defaults to capture", () =>
  expect(parseArgs(["--note", "broken"])).toEqual({
    note: "broken",
    image: "",
    file: false,
    labels: false,
    repo: "",
  }));
it("accepts a file and filing request", () =>
  expect(
    parseArgs([
      "file name.jpg",
      "--repo",
      "a/b",
      "--note",
      "oops",
      "--file",
      "--labels",
    ]),
  ).toEqual({
    image: "file name.jpg",
    file: true,
    labels: true,
    repo: "a/b",
    note: "oops",
  }));
it.each(["--file", "--image", "--repo", "--other", "--note"])(
  "rejects incomplete %s",
  (arg) => expect(() => parseArgs(["--note", "oops", arg])).toThrow(),
);

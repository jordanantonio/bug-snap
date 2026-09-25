import { expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { prefill, repository } from "../src/github/links";
import { command, argumentsFor } from "../src/github/command";
const issue = {
  title: "What's #1? 😅",
  body: "$(echo test)\n'a' & `date`",
  labels: ["bug", "priority:low"],
};
it("encodes reserved characters", () => {
  const url = new URL(prefill("a/b", issue));
  expect(url.pathname).toBe("/a/b/issues/new");
  expect(Object.fromEntries(url.searchParams)).toEqual({
    ...issue,
    labels: "bug,priority:low",
  });
});
it.each(["a/..", "a/b/c", "x", "a/ b", "x/a?x"])("rejects %s", (s) =>
  expect(() => repository(s)).toThrow(),
);
it("passes literal values to gh", () => {
  const output = execFileSync(
    "sh",
    ["-c", "gh() { printf '%s\\0' \"$@\"; }; " + command("a/b", issue)],
    { encoding: "utf8" },
  );
  expect(output.split("\0").slice(0, -1)).toEqual(argumentsFor("a/b", issue));
});

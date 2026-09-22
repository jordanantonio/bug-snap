import type { Issue } from "../generator/model";
import { repository } from "./links";
export function argumentsFor(repo: string, { title, body, labels }: Issue) {
  return [
    "issue",
    "create",
    "--repo",
    repository(repo),
    "--title",
    title,
    "--body",
    body,
    ...labels.flatMap((label) => ["--label", label]),
  ];
}
export function command(repo: string, issue: Issue) {
  return (
    "gh " +
    argumentsFor(repo, issue)
      .map((value) =>
        /^[a-zA-Z0-9_./:-]+$/.test(value)
          ? value
          : "'" + value.replaceAll("'", "'\\''") + "'",
      )
      .join(" ")
  );
}

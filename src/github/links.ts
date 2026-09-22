import type { Issue } from "../generator/model";
export function repository(input: string) {
  const slug = input.trim();
  if (!/^[\w-]+\/[\w.-]+$/.test(slug) || /\/\.{1,2}$/.test(slug))
    throw Error("Enter a repository as owner/repo.");
  return slug;
}
export function prefill(repo: string, issue: Issue) {
  const params = new URLSearchParams({
    ...issue,
    labels: issue.labels.join(","),
  });
  return "https://github.com/" + repository(repo) + "/issues/new?" + params;
}

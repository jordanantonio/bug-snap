import type { Issue } from "../generator/model";
import { repository } from "./links";
export async function publish(repo: string, issue: Issue, token: string) {
  if (!token.trim()) throw Error("Provide a GitHub token.");
  const response = await fetch(
    "https://api.github.com/repos/" + repository(repo) + "/issues",
    {
      method: "POST",
      redirect: "error",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: "Bearer " + token.trim(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(issue),
    },
  );
  if (!response.ok)
    throw Error(
      "GitHub returned " +
        response.status +
        ". Check repository, permissions and labels.",
    );
  const result = await response.json();
  if (
    typeof result.html_url !== "string" ||
    !result.html_url.startsWith("https://github.com/")
  )
    throw Error("Unexpected issue URL. Check the repository before retrying.");
  return result.html_url as string;
}

import { execFileSync } from "node:child_process";
import { basename } from "node:path";
import { parseArgs } from "./args";
import { screenshot } from "./capture";
import { synthesize } from "../src/generator/local";
import { argumentsFor } from "../src/github/command";
const usage =
  'bug-snap [image | --image path] --note "What happened" [--repo owner/repo] [--file] [--labels]\nOmit image to select a region on macOS. Attach the screenshot manually.';
function main(args: string[]) {
  if (args.includes("--help") || args.includes("-h")) return console.log(usage);
  const options = parseArgs(args);
  const path = screenshot(options.image);
  const issue = synthesize({
    note: options.note,
    screenshot:
      "Attach " + basename(path).replace(/[^\w. -]/g, "_") + " manually.",
  });
  console.error("Screenshot kept locally:", path);
  console.log("# " + issue.title + "\n\n" + issue.body);
  console.error("Suggested labels:", issue.labels.join(", "));
  if (!options.labels) issue.labels = [];
  if (options.file)
    execFileSync("gh", argumentsFor(options.repo, issue), { stdio: "inherit" });
}
try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(error instanceof Error ? error.message : "Command failed");
  process.exitCode = 1;
}

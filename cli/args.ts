import { repository } from "../src/github/links";
export function parseArgs(args: string[]) {
  let image = "",
    note = "",
    repo = "",
    labels = false,
    file = false;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    const value = () => {
      const v = args[++i];
      if (!v?.trim() || v.startsWith("--"))
        throw Error("Missing value for " + arg);
      return v;
    };
    if (arg === "--file") file = true;
    else if (arg === "--labels") labels = true;
    else if (arg === "--repo") repo = repository(value());
    else if (arg === "--note") note = value();
    else if (arg === "--image" && !image) image = value();
    else if (!arg.startsWith("-") && !image) image = arg;
    else throw Error("Unknown or duplicate argument: " + arg);
  }
  if (!note) throw Error("Provide --note with a description.");
  if (file && !repo) throw Error("--file requires --repo owner/repo.");
  return { note, repo, image, file, labels };
}

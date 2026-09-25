import { execFileSync } from "node:child_process";
import { statSync, existsSync } from "node:fs";
import { resolve } from "node:path";
export function screenshot(input: string) {
  let path = resolve(input);
  if (!input) {
    if (process.platform !== "darwin")
      throw Error("Pass an image path on this platform.");
    path = resolve("bug-snap-" + Date.now() + ".png");
    execFileSync("/usr/sbin/screencapture", ["-i", path]);
  }
  if (
    !existsSync(path) ||
    !statSync(path).isFile() ||
    !statSync(path).size ||
    !/\.(png|jpe?g|gif|webp|avif|heic)$/i.test(path)
  )
    throw Error("No supported screenshot found.");
  return path;
}

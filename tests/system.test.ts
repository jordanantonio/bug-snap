import { it, expect } from "vitest";
import { system } from "../src/capture/system";
it.each([
  ["Windows Chrome/128 Edg/128", "Windows / Edge 128"],
  ["iPhone Mac OS X Version/19.0 Safari/605", "iOS / Safari 19"],
  ["Android Linux Chrome/120", "Android / Chrome 120"],
  ["unknown", ""],
])("detects %s", (ua, value) => expect(system(ua)).toBe(value));

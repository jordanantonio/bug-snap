export function system(ua: string) {
  const os = [
    [/Android/, "Android"],
    [/iPhone|iPad/, "iOS"],
    [/Mac OS X/, "macOS"],
    [/Windows/, "Windows"],
    [/CrOS/, "ChromeOS"],
    [/Linux/, "Linux"],
  ] as const;
  const browser =
    ua.match(/(Edg|OPR|Firefox|FxiOS|CriOS)\/(\d+)/) ??
    ua.match(/(Chrome)\/(\d+)/) ??
    ua.match(/(Version)\/(\d+).*Safari/);
  const names: Record<string, string> = {
    Edg: "Edge",
    OPR: "Opera",
    Version: "Safari",
    CriOS: "Chrome",
    FxiOS: "Firefox",
  };
  return [
    os.find(([pattern]) => pattern.test(ua))?.[1],
    browser && (names[browser[1]] ?? browser[1]) + " " + browser[2],
  ]
    .filter(Boolean)
    .join(" / ");
}

export const templates = {
  standard: "Standard Bug Report",
  visual: "UI/Visual Glitch",
  regression: "Regression Report",
  minimal: "Minimal Quick Bug",
};
export type Template = keyof typeof templates;
export const severities = ["Critical", "High", "Medium", "Low"] as const;
export type Severity = (typeof severities)[number];
export interface Report {
  note: string;
  app?: string;
  system?: string;
  severity?: Severity;
  area?: string;
  logs?: string;
  template?: Template;
  screenshot?: string;
}
export interface Issue {
  title: string;
  body: string;
  labels: string[];
}

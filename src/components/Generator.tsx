import { useState, useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import {
  templates,
  type Report,
  type Issue,
  type Template,
} from "../generator/model";
import { openai } from "../generator/openai";
import { anthropic } from "../generator/anthropic";
type Props = {
  report: Report;
  override?: Issue;
  template: (t: Template) => void;
  image?: () => string;
  accept: (issue?: Issue) => void;
};
export function Generator({
  report,
  template,
  image,
  accept,
  override,
}: Props) {
  const [mode, setMode] = useState("Local"),
    [key, setKey] = useState(""),
    [model, setModel] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const generation = useRef(0);
  useEffect(() => {
    generation.current++;
    setBusy(false);
    setError("");
    return () => {
      generation.current++;
    };
  }, [report, image, mode, override]);
  async function generate() {
    if (!image) return;
    const id = ++generation.current;
    setBusy(true);
    setError("");
    try {
      const provider = mode === "OpenAI" ? openai : anthropic;
      const issue = await provider(
        report,
        image(),
        key.trim(),
        model.trim() || undefined,
      );
      if (id === generation.current) accept(issue);
    } catch (e) {
      if (id === generation.current)
        setError(e instanceof Error ? e.message : "Generation failed");
    } finally {
      if (id === generation.current) setBusy(false);
    }
  }
  return (
    <>
      <div className="row">
        <select
          aria-label="Template"
          value={report.template ?? "standard"}
          onChange={(e) => template(e.target.value as Template)}
        >
          {Object.entries(templates).map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        <select
          aria-label="Generator"
          value={mode}
          onChange={(e) => {
            setMode(e.target.value);
            setKey("");
            setModel("");
            accept();
          }}
        >
          <option>Local</option>
          <option>OpenAI</option>
          <option>Anthropic</option>
        </select>
      </div>
      {mode !== "Local" && (
        <div className="grid gap-2 my-3">
          <p>
            Generate sends the annotated PNG, note, environment and logs to{" "}
            {mode}. Review sensitive details first. Keys stay in memory.
          </p>
          <input
            type="password"
            aria-label="AI key"
            autoComplete="off"
            value={key}
            placeholder={mode + " API key"}
            onChange={(e) => setKey(e.target.value)}
          />
          <input
            aria-label="Model"
            value={model}
            placeholder={
              mode === "OpenAI" ? "gpt-4.1-mini" : "claude-haiku-4-5"
            }
            onChange={(e) => setModel(e.target.value)}
          />
          <button disabled={busy || !image || !key.trim()} onClick={generate}>
            <Sparkles />
            {busy ? "Generating…" : "Generate with " + mode}
          </button>
          {error && <p role="alert">{error}</p>}
        </div>
      )}
    </>
  );
}

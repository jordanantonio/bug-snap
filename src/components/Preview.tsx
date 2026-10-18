import Markdown from "react-markdown";
import gfm from "remark-gfm";
import { useState } from "react";
import type { Issue } from "../generator/model";
export function Preview({
  issue,
  edit,
  custom,
}: {
  issue: Issue;
  edit: (v?: Issue) => void;
  custom: boolean;
}) {
  const [raw, setRaw] = useState(false);
  return (
    <>
      <div className="row">
        <h2>Issue preview</h2>
        <div className="tabs">
          <button aria-pressed={!raw} onClick={() => setRaw(false)}>
            Rendered
          </button>
          <button aria-pressed={raw} onClick={() => setRaw(true)}>
            Markdown
          </button>
        </div>
      </div>
      {custom && (
        <p className="hint">
          Draft override resets when the report changes.{" "}
          <button onClick={() => edit()}>Use local draft</button>
        </p>
      )}
      {raw ? (
        <div className="grid gap-2">
          <input
            aria-label="Issue title"
            value={issue.title}
            onChange={(e) => edit({ ...issue, title: e.target.value })}
          />
          <textarea
            className="font-mono"
            aria-label="Issue Markdown"
            rows={10}
            value={issue.body}
            onChange={(e) => edit({ ...issue, body: e.target.value })}
          />
          <label>
            Labels (comma separated)
            <input
              key={JSON.stringify(issue.labels)}
              defaultValue={issue.labels.join(", ")}
              onBlur={(e) =>
                edit({
                  ...issue,
                  labels: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </label>
        </div>
      ) : (
        <article>
          <h3>{issue.title}</h3>
          <div className="flex gap-1 flex-wrap">
            {issue.labels.map((tag, i) => (
              <span className="tag" key={i}>
                {tag}
              </span>
            ))}
          </div>
          <Markdown
            remarkPlugins={[gfm]}
            skipHtml
            components={{
              img: ({ alt }) => <span>{alt || "Image"}</span>,
              a: ({ children }) => <span>{children}</span>,
            }}
          >
            {issue.body}
          </Markdown>
        </article>
      )}
    </>
  );
}

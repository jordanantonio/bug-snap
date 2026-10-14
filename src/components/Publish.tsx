import { Copy, Terminal, ExternalLink } from "lucide-react";
import { useState } from "react";
import { command } from "../github/command";
import { prefill } from "../github/links";
import { publish } from "../github/publish";
import type { Issue } from "../generator/model";
const storageKey = "bug-snap.github-token";
function savedToken() {
  try {
    return localStorage.getItem(storageKey) ?? "";
  } catch {
    return "";
  }
}
export function Publish({
  issue,
  notify,
}: {
  issue: Issue;
  notify: (v: string) => void;
}) {
  const [repo, setRepo] = useState(""),
    [token, setToken] = useState(savedToken),
    [remember, setRemember] = useState(!!token),
    [busy, setBusy] = useState(false),
    [link, setLink] = useState("");
  function persist(value: string, remember: boolean) {
    try {
      if (remember) localStorage.setItem(storageKey, value);
      else localStorage.removeItem(storageKey);
    } catch {
      notify("Could not update browser storage.");
    }
  }
  async function run(action: () => Promise<void> | void) {
    try {
      await action();
    } catch (e) {
      notify(e instanceof Error ? e.message : "Export failed");
    }
  }
  function copy(text: string) {
    return navigator.clipboard
      .writeText(text)
      .then(() => notify("Copied to clipboard."));
  }
  async function submit() {
    if (
      !window.confirm(
        "Create this issue in " +
          repo +
          " now? The PNG must be attached separately.",
      )
    )
      return;
    setBusy(true);
    setLink("");
    try {
      setLink(await publish(repo, issue, token));
    } finally {
      setBusy(false);
    }
  }
  const disabled = !issue.title.trim() || !issue.body.trim();
  return (
    <footer>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() =>
            run(() => copy("# " + issue.title + "\n\n" + issue.body))
          }
        >
          <Copy />
          Markdown
        </button>
        <button onClick={() => run(() => copy(command(repo, issue)))}>
          <Terminal />
          Copy gh
        </button>
      </div>
      <div className="row">
        <input
          aria-label="GitHub repository"
          placeholder="owner/repo"
          value={repo}
          onChange={(e) => setRepo(e.target.value)}
        />
        <button
          className="primary"
          disabled={disabled}
          onClick={() =>
            run(() => {
              const url = prefill(repo, issue);
              if (url.length > 8000)
                throw Error("Draft too long for a URL. Copy Markdown instead.");
              window.open(url, "_blank", "noopener,noreferrer");
            })
          }
        >
          Open GitHub
          <ExternalLink />
        </button>
      </div>
      <p>Download the PNG and attach it manually on GitHub.</p>
      <details>
        <summary>Direct API submission</summary>
        <input
          type="password"
          aria-label="GitHub token"
          autoComplete="off"
          placeholder="GitHub personal access token"
          value={token}
          onChange={(e) => {
            setToken(e.target.value);
            if (remember) persist(e.target.value, true);
          }}
        />
        <label className="flex items-center gap-2 my-3">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => {
              setRemember(e.target.checked);
              persist(token, e.target.checked);
            }}
          />
          Remember token in localStorage (unencrypted)
        </label>
        <button
          className="primary"
          disabled={disabled || busy || !token}
          onClick={() => run(submit)}
        >
          {busy ? "Submitting…" : "Create issue"}
        </button>
        {link && (
          <a href={link} target="_blank" rel="noreferrer">
            View created issue
          </a>
        )}
      </details>
    </footer>
  );
}

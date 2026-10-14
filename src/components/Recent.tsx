import { History, Bookmark } from "lucide-react";
import { useRef, useState } from "react";
import { save, recent, clearRecent, type Snapshot } from "./reportStorage";
import type { Issue, Report } from "../generator/model";
export function Recent({
  report,
  issue,
  restore,
  notify,
}: {
  report: Report;
  issue: Issue;
  restore: (s: Snapshot) => void;
  notify: (message: string) => void;
}) {
  const [items, setItems] = useState(recent);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        title="Save draft including logs locally"
        onClick={() => {
          try {
            setItems(save(report, issue));
            notify("Saved text and logs on this device.");
          } catch {
            notify("Could not save locally.");
          }
        }}
      >
        <Bookmark />
        Save
      </button>
      <button onClick={() => dialog.current?.showModal()}>
        <History />
        Recent
      </button>
      <dialog ref={dialog}>
        <div className="row">
          <h2>Recent reports</h2>
          <button onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <p>
          Saved drafts include logs, without images or credentials. Restoring
          replaces the current workspace.
        </p>
        {items.length === 0 && <p className="mt-5">No saved reports yet.</p>}
        {items.map((s) => (
          <button
            className="entry"
            key={s.date}
            onClick={() => {
              restore(s);
              dialog.current?.close();
            }}
          >
            {s.issue.title}
            <small>{new Date(s.date).toLocaleString()}</small>
          </button>
        ))}
        {!!items.length && (
          <button
            onClick={() => {
              clearRecent();
              setItems([]);
            }}
          >
            Clear history
          </button>
        )}
      </dialog>
    </>
  );
}

import { severities, type Report, type Severity } from "../generator/model";
import { context } from "../generator/context";
export function Environment({
  report,
  patch,
}: {
  report: Report;
  patch: (v: Partial<Report>) => void;
}) {
  const inferred = context(report);
  return (
    <details>
      <summary>
        Environment{" "}
        <span>
          {inferred.severity} · {inferred.area || "General"}
        </span>
      </summary>
      <div className="grid sm:grid-cols-2 gap-3 mt-3">
        <label>
          App or URL
          <input
            value={report.app ?? ""}
            placeholder="example.com"
            onChange={(e) => patch({ app: e.target.value })}
          />
        </label>
        <label>
          OS / browser
          <input
            value={report.system ?? ""}
            onChange={(e) => patch({ system: e.target.value })}
          />
        </label>
        <label>
          Severity
          <select
            value={report.severity ?? ""}
            onChange={(e) =>
              patch({ severity: (e.target.value as Severity) || undefined })
            }
          >
            <option value="">Auto</option>
            {severities.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Components
          <input
            value={report.area ?? ""}
            placeholder="Billing, mobile"
            onChange={(e) => patch({ area: e.target.value })}
          />
        </label>
        <label className="sm:col-span-2">
          Logs or stack trace
          <textarea
            rows={3}
            value={report.logs ?? ""}
            onChange={(e) => patch({ logs: e.target.value })}
          />
        </label>
      </div>
    </details>
  );
}

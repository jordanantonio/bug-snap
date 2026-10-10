import { Mic, Square } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import { canDictate, dictate } from "../capture/speech";
export function Explanation({
  note,
  update,
}: {
  note: string;
  update: (value: string) => void;
}) {
  const live = useRef<ReturnType<typeof dictate> | null>(null);
  const [active, setActive] = useState(false),
    [level, setLevel] = useState(0),
    [error, setError] = useState("");
  useEffect(() => () => live.current?.cancel(), []);
  function toggle() {
    if (live.current) {
      live.current.stop();
      return;
    }
    setError("");
    try {
      live.current = dictate(
        (text) => update([note.trim(), text].filter(Boolean).join(" ")),
        setLevel,
        (error) => {
          setActive(false);
          live.current = null;
          if (error) setError(error);
        },
      );
      setActive(true);
    } catch {
      setError("Unable to start the microphone. Type your note below.");
    }
  }
  return (
    <section>
      <div className="row">
        <h2>What happened?</h2>
        {active && level >= 0 && <meter aria-label="Mic level" value={level} />}
        <button
          className="accent"
          disabled={!canDictate}
          onClick={toggle}
          title={
            canDictate
              ? "Uses your browser’s speech service"
              : "Speech recognition unsupported"
          }
        >
          {active ? (
            <>
              <Square />
              Stop
            </>
          ) : (
            <>
              <Mic />
              Dictate
            </>
          )}
        </button>
      </div>
      <textarea
        readOnly={active}
        rows={4}
        placeholder="Describe what you did, what you expected and what went wrong…"
        aria-label="Explanation"
        value={note}
        onChange={(e) => update(e.target.value)}
      />
      {error && <p role="alert">{error}</p>}
    </section>
  );
}

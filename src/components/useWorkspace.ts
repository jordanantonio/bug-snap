import { useState, useRef, useEffect, useMemo } from "react";
import type { Report, Issue } from "../generator/model";
import { synthesize } from "../generator/local";
import { scene, type Edit } from "../canvas/annotationEngine";
import { change, history } from "../canvas/history";
import { png } from "../canvas/exporter";
import { system } from "../capture/system";
import { samples, type Sample } from "../capture/samples";
import { decodeImage, loadFile } from "../capture/image";
import { useImageInput } from "../capture/useImageInput";
import { captureDisplay } from "../capture/display";
import type { Snapshot } from "./reportStorage";
const blank = (): Report => ({ note: "", system: system(navigator.userAgent) });
export function useWorkspace(notify: (message: string) => void) {
  const [image, setImage] = useState<HTMLImageElement>();
  const [state, setState] = useState(history(scene(0, 0)));
  const [report, setReport] = useState(blank),
    [custom, edit] = useState<Issue>();
  const [name, setName] = useState(""),
    [session, setSession] = useState(0);
  const request = useRef(0);
  function replace(report: Report, issue?: Issue) {
    setSession((n) => n + 1);
    setReport(report);
    edit(issue);
  }
  function reset(saved?: Snapshot) {
    request.current++;
    setImage(undefined);
    setState(history(scene(0, 0)));
    setName("");
    replace(saved?.report ?? blank(), saved?.issue);
  }
  function patch(delta: Partial<Report>) {
    setReport((r) => ({ ...r, ...delta }));
    edit(undefined);
  }
  function dispatch(action: Edit | "undo" | "redo") {
    setState((s) => change(s, action));
    edit(undefined);
  }
  async function load(
    input: Promise<HTMLImageElement>,
    label: string,
    sample?: Sample,
  ) {
    const id = ++request.current;
    try {
      const img = await input;
      if (id !== request.current) return;
      let next = history(scene(img.naturalWidth, img.naturalHeight));
      if (sample) {
        const { box, note, area } = samples[sample];
        next = change(next, { tool: "rect", box, size: 5, color: "#ee3453" });
        next = change(next, {
          tool: "arrow",
          size: 6,
          color: "#ee3453",
          start: { x: box.x - 93, y: box.y - 96 },
          end: { x: box.x + 12, y: box.y - 6 },
        });
        replace({ ...blank(), note, area, template: "visual" });
      } else if (Object.values(samples).some((s) => s.note === report.note))
        replace(blank());
      else edit(undefined);
      setName(label);
      setState(next);
      setImage(img);
    } catch (e) {
      if (id === request.current)
        notify(e instanceof Error ? e.message : "Image unavailable");
    }
  }
  const sample = (key: Sample) =>
    load(decodeImage("/" + key + ".svg"), samples[key].name, key);
  const select = (file: File) => load(loadFile(file), file.name);
  useImageInput(select);
  useEffect(() => {
    void sample("billing");
    return () => {
      request.current++;
    };
  }, []);
  const output = useMemo(
    () => (image ? () => png(image, state.current) : undefined),
    [image, state.current],
  );
  return {
    image,
    state,
    dispatch,
    report,
    patch,
    custom,
    edit,
    issue: custom ?? synthesize(report),
    name,
    session,
    reset,
    output,
    sample,
    select,
    capture: () => load(captureDisplay(), "Screen capture"),
  };
}

import { useState, useEffect } from "react";
import { Scan, Plus, ImagePlus, MousePointer2 } from "lucide-react";
import { Canvas } from "./canvas/Canvas";
import type { Tool } from "./canvas/annotationEngine";
import { download, copyPng } from "./canvas/exporter";
import { useWorkspace } from "./components/useWorkspace";
import { useShortcuts } from "./components/useShortcuts";
import { Toolbar, tools } from "./components/Toolbar";
import { Sources } from "./components/Sources";
import { Explanation } from "./components/Explanation";
import { Environment } from "./components/Environment";
import { Generator } from "./components/Generator";
import { Preview } from "./components/Preview";
import { Recent } from "./components/Recent";
import { Publish } from "./components/Publish";
export default function App() {
  const [message, notify] = useState("");
  useEffect(() => {
    if (message) {
      const id = setTimeout(() => notify(""), 5500);
      return () => clearTimeout(id);
    }
  }, [message]);
  const w = useWorkspace(notify);
  const [tool, choose] = useState<Tool>("rect"),
    [style, setStyle] = useState({ color: "#ee3453", size: 4 });
  const undo = () => w.dispatch("undo"),
    redo = () => w.dispatch("redo");
  useShortcuts(choose, undo, redo);
  async function copyImage() {
    try {
      if (w.output) {
        await copyPng(w.output());
        notify("PNG copied. Paste it into the GitHub issue.");
      }
    } catch {
      notify("Clipboard unavailable. Download the PNG instead.");
    }
  }
  function saveImage() {
    try {
      if (w.output) download(w.output());
    } catch {
      notify("Could not export. Try cropping first.");
    }
  }
  const { width, height } = w.state.current.view;
  return (
    <>
      <header>
        <h1>
          <Scan />
          Bug Snap
        </h1>
        <Recent
          report={w.report}
          issue={w.issue}
          notify={notify}
          restore={w.reset}
        />
        <button className="primary" onClick={() => w.reset()}>
          <Plus />
          New report
        </button>
      </header>
      <main>
        <div className="workspace">
          <Sources
            select={w.select}
            sample={w.sample}
            capture={w.capture}
            copy={w.output ? copyImage : undefined}
            download={w.output ? saveImage : undefined}
          />
          <div className="stage">
            {w.image ? (
              <Canvas
                image={w.image}
                scene={w.state.current}
                tool={tool}
                style={style}
                commit={w.dispatch}
              />
            ) : (
              <div className="empty">
                <ImagePlus />
                <h2>Drop a screenshot here</h2>
                <p>Paste an image or choose a sample above.</p>
              </div>
            )}
          </div>
          <Toolbar
            tool={tool}
            choose={choose}
            style={style}
            setStyle={setStyle}
            state={w.state}
            undo={undo}
            redo={redo}
          />
          <div className="status">
            <MousePointer2 />
            {tools.find((t) => t[0] === tool)?.[1]}
            <span className="truncate">{w.name}</span>
            {w.image && (
              <span>
                {width} × {height}
              </span>
            )}
            <span>Paste or drop to import</span>
          </div>
        </div>
        <aside>
          <div className="report" key={w.session}>
            <Explanation
              note={w.report.note}
              update={(note) => w.patch({ note })}
            />
            <Environment report={w.report} patch={w.patch} />
            <section>
              <Generator
                report={w.report}
                template={(template) => w.patch({ template })}
                image={w.output}
                accept={w.edit}
                override={w.custom}
              />
              <Preview issue={w.issue} edit={w.edit} custom={!!w.custom} />
            </section>
          </div>
          <Publish issue={w.issue} notify={notify} />
        </aside>
      </main>
      {message && (
        <button className="toast" role="status" onClick={() => notify("")}>
          {message}
        </button>
      )}
    </>
  );
}

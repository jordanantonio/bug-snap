import {
  Square,
  MoveUpRight,
  Pencil,
  CircleDot,
  Type,
  Blend,
  Crop,
  LockKeyhole,
  Undo2,
  Redo2,
} from "lucide-react";
import type { Tool, Style } from "../canvas/annotationEngine";
import type { History } from "../canvas/history";
export const tools = [
  ["rect", "Rectangle", "R", Square],
  ["arrow", "Arrow", "A", MoveUpRight],
  ["pen", "Pen", "P", Pencil],
  ["number", "Number", "N", CircleDot],
  ["text", "Text", "T", Type],
  ["blur", "Pixelate", "B", Blend],
  ["redact", "Redact", "D", LockKeyhole],
  ["crop", "Crop", "C", Crop],
] as const;
export function Toolbar({
  tool,
  choose,
  style,
  setStyle,
  state,
  undo,
  redo,
}: {
  tool: Tool;
  choose: (v: Tool) => void;
  style: Style;
  setStyle: (s: Style) => void;
  state: History;
  undo: () => void;
  redo: () => void;
}) {
  return (
    <div
      className="palette flex flex-wrap items-center justify-center gap-1"
      role="group"
      aria-label="Annotations"
    >
      {tools.map(([id, title, key, Icon]) => (
        <button
          key={id}
          title={title + " (" + key + ")"}
          aria-label={title}
          aria-pressed={tool === id}
          onClick={() => choose(id)}
        >
          <Icon />
        </button>
      ))}
      <i />
      <input
        type="color"
        aria-label="Stroke color"
        value={style.color}
        onChange={(e) => setStyle({ ...style, color: e.target.value })}
      />
      <select
        aria-label="Stroke width"
        value={style.size}
        onChange={(e) => setStyle({ ...style, size: Number(e.target.value) })}
      >
        {[2, 4, 6, 10, 16].map((n) => (
          <option key={n} value={n}>
            {n}px
          </option>
        ))}
      </select>
      <i />
      <button disabled={!state.past.length} title="Undo (⌘Z)" onClick={undo}>
        <Undo2 />
      </button>
      <button disabled={!state.future.length} title="Redo (⇧⌘Z)" onClick={redo}>
        <Redo2 />
      </button>
    </div>
  );
}

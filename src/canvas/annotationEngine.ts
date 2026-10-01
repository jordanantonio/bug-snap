import type { Point, Box } from "./geometry";
export type Style = { color: string; size: number };
export type Mark = Style &
  (
    | { tool: "rect" | "blur" | "redact"; box: Box }
    | { tool: "arrow"; start: Point; end: Point }
    | { tool: "pen"; points: Point[] }
    | { tool: "text"; at: Point; text: string }
    | { tool: "number"; at: Point; number: number }
  );
export type Edit = Mark | { tool: "crop"; box: Box };
export type Tool = Edit["tool"];
export type Scene = { view: Box; marks: Mark[] };
export function scene(width: number, height: number): Scene {
  return { view: { x: 0, y: 0, width, height }, marks: [] };
}
export function apply(scene: Scene, edit: Edit): Scene {
  if ("box" in edit && (edit.box.width < 2 || edit.box.height < 2))
    return scene;
  return edit.tool === "crop"
    ? { ...scene, view: edit.box }
    : { ...scene, marks: [...scene.marks, edit] };
}

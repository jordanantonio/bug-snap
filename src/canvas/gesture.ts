import { nextNumber } from "./badge";
import type { Scene, Edit, Style, Tool } from "./annotationEngine";
import { selection, type Point } from "./geometry";
export function gesture(
  tool: Tool,
  style: Style,
  scene: Scene,
  points: Point[],
  text = "",
): Edit {
  const start = points[0],
    end = points.at(-1)!;
  switch (tool) {
    case "text":
      return { ...style, tool, at: start, text };
    case "number":
      return { ...style, tool, at: start, number: nextNumber(scene) };
    case "pen":
      return { ...style, tool, points };
    case "arrow":
      return { ...style, tool, start, end };
    default:
      return { ...style, tool, box: selection(start, end, scene.view) };
  }
}

import { useRef, useLayoutEffect, type PointerEvent } from "react";
import {
  apply,
  type Scene,
  type Tool,
  type Edit,
  type Style,
} from "./annotationEngine";
import { render } from "./render";
import { project, type Point } from "./geometry";
import { gesture } from "./gesture";
interface Props {
  image: HTMLImageElement;
  scene: Scene;
  tool: Tool;
  style: Style;
  commit: (e: Edit) => void;
}
export function Canvas({ image, scene, tool, style, commit }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const path = useRef<Point[]>([]);
  useLayoutEffect(() => {
    path.current = [];
    render(ref.current!, image, scene);
  }, [image, scene, tool, style]);
  function point(e: PointerEvent<HTMLCanvasElement>) {
    return project(
      { x: e.clientX, y: e.clientY },
      e.currentTarget.getBoundingClientRect(),
      scene.view,
    );
  }
  function start(e: PointerEvent<HTMLCanvasElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    const p = point(e);
    if (tool === "text" || tool === "number") {
      const text = tool === "text" ? window.prompt("Label text")?.trim() : "";
      if (tool === "text" && !text) return;
      commit(gesture(tool, style, scene, [p], text));
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    path.current = [p];
  }
  function move(e: PointerEvent<HTMLCanvasElement>, done = false) {
    if (!e.isPrimary || !path.current.length) return;
    path.current.push(point(e));
    const edit = gesture(tool, style, scene, path.current);
    if (done) {
      path.current = [];
      render(e.currentTarget, image, scene);
      commit(edit);
      return;
    }
    const preview: Edit =
      edit.tool === "crop" ? { ...style, tool: "rect", box: edit.box } : edit;
    render(e.currentTarget, image, apply(scene, preview));
  }
  return (
    <canvas
      aria-label="Screenshot annotation canvas"
      ref={ref}
      onPointerDown={start}
      onPointerMove={(e) => move(e)}
      onPointerUp={(e) => move(e, true)}
      onPointerCancel={(e) => {
        path.current = [];
        render(e.currentTarget, image, scene);
      }}
    />
  );
}

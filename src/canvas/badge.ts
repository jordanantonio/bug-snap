import type { Point } from "./geometry";
import type { Scene } from "./annotationEngine";
export const nextNumber = (scene: Scene) =>
  scene.marks.filter((mark) => mark.tool === "number").length + 1;
export function badge(ctx: CanvasRenderingContext2D, at: Point, value: number) {
  const r = ctx.lineWidth * 2 + 12;
  ctx.beginPath();
  ctx.arc(at.x, at.y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "white";
  ctx.stroke();
  ctx.fillStyle = "white";
  ctx.font = "bold " + r + "px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(value), at.x, at.y, r * 1.6);
}

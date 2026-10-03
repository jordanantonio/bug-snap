import type { Point } from "./geometry";
export function label(ctx: CanvasRenderingContext2D, at: Point, text: string) {
  const size = 16 + ctx.lineWidth * 2;
  ctx.font = "bold " + size + "px sans-serif";
  ctx.textBaseline = "top";
  ctx.fillRect(at.x, at.y, ctx.measureText(text).width + 16, size + 14);
  ctx.fillStyle = "white";
  ctx.fillText(text, at.x + 8, at.y + 7);
}
